/**
 * 3D Spatial Speaker Array & Acoustic Constellation renderer.
 *
 * Combines a slowly orbiting 3D spherical speaker dome (bed ring in soft
 * slate-azure, height canopy in periwinkle, lower/LFE anchors in champagne
 * brass) with a subtle acoustic node field. Desktop lazily loads the WebGPU
 * backend with automatic Canvas2D fallback; mobile runs batched Canvas2D
 * directly at 30 fps (`<= 33 ms` budget, DPR 1) and never downloads WebGPU
 * code.
 *
 * Strictly gated by:
 *  - prefers-reduced-motion (renders one static frame, halts rAF)
 *  - DPR cap (<= 2 desktop, 1 mobile, max backing pixels guard)
 *  - document.hidden pause/resume
 *  - modal/overlay pause (`body.overlay-open`)
 *  - offscreen viewport pause (`IntersectionObserver`)
 */
import type {
  AcousticNode,
  PointerState,
  PulseMode,
  PulseState,
  WebGPUConstellationBackend,
  WebGPUFrameState,
} from './constellation-webgpu';
import { getUxSnapshot, type ColorTone, type UxStateSnapshot } from './ux-settings';
import { log, logError } from './logger';

export type { PulseMode };

interface AcousticPulseDetail {
  x: number;
  y: number;
}

type RGBTuple = readonly [number, number, number];

interface ConstellationPalette {
  colors: readonly RGBTuple[];
  primary: RGBTuple;
  secondary: RGBTuple;
  core: RGBTuple;
  primaryHex: string;
  secondaryHex: string;
  coreHex: string;
}

const LINK_RADIUS = 138;
const DRIFT_X = -0.34;
const DRIFT_Y = 0.08;
const SPAWN_MARGIN = 18;
const EDGE_FADE = 52;
const BLAST_RADIUS = 155;
const AMBIENT_PULSE_MS = 460;
const ACTION_PULSE_MS = 740;
const R2_DELAY_MS = 115;
const R2_DUR_MS = 620;
const R1_MAX_DESKTOP = 290;
const R1_MAX_MOBILE = 225;
const R2_MAX_DESKTOP = 215;
const R2_MAX_MOBILE = 165;
const IMPULSE_DRAG = 6.2;
const PTR_LINK_RADIUS = 168;
const MAX_BACKING_PIXELS = 4_200_000;
const DEFAULT_MAX_TEX_DIM = 8192;

function resolveConstellationPalette(tone: ColorTone, isLight: boolean): ConstellationPalette {
  if (isLight) {
    return {
      colors: [
        [43, 76, 126],
        [79, 74, 136],
        [138, 87, 24],
        [58, 72, 92],
      ],
      primary: [43, 76, 126],
      secondary: [79, 74, 136],
      core: [31, 63, 110],
      primaryHex: '#2b4c7e',
      secondaryHex: '#4f4a88',
      coreHex: '#1f3f6e',
    };
  }
  if (tone === 'vivid') {
    return {
      colors: [
        [88, 166, 255],
        [157, 141, 248],
        [245, 158, 11],
        [232, 238, 246],
      ],
      primary: [88, 166, 255],
      secondary: [157, 141, 248],
      core: [207, 228, 255],
      primaryHex: '#58a6ff',
      secondaryHex: '#9d8df8',
      coreHex: '#cfe4ff',
    };
  }
  if (tone === 'balanced') {
    return {
      colors: [
        [114, 168, 238],
        [159, 149, 230],
        [220, 159, 66],
        [212, 224, 236],
      ],
      primary: [114, 168, 238],
      secondary: [159, 149, 230],
      core: [200, 223, 255],
      primaryHex: '#72a8ee',
      secondaryHex: '#9f95e6',
      coreHex: '#c8dfff',
    };
  }
  // Muted default: calm slate-azure, soft periwinkle, champagne brass, cool mist ink
  return {
    colors: [
      [127, 166, 220],
      [155, 151, 216],
      [201, 157, 87],
      [198, 212, 228],
    ],
    primary: [127, 166, 220],
    secondary: [155, 151, 216],
    core: [191, 214, 246],
    primaryHex: '#7fa6dc',
    secondaryHex: '#9b97d8',
    coreHex: '#bfd6f6',
  };
}

let activePulseTrigger: ((x: number, y: number, mode: PulseMode) => void) | null = null;

export function triggerAcousticPulse(x: number, y: number, mode: PulseMode = 'action'): void {
  activePulseTrigger?.(x, y, mode);
}

function createAuraSprite(primary: RGBTuple): HTMLCanvasElement | null {
  const sprite = document.createElement('canvas');
  sprite.width = 64;
  sprite.height = 64;
  const sctx = sprite.getContext('2d');
  if (!sctx) return null;
  const [r, g, b] = primary;
  const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.16)`);
  grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, 0.04)`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 64, 64);
  return sprite;
}

export function startConstellation(canvas: HTMLCanvasElement): () => void {
  const reducedMql = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const coarse = !fine;
  let reduced = reducedMql.matches;

  // 24 structured 3D dome speaker nodes + ambient acoustic field nodes
  const domeCount = coarse ? 16 : 24;
  const ambientCount = coarse ? 28 : 74;
  const count = domeCount + ambientCount;
  const targetInterval = coarse ? 1000 / 30 : 1000 / 60;
  const paceThreshold = targetInterval - 2.5;
  let dpr = coarse ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  let linkR = LINK_RADIUS * dpr;
  let linkR2 = linkR * linkR;

  const initialUx = getUxSnapshot();
  let palette = resolveConstellationPalette(initialUx.tone, initialUx.isLight);
  let userDisabled = document.body.classList.contains('constellation-disabled');
  let rebuildCanvas2DStyles: (() => void) | null = null;

  log('Constellation', 'init — reduced: %s, coarse: %s, dpr: %s, nodes: %d', reduced, coarse, dpr, count);

  let nodes: AcousticNode[] = [];
  let domeCx = 0;
  let domeCy = 0;
  let domeRadius = 180;
  let orbitYaw = 0.4;

  let pulseId = 0;
  let pulseAt = 0;
  let pulseMode: PulseMode = 'ambient';
  let pulseX = 0;
  let pulseY = 0;
  let prevR1 = 0;

  let ptrX = 0;
  let ptrY = 0;
  let ptrInside = false;
  let ptrLastMove = 0;
  let ptrPresence = 0;
  const ptrNearIdx = new Int32Array([-1, -1, -1]);
  const ptrNearProx = new Float32Array(3);

  const pulseState: PulseState = {
    active: false,
    mode: 'ambient',
    x: 0,
    y: 0,
    u1: 0,
    r1: 0,
    a1: 0,
    r2: 0,
    a2: 0,
    r1MaxCss: BLAST_RADIUS,
  };
  const pointerState: PointerState = {
    x: 0,
    y: 0,
    presence: 0,
    nearIdx: ptrNearIdx,
    nearProx: ptrNearProx,
  };
  const gpuFrameState: WebGPUFrameState = {
    timeSec: 0,
    dpr,
    linkR2,
    burstRadiusPx: BLAST_RADIUS * dpr,
    domeCx,
    domeCy,
    domeRadius,
    nodes,
    pulse: pulseState,
    pointer: pointerState,
    colors: palette.colors,
    primaryRgb: palette.primary,
    secondaryRgb: palette.secondary,
    coreRgb: palette.core,
  };

  let raf = 0;
  let running = false;
  let disposed = false;
  let contextLost = false;
  let isVisibleOnScreen = true;
  let overlayOpen = document.body.classList.contains('overlay-open');
  let last = 0;
  let prevStepT = 0;
  let renderReady = false;
  let gpuDead = false;
  let gpuMaxTexDim = DEFAULT_MAX_TEX_DIM;
  let gpuBackend: WebGPUConstellationBackend | null = null;
  let recoverCanvasFn: ((c: HTMLCanvasElement) => HTMLCanvasElement) | null = null;
  let contextCanvas: HTMLCanvasElement | null = null;

  type RenderFn = (t: number) => void;
  let render: RenderFn = () => {};
  let stopRender: (() => void) | null = null;

  function computeDomeGeometry(): void {
    const w = canvas.width;
    const h = canvas.height;
    // Place the 3D speaker array behind the upper-right studio field on desktop, centered on mobile
    domeCx = coarse ? w * 0.5 : w * 0.76;
    domeCy = coarse ? h * 0.28 : h * 0.36;
    domeRadius = Math.min(w, h) * (coarse ? 0.34 : 0.27);
  }

  function projectDomeNode(n: AcousticNode, yaw: number): void {
    const pitch = 0.42;
    const az = n.az + yaw;
    const cosEl = Math.cos(n.el);
    const x3 = Math.sin(az) * cosEl;
    const y3 = Math.sin(n.el);
    const z3 = Math.cos(az) * cosEl;

    // Gentle tilt around X axis so height/bed/bottom rings separate cleanly in 3D
    const ry = y3 * Math.cos(pitch) - z3 * Math.sin(pitch);
    const rz = y3 * Math.sin(pitch) + z3 * Math.cos(pitch);
    const persp = 1 / (1 - rz * 0.22);

    n.x = domeCx + x3 * domeRadius * persp + n.ivx * 0.08;
    n.y = domeCy - ry * domeRadius * persp + n.ivy * 0.08;
    n.z = rz;
    n.fade = 0.52 + 0.48 * Math.max(0, rz * 0.5 + 0.5);
  }

  function randomizeAmbient(s: AcousticNode): void {
    s.phase = Math.random() * Math.PI * 2;
    s.speed = 0.4 + Math.random() * 0.8;
    s.drift = 0.55 + Math.random() * 0.85;
    s.size = (Math.random() > 0.72 ? 2.45 : 1.75) * dpr;
    s.z = -0.25 + Math.random() * 0.9;
    const roll = Math.random();
    if (roll > 0.84) s.hue = 1;
    else if (roll > 0.76) s.hue = 2;
    else if (roll > 0.42) s.hue = 0;
    else s.hue = 3;
  }

  function edgeFade(s: AcousticNode): number {
    const m = SPAWN_MARGIN * dpr;
    const e = EDGE_FADE * dpr;
    return Math.max(
      0,
      Math.min(
        1,
        (s.x + m) / e,
        (canvas.width + m - s.x) / e,
        (s.y + m) / e,
        (canvas.height + m - s.y) / e,
      ),
    );
  }

  function seed(): void {
    computeDomeGeometry();
    const list: AcousticNode[] = [];

    // Structured 3D spatial speaker dome: Bed (0 deg), Height (+38 deg), Bottom (-30 deg)
    const bedCount = coarse ? 8 : 10;
    const topCount = coarse ? 5 : 8;
    const botCount = domeCount - bedCount - topCount;

    for (let i = 0; i < bedCount; i++) {
      const node: AcousticNode = {
        x: domeCx,
        y: domeCy,
        z: 0,
        az: (i / bedCount) * Math.PI * 2,
        el: 0,
        layer: 0,
        phase: i * 0.65,
        speed: 0.75,
        drift: 1,
        fade: 1,
        size: 2.85 * dpr,
        hue: 0, // primary studio accent
        ivx: 0,
        ivy: 0,
        lastPulseId: 0,
      };
      projectDomeNode(node, orbitYaw);
      list.push(node);
    }

    for (let i = 0; i < topCount; i++) {
      const node: AcousticNode = {
        x: domeCx,
        y: domeCy,
        z: 0,
        az: ((i + 0.5) / topCount) * Math.PI * 2,
        el: 0.68,
        layer: 1,
        phase: i * 0.85 + 1.1,
        speed: 0.9,
        drift: 1,
        fade: 1,
        size: 2.55 * dpr,
        hue: 1, // secondary studio accent
        ivx: 0,
        ivy: 0,
        lastPulseId: 0,
      };
      projectDomeNode(node, orbitYaw);
      list.push(node);
    }

    for (let i = 0; i < botCount; i++) {
      const node: AcousticNode = {
        x: domeCx,
        y: domeCy,
        z: 0,
        az: (i / Math.max(1, botCount)) * Math.PI * 2 + 0.35,
        el: -0.52,
        layer: 2,
        phase: i * 1.1 + 2.2,
        speed: 0.65,
        drift: 1,
        fade: 1,
        size: 2.35 * dpr,
        hue: 2, // warm brass accent
        ivx: 0,
        ivy: 0,
        lastPulseId: 0,
      };
      projectDomeNode(node, orbitYaw);
      list.push(node);
    }

    for (let i = 0; i < ambientCount; i++) {
      const node: AcousticNode = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: 0,
        az: Math.random() * Math.PI * 2,
        el: 0,
        layer: 3,
        phase: 0,
        speed: 0.5,
        drift: 1,
        fade: 1,
        size: 1.4 * dpr,
        hue: 0,
        ivx: 0,
        ivy: 0,
        lastPulseId: 0,
      };
      randomizeAmbient(node);
      node.fade = edgeFade(node);
      list.push(node);
    }

    nodes = list;
    gpuFrameState.nodes = nodes;
  }

  function updatePulseState(t: number): void {
    if (pulseAt <= 0) {
      pulseState.active = false;
      return;
    }
    const elapsed = Math.max(0, t - pulseAt);
    pulseState.mode = pulseMode;
    pulseState.x = pulseX;
    pulseState.y = pulseY;

    if (pulseMode === 'action') {
      if (elapsed >= ACTION_PULSE_MS) {
        pulseAt = 0;
        pulseState.active = false;
        pulseState.r1 = 0;
        pulseState.a1 = 0;
        pulseState.r2 = 0;
        pulseState.a2 = 0;
        return;
      }
      const u1 = Math.min(1, elapsed / ACTION_PULSE_MS);
      const r1MaxCss = coarse ? R1_MAX_MOBILE : R1_MAX_DESKTOP;
      const inv1 = 1 - u1;
      pulseState.active = true;
      pulseState.u1 = u1;
      pulseState.r1MaxCss = r1MaxCss;
      pulseState.r1 = (18 + (r1MaxCss - 18) * (1 - inv1 * inv1 * inv1)) * dpr;
      pulseState.a1 = Math.pow(inv1, 1.35) * (coarse ? 0.68 : 0.58);
      if (elapsed >= R2_DELAY_MS) {
        const u2 = Math.min(1, (elapsed - R2_DELAY_MS) / R2_DUR_MS);
        const r2MaxCss = coarse ? R2_MAX_MOBILE : R2_MAX_DESKTOP;
        const inv2 = 1 - u2;
        pulseState.r2 = (14 + (r2MaxCss - 14) * (1 - Math.pow(inv2, 2.5))) * dpr;
        pulseState.a2 = Math.pow(inv2, 1.5) * (coarse ? 0.42 : 0.34);
      } else {
        pulseState.r2 = 0;
        pulseState.a2 = 0;
      }
      return;
    }

    if (elapsed >= AMBIENT_PULSE_MS) {
      pulseAt = 0;
      pulseState.active = false;
      pulseState.r1 = 0;
      pulseState.a1 = 0;
      pulseState.r2 = 0;
      pulseState.a2 = 0;
      return;
    }
    const u1 = Math.min(1, elapsed / AMBIENT_PULSE_MS);
    pulseState.active = true;
    pulseState.u1 = u1;
    pulseState.r1MaxCss = BLAST_RADIUS;
    pulseState.r1 = BLAST_RADIUS * dpr * u1;
    pulseState.a1 = (1 - u1) * 0.46;
    pulseState.r2 = 0;
    pulseState.a2 = 0;
  }

  function updatePointerNearest(): void {
    ptrNearIdx[0] = -1;
    ptrNearIdx[1] = -1;
    ptrNearIdx[2] = -1;
    ptrNearProx[0] = 0;
    ptrNearProx[1] = 0;
    ptrNearProx[2] = 0;
    pointerState.x = ptrX;
    pointerState.y = ptrY;
    pointerState.presence = ptrPresence;

    if (coarse || ptrPresence <= 0.002) return;

    const ptrR = PTR_LINK_RADIUS * dpr;
    const ptrR2 = ptrR * ptrR;
    let i0 = -1;
    let i1 = -1;
    let i2 = -1;
    let d0 = ptrR2;
    let d1 = ptrR2;
    let d2 = ptrR2;

    for (let i = 0; i < nodes.length; i++) {
      const s = nodes[i];
      if (s.fade < 0.06) continue;
      const dx = s.x - ptrX;
      const dy = s.y - ptrY;
      const dSq = dx * dx + dy * dy;
      if (dSq >= d2) continue;
      if (dSq < d0) {
        d2 = d1;
        i2 = i1;
        d1 = d0;
        i1 = i0;
        d0 = dSq;
        i0 = i;
      } else if (dSq < d1) {
        d2 = d1;
        i2 = i1;
        d1 = dSq;
        i1 = i;
      } else {
        d2 = dSq;
        i2 = i;
      }
    }

    ptrNearIdx[0] = i0;
    ptrNearIdx[1] = i1;
    ptrNearIdx[2] = i2;
    if (i0 >= 0) ptrNearProx[0] = Math.max(0, 1 - Math.sqrt(d0) / ptrR);
    if (i1 >= 0) ptrNearProx[1] = Math.max(0, 1 - Math.sqrt(d1) / ptrR);
    if (i2 >= 0) ptrNearProx[2] = Math.max(0, 1 - Math.sqrt(d2) / ptrR);
  }

  function renderStaticFrame(): void {
    if (!renderReady || contextLost || disposed || userDisabled) return;
    const now = performance.now();
    prevStepT = 0;
    step(now);
    render(now);
  }

  function pauseLoop(): void {
    running = false;
    prevStepT = 0;
    last = 0;
    cancelAnimationFrame(raf);
  }

  function maybeStartLoop(): void {
    if (
      running ||
      disposed ||
      userDisabled ||
      !renderReady ||
      reduced ||
      document.hidden ||
      contextLost ||
      overlayOpen ||
      !isVisibleOnScreen
    ) {
      return;
    }
    prevStepT = 0;
    last = 0;
    running = true;
    raf = requestAnimationFrame(frame);
  }

  function resize(): void {
    const rawW = Math.max(1, window.innerWidth);
    const rawH = Math.max(1, window.innerHeight);
    let scale = coarse ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const maxTexDim = gpuMaxTexDim;

    const pixels = rawW * rawH * scale * scale;
    if (pixels > MAX_BACKING_PIXELS) scale *= Math.sqrt(MAX_BACKING_PIXELS / pixels);
    if (rawW * scale > maxTexDim) scale = Math.min(scale, maxTexDim / rawW);
    if (rawH * scale > maxTexDim) scale = Math.min(scale, maxTexDim / rawH);

    const w = Math.max(1, Math.min(maxTexDim, Math.floor(rawW * scale)));
    const h = Math.max(1, Math.min(maxTexDim, Math.floor(rawH * scale)));

    if (
      coarse &&
      nodes.length > 0 &&
      canvas.width === w &&
      Math.abs(canvas.height - h) < 120 * scale &&
      canvas.height > 0
    ) {
      return;
    }

    const prevW = canvas.width;
    const prevH = canvas.height;
    const prevDpr = dpr;

    dpr = scale;
    linkR = LINK_RADIUS * dpr;
    linkR2 = linkR * linkR;
    canvas.width = w;
    canvas.height = h;
    computeDomeGeometry();

    if (nodes.length === 0) {
      seed();
    } else if (!coarse && prevW > 0 && prevH > 0) {
      const sx = w / prevW;
      const sy = h / prevH;
      const dprRatio = prevDpr > 0 ? dpr / prevDpr : 1;
      for (const s of nodes) {
        s.size *= dprRatio;
        s.ivx *= dprRatio;
        s.ivy *= dprRatio;
        if (s.layer < 3) {
          projectDomeNode(s, orbitYaw);
        } else {
          s.x *= sx;
          s.y *= sy;
          s.fade = edgeFade(s);
        }
      }
      if (pulseAt > 0) {
        pulseX *= sx;
        pulseY *= sy;
        prevR1 *= dprRatio;
      }
      ptrX *= sx;
      ptrY *= sy;
    } else {
      seed();
    }

    if (reduced && renderReady && !contextLost) {
      renderStaticFrame();
    }
  }

  function triggerPulse(cx: number, cy: number, mode: PulseMode = 'action'): void {
    if (
      disposed ||
      !renderReady ||
      reduced ||
      overlayOpen ||
      document.hidden ||
      contextLost ||
      !isVisibleOnScreen
    ) {
      return;
    }
    pulseId++;
    pulseAt = performance.now();
    pulseMode = mode;
    pulseX = cx * dpr;
    pulseY = cy * dpr;
    prevR1 = 0;
  }

  function step(t: number): void {
    const time = t / 1000;
    const dt = prevStepT ? Math.min(50, Math.max(0, t - prevStepT)) : 16.667;
    prevStepT = t;
    const dtSec = dt / 1000;
    const k = dt / 16.667;
    const m = SPAWN_MARGIN * dpr;

    orbitYaw = (orbitYaw + dtSec * 0.14) % (Math.PI * 2);
    updatePulseState(t);

    if (!coarse) {
      if (overlayOpen || reduced) {
        ptrPresence = 0;
      } else if (ptrInside && t - ptrLastMove < 3500) {
        ptrPresence += (1 - ptrPresence) * (1 - Math.exp(-10 * dtSec));
        if (ptrPresence > 0.999) ptrPresence = 1;
      } else if (ptrPresence > 0) {
        ptrPresence *= Math.exp(-4.5 * dtSec);
        if (ptrPresence < 0.002) ptrPresence = 0;
      }
    }

    const decay = Math.exp(-IMPULSE_DRAG * dtSec);
    const invDragScale = (1 - decay) / IMPULSE_DRAG;
    const pulseActive = pulseState.active;
    const prevR1Sq = prevR1 * prevR1;
    const r1Sq = pulseState.r1 * pulseState.r1;
    const r1MaxPx = pulseState.r1MaxCss * dpr;
    const kickBase = (pulseState.mode === 'action' ? 76 : 34) * dpr;

    for (const s of nodes) {
      if (pulseActive && s.lastPulseId !== pulseId) {
        const dx = s.x - pulseX;
        const dy = s.y - pulseY;
        const d2 = dx * dx + dy * dy;
        if (d2 > 0.25 && d2 > prevR1Sq && d2 <= r1Sq) {
          const d = Math.sqrt(d2);
          const strength = Math.pow(Math.max(0, 1 - d / r1MaxPx), 0.85);
          const kick = kickBase * strength;
          s.ivx += (dx / d) * kick;
          s.ivy += (dy / d) * kick;
          s.lastPulseId = pulseId;
        }
      }

      if (s.layer < 3) {
        s.ivx *= decay;
        s.ivy *= decay;
        if (Math.abs(s.ivx) < 0.05 && Math.abs(s.ivy) < 0.05) {
          s.ivx = 0;
          s.ivy = 0;
        }
        projectDomeNode(s, orbitYaw);
        continue;
      }

      if (s.ivx !== 0 || s.ivy !== 0) {
        s.x += s.ivx * invDragScale;
        s.y += s.ivy * invDragScale;
        s.ivx *= decay;
        s.ivy *= decay;
        if (Math.abs(s.ivx) < 0.05 && Math.abs(s.ivy) < 0.05) {
          s.ivx = 0;
          s.ivy = 0;
        }
      }

      const wx = Math.cos(time * 0.45 + s.az) * 0.09;
      const wy = Math.sin(time * 0.38 + s.az * 1.6) * 0.05;
      s.x += (DRIFT_X * s.drift + wx) * dpr * k;
      s.y += (DRIFT_Y * s.drift + wy) * dpr * k;

      if (s.x < -m) {
        s.x = canvas.width + Math.random() * m;
        s.y = Math.random() * canvas.height;
        s.ivx = 0;
        s.ivy = 0;
        s.lastPulseId = 0;
        randomizeAmbient(s);
      } else if (s.y > canvas.height + m) {
        s.y = -m;
        s.x = Math.random() * canvas.width;
        s.ivx = 0;
        s.ivy = 0;
        s.lastPulseId = 0;
        randomizeAmbient(s);
      }
      s.fade = edgeFade(s);
    }

    prevR1 = pulseActive ? pulseState.r1 : 0;
    updatePointerNearest();
  }

  // ------------------------------------------------------------------------
  // Canvas2D context-loss lifecycle
  // ------------------------------------------------------------------------
  function onContextLost(e: Event): void {
    e.preventDefault();
    log('Constellation', 'Canvas2D context lost');
    contextLost = true;
    pauseLoop();
  }

  function onContextRestored(): void {
    log('Constellation', 'Canvas2D context restored');
    contextLost = false;
    if (disposed) return;
    if (!initCanvas2D()) {
      render = () => {};
      renderReady = false;
      return;
    }
    resize();
    if (reduced) {
      renderStaticFrame();
      return;
    }
    maybeStartLoop();
  }

  function detachContextListeners(): void {
    if (!contextCanvas) return;
    contextCanvas.removeEventListener('contextlost', onContextLost);
    contextCanvas.removeEventListener('contextrestored', onContextRestored);
    contextCanvas = null;
  }

  function attachContextListeners(): void {
    if (contextCanvas === canvas) return;
    detachContextListeners();
    contextCanvas = canvas;
    canvas.addEventListener('contextlost', onContextLost);
    canvas.addEventListener('contextrestored', onContextRestored);
  }

  // ------------------------------------------------------------------------
  // Canvas2D batched backend (mobile direct + desktop fallback)
  // ------------------------------------------------------------------------
  function initCanvas2D(): boolean {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) {
      logError('Constellation', 'Canvas2D getContext failed');
      return false;
    }
    attachContextListeners();
    log('Constellation', 'Canvas2D path active');

    const BASE_LINK_BUCKETS = 8;
    const TOTAL_LINK_BUCKETS = BASE_LINK_BUCKETS + 2;
    const TW_BUCKETS = 5;
    const CREST_SLOT = 4 * TW_BUCKETS;
    const TOTAL_NODE_SLOTS = CREST_SLOT + 1;

    let linkStyles: string[] = [];
    let nodeStyles: string[] = [];
    let ringOuterStyle = '';
    let ringInnerStyle = '';
    let auraSprite: HTMLCanvasElement | null = null;

    const rebuildStyles = (): void => {
      const [pr, pg, pb] = palette.primary;
      const [sr, sg, sb] = palette.secondary;
      const [cr, cg, cb] = palette.core;
      linkStyles = [
        ...Array.from({ length: BASE_LINK_BUCKETS }, (_, i) =>
          `rgba(${pr}, ${pg}, ${pb}, ${(0.10 + ((i + 0.5) / BASE_LINK_BUCKETS) * 0.44).toFixed(3)})`,
        ),
        `rgba(${sr}, ${sg}, ${sb}, 0.480)`,
        `rgba(${cr}, ${cg}, ${cb}, 0.820)`,
      ];
      nodeStyles = [];
      for (const [r, g, b] of palette.colors) {
        for (let i = 0; i < TW_BUCKETS; i++) {
          nodeStyles.push(`rgba(${r}, ${g}, ${b}, ${(0.35 + ((i + 0.5) / TW_BUCKETS) * 0.65).toFixed(3)})`);
        }
      }
      nodeStyles.push(`rgba(${cr}, ${cg}, ${cb}, 0.960)`);
      ringOuterStyle = `rgba(${pr}, ${pg}, ${pb}, 0.24)`;
      ringInnerStyle = `rgba(${sr}, ${sg}, ${sb}, 0.18)`;
      auraSprite = coarse ? null : createAuraSprite(palette.primary);
    };
    rebuildStyles();
    rebuildCanvas2DStyles = rebuildStyles;

    const maxPairs = (count * (count - 1)) / 2 + 3;
    const segCoords = new Float32Array(maxPairs * 4);
    const segBucket = new Uint8Array(maxPairs);
    const bucketCounts = new Int32Array(TOTAL_LINK_BUCKETS);

    const drawX = new Float32Array(count);
    const drawY = new Float32Array(count);
    const drawR = new Float32Array(count);
    const drawSlot = new Uint8Array(count);
    const slotCounts = new Int32Array(TOTAL_NODE_SLOTS);

    render = (t) => {
      const time = t / 1000;
      const ambientCut = pulseState.active && pulseState.mode === 'ambient';
      const actionPulse = pulseState.active && pulseState.mode === 'action';
      const burstR = BLAST_RADIUS * dpr;
      const burstR2 = burstR * burstR;
      const linkBand = 52 * dpr;
      const nodeBand = 36 * dpr;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle spatial dome reference rings
      if (domeRadius > 20) {
        ctx.strokeStyle = ringOuterStyle;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        ctx.arc(domeCx, domeCy, domeRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = ringInnerStyle;
        ctx.beginPath();
        ctx.arc(domeCx, domeCy, domeRadius * 0.62, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Links
      let segCount = 0;
      bucketCounts.fill(0);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          const pairLinkR2 = a.layer < 3 && b.layer < 3 ? linkR2 * 1.55 : linkR2;
          if (d2 > pairLinkR2) continue;
          if (ambientCut) {
            const adx = a.x - pulseX;
            const ady = a.y - pulseY;
            const bdx = b.x - pulseX;
            const bdy = b.y - pulseY;
            if (adx * adx + ady * ady < burstR2 || bdx * bdx + bdy * bdy < burstR2) continue;
          }
          const strength = (1 - d2 / pairLinkR2) * Math.min(a.fade, b.fade);
          if (strength <= 0.004) continue;

          let bucket =
            a.layer === 1 && b.layer === 1
              ? BASE_LINK_BUCKETS
              : Math.min(BASE_LINK_BUCKETS - 1, Math.floor(strength * BASE_LINK_BUCKETS));

          if (actionPulse) {
            const mx = (a.x + b.x) * 0.5;
            const my = (a.y + b.y) * 0.5;
            const dm = Math.hypot(mx - pulseX, my - pulseY);
            const dist = Math.abs(dm - pulseState.r1);
            if (dist < linkBand) {
              const boost = (1 - dist / linkBand) * (1 - pulseState.u1);
              if (boost > 0.52) bucket = BASE_LINK_BUCKETS + 1;
            }
          }

          const o = segCount * 4;
          segCoords[o] = a.x;
          segCoords[o + 1] = a.y;
          segCoords[o + 2] = b.x;
          segCoords[o + 3] = b.y;
          segBucket[segCount] = bucket;
          segCount++;
          bucketCounts[bucket]++;
        }
      }

      if (!coarse && ptrPresence > 0.002) {
        for (let k = 0; k < 3; k++) {
          const idx = ptrNearIdx[k];
          if (idx < 0 || idx >= nodes.length) continue;
          const s = nodes[idx];
          const prox = ptrNearProx[k];
          const alpha = Math.pow(prox, 1.5) * 0.28 * ptrPresence * s.fade;
          if (alpha <= 0.002) continue;
          const bucket = Math.min(BASE_LINK_BUCKETS - 1, Math.floor((alpha / 0.28) * BASE_LINK_BUCKETS));
          const o = segCount * 4;
          segCoords[o] = ptrX;
          segCoords[o + 1] = ptrY;
          segCoords[o + 2] = s.x;
          segCoords[o + 3] = s.y;
          segBucket[segCount] = bucket;
          segCount++;
          bucketCounts[bucket]++;
        }
      }

      ctx.lineWidth = 1 * dpr;
      for (let k = 0; k < TOTAL_LINK_BUCKETS; k++) {
        if (!bucketCounts[k]) continue;
        ctx.strokeStyle = linkStyles[k];
        ctx.beginPath();
        for (let i = 0; i < segCount; i++) {
          if (segBucket[i] !== k) continue;
          const o = i * 4;
          ctx.moveTo(segCoords[o], segCoords[o + 1]);
          ctx.lineTo(segCoords[o + 2], segCoords[o + 3]);
        }
        ctx.stroke();
      }

      if (auraSprite && ptrPresence > 0.002) {
        const hr = 34 * dpr;
        const size = Math.floor(hr * 2);
        ctx.globalAlpha = ptrPresence;
        ctx.drawImage(auraSprite, Math.floor(ptrX - hr), Math.floor(ptrY - hr), size, size);
        ctx.globalAlpha = 1;
      }

      if (pulseState.active) {
        const r1 = Math.max(0, pulseState.r1);
        if (r1 > 0 && pulseState.a1 > 0.001) {
          ctx.strokeStyle =
            actionPulse && pulseState.u1 < 0.25 ? palette.coreHex : palette.primaryHex;
          ctx.globalAlpha = pulseState.a1;
          ctx.lineWidth = (actionPulse ? 2.2 : 1.8) * dpr;
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, r1, 0, Math.PI * 2);
          ctx.stroke();
        }
        const r2 = Math.max(0, pulseState.r2);
        if (actionPulse && r2 > 0 && pulseState.a2 > 0.001) {
          ctx.strokeStyle = palette.secondaryHex;
          ctx.globalAlpha = pulseState.a2;
          ctx.lineWidth = 1.4 * dpr;
          ctx.beginPath();
          ctx.arc(pulseX, pulseY, r2, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1 * dpr;
      }

      const i0 = ptrNearIdx[0];
      const i1 = ptrNearIdx[1];
      const i2 = ptrNearIdx[2];
      const p0 = ptrNearProx[0];
      const p1 = ptrNearProx[1];
      const p2 = ptrNearProx[2];

      let drawCount = 0;
      slotCounts.fill(0);
      for (let i = 0; i < nodes.length; i++) {
        const s = nodes[i];
        const depthGain = 0.68 + 0.32 * Math.max(0, s.z * 0.5 + 0.5);
        let tw = (0.58 + 0.42 * (0.5 + 0.5 * Math.sin(s.phase + time * s.speed))) * s.fade * depthGain;
        if (tw < 0.03) continue;

        let sizeScale = 0.9 + 0.35 * Math.max(0, s.z * 0.5 + 0.5);
        if (!coarse && ptrPresence > 0.002) {
          let ptrProx = 0;
          if (i === i0) ptrProx = p0;
          else if (i === i1) ptrProx = p1;
          else if (i === i2) ptrProx = p2;
          if (ptrProx > 0) {
            tw = Math.min(1, tw + 0.18 * ptrProx * ptrPresence);
            sizeScale *= 1 + 0.2 * ptrProx * ptrPresence;
          }
        }

        let crestFlash = false;
        if (actionPulse) {
          const d = Math.hypot(s.x - pulseX, s.y - pulseY);
          const dist = Math.abs(d - pulseState.r1);
          if (dist < nodeBand) {
            const boost = (1 - dist / nodeBand) * (1 - pulseState.u1);
            sizeScale *= 1 + 0.35 * boost;
            tw = Math.min(1, tw + (1 - tw) * 0.85 * boost);
            crestFlash = boost > 0.55;
          }
        }

        const bucket = Math.min(TW_BUCKETS - 1, Math.floor(tw * TW_BUCKETS));
        const slot = crestFlash ? CREST_SLOT : s.hue * TW_BUCKETS + bucket;
        drawX[drawCount] = s.x;
        drawY[drawCount] = s.y;
        drawR[drawCount] = Math.max(0, s.size * (0.85 + tw * 0.35) * sizeScale);
        drawSlot[drawCount] = slot;
        drawCount++;
        slotCounts[slot]++;
      }

      for (let slot = 0; slot < TOTAL_NODE_SLOTS; slot++) {
        if (!slotCounts[slot]) continue;
        ctx.fillStyle = nodeStyles[slot];
        ctx.beginPath();
        for (let i = 0; i < drawCount; i++) {
          if (drawSlot[i] !== slot) continue;
          const sx = drawX[i];
          const sy = drawY[i];
          const sr = Math.max(0, drawR[i]);
          ctx.moveTo(sx + sr, sy);
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    renderReady = true;
    return true;
  }

  // ------------------------------------------------------------------------
  // Desktop lazy WebGPU backend + fallback
  // ------------------------------------------------------------------------
  function disposeGpuBackend(): void {
    gpuBackend?.dispose();
    gpuBackend = null;
  }

  function recoverCanvasIfNeeded(): boolean {
    if (!recoverCanvasFn) return false;
    const next = recoverCanvasFn(canvas);
    if (next === canvas) return false;
    canvas = next;
    return true;
  }

  function fallbackToCanvas2D(reason: string): void {
    if (gpuDead || disposed) return;
    gpuDead = true;
    pauseLoop();
    logError('Constellation', 'falling back to Canvas2D (%s)', reason);
    renderReady = false;
    disposeGpuBackend();
    stopRender = null;
    detachContextListeners();
    recoverCanvasIfNeeded();
    resize();
    if (!initCanvas2D()) {
      render = () => {};
      return;
    }
    if (reduced) {
      renderStaticFrame();
      return;
    }
    maybeStartLoop();
  }

  async function initDesktopWebGPU(): Promise<boolean> {
    const mod = await import('./constellation-webgpu');
    if (disposed || gpuDead) return false;
    recoverCanvasFn = mod.recoverCanvasAfterWebGPU;

    const backend = await mod.createConstellationWebGPU({
      canvas,
      count,
      isDisposed: () => disposed || gpuDead,
      onMaxDimClamp: (maxDim) => {
        gpuMaxTexDim = maxDim;
        resize();
      },
      onDeviceLost: (reason) => {
        if (renderReady && !gpuDead) {
          fallbackToCanvas2D(reason);
        }
      },
    });

    if (disposed || gpuDead || !backend) {
      backend?.dispose();
      return false;
    }

    gpuBackend = backend;
    gpuMaxTexDim = backend.getMaxTextureDimension();
    render = (t) => {
      if (gpuDead || !gpuBackend) return;
      gpuFrameState.timeSec = t / 1000;
      gpuFrameState.dpr = dpr;
      gpuFrameState.linkR2 = linkR2;
      gpuFrameState.burstRadiusPx = BLAST_RADIUS * dpr;
      gpuFrameState.domeCx = domeCx;
      gpuFrameState.domeCy = domeCy;
      gpuFrameState.domeRadius = domeRadius;
      gpuFrameState.nodes = nodes;
      gpuFrameState.colors = palette.colors;
      gpuFrameState.primaryRgb = palette.primary;
      gpuFrameState.secondaryRgb = palette.secondary;
      gpuFrameState.coreRgb = palette.core;
      try {
        gpuBackend.render(gpuFrameState);
      } catch (e) {
        logError('Constellation', 'WebGPU render failed', e);
        fallbackToCanvas2D('render exception');
      }
    };
    stopRender = () => disposeGpuBackend();
    renderReady = true;
    return true;
  }

  // ------------------------------------------------------------------------
  // Frame loop & lifecycle observers
  // ------------------------------------------------------------------------
  function frame(t: number): void {
    if (!running || disposed) return;
    if (document.hidden || contextLost || overlayOpen || reduced || userDisabled || !isVisibleOnScreen) {
      pauseLoop();
      return;
    }
    raf = requestAnimationFrame(frame);
    if (last === 0) {
      last = t;
    } else {
      if (t - last < paceThreshold) return;
      last = Math.max(last + targetInterval, t - targetInterval);
    }
    step(t);
    render(t);
  }

  function onPointerDown(e: PointerEvent): void {
    if (reduced || overlayOpen || disposed || !renderReady || document.hidden || contextLost) return;
    if (!(e.target instanceof Element)) return;
    if (e.target.closest('button, a, input, select, .modal-content, .studio-card, nav')) return;
    triggerPulse(e.clientX, e.clientY, 'ambient');
  }

  function onActionPulse(e: Event): void {
    if (!(e instanceof CustomEvent)) return;
    const detail = e.detail as AcousticPulseDetail | null | undefined;
    if (!detail || !Number.isFinite(detail.x) || !Number.isFinite(detail.y)) return;
    triggerPulse(detail.x, detail.y, 'action');
  }

  function onPtrMove(e: PointerEvent): void {
    if (e.pointerType === 'touch') return;
    if (reduced || overlayOpen || disposed || document.hidden) return;
    ptrX = e.clientX * dpr;
    ptrY = e.clientY * dpr;
    ptrInside = true;
    ptrLastMove = performance.now();
  }

  function onPtrLeave(): void {
    ptrInside = false;
  }

  function onVisibility(): void {
    if (document.hidden) pauseLoop();
    else maybeStartLoop();
  }

  function onReducedChange(e: MediaQueryListEvent): void {
    if (disposed) return;
    reduced = e.matches;
    if (reduced) {
      ptrPresence = 0;
      ptrInside = false;
      pauseLoop();
      renderStaticFrame();
    } else {
      maybeStartLoop();
    }
  }

  function onUxChange(e: Event): void {
    const snap = (e as CustomEvent<UxStateSnapshot>).detail ?? getUxSnapshot();
    palette = resolveConstellationPalette(snap.tone, snap.isLight);
    rebuildCanvas2DStyles?.();
    if (reduced && renderReady && !contextLost && !userDisabled) {
      renderStaticFrame();
    }
  }

  const overlayObserver = new MutationObserver(() => {
    const nextOverlay = document.body.classList.contains('overlay-open');
    const nextDisabled = document.body.classList.contains('constellation-disabled');

    if (nextDisabled !== userDisabled) {
      userDisabled = nextDisabled;
      canvas.hidden = userDisabled;
      if (userDisabled) {
        pauseLoop();
      } else if (reduced) {
        renderStaticFrame();
      } else {
        maybeStartLoop();
      }
    }

    if (nextOverlay !== overlayOpen) {
      overlayOpen = nextOverlay;
      if (overlayOpen) {
        ptrPresence = 0;
        ptrInside = false;
        pauseLoop();
      } else {
        maybeStartLoop();
      }
    }
  });
  overlayObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  canvas.hidden = userDisabled;

  let intersectionObserver: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    intersectionObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisibleOnScreen = entry.isIntersecting;
      if (!isVisibleOnScreen) pauseLoop();
      else maybeStartLoop();
    });
    intersectionObserver.observe(canvas);
  }

  activePulseTrigger = triggerPulse;
  resize();
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('abras:pulse', onActionPulse);
  window.addEventListener('abras:ux-change', onUxChange);
  document.addEventListener('pointerdown', onPointerDown, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  reducedMql.addEventListener('change', onReducedChange);

  if (!coarse) {
    document.addEventListener('pointermove', onPtrMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPtrLeave);
    window.addEventListener('blur', onPtrLeave);
  }

  if (coarse) {
    if (initCanvas2D()) {
      if (reduced) renderStaticFrame();
      else maybeStartLoop();
    }
  } else {
    void (async () => {
      let ok = false;
      try {
        ok = await initDesktopWebGPU();
      } catch (e) {
        logError('Constellation', 'WebGPU init threw', e);
        disposeGpuBackend();
      }
      if (disposed || gpuDead) return;
      if (!ok) {
        if (recoverCanvasIfNeeded()) resize();
        if (!initCanvas2D()) return;
      }
      if (reduced) {
        renderStaticFrame();
        return;
      }
      maybeStartLoop();
    })();
  }

  return () => {
    disposed = true;
    renderReady = false;
    if (activePulseTrigger === triggerPulse) activePulseTrigger = null;
    pauseLoop();
    overlayObserver.disconnect();
    intersectionObserver?.disconnect();
    detachContextListeners();
    window.removeEventListener('resize', resize);
    window.removeEventListener('abras:pulse', onActionPulse);
    window.removeEventListener('abras:ux-change', onUxChange);
    document.removeEventListener('pointerdown', onPointerDown);
    document.removeEventListener('visibilitychange', onVisibility);
    reducedMql.removeEventListener('change', onReducedChange);
    if (!coarse) {
      document.removeEventListener('pointermove', onPtrMove);
      document.documentElement.removeEventListener('pointerleave', onPtrLeave);
      window.removeEventListener('blur', onPtrLeave);
    }
    stopRender?.();
    disposeGpuBackend();
  };
}
