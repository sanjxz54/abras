/**
 * Interactive Hero 3D Spatial Constellation widget (Room Acoustics + Speaker Array).
 *
 * Renders a drag-orbitable 3D perspective acoustic scene combining:
 *  - 15 scenes (Anechoic free-field geodesic dome + 14 accurately
 *    proportioned [L x W x H] Blender interiors from ITU-R BS.1116
 *    Control Room through Musikverein and Carnegie Hall)
 *  - Bit-exact W1 per-room speaker placement ('room-spec', default, synced directly
 *    from compiled Rust `resolve_speakers` + `GridPlan::resolve`) vs. opt-out
 *    uniform geodesic sphere ('static-sphere'), plus exact W1 dynamic FDTD solver
 *    grid spacings (`preview`, `standard`, `production`, `ultra`)
 *  - 6 speaker array presets (2.0, 5.1, 7.1.4, 9.1.6, 22.2, Order-7 Ambisonics)
 *
 * Features depth-sorted 3D projection, W1B architectural room accents (sightline-
 * clear BS.1116 console/outboard racks/RFZ cloud, SMPTE screen baffle/seating
 * risers/trusses, and 6 concert halls' proscenium/balconies/canopy), dynamic FDTD
 * grid ticks, 2D label collision avoidance, theme/tone-aware palette sync, and
 * auto-pause when offscreen, hidden, overlaid, or when prefers-reduced-motion
 * is active.
 */
import { createRoomMesh } from './room-mesh';
import { getUxSnapshot, type ColorTone } from './ux-settings';
import { t } from './i18n';
import {
  W1_ROOM_PLACEMENTS,
  type FdtdGridTier,
  type W1GridSpacingSpec,
  type W1HeroRoomId,
  type W1LayoutId,
  type W1RoomArchetype,
  type W1SpeakerPlacement,
} from './room-placements';

export type { FdtdGridTier, W1GridSpacingSpec, W1RoomArchetype };

export type HeroPresetId = '2.0' | '5.1' | '7.1.4' | '9.1.6' | '22.2' | '7oa';

export type HeroPlacementMode = 'room-spec' | 'static-sphere';

export type HeroRoomId = W1HeroRoomId;

export type HeroRoomGroup = 'studio' | 'hall';

type SpeakerLayer = 'bed' | 'height' | 'bottom' | 'lfe' | 'hoa';

interface SpeakerNode3D {
  label: string;
  azDeg: number;
  elDeg: number;
  layer: SpeakerLayer;
  x: number;
  y: number;
  z: number;
}

export interface HeroRoomSpec {
  id: HeroRoomId;
  group: HeroRoomGroup;
  archetype: W1RoomArchetype;
  name: string;
  freeField: boolean;
  lengthM: number;
  widthM: number;
  heightM: number;
  volumeM3: number;
  rt60Sec: number;
  dimsText: string;
  listenerM: readonly [number, number, number];
  gridSpacingsM: Readonly<Record<FdtdGridTier, W1GridSpacingSpec>> | null;
  standardTag?: string;
  note: string;
}

export interface HeroPresetSpec {
  id: HeroPresetId;
  buttonLabel: string;
  fullName: string;
  channels: number;
  specBadge: string;
  layerSummary: string;
  routingNote: string;
  nodes: readonly SpeakerNode3D[];
}

function makeRoomSpec(
  id: HeroRoomId,
  group: HeroRoomGroup,
  name: string,
  rt60Sec: number,
  note: string,
  standardTag?: string,
): HeroRoomSpec {
  const w1 = W1_ROOM_PLACEMENTS[id];
  const dims = w1.dimsM;
  if (!dims) {
    return {
      id,
      group,
      archetype: w1.archetype,
      name,
      freeField: true,
      lengthM: 0,
      widthM: 0,
      heightM: 0,
      volumeM3: 0,
      rt60Sec,
      dimsText: 'Free-field',
      listenerM: w1.listenerM,
      gridSpacingsM: null,
      standardTag,
      note,
    };
  }
  const [lengthM, widthM, heightM] = dims;
  const fmt = (v: number): string => (Number.isInteger(v * 10) ? v.toFixed(1) : v.toFixed(2));
  return {
    id,
    group,
    archetype: w1.archetype,
    name,
    freeField: false,
    lengthM,
    widthM,
    heightM,
    volumeM3: Math.round(lengthM * widthM * heightM),
    rt60Sec,
    dimsText: `${fmt(lengthM)} × ${fmt(widthM)} × ${fmt(heightM)} m`,
    listenerM: w1.listenerM,
    gridSpacingsM: w1.gridSpacingsM,
    standardTag,
    note,
  };
}

export const HERO_ROOMS: readonly HeroRoomSpec[] = [
  makeRoomSpec(
    'anechoic',
    'studio',
    'Anechoic',
    0,
    'Open free-field geodesic reference with zero wall reflections.',
  ),
  makeRoomSpec(
    'control-room',
    'studio',
    'Control Room',
    0.28,
    'ITU-R BS.1116 nearfield mastering control room with sightline-clear outboard racks and overhead RFZ acoustic cloud.',
    'ITU-R BS.1116',
  ),
  makeRoomSpec(
    'studio-live',
    'studio',
    'Studio Live Room',
    0.45,
    'Controlled acoustic studio live room with tight early reflections and physical wall clearances.',
  ),
  makeRoomSpec(
    'theater-stage',
    'studio',
    'Theater Stage',
    0.62,
    'Reference theater mixing stage with SMPTE screen baffle, tiered seating risers, and clear dialogue presence.',
    'SMPTE ST 202',
  ),
  makeRoomSpec(
    'lecture-theatre',
    'studio',
    'Lecture Theatre',
    0.80,
    'Acoustic lecture hall with raked seating risers tuned for clear articulation and even diffusion.',
  ),
  makeRoomSpec(
    'cinema',
    'studio',
    'Cinema',
    0.50,
    'SMPTE ST 202 cinema dubbing stage with perforated screen baffle, seating risers, side surround rails, and overhead trusses.',
    'SMPTE ST 202',
  ),
  makeRoomSpec(
    'wigmore',
    'hall',
    'Wigmore Hall',
    1.50,
    'Intimate London chamber hall with apse stage geometry, crisp definition, and warm late decay.',
  ),
  makeRoomSpec(
    'stadtcasino',
    'hall',
    'Stadtcasino Basel',
    1.70,
    'Classic Basel Musiksaal shoebox hall with enveloping lateral reflections and balanced stage canopy.',
  ),
  makeRoomSpec(
    'boston-symphony',
    'hall',
    'Boston Symphony Hall',
    1.85,
    'Reference symphonic shoebox hall with coffered ceiling diffusion, side balconies, and smooth tail.',
  ),
  makeRoomSpec(
    'carnegie',
    'hall',
    'Carnegie Hall',
    1.75,
    'Isaac Stern Auditorium — large-volume concert hall with multi-tier galleries, expansive width, and warm low end.',
  ),
  makeRoomSpec(
    'concertgebouw',
    'hall',
    'Concertgebouw',
    2.05,
    'Wide Amsterdam Grote Zaal orchestral hall renowned for lush, enveloping reverberant bloom.',
  ),
  makeRoomSpec(
    'musikverein',
    'hall',
    'Musikverein',
    2.00,
    'Vienna Grosser Saal — narrow golden shoebox proportions with gilded side galleries and strong early lateral energy.',
  ),
  makeRoomSpec('scoring-stage', 'studio', 'Scoring Stage', 1.2, 'Orchestral recording stage.'),
  makeRoomSpec('stone-church', 'hall', 'Stone Church', 4, 'Long reflections from stone walls.'),
  makeRoomSpec('chamber-hall', 'hall', 'Chamber Hall', 1.6, 'A recital space for small ensembles.'),
];

function sphNode(label: string, azDeg: number, elDeg: number, layer: SpeakerLayer): SpeakerNode3D {
  const az = (azDeg * Math.PI) / 180;
  const el = (elDeg * Math.PI) / 180;
  const cosEl = Math.cos(el);
  return {
    label,
    azDeg,
    elDeg,
    layer,
    // +Z = front (0 deg), +X = right (-az), +Y = up (+el)
    x: -Math.sin(az) * cosEl,
    y: Math.sin(el),
    z: Math.cos(az) * cosEl,
  };
}

function build20(): SpeakerNode3D[] {
  return [sphNode('L', 30, 0, 'bed'), sphNode('R', -30, 0, 'bed')];
}

function build51(): SpeakerNode3D[] {
  return [
    sphNode('L', 30, 0, 'bed'),
    sphNode('R', -30, 0, 'bed'),
    sphNode('C', 0, 0, 'bed'),
    sphNode('Ls', 110, 0, 'bed'),
    sphNode('Rs', -110, 0, 'bed'),
    sphNode('LFE', -16, -18, 'lfe'),
  ];
}

function build714(): SpeakerNode3D[] {
  return [
    sphNode('L', 30, 0, 'bed'),
    sphNode('R', -30, 0, 'bed'),
    sphNode('C', 0, 0, 'bed'),
    sphNode('Ls', 90, 0, 'bed'),
    sphNode('Rs', -90, 0, 'bed'),
    sphNode('Lb', 135, 0, 'bed'),
    sphNode('Rb', -135, 0, 'bed'),
    sphNode('TFL', 45, 36, 'height'),
    sphNode('TFR', -45, 36, 'height'),
    sphNode('TBL', 135, 36, 'height'),
    sphNode('TBR', -135, 36, 'height'),
    sphNode('LFE', -15, -18, 'lfe'),
  ];
}

function build916(): SpeakerNode3D[] {
  return [
    sphNode('L', 30, 0, 'bed'),
    sphNode('R', -30, 0, 'bed'),
    sphNode('C', 0, 0, 'bed'),
    sphNode('Lw', 60, 0, 'bed'),
    sphNode('Rw', -60, 0, 'bed'),
    sphNode('Ls', 95, 0, 'bed'),
    sphNode('Rs', -95, 0, 'bed'),
    sphNode('Lb', 135, 0, 'bed'),
    sphNode('Rb', -135, 0, 'bed'),
    sphNode('TFL', 40, 35, 'height'),
    sphNode('TFR', -40, 35, 'height'),
    sphNode('TML', 90, 45, 'height'),
    sphNode('TMR', -90, 45, 'height'),
    sphNode('TBL', 135, 35, 'height'),
    sphNode('TBR', -135, 35, 'height'),
    sphNode('LFE', -14, -18, 'lfe'),
  ];
}

function build222(): SpeakerNode3D[] {
  return [
    sphNode('M+000', 0, 0, 'bed'),
    sphNode('M+030', 30, 0, 'bed'),
    sphNode('M-030', -30, 0, 'bed'),
    sphNode('M+060', 60, 0, 'bed'),
    sphNode('M-060', -60, 0, 'bed'),
    sphNode('M+090', 90, 0, 'bed'),
    sphNode('M-090', -90, 0, 'bed'),
    sphNode('M+135', 135, 0, 'bed'),
    sphNode('M-135', -135, 0, 'bed'),
    sphNode('M+180', 180, 0, 'bed'),
    sphNode('U+000', 0, 36, 'height'),
    sphNode('U+045', 45, 36, 'height'),
    sphNode('U-045', -45, 36, 'height'),
    sphNode('U+090', 90, 36, 'height'),
    sphNode('U-090', -90, 36, 'height'),
    sphNode('U+135', 135, 36, 'height'),
    sphNode('U-135', -135, 36, 'height'),
    sphNode('U+180', 180, 36, 'height'),
    sphNode('TpC', 0, 90, 'height'),
    sphNode('B+000', 0, -24, 'bottom'),
    sphNode('B+045', 45, -24, 'bottom'),
    sphNode('B-045', -45, -24, 'bottom'),
    sphNode('LFE1', 28, -28, 'lfe'),
    sphNode('LFE2', -28, -28, 'lfe'),
  ];
}

function build7OA(): SpeakerNode3D[] {
  const nodes: SpeakerNode3D[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const total = 64;
  for (let i = 0; i < total; i += 1) {
    const y = 1 - ((i + 0.5) / total) * 2;
    const elDeg = (Math.asin(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
    const azDeg = (((i * goldenAngle) % (Math.PI * 2)) * 180) / Math.PI - 180;
    const layer: SpeakerLayer =
      elDeg > 24 ? 'height' : elDeg < -24 ? 'bottom' : i % 3 === 0 ? 'hoa' : 'bed';
    nodes.push(sphNode(`ACN ${i}`, Math.round(azDeg), Math.round(elDeg), layer));
  }
  return nodes;
}

export const HERO_PRESETS: readonly HeroPresetSpec[] = [
  {
    id: '2.0',
    buttonLabel: '2.0',
    fullName: '2.0 Stereo Reference',
    channels: 2,
    specBadge: 'ITU STEREO · 2 CH',
    layerSummary: '2 Bed (±30°)',
    routingNote: 'Classic equilateral stereo nearfield triangle inside your chosen acoustic space.',
    nodes: build20(),
  },
  {
    id: '5.1',
    buttonLabel: '5.1',
    fullName: '5.1 Surround (BS.775)',
    channels: 6,
    specBadge: 'BS.775 · 6 CH',
    layerSummary: '5 Bed · 1 LFE',
    routingNote: 'Broadcast and cinema 5.1 surround ring with dedicated LFE management.',
    nodes: build51(),
  },
  {
    id: '7.1.4',
    buttonLabel: '7.1.4',
    fullName: '7.1.4 Immersive Studio',
    channels: 12,
    specBadge: 'BS.2051 J · 12 CH',
    layerSummary: '7 Bed · 4 Height · 1 LFE',
    routingNote: 'Reference nearfield & mastering room layout with exact fold-down lock.',
    nodes: build714(),
  },
  {
    id: '9.1.6',
    buttonLabel: '9.1.6',
    fullName: '9.1.6 Flagship Canopy',
    channels: 16,
    specBadge: 'WIDE CANOPY · 16 CH',
    layerSummary: '9 Bed · 6 Height · 1 LFE',
    routingNote: 'Wide front stage (Lw/Rw) plus 6 overhead speakers for pinpoint elevation imaging.',
    nodes: build916(),
  },
  {
    id: '22.2',
    buttonLabel: '22.2',
    fullName: '22.2 Broadcast 3-Layer',
    channels: 24,
    specBadge: 'BS.2051 H · 24 CH',
    layerSummary: '10 Bed · 9 Height · 3 Bottom · 2 LFE',
    routingNote: 'Full three-tier dome with zenith top-center and lower front triad.',
    nodes: build222(),
  },
  {
    id: '7oa',
    buttonLabel: 'Order-7 Ambisonics',
    fullName: '7OA AmbiX Spatial Bus',
    channels: 64,
    specBadge: 'ACN/SN3D · 64 CH',
    layerSummary: '64 Spherical Harmonic Channels (Order 7)',
    routingNote: 'Full 64-channel scene-based soundfield with continuous 6-DoF head rotation.',
    nodes: build7OA(),
  },
];

interface DomeThemePalette {
  layers: Record<SpeakerLayer, string>;
  accentRgba: (a: number) => string;
  secondaryRgba: (a: number) => string;
  amberRgba: (a: number) => string;
  wireRgba: (a: number) => string;
  floorRgba: (a: number) => string;
  nodeOutline: string;
  headFill: string;
  headStroke: string;
  labelInk: string;
  pillBg: string;
  pillText: string;
}

function getDomePalette(tone: ColorTone, isLight: boolean): DomeThemePalette {
  if (isLight) {
    return {
      layers: {
        bed: '#2b4c7e',
        height: '#4f4a88',
        bottom: '#8a5718',
        lfe: '#8a5718',
        hoa: '#3b5374',
      },
      accentRgba: (a) => `rgba(43, 76, 126, ${a})`,
      secondaryRgba: (a) => `rgba(79, 74, 136, ${a})`,
      amberRgba: (a) => `rgba(138, 87, 24, ${a})`,
      wireRgba: (a) => `rgba(66, 76, 94, ${a})`,
      floorRgba: (a) => `rgba(43, 76, 126, ${a})`,
      nodeOutline: '#fefcf4',
      headFill: '#ede7d8',
      headStroke: '#252622',
      labelInk: '#202624',
      pillBg: 'rgba(254, 252, 244, 0.92)',
      pillText: '#2b4c7e',
    };
  }
  if (tone === 'vivid') {
    return {
      layers: {
        bed: '#58a6ff',
        height: '#9d8df8',
        bottom: '#f59e0b',
        lfe: '#f59e0b',
        hoa: '#818cf8',
      },
      accentRgba: (a) => `rgba(88, 166, 255, ${a})`,
      secondaryRgba: (a) => `rgba(157, 141, 248, ${a})`,
      amberRgba: (a) => `rgba(245, 158, 11, ${a})`,
      wireRgba: (a) => `rgba(116, 142, 178, ${a})`,
      floorRgba: (a) => `rgba(88, 166, 255, ${a})`,
      nodeOutline: '#04060a',
      headFill: '#0b121c',
      headStroke: '#eef4f7',
      labelInk: '#e6eff7',
      pillBg: 'rgba(4, 6, 10, 0.88)',
      pillText: '#58a6ff',
    };
  }
  if (tone === 'balanced') {
    return {
      layers: {
        bed: '#72a8ee',
        height: '#9f95e6',
        bottom: '#dc9f42',
        lfe: '#dc9f42',
        hoa: '#8aa6da',
      },
      accentRgba: (a) => `rgba(114, 168, 238, ${a})`,
      secondaryRgba: (a) => `rgba(159, 149, 230, ${a})`,
      amberRgba: (a) => `rgba(220, 159, 66, ${a})`,
      wireRgba: (a) => `rgba(112, 132, 160, ${a})`,
      floorRgba: (a) => `rgba(114, 168, 238, ${a})`,
      nodeOutline: '#04060a',
      headFill: '#0c1218',
      headStroke: '#e6eff5',
      labelInk: '#dce8f0',
      pillBg: 'rgba(4, 6, 10, 0.88)',
      pillText: '#72a8ee',
    };
  }
  // Muted default studio workbench palette (soft slate-azure + periwinkle + champagne brass + indigo)
  return {
    layers: {
      bed: '#7fa6dc',
      height: '#9b97d8',
      bottom: '#c99d57',
      lfe: '#c99d57',
      hoa: '#7e89d6',
    },
    accentRgba: (a) => `rgba(127, 166, 220, ${a})`,
    secondaryRgba: (a) => `rgba(155, 151, 216, ${a})`,
    amberRgba: (a) => `rgba(201, 157, 87, ${a})`,
    wireRgba: (a) => `rgba(108, 126, 152, ${a})`,
    floorRgba: (a) => `rgba(127, 166, 220, ${a})`,
    nodeOutline: '#030508',
    headFill: '#0b1016',
    headStroke: '#dde7ee',
    labelInk: '#d2dfe8',
    pillBg: 'rgba(4, 6, 10, 0.88)',
    pillText: '#9bbbe6',
  };
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface PlacedSpeaker {
  node: SpeakerNode3D;
  pos: Vec3;
  anchor?: Vec3;
}

interface ProjectedPoint {
  node: SpeakerNode3D;
  sx: number;
  sy: number;
  depth: number;
  scale: number;
  anchorSx?: number;
  anchorSy?: number;
}

interface LabelBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function overlapsAny(box: LabelBox, placed: readonly LabelBox[]): boolean {
  for (const b of placed) {
    if (box.x0 < b.x1 && box.x1 > b.x0 && box.y0 < b.y1 && box.y1 > b.y0) {
      return true;
    }
  }
  return false;
}

/**
 * Return the exact W1 FDTD grid spacing specification (`dxM` and `[Nx, Ny, Nz]`)
 * for a given room and quality tier (`preview`, `standard`, `production`, `ultra`).
 */
export function getRoomGridSpec(
  room: HeroRoomSpec,
  tier: FdtdGridTier = 'standard',
): W1GridSpacingSpec | null {
  if (room.freeField || !room.gridSpacingsM) return null;
  return room.gridSpacingsM[tier];
}

/**
 * Return the exact W1 FDTD voxel spacing in centimeters for a room and grid tier:
 *  - Anechoic free-field: 0 cm
 *  - Preview:    11.50 cm  (dx_m = 0.114951 m)
 *  - Standard:    7.18 cm  (dx_m = 0.071845 m)
 *  - Production:  4.93 cm  (dx_m = 0.049265 m)
 *  - Ultra:       3.83 cm  (dx_m = 0.038317 m)
 */
export function computeDynamicGridResCm(
  room: HeroRoomSpec,
  tier: FdtdGridTier = 'standard',
): number {
  const spec = getRoomGridSpec(room, tier);
  if (!spec) return 0;
  return Math.round(spec.dxM * 10000) / 100;
}

interface RoomGeometryMetrics {
  room: HeroRoomSpec;
  hx: number;
  hy: number;
  hz: number;
  archetype: W1RoomArchetype;
  listenerX: number;
  listenerY: number;
  listenerZ: number;
  // Studio clearances
  studioRx: number;
  studioZFront: number;
  studioZRear: number;
  studioYCeil: number;
  studioYFloor: number;
  // Cinema rails
  cinemaZScreen: number;
  cinemaYScreen: number;
  cinemaYSurround: number;
  cinemaYTruss: number;
  // Concert hall architecture
  hallYStage: number;
  hallZStageFront: number;
  hallYBalcony: number;
  hallYRearGallery: number;
  hallYCanopy: number;
}

/**
 * Convert W1 normalized room coordinates `[nx, ny, nz]` in `[0, 1]^3`
 * (`+x front, +y left, +z up`) into hero-dome 3D box coordinates
 * (`+Z front, +X right, +Y up`, bounds `[-hx..hx] x [-hy..hy] x [-hz..hz]`).
 */
function w1NormToScene(
  norm: readonly [number, number, number],
  hx: number,
  hy: number,
  hz: number,
): Vec3 {
  return {
    x: (1 - norm[1] * 2) * hx,
    y: (norm[2] * 2 - 1) * hy,
    z: (norm[0] * 2 - 1) * hz,
  };
}

function resolveW1Speaker(
  roomId: HeroRoomId,
  presetId: HeroPresetId,
  label: string,
): W1SpeakerPlacement | null {
  const roomData = W1_ROOM_PLACEMENTS[roomId];
  if (!roomData) return null;

  let layoutId: W1LayoutId;
  let w1Ch: string | undefined;

  if (presetId === '2.0') {
    layoutId = '5.1';
    w1Ch = label === 'L' ? 'FL' : label === 'R' ? 'FR' : undefined;
  } else if (presetId === '5.1') {
    layoutId = '5.1';
    const map51: Record<string, string> = {
      L: 'FL',
      R: 'FR',
      C: 'FC',
      Ls: 'BL',
      Rs: 'BR',
      LFE: 'LFE',
    };
    w1Ch = map51[label];
  } else if (presetId === '7.1.4') {
    layoutId = '7.1.4';
    const map714: Record<string, string> = {
      L: 'FL',
      R: 'FR',
      C: 'FC',
      Ls: 'SL',
      Rs: 'SR',
      Lb: 'BL',
      Rb: 'BR',
      TFL: 'TFL',
      TFR: 'TFR',
      TBL: 'TBL',
      TBR: 'TBR',
      LFE: 'LFE',
    };
    w1Ch = map714[label];
  } else if (presetId === '9.1.6') {
    layoutId = '9.1.6';
    const map916: Record<string, string> = {
      L: 'FL',
      R: 'FR',
      C: 'FC',
      Lw: 'FWL',
      Rw: 'FWR',
      Ls: 'SL',
      Rs: 'SR',
      Lb: 'BL',
      Rb: 'BR',
      TFL: 'TFL',
      TFR: 'TFR',
      TML: 'TSL',
      TMR: 'TSR',
      TBL: 'TBL',
      TBR: 'TBR',
      LFE: 'LFE',
    };
    w1Ch = map916[label];
  } else if (presetId === '22.2') {
    layoutId = '9.1.6';
    const map222: Record<string, string> = {
      'M+000': 'FC',
      'M+030': 'FL',
      'M-030': 'FR',
      'M+060': 'FWL',
      'M-060': 'FWR',
      'M+090': 'SL',
      'M-090': 'SR',
      'M+135': 'BL',
      'M-135': 'BR',
      'U+045': 'TFL',
      'U-045': 'TFR',
      'U+090': 'TSL',
      'U-090': 'TSR',
      'U+135': 'TBL',
      'U-135': 'TBR',
    };
    w1Ch = map222[label];
  } else {
    return null;
  }

  if (!w1Ch) return null;
  return roomData.layouts[layoutId][w1Ch] ?? null;
}

function computeMountAnchor(
  norm: readonly [number, number, number],
  pos: Vec3,
  node: SpeakerNode3D,
  m: RoomGeometryMetrics,
): Vec3 | undefined {
  const [nx, ny, nz] = norm;
  if (node.layer === 'lfe' || node.layer === 'bottom' || nz <= 0.16) {
    return { x: pos.x, y: -m.hy, z: pos.z };
  }
  if (node.layer === 'height' || nz >= 0.72) {
    return { x: pos.x, y: m.hy, z: pos.z };
  }
  if (nx >= 0.90) {
    return { x: pos.x, y: pos.y, z: m.hz };
  }
  if (nx <= 0.10) {
    return { x: pos.x, y: pos.y, z: -m.hz };
  }
  if (ny >= 0.88) {
    return { x: -m.hx, y: pos.y, z: pos.z };
  }
  if (ny <= 0.12) {
    return { x: m.hx, y: pos.y, z: pos.z };
  }
  if (m.archetype === 'concert_hall' && nx >= 0.65 && node.layer === 'bed') {
    return { x: pos.x, y: m.hallYStage, z: pos.z };
  }
  return undefined;
}

function computeRoomMetrics(
  room: HeroRoomSpec,
  presetId: HeroPresetId,
  placementMode: HeroPlacementMode,
): RoomGeometryMetrics {
  const maxDim = Math.max(room.lengthM, room.widthM, room.heightM);
  const hx = (room.widthM / maxDim) * 1.14;
  const hy = (room.heightM / maxDim) * 1.14;
  const hz = (room.lengthM / maxDim) * 1.14;
  const archetype = room.archetype;

  const w1 = W1_ROOM_PLACEMENTS[room.id];
  const dims = w1.dimsM ?? [room.lengthM, room.widthM, room.heightM];
  const lisNorm: readonly [number, number, number] = [
    w1.listenerM[0] / dims[0],
    w1.listenerM[1] / dims[1],
    w1.listenerM[2] / dims[2],
  ];
  const w1Lis = w1NormToScene(lisNorm, hx, hy, hz);

  const l7 = w1.layouts['7.1.4'];
  const flNorm = l7.FL?.normalized;
  const slNorm = l7.SL?.normalized;
  const blNorm = l7.BL?.normalized;
  const tflNorm = l7.TFL?.normalized;
  const lfeNorm = l7.LFE?.normalized;

  const studioRx = flNorm ? Math.max(hx * 0.48, Math.abs((1 - (slNorm ? slNorm[1] : flNorm[1]) * 2) * hx)) : hx * 0.78;
  const studioZFront = flNorm ? ((flNorm[0] * 2 - 1) * hz) : hz * 0.74;
  const studioZRear = blNorm ? ((blNorm[0] * 2 - 1) * hz) : -hz * 0.62;
  const studioYCeil = tflNorm ? ((tflNorm[2] * 2 - 1) * hy) : hy * 0.76;
  const studioYFloor = lfeNorm ? ((lfeNorm[2] * 2 - 1) * hy) : -hy * 0.80;

  const cinemaZScreen = flNorm ? ((flNorm[0] * 2 - 1) * hz) : hz * 0.90;
  const cinemaYScreen = flNorm ? ((flNorm[2] * 2 - 1) * hy) : -hy * 0.14;
  const cinemaYSurround = slNorm ? ((slNorm[2] * 2 - 1) * hy) : -hy * 0.18;
  const cinemaYTruss = tflNorm ? ((tflNorm[2] * 2 - 1) * hy) : hy * 0.72;

  const hallYStage = -hy + hy * 0.22;
  const hallZStageFront = flNorm ? Math.min(hz * 0.44, (flNorm[0] * 2 - 1) * hz - hz * 0.12) : hz * 0.36;
  const hallYBalcony = slNorm ? ((slNorm[2] * 2 - 1) * hy) : -hy * 0.44;
  const hallYRearGallery = blNorm ? ((blNorm[2] * 2 - 1) * hy) : -hy * 0.40;
  const hallYCanopy = tflNorm ? ((tflNorm[2] * 2 - 1) * hy) : hy * 0.08;

  let listenerX = 0;
  let listenerY = presetId === '7oa' ? 0 : -hy * 0.14;
  let listenerZ = -hz * 0.08;

  if (placementMode === 'room-spec') {
    listenerX = w1Lis.x;
    listenerY = w1Lis.y;
    listenerZ = w1Lis.z;
  }

  return {
    room,
    hx,
    hy,
    hz,
    archetype,
    listenerX,
    listenerY,
    listenerZ,
    studioRx,
    studioZFront,
    studioZRear,
    studioYCeil,
    studioYFloor,
    cinemaZScreen,
    cinemaYScreen,
    cinemaYSurround,
    cinemaYTruss,
    hallYStage,
    hallZStageFront,
    hallYBalcony,
    hallYRearGallery,
    hallYCanopy,
  };
}

function placeRoomSpecNode(
  node: SpeakerNode3D,
  presetId: HeroPresetId,
  m: RoomGeometryMetrics,
): PlacedSpeaker {
  if (presetId === '7oa') {
    // 64-channel Ambisonic virtual rig centered on the exact W1 listener inside room bounds
    const rX = (m.hx - Math.abs(m.listenerX)) * 0.78;
    const rY = Math.min(m.hy - m.listenerY, m.listenerY + m.hy) * 0.80;
    const rZ = Math.min(m.hz - m.listenerZ, m.listenerZ + m.hz) * 0.78;
    return {
      node,
      pos: {
        x: m.listenerX + node.x * rX,
        y: m.listenerY + node.y * rY,
        z: m.listenerZ + node.z * rZ,
      },
    };
  }

  // Exact W1 compiled Rust speaker placement for 2.0, 5.1, 7.1.4, 9.1.6, and shared 22.2 slots
  const w1Spk = resolveW1Speaker(m.room.id, presetId, node.label);
  if (w1Spk?.normalized) {
    const pos = w1NormToScene(w1Spk.normalized, m.hx, m.hy, m.hz);
    return {
      node: {
        ...node,
        azDeg: Math.round(w1Spk.azDeg * 10) / 10,
        elDeg: Math.round(w1Spk.elDeg * 10) / 10,
      },
      pos,
      anchor: computeMountAnchor(w1Spk.normalized, pos, node, m),
    };
  }

  // Remaining 22.2-only slots (M+180, U+000, U+180, TpC, B+000, B+045, B-045, LFE1, LFE2)
  // anchored directly to the room's exact W1 9.1.6 reference heights & envelope
  const l9 = W1_ROOM_PLACEMENTS[m.room.id].layouts['9.1.6'];
  const fcPos = l9.FC?.normalized ? w1NormToScene(l9.FC.normalized, m.hx, m.hy, m.hz) : { x: 0, y: m.listenerY, z: m.hz * 0.75 };
  const blPos = l9.BL?.normalized ? w1NormToScene(l9.BL.normalized, m.hx, m.hy, m.hz) : { x: -m.hx * 0.5, y: m.listenerY, z: -m.hz * 0.75 };
  const tflPos = l9.TFL?.normalized ? w1NormToScene(l9.TFL.normalized, m.hx, m.hy, m.hz) : { x: -m.hx * 0.5, y: m.hy * 0.7, z: m.hz * 0.45 };
  const tblPos = l9.TBL?.normalized ? w1NormToScene(l9.TBL.normalized, m.hx, m.hy, m.hz) : { x: -m.hx * 0.5, y: m.hy * 0.7, z: -m.hz * 0.55 };
  const lfePos = l9.LFE?.normalized ? w1NormToScene(l9.LFE.normalized, m.hx, m.hy, m.hz) : { x: m.hx * 0.28, y: -m.hy * 0.85, z: fcPos.z };

  if (node.label === 'M+180') {
    const pos = { x: 0, y: blPos.y, z: blPos.z };
    return { node, pos, anchor: m.archetype === 'cinema_stage' ? { x: 0, y: pos.y, z: -m.hz } : undefined };
  }
  if (node.label === 'U+000') {
    const pos = { x: 0, y: tflPos.y, z: tflPos.z };
    return { node, pos, anchor: { x: 0, y: m.hy, z: pos.z } };
  }
  if (node.label === 'U+180') {
    const pos = { x: 0, y: tblPos.y, z: tblPos.z };
    return { node, pos, anchor: { x: 0, y: m.hy, z: pos.z } };
  }
  if (node.label === 'TpC') {
    const pos = { x: m.listenerX, y: tflPos.y, z: m.listenerZ };
    return { node, pos, anchor: { x: pos.x, y: m.hy, z: pos.z } };
  }
  if (node.layer === 'lfe') {
    const sign = node.label === 'LFE1' ? -1 : 1;
    const x = sign * Math.max(Math.abs(lfePos.x), m.hx * 0.26);
    const pos = { x, y: lfePos.y, z: lfePos.z };
    return { node, pos, anchor: { x, y: -m.hy, z: pos.z } };
  }
  // Bottom front triad (B+000, B+045, B-045)
  const azRad = (node.azDeg * Math.PI) / 180;
  const bx = clamp(-Math.sin(azRad) * m.hx * 0.65, -m.hx * 0.62, m.hx * 0.62);
  const by = Math.max(-m.hy + m.hy * 0.14, lfePos.y + m.hy * 0.08);
  const pos = { x: bx, y: by, z: fcPos.z };
  return { node, pos, anchor: { x: bx, y: -m.hy, z: fcPos.z } };
}

export interface HeroSceneState {
  preset: HeroPresetSpec;
  room: HeroRoomSpec;
  placementMode: HeroPlacementMode;
  gridTier: FdtdGridTier;
  gridResCm: number;
  gridDims: readonly [number, number, number] | null;
}

export interface HeroDomeController {
  orbit(dx: number, dy: number): void;
  setAutoRotate(enabled: boolean): void;
  setPreset(id: HeroPresetId): void;
  setRoom(id: HeroRoomId): void;
  setPlacementMode(mode: HeroPlacementMode): void;
  setGridTier(tier: FdtdGridTier): void;
  getState(): HeroSceneState;
  redraw(): void;
  dispose(): void;
}

const ROOM_EDGES: readonly [number, number][] = [
  // Floor (0..3)
  [0, 1], [1, 2], [2, 3], [3, 0],
  // Ceiling (4..7)
  [4, 5], [5, 6], [6, 7], [7, 4],
  // Vertical pillars
  [0, 4], [1, 5], [2, 6], [3, 7],
];

export function startHeroDome(
  canvas: HTMLCanvasElement,
  onStateChange?: (state: HeroSceneState) => void,
  initial: { room?: HeroRoomId; labels?: boolean } = {},
): HeroDomeController {
  const labels = initial.labels ?? true;
  const firstRoom = HERO_ROOMS.find(r => r.id === (initial.room ?? 'control-room')) ?? HERO_ROOMS[1];
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallbackPreset = HERO_PRESETS.find((p) => p.id === '7.1.4') ?? HERO_PRESETS[0];
    const fallbackRoom = firstRoom;
    const fallbackGrid = getRoomGridSpec(fallbackRoom, 'standard');
    return {
      orbit: () => {},
      setAutoRotate: () => {},
      setPreset: () => {},
      setRoom: () => {},
      setPlacementMode: () => {},
      setGridTier: () => {},
      getState: () => ({
        preset: fallbackPreset,
        room: fallbackRoom,
        placementMode: 'room-spec',
        gridTier: 'standard',
        gridResCm: computeDynamicGridResCm(fallbackRoom, 'standard'),
        gridDims: fallbackGrid ? fallbackGrid.grid : null,
      }),
      redraw: () => {},
      dispose: () => {},
    };
  }

  const reducedMql = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedMql.matches;
  let activePreset: HeroPresetSpec =
    HERO_PRESETS.find((p) => p.id === '7.1.4') ?? HERO_PRESETS[0];
  let activeRoom = firstRoom;
  let activePlacementMode: HeroPlacementMode = 'room-spec';
  let activeGridTier: FdtdGridTier = 'standard';

  const currentState = (): HeroSceneState => {
    const gridSpec = getRoomGridSpec(activeRoom, activeGridTier);
    return {
      preset: activePreset,
      room: activeRoom,
      placementMode: activePlacementMode,
      gridTier: activeGridTier,
      gridResCm: computeDynamicGridResCm(activeRoom, activeGridTier),
      gridDims: gridSpec ? gridSpec.grid : null,
    };
  };

  let yaw = 2.55;
  let pitch = 0.52;
  let targetYaw = yaw;
  let targetPitch = pitch;
  let dragging = false;
  let dragX = 0;
  let dragY = 0;
  let pulsePhase = 1;
  let raf = 0;
  let running = false;
  let disposed = false;
  let isVisible = true;
  let overlayOpen = document.body.classList.contains('overlay-open');
  let lastT = 0;
  let width = 480;
  let height = 310;
  let dpr = 1;

  const project3D = (
    x: number,
    y: number,
    z: number,
    unitScale: number,
    cx: number,
    cy: number,
  ): { sx: number; sy: number; depth: number; scale: number } => {
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);
    const rx = x * cyaw + z * syaw;
    const rz1 = -x * syaw + z * cyaw;

    const cpitch = Math.cos(pitch);
    const spitch = Math.sin(pitch);
    const ry = y * cpitch - rz1 * spitch;
    const rz = y * spitch + rz1 * cpitch;

    const persp = 3.05 / (3.05 - rz * 0.72);
    return {
      sx: cx - rx * unitScale * persp,
      sy: cy - ry * unitScale * persp,
      depth: rz,
      scale: persp,
    };
  };

  const drawRingAt = (
    elDeg: number,
    centerY: number,
    centerZ: number,
    ringRadius: number,
    unitScale: number,
    cx: number,
    cy: number,
    stroke: string,
    lineWidth: number,
    dash?: number[],
  ): void => {
    const el = (elDeg * Math.PI) / 180;
    const cosEl = Math.cos(el);
    const sinEl = Math.sin(el);
    const steps = 60;
    ctx.save();
    ctx.beginPath();
    if (dash) ctx.setLineDash(dash);
    for (let i = 0; i <= steps; i += 1) {
      const a = (i / steps) * Math.PI * 2;
      const p = project3D(
        Math.sin(a) * cosEl * ringRadius,
        centerY + sinEl * ringRadius,
        centerZ + Math.cos(a) * cosEl * ringRadius,
        unitScale,
        cx,
        cy,
      );
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  };

  const drawMeridianAt = (
    azDeg: number,
    centerY: number,
    centerZ: number,
    ringRadius: number,
    unitScale: number,
    cx: number,
    cy: number,
    stroke: string,
    lineWidth = 1,
    dash?: number[],
  ): void => {
    const az = (azDeg * Math.PI) / 180;
    const sinAz = Math.sin(az);
    const cosAz = Math.cos(az);
    const steps = 48;
    ctx.save();
    ctx.beginPath();
    if (dash) ctx.setLineDash(dash);
    for (let i = 0; i <= steps; i += 1) {
      const phi = (i / steps) * Math.PI * 2;
      const x = Math.cos(phi) * sinAz * ringRadius;
      const y = centerY + Math.sin(phi) * ringRadius;
      const z = centerZ + Math.cos(phi) * cosAz * ringRadius;
      const p = project3D(x, y, z, unitScale, cx, cy);
      if (i === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  };

  const drawSegment3D = (
    a: Vec3,
    b: Vec3,
    unitScale: number,
    cx: number,
    cy: number,
    stroke: string,
    lineWidth: number,
    dash?: number[],
  ): void => {
    const p0 = project3D(a.x, a.y, a.z, unitScale, cx, cy);
    const p1 = project3D(b.x, b.y, b.z, unitScale, cx, cy);
    ctx.save();
    ctx.beginPath();
    if (dash) ctx.setLineDash(dash);
    ctx.moveTo(p0.sx, p0.sy);
    ctx.lineTo(p1.sx, p1.sy);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    ctx.restore();
  };

  const drawQuad3D = (
    pts: readonly [Vec3, Vec3, Vec3, Vec3],
    unitScale: number,
    cx: number,
    cy: number,
    fill?: string,
    stroke?: string,
    lineWidth = 1,
    dash?: number[],
  ): void => {
    const proj = pts.map((v) => project3D(v.x, v.y, v.z, unitScale, cx, cy));
    ctx.save();
    ctx.beginPath();
    if (dash) ctx.setLineDash(dash);
    ctx.moveTo(proj[0].sx, proj[0].sy);
    ctx.lineTo(proj[1].sx, proj[1].sy);
    ctx.lineTo(proj[2].sx, proj[2].sy);
    ctx.lineTo(proj[3].sx, proj[3].sy);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawFrame = (): void => {
    const ux = getUxSnapshot();
    const pal = getDomePalette(ux.tone, ux.isLight);
    if (!labels) {
      pal.layers = { bed: '#70ffd4', height: '#fff2d6', lfe: '#ffac62', bottom: '#ffac62', hoa: '#70ffd4' };
    }
    const gridResCm = computeDynamicGridResCm(activeRoom, activeGridTier);

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * (labels ? 0.435 : 0.41 + 0.10 * (pitch - 0.52));
    const unitScale = labels
      ? Math.min(width / (activeRoom.freeField ? 3.45 : 3.25), height / (activeRoom.freeField ? 2.85 : 3.2))
      : Math.min(width / 3.6, height / (2.9 + Math.max(0, pitch - 0.52)));
    const placedLabels: LabelBox[] = [];

    if (labels) {
      // Subtle acoustic core glow
      const bgGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, unitScale * 1.55);
      bgGlow.addColorStop(0, pal.accentRgba(ux.isLight ? 0.08 : 0.11));
      bgGlow.addColorStop(0.6, pal.secondaryRgba(ux.isLight ? 0.03 : 0.035));
      bgGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);
    }

    let listenerX = 0;
    let listenerY = 0;
    let listenerZ = 0;
    let speakerRadius = 0.96;
    let frontAnchor: Vec3 = { x: 0, y: 0, z: 1.18 };
    let placedSpeakers: PlacedSpeaker[];

    if (activeRoom.freeField) {
      // Anechoic: open geodesic dome with zero walls
      drawMeridianAt(0, 0, 0, speakerRadius, unitScale, cx, cy, pal.accentRgba(0.16));
      drawMeridianAt(90, 0, 0, speakerRadius, unitScale, cx, cy, pal.wireRgba(0.18));
      if (activePreset.id === '7oa') {
        drawMeridianAt(45, 0, 0, speakerRadius, unitScale, cx, cy, pal.wireRgba(0.12));
        drawMeridianAt(135, 0, 0, speakerRadius, unitScale, cx, cy, pal.accentRgba(0.11));
      }
      drawRingAt(0, 0, 0, speakerRadius, unitScale, cx, cy, pal.accentRgba(0.36), 1.3);
      drawRingAt(36, 0, 0, speakerRadius, unitScale, cx, cy, pal.secondaryRgba(0.25), 1.1, [4, 4]);
      drawRingAt(-24, 0, 0, speakerRadius, unitScale, cx, cy, pal.wireRgba(0.24), 1.0, [3, 5]);

      placedSpeakers = activePreset.nodes.map((node) => {
        if (activePlacementMode === 'room-spec') {
          const w1Spk = resolveW1Speaker('anechoic', activePreset.id, node.label);
          if (w1Spk && w1Spk.distanceM > 0) {
            const d = w1Spk.distanceM;
            return {
              node: {
                ...node,
                azDeg: Math.round(w1Spk.azDeg * 10) / 10,
                elDeg: Math.round(w1Spk.elDeg * 10) / 10,
              },
              pos: {
                x: (-w1Spk.worldM[1] / d) * speakerRadius,
                y: (w1Spk.worldM[2] / d) * speakerRadius,
                z: (w1Spk.worldM[0] / d) * speakerRadius,
              },
            };
          }
        }
        return {
          node,
          pos: {
            x: node.x * speakerRadius,
            y: node.y * speakerRadius,
            z: node.z * speakerRadius,
          },
        };
      });
    } else {
      // Enclosed architectural room accurately proportioned to [L x W x H]
      const m = computeRoomMetrics(activeRoom, activePreset.id, activePlacementMode);
      const { hx, hy, hz } = m;

      listenerX = m.listenerX;
      listenerZ = m.listenerZ;
      listenerY = m.listenerY;
      speakerRadius =
        activePreset.id === '7oa'
          ? Math.min(hx, hy, hz) * 0.80
          : Math.min(hx * 0.80, hy * 0.84, hz * 0.72);
      frontAnchor = { x: 0, y: hy * 0.94, z: hz };

      if (!mesh?.draw(ctx, width, height, unitScale, cx, cy, yaw, pitch)) {
        // 8 room corners: 0..3 floor (-hy), 4..7 ceiling (+hy)
        // +Z is front stage wall, -Z is rear wall, -X left, +X right
        const corners3D: readonly [number, number, number][] = [
          [-hx, -hy, hz],  // 0: front-left-floor
          [hx, -hy, hz],   // 1: front-right-floor
          [hx, -hy, -hz],  // 2: back-right-floor
          [-hx, -hy, -hz], // 3: back-left-floor
          [-hx, hy, hz],   // 4: front-left-ceil
          [hx, hy, hz],    // 5: front-right-ceil
          [hx, hy, -hz],   // 6: back-right-ceil
          [-hx, hy, -hz],  // 7: back-left-ceil
        ];
        const corners = corners3D.map(([x, y, z]) => project3D(x, y, z, unitScale, cx, cy));

        // 1. Translucent floor plane
        ctx.beginPath();
        ctx.moveTo(corners[0].sx, corners[0].sy);
        ctx.lineTo(corners[1].sx, corners[1].sy);
        ctx.lineTo(corners[2].sx, corners[2].sy);
        ctx.lineTo(corners[3].sx, corners[3].sy);
        ctx.closePath();
        ctx.fillStyle = pal.floorRgba(ux.isLight ? 0.07 : 0.06);
        ctx.fill();

        // 2. Subtle perspective floor grid (proportioned to room & dynamic FDTD grid resolution)
        const gridScaleFactor = clamp(6.0 / Math.max(2.5, gridResCm), 0.55, 1.55);
        const gridX = Math.max(3, Math.min(8, Math.round((activeRoom.widthM / 4 + 2) * gridScaleFactor)));
        const gridZ = Math.max(4, Math.min(10, Math.round((activeRoom.lengthM / 5 + 2) * gridScaleFactor)));
        ctx.strokeStyle = pal.wireRgba(ux.isLight ? 0.22 : 0.16);
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        for (let i = 1; i < gridX; i += 1) {
          const x = -hx + (i / gridX) * hx * 2;
          const p0 = project3D(x, -hy, -hz, unitScale, cx, cy);
          const p1 = project3D(x, -hy, hz, unitScale, cx, cy);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        for (let i = 1; i < gridZ; i += 1) {
          const z = -hz + (i / gridZ) * hz * 2;
          const p0 = project3D(-hx, -hy, z, unitScale, cx, cy);
          const p1 = project3D(hx, -hy, z, unitScale, cx, cy);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        ctx.stroke();

        // 2b. Subtle dynamic FDTD solver voxel ticks along floor perimeter & front-left height ruler
        const tickX = Math.max(6, Math.min(14, Math.round(18 / Math.sqrt(Math.max(2.5, gridResCm)) * 1.6)));
        const tickZ = Math.max(6, Math.min(16, Math.round(tickX * (activeRoom.lengthM / Math.max(1, activeRoom.widthM)))));
        const tickY = Math.max(4, Math.min(10, Math.round(tickX * (activeRoom.heightM / Math.max(1, activeRoom.widthM)))));
        const tickLenX = hx * 0.065;
        const tickLenZ = hz * 0.055;
        ctx.strokeStyle = pal.accentRgba(ux.isLight ? 0.34 : 0.28);
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (let i = 1; i < tickX; i += 1) {
          const x = -hx + (i / tickX) * hx * 2;
          const p0 = project3D(x, -hy, hz, unitScale, cx, cy);
          const p1 = project3D(x, -hy, hz - tickLenZ, unitScale, cx, cy);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        for (let i = 1; i < tickZ; i += 1) {
          const z = -hz + (i / tickZ) * hz * 2;
          const p0 = project3D(-hx, -hy, z, unitScale, cx, cy);
          const p1 = project3D(-hx + tickLenX, -hy, z, unitScale, cx, cy);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        for (let i = 1; i < tickY; i += 1) {
          const y = -hy + (i / tickY) * hy * 2;
          const p0 = project3D(-hx, y, hz, unitScale, cx, cy);
          const p1 = project3D(-hx + tickLenX * 0.85, y, hz, unitScale, cx, cy);
          ctx.moveTo(p0.sx, p0.sy);
          ctx.lineTo(p1.sx, p1.sy);
        }
        ctx.stroke();

        // 3. Highlighted Front Stage / Screen Wall (+Z face: corners 0, 1, 5, 4)
        ctx.beginPath();
        ctx.moveTo(corners[0].sx, corners[0].sy);
        ctx.lineTo(corners[1].sx, corners[1].sy);
        ctx.lineTo(corners[5].sx, corners[5].sy);
        ctx.lineTo(corners[4].sx, corners[4].sy);
        ctx.closePath();
        ctx.fillStyle = pal.accentRgba(ux.isLight ? 0.11 : 0.09);
        ctx.fill();

        // 4. Depth-cued wireframe room edges
        for (const [aIdx, bIdx] of ROOM_EDGES) {
          const a = corners[aIdx];
          const b = corners[bIdx];
          const avgDepth = (a.depth + b.depth) * 0.5;
          const isFrontWall =
            (aIdx === 0 || aIdx === 1 || aIdx === 4 || aIdx === 5) &&
            (bIdx === 0 || bIdx === 1 || bIdx === 4 || bIdx === 5);
          const alpha = isFrontWall
            ? 0.52 + Math.max(0, avgDepth * 0.25)
            : 0.24 + Math.max(0, (avgDepth + 1) * 0.16);
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.strokeStyle = isFrontWall
            ? pal.accentRgba(Math.min(0.85, alpha))
            : pal.wireRgba(Math.min(0.65, alpha));
          ctx.lineWidth = isFrontWall ? 1.55 : 1.05;
          ctx.stroke();
        }

        // 5. Placement-mode architectural cues (W1B) & bit-exact W1 speaker coordinates
        if (activePlacementMode === 'room-spec') {
          if (m.archetype === 'control_studio') {
            // Nearfield monitoring console + sightline-clear outboard racks + RFZ overhead cloud
            const deskW = m.studioRx * 0.48;
            const deskZ0 = m.listenerZ + (m.studioZFront - m.listenerZ) * 0.24;
            const deskZ1 = m.listenerZ + (m.studioZFront - m.listenerZ) * 0.50;
            const deskY = -m.hy + (m.listenerY + m.hy) * 0.62;
            drawQuad3D(
              [
                { x: -deskW, y: deskY, z: deskZ0 },
                { x: deskW, y: deskY, z: deskZ0 },
                { x: deskW, y: deskY, z: deskZ1 },
                { x: -deskW, y: deskY, z: deskZ1 },
              ],
              unitScale,
              cx,
              cy,
              pal.wireRgba(ux.isLight ? 0.12 : 0.10),
              pal.wireRgba(0.38),
              0.95,
            );
            // Sightline-clear outboard equipment racks flanking behind monitor triangle
            if (activeRoom.id === 'control-room') {
              const rackY = -m.hy + (m.listenerY + m.hy) * 0.68;
              const rackZ0 = m.listenerZ - m.hz * 0.28;
              const rackZ1 = m.listenerZ - m.hz * 0.04;
              for (const side of [-1, 1] as const) {
                drawQuad3D(
                  [
                    { x: side * m.hx * 0.94, y: rackY, z: rackZ0 },
                    { x: side * m.hx * 0.78, y: rackY, z: rackZ0 },
                    { x: side * m.hx * 0.78, y: rackY, z: rackZ1 },
                    { x: side * m.hx * 0.94, y: rackY, z: rackZ1 },
                  ],
                  unitScale,
                  cx,
                  cy,
                  pal.amberRgba(ux.isLight ? 0.10 : 0.08),
                  pal.amberRgba(0.36),
                  0.85,
                );
              }
            }
            // Overhead RFZ acoustic cloud frame
            const cloudX = m.studioRx * 0.72;
            drawQuad3D(
              [
                { x: -cloudX, y: m.studioYCeil, z: m.studioZRear },
                { x: cloudX, y: m.studioYCeil, z: m.studioZRear },
                { x: cloudX, y: m.studioYCeil, z: m.studioZFront },
                { x: -cloudX, y: m.studioYCeil, z: m.studioZFront },
              ],
              unitScale,
              cx,
              cy,
              pal.secondaryRgba(ux.isLight ? 0.06 : 0.05),
              pal.secondaryRgba(0.34),
              0.9,
              [3, 4],
            );
            // Exact ITU ±30° stereo sightlines to W1 FL/FR positions
            const w1Fl = resolveW1Speaker(activeRoom.id, '5.1', 'L')?.normalized;
            const w1Fr = resolveW1Speaker(activeRoom.id, '5.1', 'R')?.normalized;
            if (w1Fl && w1Fr) {
              drawSegment3D(
                { x: m.listenerX, y: m.listenerY, z: m.listenerZ },
                w1NormToScene(w1Fl, hx, hy, hz),
                unitScale,
                cx,
                cy,
                pal.accentRgba(0.24),
                0.95,
                [3, 4],
              );
              drawSegment3D(
                { x: m.listenerX, y: m.listenerY, z: m.listenerZ },
                w1NormToScene(w1Fr, hx, hy, hz),
                unitScale,
                cx,
                cy,
                pal.accentRgba(0.24),
                0.95,
                [3, 4],
              );
            }
          } else if (m.archetype === 'cinema_stage') {
            // Perforated SMPTE screen baffle on +Z wall
            const scrW = hx * 0.78;
            const scrY0 = -hy * 0.56;
            const scrY1 = hy * 0.58;
            const scrZ = hz * 0.99;
            drawQuad3D(
              [
                { x: -scrW, y: scrY0, z: scrZ },
                { x: scrW, y: scrY0, z: scrZ },
                { x: scrW, y: scrY1, z: scrZ },
                { x: -scrW, y: scrY1, z: scrZ },
              ],
              unitScale,
              cx,
              cy,
              pal.accentRgba(ux.isLight ? 0.14 : 0.13),
              pal.accentRgba(0.62),
              1.25,
            );
            // Tiered SMPTE seating risers sloping gently toward rear wall
            const riserCount = 4;
            for (let r = 0; r < riserCount; r += 1) {
              const frac = r / riserCount;
              const rz = hz * 0.24 - frac * (hz * 1.02);
              const ry = -hy + hy * (0.04 + frac * 0.18);
              drawSegment3D(
                { x: -hx * 0.84, y: ry, z: rz },
                { x: hx * 0.84, y: ry, z: rz },
                unitScale,
                cx,
                cy,
                pal.wireRgba(0.28),
                0.85,
              );
            }
            // Side-wall surround mounting rails
            drawSegment3D(
              { x: -hx * 0.96, y: m.cinemaYSurround, z: -hz * 0.88 },
              { x: -hx * 0.96, y: m.cinemaYSurround, z: hz * 0.44 },
              unitScale,
              cx,
              cy,
              pal.wireRgba(0.32),
              0.9,
              [3, 4],
            );
            drawSegment3D(
              { x: hx * 0.96, y: m.cinemaYSurround, z: -hz * 0.88 },
              { x: hx * 0.96, y: m.cinemaYSurround, z: hz * 0.44 },
              unitScale,
              cx,
              cy,
              pal.wireRgba(0.32),
              0.9,
              [3, 4],
            );
            // Twin upper ceiling speaker trusses aligned with W1 height elevation
            if (activePreset.nodes.some((n) => n.layer === 'height')) {
              const trussX = hx * 0.56;
              drawSegment3D(
                { x: -trussX, y: m.cinemaYTruss, z: -hz * 0.72 },
                { x: -trussX, y: m.cinemaYTruss, z: hz * 0.78 },
                unitScale,
                cx,
                cy,
                pal.secondaryRgba(0.38),
                1.05,
                [4, 4],
              );
              drawSegment3D(
                { x: trussX, y: m.cinemaYTruss, z: -hz * 0.72 },
                { x: trussX, y: m.cinemaYTruss, z: hz * 0.78 },
                unitScale,
                cx,
                cy,
                pal.secondaryRgba(0.38),
                1.05,
                [4, 4],
              );
            }
            // Sightlines from W1 listening position to screen flanks
            drawSegment3D(
              { x: m.listenerX, y: m.listenerY, z: m.listenerZ },
              { x: -scrW * 0.82, y: m.cinemaYScreen, z: m.cinemaZScreen },
              unitScale,
              cx,
              cy,
              pal.accentRgba(0.18),
              0.85,
              [3, 5],
            );
            drawSegment3D(
              { x: m.listenerX, y: m.listenerY, z: m.listenerZ },
              { x: scrW * 0.82, y: m.cinemaYScreen, z: m.cinemaZScreen },
              unitScale,
              cx,
              cy,
              pal.accentRgba(0.18),
              0.85,
              [3, 5],
            );
          } else {
            // Concert Halls (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall,
            // Carnegie Hall, Basel Stadtcasino): raised proscenium stage + balconies + canopy
            drawQuad3D(
              [
                { x: -hx * 0.96, y: m.hallYStage, z: m.hallZStageFront },
                { x: hx * 0.96, y: m.hallYStage, z: m.hallZStageFront },
                { x: hx * 0.96, y: m.hallYStage, z: hz * 0.98 },
                { x: -hx * 0.96, y: m.hallYStage, z: hz * 0.98 },
              ],
              unitScale,
              cx,
              cy,
              pal.amberRgba(ux.isLight ? 0.13 : 0.10),
              pal.amberRgba(0.55),
              1.15,
            );
            // Stage apron riser front face
            drawQuad3D(
              [
                { x: -hx * 0.96, y: -hy, z: m.hallZStageFront },
                { x: hx * 0.96, y: -hy, z: m.hallZStageFront },
                { x: hx * 0.96, y: m.hallYStage, z: m.hallZStageFront },
                { x: -hx * 0.96, y: m.hallYStage, z: m.hallZStageFront },
              ],
              unitScale,
              cx,
              cy,
              pal.amberRgba(ux.isLight ? 0.09 : 0.07),
              pal.amberRgba(0.40),
              1.0,
            );
            // Lateral balcony ledges & rear gallery rail
            drawSegment3D(
              { x: -hx * 0.94, y: m.hallYBalcony, z: -hz * 0.88 },
              { x: -hx * 0.94, y: m.hallYBalcony, z: m.hallZStageFront * 0.92 },
              unitScale,
              cx,
              cy,
              pal.wireRgba(0.36),
              1.0,
            );
            drawSegment3D(
              { x: hx * 0.94, y: m.hallYBalcony, z: -hz * 0.88 },
              { x: hx * 0.94, y: m.hallYBalcony, z: m.hallZStageFront * 0.92 },
              unitScale,
              cx,
              cy,
              pal.wireRgba(0.36),
              1.0,
            );
            drawSegment3D(
              { x: -hx * 0.92, y: m.hallYRearGallery, z: -hz * 0.94 },
              { x: hx * 0.92, y: m.hallYRearGallery, z: -hz * 0.94 },
              unitScale,
              cx,
              cy,
              pal.wireRgba(0.34),
              0.95,
              [3, 4],
            );
            // Acoustic canopy frame aligned with W1 height elevation
            if (activePreset.nodes.some((n) => n.layer === 'height')) {
              const canX = hx * 0.56;
              drawQuad3D(
                [
                  { x: -canX, y: m.hallYCanopy, z: -hz * 0.68 },
                  { x: canX, y: m.hallYCanopy, z: -hz * 0.68 },
                  { x: canX, y: m.hallYCanopy, z: hz * 0.44 },
                  { x: -canX, y: m.hallYCanopy, z: hz * 0.44 },
                ],
                unitScale,
                cx,
                cy,
                pal.secondaryRgba(ux.isLight ? 0.05 : 0.045),
                pal.secondaryRgba(0.32),
                0.95,
                [4, 4],
              );
            }
          }

        }
      }

      if (activePlacementMode === 'room-spec') {
        placedSpeakers = activePreset.nodes.map((node) =>
          placeRoomSpecNode(node, activePreset.id, m),
        );
      } else {
        // Static Sphere (Opt-Out): faint translucent geodesic sphere wireframe around listener
        drawMeridianAt(
          0,
          listenerY,
          listenerZ,
          speakerRadius,
          unitScale,
          cx,
          cy,
          pal.accentRgba(0.18),
          0.95,
          [3, 4],
        );
        drawMeridianAt(
          90,
          listenerY,
          listenerZ,
          speakerRadius,
          unitScale,
          cx,
          cy,
          pal.wireRgba(0.20),
          0.95,
          [3, 4],
        );
        drawRingAt(
          0,
          listenerY,
          listenerZ,
          speakerRadius,
          unitScale,
          cx,
          cy,
          pal.accentRgba(0.38),
          1.15,
          [3, 4],
        );
        drawRingAt(
          36,
          listenerY,
          listenerZ,
          speakerRadius,
          unitScale,
          cx,
          cy,
          pal.secondaryRgba(0.26),
          0.95,
          [3, 5],
        );
        drawRingAt(
          -24,
          listenerY,
          listenerZ,
          speakerRadius,
          unitScale,
          cx,
          cy,
          pal.wireRgba(0.22),
          0.85,
          [2, 5],
        );

        placedSpeakers = activePreset.nodes.map((node) => ({
          node,
          pos: {
            x: node.x * speakerRadius,
            y: listenerY + node.y * speakerRadius,
            z: listenerZ + node.z * speakerRadius,
          },
        }));
      }
    }

    // Transition wavefront ring on room, preset, or placement-mode switch
    if (labels && pulsePhase < 1) {
      const waveR = unitScale * (0.22 + pulsePhase * 0.98);
      const alpha = (1 - pulsePhase) * 0.44;
      ctx.beginPath();
      ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
      ctx.strokeStyle = pal.accentRgba(alpha);
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    // Front 0 deg sightline & badge
    const listener = project3D(listenerX, listenerY, listenerZ, unitScale, cx, cy);
    const noseTarget = project3D(
      listenerX,
      listenerY,
      listenerZ + speakerRadius * 1.15,
      unitScale,
      cx,
      cy,
    );
    if (labels) {
      const frontPt = project3D(frontAnchor.x, frontAnchor.y, frontAnchor.z, unitScale, cx, cy);
      ctx.beginPath();
      ctx.moveTo(listener.sx, listener.sy);
      ctx.lineTo(noseTarget.sx, noseTarget.sy);
      ctx.strokeStyle = pal.accentRgba(0.32);
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      const labelText = t('dome.frontLabel');
      const textW = ctx.measureText(labelText).width;
      const pillW = textW + 12;
      const pillH = 16;
      const pillX = Math.max(8, Math.min(width - pillW - 8, frontPt.sx - pillW * 0.5));
      const pillY = Math.max(8, Math.min(height - pillH - 26, frontPt.sy - 20));
      ctx.fillStyle = pal.pillBg;
      ctx.strokeStyle = pal.accentRgba(0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.pillText;
      ctx.textAlign = 'center';
      ctx.fillText(labelText, pillX + pillW * 0.5, pillY + 11.5);
      placedLabels.push({ x0: pillX - 3, y0: pillY - 3, x1: pillX + pillW + 3, y1: pillY + pillH + 3 });
    }

    // Project and depth-sort speaker nodes scaled cleanly inside room/dome
    const projected: ProjectedPoint[] = placedSpeakers.map(({ node, pos, anchor }) => {
      const p = project3D(pos.x, pos.y, pos.z, unitScale, cx, cy);
      if (anchor) {
        const ap = project3D(anchor.x, anchor.y, anchor.z, unitScale, cx, cy);
        return { node, ...p, anchorSx: ap.sx, anchorSy: ap.sy };
      }
      return { node, ...p };
    });
    projected.sort((a, b) => a.depth - b.depth);

    const isDense = activePreset.nodes.length > 28;
    let listenerDrawn = false;

    const drawListenerHead = (): void => {
      const headR = activeRoom.freeField ? 12 : 10.5;
      ctx.beginPath();
      ctx.arc(listener.sx, listener.sy, headR, 0, Math.PI * 2);
      ctx.fillStyle = pal.headFill;
      ctx.fill();
      ctx.strokeStyle = pal.headStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Ears
      ctx.fillStyle = pal.layers.bed;
      ctx.beginPath();
      ctx.arc(listener.sx - headR - 1, listener.sy, 2.2, 0, Math.PI * 2);
      ctx.arc(listener.sx + headR + 1, listener.sy, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Nose pointer
      const dx = noseTarget.sx - listener.sx;
      const dy = noseTarget.sy - listener.sy;
      const len = Math.hypot(dx, dy) || 1;
      const nx = dx / len;
      const ny = dy / len;
      ctx.beginPath();
      ctx.moveTo(listener.sx + nx * (headR + 4.5), listener.sy + ny * (headR + 4.5));
      ctx.lineTo(listener.sx + nx * (headR - 1) - ny * 3.5, listener.sy + ny * (headR - 1) + nx * 3.5);
      ctx.lineTo(listener.sx + nx * (headR - 1) + ny * 3.5, listener.sy + ny * (headR - 1) - nx * 3.5);
      ctx.closePath();
      ctx.fillStyle = pal.layers.bed;
      ctx.fill();
    };

    for (const pt of projected) {
      if (!listenerDrawn && pt.depth >= listener.depth) {
        drawListenerHead();
        listenerDrawn = true;
      }

      const color = pal.layers[pt.node.layer];
      const depthAlpha = labels
        ? Math.max(0.32, Math.min(1, 0.58 + pt.depth * 0.42))
        : clamp(0.94 + pt.depth * 0.12, 0.7, 1);

      if (!isDense) {
        // Subtle acoustic ray from listener to speaker
        ctx.beginPath();
        ctx.moveTo(listener.sx, listener.sy);
        ctx.lineTo(pt.sx, pt.sy);
        ctx.strokeStyle = color;
        ctx.globalAlpha = depthAlpha * (ux.isLight ? 0.22 : 0.16);
        ctx.lineWidth = 1;
        ctx.stroke();

        // Physical wall/ceiling/floor mount stem in room-spec mode
        if (pt.anchorSx !== undefined && pt.anchorSy !== undefined) {
          ctx.beginPath();
          ctx.moveTo(pt.sx, pt.sy);
          ctx.lineTo(pt.anchorSx, pt.anchorSy);
          ctx.strokeStyle = color;
          ctx.globalAlpha = depthAlpha * (ux.isLight ? 0.34 : 0.28);
          ctx.lineWidth = 0.95;
          ctx.stroke();
        }
      }

      const baseR = isDense ? 2.8 : pt.node.layer === 'lfe' ? 5.6 : 4.9;
      const r = baseR * Math.max(0.76, Math.min(1.22, pt.scale));
      ctx.globalAlpha = depthAlpha * 0.22;
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, r * 2.0, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.globalAlpha = depthAlpha;
      if (pt.node.layer === 'lfe') {
        ctx.fillStyle = color;
        ctx.strokeStyle = pal.nodeOutline;
        ctx.lineWidth = 1.3;
        ctx.fillRect(pt.sx - r, pt.sy - r, r * 2, r * 2);
        ctx.strokeRect(pt.sx - r, pt.sy - r, r * 2, r * 2);
      } else {
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = pal.nodeOutline;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Collision-free speaker labels for discrete front/visible speakers
      if (labels && !isDense && pt.depth > -0.22) {
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
        const lw = ctx.measureText(pt.node.label).width + 10;
        const lh = 14;
        const lx = pt.sx - lw * 0.5;
        const ly = pt.sy - r - lh - 2;
        const box: LabelBox = { x0: lx, y0: ly, x1: lx + lw, y1: ly + lh };
        if (
          lx > 4 &&
          lx + lw < width - 4 &&
          ly > 4 &&
          ly + lh < height - 22 &&
          !overlapsAny(box, placedLabels)
        ) {
          placedLabels.push(box);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = pal.pillBg;
          ctx.beginPath();
          ctx.roundRect(lx, ly, lw, lh, 4);
          ctx.fill();
          ctx.fillStyle = pal.labelInk;
          ctx.textAlign = 'center';
          ctx.fillText(pt.node.label, pt.sx, pt.sy - r - 4);
        }
      }
    }

    if (!listenerDrawn) {
      drawListenerHead();
    }

    // The full guide also shows room dimensions.
    if (labels && !activeRoom.freeField) {
      ctx.globalAlpha = 0.88;
      ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      const dimLabel = activeRoom.dimsText;
      const dw = ctx.measureText(dimLabel).width + 12;
      ctx.fillStyle = pal.pillBg;
      ctx.strokeStyle = pal.wireRgba(0.45);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(10, height - 26, Math.min(dw, width - 20), 17, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.labelInk;
      ctx.textAlign = 'left';
      ctx.fillText(dimLabel, 16, height - 14);
    }

    ctx.globalAlpha = 1;
    ctx.restore();
  };

  const mesh = createRoomMesh(drawFrame);
  void mesh?.select(activeRoom);

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    width = Math.round(rect.width);
    height = Math.round(rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    drawFrame();
  };

  const tick = (now: number): void => {
    if (!running || disposed) return;
    // A slowly rotating preview need not draw at the monitor's full refresh rate.
    if (!labels && !dragging && lastT && now - lastT < 32) {
      raf = requestAnimationFrame(tick);
      return;
    }
    const dt = lastT > 0 ? Math.min(0.05, Math.max(0.001, (now - lastT) / 1000)) : 1 / 60;
    lastT = now;

    if (!dragging && !reduced) {
      targetYaw += dt * (labels ? 0.17 : 0.105);
    }
    const smooth = 1 - Math.exp(-8 * dt);
    yaw += (targetYaw - yaw) * smooth;
    pitch += (targetPitch - pitch) * smooth;

    if (pulsePhase < 1) {
      pulsePhase = Math.min(1, pulsePhase + dt * 1.9);
    }

    drawFrame();
    raf = requestAnimationFrame(tick);
  };

  const syncLoop = (): void => {
    const shouldRun = !disposed && !reduced && isVisible && !document.hidden && !overlayOpen;
    if (shouldRun && !running) {
      running = true;
      lastT = 0;
      raf = requestAnimationFrame(tick);
    } else if (!shouldRun && running) {
      running = false;
      cancelAnimationFrame(raf);
      drawFrame();
    }
  };

  const onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragging = true;
    dragX = e.clientX;
    dragY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    canvas.classList.add('is-dragging');
  };

  const onPointerMove = (e: PointerEvent): void => {
    if (!dragging) return;
    const dx = e.clientX - dragX;
    const dy = e.clientY - dragY;
    dragX = e.clientX;
    dragY = e.clientY;
    orbit(dx, dy);
  };

  function orbit(dx: number, dy: number) {
    targetYaw -= dx * 0.009;
    targetPitch = Math.max(0.18, Math.min(1.05, targetPitch + dy * 0.007));
    if (reduced) {
      yaw = targetYaw;
      pitch = targetPitch;
      drawFrame();
    }
  }

  const onPointerUp = (e: PointerEvent): void => {
    if (!dragging) return;
    dragging = false;
    canvas.classList.remove('is-dragging');
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const onVisibility = (): void => syncLoop();
  const onReducedChange = (e: MediaQueryListEvent): void => {
    reduced = e.matches;
    syncLoop();
  };
  const onUxChange = (): void => {
    drawFrame();
  };

  const overlayObserver = new MutationObserver(() => {
    const next = document.body.classList.contains('overlay-open');
    if (next !== overlayOpen) {
      overlayOpen = next;
      syncLoop();
    }
  });
  overlayObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  let io: IntersectionObserver | null = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      isVisible = entry.isIntersecting;
      syncLoop();
    });
    io.observe(canvas);
  }

  let ro: ResizeObserver | null = null;
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(resize);
    ro.observe(canvas);
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('abras:ux-change', onUxChange);
  document.addEventListener('visibilitychange', onVisibility);
  reducedMql.addEventListener('change', onReducedChange);

  resize();
  onStateChange?.(currentState());
  syncLoop();

  return {
    orbit,
    setAutoRotate(enabled: boolean): void {
      reduced = !enabled;
      syncLoop();
    },
    setPreset(id: HeroPresetId): void {
      const next = HERO_PRESETS.find((p) => p.id === id);
      if (!next) return;
      activePreset = next;
      pulsePhase = reduced ? 1 : 0;
      onStateChange?.(currentState());
      drawFrame();
    },
    setRoom(id: HeroRoomId): void {
      const next = HERO_ROOMS.find((r) => r.id === id);
      if (!next) return;
      if (next === activeRoom) return;
      activeRoom = next;
      void mesh?.select(next);
      pulsePhase = reduced ? 1 : 0;
      onStateChange?.(currentState());
      drawFrame();
    },
    setPlacementMode(mode: HeroPlacementMode): void {
      activePlacementMode = mode;
      pulsePhase = reduced ? 1 : 0;
      onStateChange?.(currentState());
      drawFrame();
    },
    setGridTier(tier: FdtdGridTier): void {
      activeGridTier = tier;
      pulsePhase = reduced ? 1 : 0;
      onStateChange?.(currentState());
      drawFrame();
    },
    getState(): HeroSceneState {
      return currentState();
    },
    redraw(): void {
      drawFrame();
    },
    dispose(): void {
      disposed = true;
      mesh?.dispose();
      running = false;
      cancelAnimationFrame(raf);
      overlayObserver.disconnect();
      io?.disconnect();
      ro?.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', resize);
      window.removeEventListener('abras:ux-change', onUxChange);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMql.removeEventListener('change', onReducedChange);
    },
  };
}
