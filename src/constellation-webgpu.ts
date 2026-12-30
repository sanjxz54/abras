/**
 * Desktop WebGPU renderer for the 3D Spatial Speaker Array & Acoustic
 * Constellation (lazy chunk loaded on fine-pointer desktop devices only).
 *
 * Uses a single interleaved dynamic vertex buffer (lines + quads) uploaded once
 * per frame with uniformity-safe WGSL.
 */
import { tryInitWebGPU, recreateCanvas, canvasTouchedWebGPU } from './gpu';
import { log, logError } from './logger';

export type PulseMode = 'action' | 'ambient';

export interface AcousticNode {
  /** Projected screen X in backing pixels. */
  x: number;
  /** Projected screen Y in backing pixels. */
  y: number;
  /** Normalized depth in [-1, 1] from 3D spherical rotation. */
  z: number;
  /** Spherical azimuth (rad) for dome speaker nodes, or drift seed. */
  az: number;
  /** Spherical elevation (rad) for dome speaker nodes. */
  el: number;
  /** Layer: 0 = bed ring, 1 = height dome, 2 = bottom/LFE, 3 = ambient drift. */
  layer: number;
  phase: number;
  speed: number;
  drift: number;
  fade: number;
  size: number;
  hue: number; // 0 slate-azure, 1 periwinkle, 2 champagne brass, 3 soft paper
  ivx: number;
  ivy: number;
  lastPulseId: number;
}

export interface PulseState {
  active: boolean;
  mode: PulseMode;
  x: number;
  y: number;
  u1: number;
  r1: number;
  a1: number;
  r2: number;
  a2: number;
  r1MaxCss: number;
}

export interface PointerState {
  x: number;
  y: number;
  presence: number;
  nearIdx: Int32Array;
  nearProx: Float32Array;
}

export interface WebGPUFrameState {
  timeSec: number;
  dpr: number;
  linkR2: number;
  burstRadiusPx: number;
  domeCx: number;
  domeCy: number;
  domeRadius: number;
  nodes: AcousticNode[];
  pulse: PulseState;
  pointer: PointerState;
  colors: readonly (readonly [number, number, number])[];
  primaryRgb: readonly [number, number, number];
  secondaryRgb: readonly [number, number, number];
  coreRgb: readonly [number, number, number];
}

export interface WebGPUConstellationBackend {
  render: (state: WebGPUFrameState) => void;
  getMaxTextureDimension: () => number;
  dispose: () => void;
}

export interface CreateWebGPUOptions {
  canvas: HTMLCanvasElement;
  count: number;
  isDisposed: () => boolean;
  onMaxDimClamp: (maxDim: number) => void;
  onDeviceLost: (reason: string) => void;
}

const FLOATS = 9;
const VBO_HEADROOM_VERTS = 48;

// Uniformity-safe WGSL: dpdx/dpdy are computed before any varying branches.
// shape encodings: >=2.0 crisp wavefront ring (2.0 + strokePx), >1.25 soft pointer aura, >0.5 node disc, 0.0 line.
const ACOUSTIC_WGSL = /* wgsl */ `struct U{r:vec2f,_p:vec2f};@group(0)@binding(0)var<uniform> u:U;struct V{@builtin(position) p:vec4f,@location(0) c:vec4f,@location(1) l:vec2f,@location(2) s:f32};@vertex fn vs_main(@location(0) p:vec2f,@location(1) c:vec4f,@location(2) l:vec2f,@location(3) s:f32)->V{return V(vec4f(p.x/u.r.x*2.0-1.0,1.0-p.y/u.r.y*2.0,0.0,1.0),c,l,s);}@fragment fn fs_main(i:V)->@location(0) vec4f{let d=length(i.l);let px=max(length(vec2f(dpdx(d),dpdy(d))),0.0015);var a=i.c.a;if(i.s>=2.0){let hw=max(1.5,i.s-2.0)*0.5*px;let aa=1.25*px;let r0=clamp(1.0-hw-aa,0.01,0.995);let ring=1.0-smoothstep(hw,hw+aa,abs(d-r0));let trail=smoothstep(max(0.0,r0-0.14),r0,d)*(1.0-smoothstep(r0,1.0,d))*0.2;a*=min(1.0,ring+trail);}else if(i.s>1.25){let g=max(0.0,1.0-d);a*=g*g;}else if(i.s>0.5){a*=1.0-smoothstep(0.52,1.0,d);}return vec4f(i.c.rgb*a,a);}`;

function destroyDevice(device: GPUDevice | null | undefined): void {
  if (!device) return;
  try {
    device.destroy();
  } catch {
    /* already lost */
  }
}

export function recoverCanvasAfterWebGPU(canvas: HTMLCanvasElement): HTMLCanvasElement {
  return canvasTouchedWebGPU(canvas) ? recreateCanvas(canvas) : canvas;
}

export async function createConstellationWebGPU(
  options: CreateWebGPUOptions,
): Promise<WebGPUConstellationBackend | null> {
  const { canvas, count, isDisposed, onMaxDimClamp, onDeviceLost } = options;
  log('Constellation', 'attempting WebGPU init...');

  let ready = false;
  let initLost = false;
  const handleLoss = (reason: string): void => {
    if (ready) {
      onDeviceLost(reason);
    } else {
      initLost = true;
    }
  };

  const gpuCtx = await tryInitWebGPU(canvas, {
    onLost: (reason) => handleLoss(reason || 'device lost'),
    onUncapturedError: (error) => handleLoss(`uncaptured: ${error.message}`),
  });

  if (isDisposed()) {
    destroyDevice(gpuCtx?.device);
    return null;
  }
  if (!gpuCtx || initLost) {
    destroyDevice(gpuCtx?.device);
    log('Constellation', 'WebGPU init failed or lost during init');
    return null;
  }

  log('Constellation', 'WebGPU path active (format: %s)', gpuCtx.format);
  const { device, context, format } = gpuCtx;
  const maxDim = device.limits.maxTextureDimension2D;
  if (canvas.width > maxDim || canvas.height > maxDim) {
    onMaxDimClamp(maxDim);
  }

  device.pushErrorScope('out-of-memory');
  device.pushErrorScope('internal');
  device.pushErrorScope('validation');

  const shader = device.createShaderModule({ code: ACOUSTIC_WGSL });
  const maxLinks = (count * (count - 1)) / 2;
  const maxVerts = maxLinks * 2 + 8 + count * 6 + 24 + VBO_HEADROOM_VERTS;
  const vbo = device.createBuffer({
    size: maxVerts * FLOATS * 4,
    usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
  });
  const ubo = device.createBuffer({
    size: 16,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });

  const vertexLayout: GPUVertexBufferLayout = {
    arrayStride: FLOATS * 4,
    attributes: [
      { shaderLocation: 0, offset: 0, format: 'float32x2' },
      { shaderLocation: 1, offset: 8, format: 'float32x4' },
      { shaderLocation: 2, offset: 24, format: 'float32x2' },
      { shaderLocation: 3, offset: 32, format: 'float32' },
    ],
  };
  const blend: GPUBlendState = {
    color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
    alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha' },
  };
  const mkPipeline = (topology: GPUPrimitiveTopology): GPURenderPipeline =>
    device.createRenderPipeline({
      layout: 'auto',
      vertex: { module: shader, entryPoint: 'vs_main', buffers: [vertexLayout] },
      fragment: { module: shader, entryPoint: 'fs_main', targets: [{ format, blend }] },
      primitive: { topology },
    });
  const linePipe = mkPipeline('line-list');
  const triPipe = mkPipeline('triangle-list');
  const lineBind = device.createBindGroup({
    layout: linePipe.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: ubo } }],
  });
  const triBind = device.createBindGroup({
    layout: triPipe.getBindGroupLayout(0),
    entries: [{ binding: 0, resource: { buffer: ubo } }],
  });

  const valErr = await device.popErrorScope();
  const intErr = await device.popErrorScope();
  const oomErr = await device.popErrorScope();
  const initErr = valErr ?? intErr ?? oomErr;

  if (isDisposed() || initLost) {
    destroyDevice(device);
    return null;
  }
  if (initErr) {
    logError('Constellation', 'WebGPU pipeline init failed: %s', initErr.message);
    destroyDevice(device);
    return null;
  }

  const verts = new Float32Array(maxVerts * FLOATS);
  const uniformArr = new Float32Array(4);
  let lastUboW = -1;
  let lastUboH = -1;
  let colorAttachment: GPURenderPassColorAttachment | null = null;
  let passDesc: GPURenderPassDescriptor | null = null;
  let n = 0;

  const push = (
    x: number,
    y: number,
    r: number,
    g: number,
    b: number,
    a: number,
    lx: number,
    ly: number,
    kind: number,
  ): void => {
    if (n >= maxVerts) return;
    const o = n * FLOATS;
    verts[o] = x;
    verts[o + 1] = y;
    verts[o + 2] = r;
    verts[o + 3] = g;
    verts[o + 4] = b;
    verts[o + 5] = a;
    verts[o + 6] = lx;
    verts[o + 7] = ly;
    verts[o + 8] = kind;
    n++;
  };

  const pushQuad = (
    cx: number,
    cy: number,
    hs: number,
    r: number,
    g: number,
    b: number,
    a: number,
    kind: number,
  ): void => {
    const x0 = cx - hs;
    const x1 = cx + hs;
    const y0 = cy - hs;
    const y1 = cy + hs;
    push(x0, y0, r, g, b, a, -1, -1, kind);
    push(x1, y0, r, g, b, a, 1, -1, kind);
    push(x1, y1, r, g, b, a, 1, 1, kind);
    push(x0, y0, r, g, b, a, -1, -1, kind);
    push(x1, y1, r, g, b, a, 1, 1, kind);
    push(x0, y1, r, g, b, a, -1, 1, kind);
  };

  const render = (state: WebGPUFrameState): void => {
    const {
      timeSec,
      dpr,
      linkR2,
      burstRadiusPx,
      domeCx,
      domeCy,
      domeRadius,
      nodes,
      pulse,
      pointer,
      colors,
      primaryRgb,
      secondaryRgb,
      coreRgb,
    } = state;
    const tealR = primaryRgb[0] / 255;
    const tealG = primaryRgb[1] / 255;
    const tealB = primaryRgb[2] / 255;
    const mintR = secondaryRgb[0] / 255;
    const mintG = secondaryRgb[1] / 255;
    const mintB = secondaryRgb[2] / 255;
    const coreR = coreRgb[0] / 255;
    const coreG = coreRgb[1] / 255;
    const coreB = coreRgb[2] / 255;

    const ambientCut = pulse.active && pulse.mode === 'ambient';
    const actionPulse = pulse.active && pulse.mode === 'action';
    const burstR2 = burstRadiusPx * burstRadiusPx;
    const linkBand = 52 * dpr;
    const nodeBand = 36 * dpr;
    n = 0;

    // 1. Acoustic constellation & speaker-array geodesic links
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        const pairLinkR2 = a.layer < 3 && b.layer < 3 ? linkR2 * 1.6 : linkR2;
        if (d2 > pairLinkR2) continue;
        if (ambientCut) {
          const adx = a.x - pulse.x;
          const ady = a.y - pulse.y;
          const bdx = b.x - pulse.x;
          const bdy = b.y - pulse.y;
          if (adx * adx + ady * ady < burstR2 || bdx * bdx + bdy * bdy < burstR2) continue;
        }
        const depthFactor = 0.65 + 0.35 * Math.max(0, (a.z + b.z) * 0.25 + 0.5);
        const baseAlpha = (1 - d2 / pairLinkR2) * Math.min(a.fade, b.fade) * 0.52 * depthFactor;
        if (baseAlpha <= 0.004) continue;

        let alpha = baseAlpha;
        let lr = a.layer === 1 && b.layer === 1 ? mintR : tealR;
        let lg = a.layer === 1 && b.layer === 1 ? mintG : tealG;
        let lb = a.layer === 1 && b.layer === 1 ? mintB : tealB;
        if (actionPulse) {
          const mx = (a.x + b.x) * 0.5;
          const my = (a.y + b.y) * 0.5;
          const dm = Math.hypot(mx - pulse.x, my - pulse.y);
          const dist = Math.abs(dm - pulse.r1);
          if (dist < linkBand) {
            const boost = (1 - dist / linkBand) * (1 - pulse.u1);
            alpha = Math.min(0.86, baseAlpha + 0.44 * boost);
            lr = lr + (coreR - lr) * boost;
            lg = lg + (coreG - lg) * boost;
            lb = lb + (coreB - lb) * boost;
          }
        }
        push(a.x, a.y, lr, lg, lb, alpha, 0, 0, 0);
        push(b.x, b.y, lr, lg, lb, alpha, 0, 0, 0);
      }
    }

    // 2. Desktop K=3 pointer acoustic triangulation bridges
    const ptrPresence = pointer.presence;
    const i0 = pointer.nearIdx[0];
    const i1 = pointer.nearIdx[1];
    const i2 = pointer.nearIdx[2];
    const p0 = pointer.nearProx[0];
    const p1 = pointer.nearProx[1];
    const p2 = pointer.nearProx[2];
    if (ptrPresence > 0.002) {
      for (let k = 0; k < 3; k++) {
        const idx = pointer.nearIdx[k];
        if (idx < 0 || idx >= nodes.length) continue;
        const s = nodes[idx];
        const prox = pointer.nearProx[k];
        const alpha = Math.pow(prox, 1.35) * 0.48 * ptrPresence * s.fade;
        if (alpha <= 0.004) continue;
        push(pointer.x, pointer.y, tealR, tealG, tealB, alpha * 0.78, 0, 0, 0);
        push(s.x, s.y, tealR, tealG, tealB, alpha, 0, 0, 0);
      }
    }
    const lineVerts = n;

    // 3. Subtle reference rings around the 3D spatial dome center
    if (domeRadius > 20) {
      pushQuad(domeCx, domeCy, domeRadius, tealR, tealG, tealB, 0.24, 2.0 + 1.2 * dpr);
      pushQuad(domeCx, domeCy, domeRadius * 0.62, mintR, mintG, mintB, 0.18, 2.0 + 1.0 * dpr);
    }

    // 4. Desktop pointer soft aura quad (shape = 1.5)
    if (ptrPresence > 0.002) {
      pushQuad(pointer.x, pointer.y, 38 * dpr, tealR, tealG, tealB, 0.14 * ptrPresence, 1.5);
    }

    // 5. Speaker & acoustic node quads (shape = 1.0)
    for (let i = 0; i < nodes.length; i++) {
      const s = nodes[i];
      const depthGain = 0.68 + 0.32 * Math.max(0, s.z * 0.5 + 0.5);
      let tw = (0.58 + 0.42 * (0.5 + 0.5 * Math.sin(s.phase + timeSec * s.speed))) * s.fade * depthGain;
      if (tw < 0.03) continue;

      let sizeScale = 0.9 + 0.35 * Math.max(0, s.z * 0.5 + 0.5);
      if (ptrPresence > 0.002) {
        let ptrProx = 0;
        if (i === i0) ptrProx = p0;
        else if (i === i1) ptrProx = p1;
        else if (i === i2) ptrProx = p2;
        if (ptrProx > 0) {
          tw = Math.min(1, tw + 0.22 * ptrProx * ptrPresence);
          sizeScale *= 1 + 0.22 * ptrProx * ptrPresence;
        }
      }

      const [cr, cg, cb] = colors[s.hue];
      let r = cr / 255;
      let g = cg / 255;
      let b = cb / 255;

      if (actionPulse) {
        const d = Math.hypot(s.x - pulse.x, s.y - pulse.y);
        const dist = Math.abs(d - pulse.r1);
        if (dist < nodeBand) {
          const boost = (1 - dist / nodeBand) * (1 - pulse.u1);
          sizeScale *= 1 + 0.35 * boost;
          tw = Math.min(1, tw + (1 - tw) * 0.85 * boost);
          r += (coreR - r) * boost * 0.7;
          g += (coreG - g) * boost * 0.7;
          b += (coreB - b) * boost * 0.7;
        }
      }

      const hs = s.size * (0.95 + tw * 0.38) * 1.75 * sizeScale;
      pushQuad(s.x, s.y, hs, r, g, b, tw, 1.0);
    }

    // 6. Dual wavefront shockwave rings on copy / format change
    if (pulse.active) {
      if (pulse.r1 > 0.5 && pulse.a1 > 0.001) {
        const coreMix = actionPulse && pulse.u1 < 0.25 ? 1 - pulse.u1 / 0.25 : 0;
        const rr = tealR + (coreR - tealR) * coreMix;
        const rg = tealG + (coreG - tealG) * coreMix;
        const rb = tealB + (coreB - tealB) * coreMix;
        const strokePx = (actionPulse ? 2.3 : 1.8) * dpr;
        pushQuad(pulse.x, pulse.y, pulse.r1, rr, rg, rb, pulse.a1, 2.0 + strokePx);
      }
      if (actionPulse && pulse.r2 > 0.5 && pulse.a2 > 0.001) {
        pushQuad(pulse.x, pulse.y, pulse.r2, mintR, mintG, mintB, pulse.a2, 2.0 + 1.4 * dpr);
      }
    }
    const triVerts = n - lineVerts;

    if (n > 0) {
      device.queue.writeBuffer(vbo, 0, verts, 0, n * FLOATS);
    }
    if (canvas.width !== lastUboW || canvas.height !== lastUboH) {
      lastUboW = canvas.width;
      lastUboH = canvas.height;
      uniformArr[0] = lastUboW;
      uniformArr[1] = lastUboH;
      device.queue.writeBuffer(ubo, 0, uniformArr);
    }

    const view = context.getCurrentTexture().createView();
    if (!colorAttachment || !passDesc) {
      colorAttachment = {
        view,
        clearValue: { r: 0, g: 0, b: 0, a: 0 },
        loadOp: 'clear',
        storeOp: 'store',
      };
      passDesc = { colorAttachments: [colorAttachment] };
    } else {
      colorAttachment.view = view;
    }

    const enc = device.createCommandEncoder();
    const pass = enc.beginRenderPass(passDesc);
    if (n > 0) {
      pass.setVertexBuffer(0, vbo);
      if (lineVerts > 0) {
        pass.setPipeline(linePipe);
        pass.setBindGroup(0, lineBind);
        pass.draw(lineVerts);
      }
      if (triVerts > 0) {
        pass.setPipeline(triPipe);
        pass.setBindGroup(0, triBind);
        pass.draw(triVerts, 1, lineVerts);
      }
    }
    pass.end();
    device.queue.submit([enc.finish()]);
  };

  ready = true;
  return {
    render,
    getMaxTextureDimension: () => maxDim,
    dispose: () => destroyDevice(device),
  };
}
