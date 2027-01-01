import type { HeroRoomSpec } from './hero-dome';

const fileNames: Partial<Record<HeroRoomSpec['id'], string>> = {
  'studio-live': 'studio', 'theater-stage': 'theater', 'lecture-theatre': 'lecture',
  'boston-symphony': 'boston', stadtcasino: 'basel',
};

interface Group { id: number; first: number; count: number }

// Desktop studio_mesh.rs format: group header, signed millimetres, indexed RGB triangles.
function decode(bytes: ArrayBuffer, room: HeroRoomSpec) {
  const view = new DataView(bytes);
  const groups: Group[] = [];
  const vertices = new Float32Array(bytes.byteLength * 2);
  const { lengthM: l, widthM: w, heightM: h } = room;
  const scale = 2.28 / Math.max(l, w, h);
  const offset = room.id === 'control-room' ? 0.5 : 0;
  let p = 0, out = 0;
  while (p < bytes.byteLength) {
    const id = view.getUint8(p);
    const points = view.getUint16(p + 1, true);
    const faces = view.getUint16(p + 3, true);
    const start = p + 5;
    p = start + points * 6;
    if (p + faces * 9 > bytes.byteLength) throw Error('Incomplete room mesh');
    // Omit cabinet templates. Live speaker markers follow the selected array.
    if (id > 17) {
      p += faces * 9;
      continue;
    }
    groups.push({ id, first: out / 6, count: faces * 3 });
    for (let f = 0; f < faces; f++, p += 9) {
      for (let j = 0; j < 3; j++) {
        const index = view.getUint16(p + j * 2, true);
        if (index >= points) throw Error('Invalid room vertex');
        const v = start + index * 6;
        vertices[out++] = (w * offset - view.getInt16(v + 2, true) / 1000) * scale;
        vertices[out++] = (view.getInt16(v + 4, true) / 1000 - h / 2) * scale;
        vertices[out++] = (view.getInt16(v, true) / 1000 - l * offset) * scale;
        for (let c = 6; c < 9; c++) vertices[out++] = view.getUint8(p + c) / 255;
      }
    }
  }
  if (!out) throw Error('Empty room mesh');
  return { groups, vertices: vertices.subarray(0, out) };
}

export function createRoomMesh(redraw: () => void) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'low-power' });
  if (!gl) return null;
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!program || !buffer) return null;

  function attach(type: number, source: string) {
    const shader = gl!.createShader(type);
    if (!shader) return;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    gl!.attachShader(program!, shader);
    gl!.deleteShader(shader);
  }
  // Match project3D, including its perspective divide, so speaker labels stay registered.
  attach(gl.VERTEX_SHADER, `
    attribute vec3 position, color;
    uniform vec4 rotation, viewport;
    varying vec3 rgb;
    void main() {
      vec2 xz = mat2(rotation.x, -rotation.y, rotation.y, rotation.x) * position.xz;
      vec2 yz = mat2(rotation.z, rotation.w, -rotation.w, rotation.z) * vec2(position.y, xz.y);
      float w = 1.0 - yz.y * (0.72 / 3.05);
      gl_Position = vec4(vec2(-xz.x, yz.x) * viewport.xy + viewport.zw * w, -yz.y * 0.3, w);
      rgb = color;
    }`);
  attach(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 rgb;
    void main() { gl_FragColor = vec4(rgb, 1.0); }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enable(gl.DEPTH_TEST);
  for (const [name, offset] of [['position', 0], ['color', 12]] as const) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 24, offset);
  }
  const rotation = gl.getUniformLocation(program, 'rotation');
  const viewport = gl.getUniformLocation(program, 'viewport');
  let groups: Group[] = [];
  let request: AbortController | undefined;

  return {
    async select(room: HeroRoomSpec) {
      request?.abort();
      groups = [];
      if (room.freeField) return;
      request = new AbortController();
      const { signal } = request;
      const file = fileNames[room.id] ?? room.id;
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'rooms/' + file + '.bin', { signal });
        if (!response.ok) throw Error(String(response.status));
        const bytes = await response.arrayBuffer();
        if (signal.aborted) return;
        const mesh = decode(bytes, room);
        gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
        groups = mesh.groups;
        redraw();
      } catch (error) {
        if (!signal.aborted) console.warn('Using wireframe for ' + file, error);
      }
    },
    draw(ctx: CanvasRenderingContext2D, width: number, height: number, scale: number,
         cx: number, cy: number, yaw: number, pitch: number) {
      if (!groups.length || gl.isContextLost()) return false;
      if (canvas.width !== ctx.canvas.width || canvas.height !== ctx.canvas.height) {
        canvas.width = ctx.canvas.width;
        canvas.height = ctx.canvas.height;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      const c = Math.cos(yaw), s = Math.sin(yaw);
      gl.uniform4f(rotation, c, s, Math.cos(pitch), Math.sin(pitch));
      gl.uniform4f(viewport, 2 * scale / width, 2 * scale / height, 2 * cx / width - 1, 1 - 2 * cy / height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      // Cut away the camera-facing walls, their furnishings, and the roof.
      const hidden = [c > 0 ? 2 : 5, s > 0 ? 3 : 4, 6, c > 0 ? 17 : 15, s > 0 ? 13 : 14, 16];
      for (const { id, first, count } of groups) {
        if (!hidden.includes(id)) gl.drawArrays(gl.TRIANGLES, first, count);
      }
      ctx.drawImage(canvas, 0, 0, width, height);
      return true;
    },
    dispose() {
      request?.abort();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
