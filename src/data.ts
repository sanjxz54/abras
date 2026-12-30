/**
 * Public ABRAS desktop workstation catalog, interactive 3-tier guide,
 * 68-format spatial routing matrix, 3-stage mastering rack, VST3/CLAP
 * per-stage Samples/PDC telemetry, real-time audio backends, local IPC/MCP
 * reference snippets, and desktop installation workflows.
 *
 * Strictly public-boundary safe: describes user-facing workflows, public wire
 * contracts, and platform capabilities only.
 */
import type { SpecDetail } from './modals';

export type GuideTierId = '1' | '2' | '3';

export const PUBLIC_RELEASES_URL = 'https://github.com/abras-audio/abras-public/releases';

/* ---------------------------------------------------------------------------
   Real Desktop Software Screenshots (#screenshots)
--------------------------------------------------------------------------- */

export interface AppScreenshotItem {
  id: 'sound-donor-room' | 'room-hptf-eq' | 'offline-decoders-mkv' | 'mastering-rack';
  tabLabel: string;
  badge: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  highlights: readonly string[];
}

export const APP_SCREENSHOTS: readonly AppScreenshotItem[] = [
  {
    id: 'sound-donor-room',
    tabLabel: 'Sound, Donor & 3D Room',
    badge: 'LIVE WORKSPACE · DONOR PICKER & SPEC-ACCURATE ROOMS',
    title: 'General-Population Donor Picker, 11 Architectural Rooms & Spec-Accurate 3D Placement',
    caption:
      'Pick #1 PP91–#5 PP62 measured human heads for 3D localization or SOTA-Human-139-Avg for ultra-neutral stereo reference (or import existing .sofa files), switch across 11 enriched physical-standard rooms (BS.1116 sightline-clear outboard racks + RFZ cloud, SMPTE screen baffle/seating risers, and 6 distinct concert halls) with opt-out room-spec placement, and inspect live speaker geometry.',
    src: 'screenshots/app-sound-donor-room.webp',
    alt: 'ABRAS desktop studio showing the General-Population Donor Picker, 11 architectural rooms, and spec-accurate 3D speaker placement viewport',
    highlights: [
      'General-Population Donor Picker (#1 PP91–#5 PP62, SOTA-Human-139-Avg) + .sofa import',
      '11 enriched rooms: BS.1116 ControlRoom outboard racks + RFZ cloud, SMPTE screen baffle/risers & 6 concert halls (Musikverein, Boston, Concertgebouw, Wigmore, Carnegie, Basel Stadtcasino)',
      'Exact room-spec speaker coordinates & dynamic FDTD grid tiers (preview/standard/production/ultra) with opt-out toggle to manual distance & static sphere',
    ],
  },
  {
    id: 'room-hptf-eq',
    tabLabel: 'Room & HpTF EQ',
    badge: 'CALIBRATION EQ · DIY TARGET & PARAMETRIC EDITOR · HF BYPASS',
    title: 'Room Correction, HpTF Calibration, Unified DIY Target & Parametric Editor & Final IR HF Bypass',
    caption:
      'View non-flat donor diffuse-field curves on the 2× tall OLED response graph, apply Room Correction and Headphone Transfer Function (HpTF) calibration, shape curves in the unified DIY Target & Parametric Band Editor (10-band octave target trims + custom parametric EQ bands, plus Flat, Spatial Diffuse, Harman, or user CSV targets), and set the user-configurable Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz smooth raised-cosine taper preventing coupler/canal treble spikes).',
    src: 'screenshots/app-room-hptf-eq.webp',
    alt: 'ABRAS Room Correction and HpTF Calibration EQ tab featuring the 2x tall OLED response graph, unified DIY Target and Parametric Band Editor, and Final IR High-Frequency Bypass',
    highlights: [
      'Unified DIY Target & Parametric Band Editor: 10-band octave target trims + custom parametric EQ bands alongside Flat, Spatial Diffuse, Harman & custom user CSV',
      'User-Configurable Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz smooth raised-cosine taper preventing coupler/canal treble spikes)',
      'Room Correction + HpTF calibration over a 2× tall OLED response graph displaying non-flat donor diffuse-field curves (zero embedded restricted targets)',
    ],
  },
  {
    id: 'offline-decoders-mkv',
    tabLabel: 'Offline, Decoders & MKV',
    badge: 'BATCH PIPELINE · f32 / f64 PRECISION, CUDA & MKV-TO-MKV',
    title: 'Offline Batch Renderer, Auto-Discovered Object Decoders & MKV-to-MKV Movie Pipelines',
    caption:
      'Render offline batches with selectable Engine Precision (f32 default — 2× speed & 2× smaller RAM/VRAM footprint vs. f64 for mathematical purists) and CUDA GPU acceleration, auto-discover out-of-process decoders (harletty, omniphony/orender, truehdd), and remux movie audio cleanly MKV-to-MKV.',
    src: 'screenshots/app-offline-decoders-mkv.webp',
    alt: 'ABRAS Offline Batch Renderer with f32 and f64 precision controls, CUDA GPU toggle, auto-discovered object decoders, and MKV-to-MKV movie remux pipeline',
    highlights: [
      'Engine Precision selector: f32 default (2× speed & 2× smaller RAM/VRAM) vs. f64 purist mode + CUDA GPU acceleration',
      'Auto-discovers system-installed harletty, omniphony/orender & truehdd (zero linking) and updates Upmixer & room speaker wiring',
      'Automatic MKVToolNix (mkvextract/mkvmerge) discovery on Linux & Windows with seamless ffmpeg fallback & Settings override',
    ],
  },
  {
    id: 'mastering-rack',
    tabLabel: 'Mastering & Protection',
    badge: '3-STAGE RACK · BS.1770-5 & ACTIVE 90%-PEAK PROTECTION',
    title: '3-Stage Mastering Rack, BS.1770-5 Delivery & Active 90%-Peak Transducer Protection',
    caption:
      'Combine Unmask EQ, Detail & Contrast, and the 8-style True-Peak Limiter with ITU-R BS.1770-5 loudness delivery and stereo-linked Active 90%-Peak Transducer Protection that smoothly prevents diaphragm excursion and thermal overload while staying transparent below threshold.',
    src: 'screenshots/app-mastering-rack.webp',
    alt: 'ABRAS 3-stage mastering rack showing Unmask EQ, Detail and Contrast, 8-style True-Peak Limiter, BS.1770-5 metering, and Active 90%-Peak Transducer Protection',
    highlights: [
      'Unmask EQ, Detail & Contrast (3 engines, 9-band Bias Curve) & 8-style True-Peak Limiter (Off..32x OS)',
      'Active 90%-Peak Transducer Protection (32 Ω Dynamic, 32 Ω Planar, 5" Studio Monitor + custom impedance/sensitivity)',
      'Stereo-linked protective gain envelope transparent below threshold — never reaches 90% of peak transducer performance',
    ],
  },
];

/* ---------------------------------------------------------------------------
   Interactive 3-Tier User Guide (#guides)
--------------------------------------------------------------------------- */

export interface GuideStepItem {
  num: string;
  title: string;
  detail: string;
  tag: string;
}

export interface GuideHighlightMetric {
  label: string;
  value: string;
  accent: 'teal' | 'mint' | 'amber' | 'indigo';
}

export interface GuideTierSpec {
  id: GuideTierId;
  code: string;
  tabLabel: string;
  tabSub: string;
  eyebrow: string;
  title: string;
  lead: string;
  audience: string;
  steps: readonly GuideStepItem[];
  highlights: readonly GuideHighlightMetric[];
  checklistTitle: string;
  checklist: readonly string[];
  codeLang: string;
  codeLabel: string;
  codeSnippet: string;
  jumpLabel: string;
  jumpHref: string;
}

export const GUIDE_TIERS: readonly GuideTierSpec[] = [
  {
    id: '1',
    code: 'TIER 01',
    tabLabel: 'Tier 1 — Easy Mode',
    tabSub: 'Zero-config reference quality in 60 seconds',
    eyebrow: 'TIER 01 · ZERO-CONFIG REFERENCE QUALITY',
    title: '60-Second Guided Setup — Automatic Maximum-Quality Acoustic Synthesis',
    lead: 'Open the Easy tab inside abras-gui or the embedded DAW plugin editor. Select your headphones or desktop monitor pair, choose a General-Population Donor head and spec-accurate room, and align Room Correction & HpTF EQ without manual filter tuning — ABRAS automatically engages maximum-quality spatial synthesis, Fit-to-Target calibration, and loudness-matched A/B audition.',
    audience: 'Listeners, mix engineers, and headphone producers who want immediate reference translation.',
    steps: [
      {
        num: '01',
        title: 'Choose Playback Gear & Spec-Accurate Architectural Room',
        detail: 'Pick headphones or a stereo desk speaker pair, then choose from 11 enriched architectural spaces placing every speaker at its physical room-standard 3D position — including sightline-clear ControlRoom BS.1116 outboard racks + RFZ cloud, SMPTE ST 202 screen baffle/seating risers, and 6 distinct concert halls (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — with an opt-out toggle for manual speaker distance and the classic static sphere, plus 3 design venues or anechoic mode.',
        tag: 'ROOM-SPEC WIZARD',
      },
      {
        num: '02',
        title: 'General-Population Donor Picker & .sofa Import',
        detail: 'Select #1 PP91 through #5 PP62 measured human heads for 3D spatial localization, pick SOTA-Human-139-Avg for ultra-neutral stereo/music reference, or import existing .sofa files directly.',
        tag: 'DONOR PICKER',
      },
      {
        num: '03',
        title: 'Room Correction, HpTF, Unified DIY Target/Parametric EQ & Final IR HF Bypass',
        detail: 'Apply Room Correction and Headphone Transfer Function (HpTF) calibration, match Flat, Spatial Diffuse, Harman, or custom user CSV targets (zero embedded restricted targets), sculpt curves in the unified DIY Target & Parametric Band Editor (10-band octave target trims + custom parametric EQ bands) on the 2× tall OLED response graph, and configure the Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz smooth raised-cosine taper preventing coupler/canal treble spikes).',
        tag: 'DIY EQ + HF BYPASS',
      },
      {
        num: '04',
        title: 'Loudness-Matched A/B, 90%-Peak Protection & Portable Export',
        detail: 'Toggle glitch-free between Side A (spatialized wet render) and Side B (delay-aligned, loudness-matched dry bypass), optionally engage Active 90%-Peak Transducer Protection, and export portable 14-ch HeSuVi + Equalizer APO presets.',
        tag: 'A/B + EXPORT',
      },
    ],
    highlights: [
      { label: 'Setup Time', value: '< 60 sec', accent: 'teal' },
      { label: 'Room-Spec Presets', value: '11 Rooms + 3 Venues', accent: 'mint' },
      { label: 'Donor Profiles', value: 'PP91–PP62 + 139-Avg', accent: 'indigo' },
      { label: 'Portable Export', value: 'HeSuVi + Eq APO', accent: 'amber' },
    ],
    checklistTitle: 'What Easy Mode Configures Automatically',
    checklist: [
      'Spec-accurate per-room speaker placement across 11 enriched architectural rooms & dynamic FDTD grid tiers (opt-out unlocks static sphere)',
      'General-Population Donor Picker (#1 PP91–#5 PP62 or SOTA-Human-139-Avg) plus existing .sofa file import',
      'Room Correction, HpTF, unified DIY Target & Parametric Band Editor (10-band octave trims + parametric bands) & Final IR HF Bypass (4–20 kHz, default 9.1 kHz)',
      'Live loudness-matched Wet (A) vs. Dry (B) audition, Active 90%-Peak Transducer Protection & double-blind ABX ready anytime',
    ],
    codeLang: 'SHELL · TIER 1 QUICK LAUNCH',
    codeLabel: 'Launch pre-compiled Easy Mode or render a movie/audio file',
    codeSnippet: [
      '# Launch pre-compiled 6-tab studio + local daemon',
      'abras-gui --autostart-daemon',
      '',
      '# Offline f32 batch or MKV-to-MKV spatial render',
      'abras movie.mkv -o out/ --precision f32',
    ].join('\n'),
    jumpLabel: 'View Live Screenshots',
    jumpHref: '#screenshots',
  },
  {
    id: '2',
    code: 'TIER 02',
    tabLabel: 'Tier 2 — Advanced Studio Control',
    tabSub: 'Spec-accurate 3D rooms, 68-format upmixer, offline f32/f64, MKV & mastering',
    eyebrow: 'TIER 02 · FULL STUDIO WORKSPACE',
    title: '3D Room Scenes, 68-Format Upmixing, Auto-Discovered Decoders, Offline MKV & Mastering',
    lead: 'Step into the full desktop studio tabs (Room & Speakers, Head & HpTF EQ, Upmix N → M, Mastering, Offline Batch, and Monitor / ABX / Samples) for spec-accurate per-room placement, custom 3D geometry, auto-discovered object decoders, MKV-to-MKV movie pipelines, 3-stage mastering with Active 90%-Peak Transducer Protection, and blind ABX.',
    audience: 'Immersive mix engineers, mastering engineers, acousticians, and home-cinema sound designers.',
    steps: [
      {
        num: '01',
        title: 'Spec-Accurate Per-Room Placement (Opt-Out) & Custom 3D Geometry',
        detail: 'All 11 enriched architectural rooms place every speaker at its physical room-standard 3D position — ControlRoom BS.1116 sightline-clear outboard racks + RFZ cloud, SMPTE ST 202 screen baffle/seating risers + overhead truss, and 6 distinct concert halls (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — across dynamic FDTD grid tiers (preview/standard/production/ultra), with one-click opt-out to manual Speaker distance & static sphere or .obj/.ply/.stl/.gltf/.glb/--room-json + DIY [W × D × H] cabinets.',
        tag: '3D VIEWPORT',
      },
      {
        num: '02',
        title: '68-Format N → M Upmixer & Auto-Discovered Object Decoders',
        detail: 'Route 1..64 ch layouts with Exact Fold-Down Lock, ceiling dialogue protection, Center LF split (40..500 Hz), mono 3-band LFE synthesis, and zone solo/mute. System-installed out-of-process object decoders (harletty, omniphony/orender, truehdd, or custom paths in Settings — zero linking) are discovered automatically and dynamically update Upmixer & room speaker wiring to follow decoded beds.',
        tag: 'N → M + DECODERS',
      },
      {
        num: '03',
        title: '3-Stage Mastering Rack, Unified DIY EQ + HF Bypass & 90%-Peak Guard',
        detail: 'Combine Room Correction, HpTF calibration, the unified DIY Target & Parametric Band Editor (10-band octave target trims + parametric EQ bands + Flat/Spatial Diffuse/Harman/custom CSV), and User-Configurable Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz raised-cosine taper preventing coupler/canal treble spikes) with Unmask EQ, Detail & Contrast (3 engines, 9-band Bias Curve), the 8-style True-Peak Limiter (Off..32x OS, BS.1770-5), and stereo-linked Active 90%-Peak Transducer Protection.',
        tag: '3-STAGE + 90% GUARD',
      },
      {
        num: '04',
        title: 'Offline Batch Renderer (f32 / f64 + CUDA), MKV-to-MKV & Blind ABX',
        detail: 'Process entire folders or movie containers offline with selectable Engine Precision (f32 default — 2× speed & 2× smaller RAM/VRAM vs. f64 for mathematical purists) and CUDA GPU acceleration. Automatic MKVToolNix (mkvextract/mkvmerge) discovery on Linux & Windows (with seamless ffmpeg extraction fallback & Settings path override) extracts, spatializes, and remuxes .mkv audio cleanly, while salt-committed blind ABX verifies every choice.',
        tag: 'OFFLINE + MKV',
      },
    ],
    highlights: [
      { label: 'Spatial Matrix', value: '68 Formats · 1..64 ch', accent: 'teal' },
      { label: 'Offline Precision', value: 'f32 (2×) / f64 + CUDA', accent: 'mint' },
      { label: 'Transducer Guard', value: 'Active <90% Peak', accent: 'amber' },
      { label: 'Movie Pipeline', value: 'MKVToolNix + ffmpeg', accent: 'indigo' },
    ],
    checklistTitle: 'Advanced Studio Instruments Included',
    checklist: [
      '7 clean-room 3D viewport cameras: Overview, Top, Front, Rear, Left, Right, and Listener POV',
      'Room-spec physical speaker coordinates enabled by default, with one-click opt-out to manual distance & static sphere',
      'Auto-discovered out-of-process object decoders (harletty, omniphony/orender, truehdd) dynamically rewiring Upmixer & room speakers',
      'Stereo loudspeaker crosstalk cancellation (XTC), canonical 44-ch .wav BRIR playback, and salt-committed blind ABX',
    ],
    codeLang: 'CLI & JSON · TIER 2 STUDIO CONTROL',
    codeLabel: 'Render MKV with f32/CUDA, load custom 3D room, or apply live XTC',
    codeSnippet: [
      '# Offline MKV-to-MKV batch render (f32 default or f64 purist)',
      'abras film.mkv -o out/ --precision f32 --normalize cinema',
      '',
      '# Load custom 3D room or apply live stereo loudspeaker XTC',
      'abras set-room json:studio_room.json',
      'abras apply-settings --json \'{"xtc":{"span_deg":28,"dist_m":1.2}}\'',
    ].join('\n'),
    jumpLabel: 'Open 68-Format Explorer',
    jumpHref: '#mastering',
  },
  {
    id: '3',
    code: 'TIER 03',
    tabLabel: 'Tier 3 — RT Backends, DAW Plugins & Automation',
    tabSub: 'Linux/Windows RT I/O, VST3/CLAP PDC HUD, CLI & MCP',
    eyebrow: 'TIER 03 · REAL-TIME INFRASTRUCTURE & AUTOMATION',
    title: 'Native RT Linux/Windows Backends, Tabbed VST3 & CLAP Plugins & Local Automation',
    lead: 'Integrate pre-compiled ABRAS builds into low-latency Linux and Windows audio workstations, open the identical 6-tab studio workspace directly inside your DAW via zero-allocation VST3 & CLAP relay plugins with exact per-stage Samples PDC reporting, and automate offline or live sessions over CLI, worker JSON-RPC, or the 23-tool MCP stdio server.',
    audience: 'DAW mixing studios, Linux/Windows pro-audio setups, pipeline scripters, and AI-assisted studio hosts.',
    steps: [
      {
        num: '01',
        title: 'Native Real-Time Linux Backends',
        detail: 'Run on PipeWire RT (virtual multichannel sink, SCHED_FIFO thread scheduling & locked memory), JACK RT (1..64 input ports + stereo binaural output), or Direct ALSA hardware endpoints (hw: / plughw: / default with deterministic 5-format hardware PCM negotiation ladder).',
        tag: 'LINUX RT',
      },
      {
        num: '02',
        title: 'Native Real-Time Windows Backends',
        detail: 'Use Event-Driven WASAPI Shared (system loopback with process exclusion), WASAPI Exclusive (--mode exclusive for bit-transparent DAC output), or the clean-room ASIO Host + "ABRAS Virtual ASIO" multichannel virtual DAW driver endpoint.',
        tag: 'WINDOWS RT',
      },
      {
        num: '03',
        title: 'Open-Source Tabbed VST3 & CLAP DAW Relay Plugins',
        detail: 'Embed the native 6-tab ABRAS studio workspace inside DAW tracks or master buses (IPlugView on VST3, clap_plugin_gui on CLAP) over off-thread local IPC while keeping the RT audio callback 100% allocation-free, lock-free, and IPC-free — complete with exact per-stage Samples & PDC reporting.',
        tag: 'VST3 & CLAP',
      },
      {
        num: '04',
        title: 'CLI, Local JSON-RPC (ABS1 / ABR1) & 23-Tool MCP Server',
        detail: 'Script live daemon controls and offline f32/f64 + CUDA or MKV-to-MKV batch jobs via abras (JSON-lines stdout, typed exit codes 0..7), speak multiplexed ABS1 worker_rpc / Relay v2 + 28-byte ABR1 binary PCM over Unix sockets or owner-only Windows named pipes, or connect MCP hosts via abras-mcp (6 read-only tools default, 17 write tools gated by --enable-writes).',
        tag: 'CLI · IPC · MCP',
      },
    ],
    highlights: [
      { label: 'Linux Backends', value: 'PipeWire · JACK · ALSA', accent: 'teal' },
      { label: 'Windows Backends', value: 'WASAPI · ASIO Virtual', accent: 'mint' },
      { label: 'DAW Audio Thread', value: '0-Alloc · Lock-Free', accent: 'amber' },
      { label: 'Automation API', value: 'CLI · ABS1 · 23 MCP', accent: 'indigo' },
    ],
    checklistTitle: 'Real-Time & Local-Boundary Guarantees',
    checklist: [
      'Exact per-stage sample telemetry (spatial, upmix, hptf, unmask, enhance, limiter, relay pre-roll, ASIO driver) drives DAW PDC',
      'Automatic host latency-restart notifications (restartComponent / request_restart) whenever active chain latency changes',
      'Zero network listeners in public clients: local Unix domain sockets and owner-only Windows named pipes only',
      'Read-only MCP defaults with dual client (--enable-writes) and service-side authorization gates for mutating tools',
    ],
    codeLang: 'SHELL · TIER 3 REAL-TIME & AUTOMATION',
    codeLabel: 'Inspect live daemon state, stream meters, or launch MCP server',
    codeSnippet: [
      '# Query live state & stream 30 Hz telemetry',
      'abras state && abras subscribe --hz 30 -n 5',
      '',
      '# Start read-only 23-tool MCP stdio server',
      'abras-mcp --service-protocol shared',
    ].join('\n'),
    jumpLabel: 'Inspect PDC & Backends',
    jumpHref: '#backends',
  },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 1 — Spatial Engine, Calibration EQ & Offline Pipelines (#spatial)
--------------------------------------------------------------------------- */

export interface StudioCardItem {
  id: string;
  slot: string;
  category: string;
  accent: 'teal' | 'mint' | 'amber' | 'indigo';
  title: string;
  description: string;
  badges: readonly string[];
  spec: SpecDetail;
}

export const SPATIAL_ROOM_CARDS: readonly StudioCardItem[] = [
  {
    id: 'virtual-rooms',
    slot: 'SP-01',
    category: 'Spec-Accurate Rooms',
    accent: 'teal',
    title: '11 Enriched Architectural Rooms & Spec-Accurate Placement (Opt-Out)',
    description:
      'All 11 room presets pair bit-exact room-standard speaker coordinates and dynamic FDTD grid resolutions (preview/standard/production/ultra) with spec-accurate architecture: sightline-clear ControlRoom BS.1116 outboard racks + RFZ cloud, SMPTE ST 202 screen baffle/seating risers, and 6 distinct concert halls (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — plus an opt-out toggle to manual Speaker distance and classic static sphere.',
    badges: ['BS.1116 RFZ + SMPTE Baffle/Risers', '6 Distinct Concert Halls', 'Dynamic FDTD Grid + Opt-Out'],
    spec: {
      id: 'virtual-rooms',
      tierBadge: 'SPATIAL ENGINE · SPEC-ACCURATE ROOMS',
      title: '11 Enriched Architectural Rooms & Spec-Accurate Placement (Opt-Out)',
      summary:
        'Physical room-standard speaker coordinates, spec-accurate interior architectural enrichment, and exact dynamic FDTD grid tiers across all 11 presets, with instant opt-out to classic static sphere placement.',
      highlights: [
        'ControlRoom BS.1116 nearfield monitoring with sightline-clear outboard equipment racks and overhead RFZ acoustic cloud; Theater Stage, Lecture Theatre, and Cinema with SMPTE ST 202 perforated screen baffle, tiered seating risers, surround rails, and overhead trusses.',
        '6 distinct concert hall architectures modeled individually: Vienna Musikverein, Boston Symphony Hall, Amsterdam Concertgebouw, London Wigmore Hall, New York Carnegie Hall, and Basel Stadtcasino.',
        'Exact per-room dynamic FDTD grid spacings (preview 11.50 cm, standard 7.18 cm, production 4.93 cm, ultra 3.83 cm) alongside 3 design venues (StoneChurch, ScoringStage, ChamberHall), anechoic mode, and one-click opt-out to manual distance & uniform static sphere.',
      ],
      codeLang: 'CLI · ROOM PRESET SWITCH',
      codeSnippet: 'abras list-sources && abras set-room control-room',
      boundaryNote: 'Only public source IDs, room descriptors, generations, and latency counts cross the client wire.',
    },
  },
  {
    id: 'mesh-import',
    slot: 'SP-02',
    category: '3D Room Scenes',
    accent: 'indigo',
    title: 'Custom 3D Room Geometry & Clean-Room Viewport',
    description:
      'Import real studio shells, desks, consoles, and acoustic obstacles from .obj, .ply, .stl, .gltf/.glb, or JSON room files (--room-json), and inspect across 7 camera views.',
    badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7 Camera Views'],
    spec: {
      id: 'mesh-import',
      tierBadge: 'SPATIAL ENGINE · 3D ROOM SCENES',
      title: 'Custom 3D Room Geometry & Clean-Room Viewport',
      summary:
        'Model your actual room shell and interior furniture obstacles directly inside the ABRAS 3D viewport without intermediate conversion pipelines.',
      highlights: [
        'Imports custom room meshes and interior obstacles from .obj, .ply, .stl, .gltf/.glb, and --room-json scene definitions.',
        'Interactive clean-room viewport supports Overview, Top, Front, Rear, Left, Right, and Listener POV camera views.',
        'Displays speaker aim cones, active vs. passive channel staging, and room-spec vs. static-sphere geometry over gui.room_scene.',
      ],
      codeLang: 'CLI · CUSTOM ROOM SCENE',
      codeSnippet: 'abras set-room json:control_room_scene.json',
      boundaryNote: 'Geometry synthesis runs inside the paired local companion service; the GUI renders public viewport descriptors.',
    },
  },
  {
    id: 'diy-cabinets',
    slot: 'SP-03',
    category: 'Speaker Cabinets',
    accent: 'mint',
    title: 'DIY Physical Speaker Cabinets & Active-Channel Staging',
    description:
      'Place monitors at exact (x, y, z) coordinates, (yaw, pitch, roll) aim angles, and [W × D × H] cabinet dimensions in FreeStanding, FlushWall, or DeskStand mounts with automatic channel probing.',
    badges: ['[W × D × H] Enclosures', 'FreeStanding / FlushWall / DeskStand', 'Dynamic Probing'],
    spec: {
      id: 'diy-cabinets',
      tierBadge: 'SPATIAL ENGINE · DIY SPEAKER CABINETS',
      title: 'DIY Physical Speaker Cabinets & Active-Channel Staging',
      summary:
        'Model loudspeakers as physical studio enclosures in the room and automatically stage only populated channels in multichannel containers.',
      highlights: [
        'Configures exact (x, y, z) positions in meters, (yaw, pitch, roll) aim, and [width, depth, height] physical enclosure dimensions.',
        'Supports FreeStanding, FlushWall, and DeskStand physical mounting modes.',
        'Whole-track active-channel media probing distinguishes active vs. silent channels and schedules a single post-probe EQ refresh.',
      ],
      codeLang: 'JSON · PHYSICAL SPEAKER SLOT',
      codeSnippet: '{"id":"L","pos_m":[-1.2,1.8,1.15],"aim_deg":[30,0,0],"cabinet_m":[0.24,0.29,0.38],"mount":"DeskStand"}',
      boundaryNote: 'Custom DIY speaker arrays support arbitrary 1..64 channel configurations.',
    },
  },
  {
    id: 'donor-brir-xtc',
    slot: 'SP-04',
    category: 'Donors, BRIRs & XTC',
    accent: 'amber',
    title: 'General-Population Donor Picker, Measured BRIRs, XTC & 6-DoF Tracking',
    description:
      'Choose #1 PP91–#5 PP62 measured human heads for 3D spatial localization, SOTA-Human-139-Avg for ultra-neutral stereo reference, or import .sofa files, play 44-ch WAV / 14-ch HeSuVi BRIRs, run stereo XTC, and track live 6-DoF pose.',
    badges: ['#1 PP91–#5 PP62 & 139-Avg', 'Import .sofa & 44-ch BRIR', 'Stereo XTC & 6-DoF'],
    spec: {
      id: 'donor-brir-xtc',
      tierBadge: 'SPATIAL ENGINE · GENERAL-POPULATION DONORS',
      title: 'General-Population Donor Picker, Measured BRIRs, XTC & 6-DoF Tracking',
      summary:
        'Immediate cross-subject spatial accuracy from top benchmarked measured human heads, ultra-neutral stereo reference, existing .sofa libraries, measured WAV BRIRs, stereo XTC, and live head tracking.',
      highlights: [
        'Includes the General-Population Donor Picker (#1 PP91 through #5 PP62 measured human heads for 3D spatial localization + SOTA-Human-139-Avg for ultra-neutral stereo/music reference) and direct .sofa file import.',
        'Imports canonical 44-channel float32 .wav BRIR banks, per-slot stereo WAV directories, and 14-ch HeSuVi .wav files (--import-brir / --hesuvi-out).',
        'Supports stereo loudspeaker crosstalk cancellation (XTC) and 6-DoF live pose from OpenTrack UDP or the Android companion head tracker.',
      ],
      codeLang: 'CLI · DONOR HEAD & BRIR IMPORT',
      codeSnippet: 'abras set-head donor:pp91 && abras --import-brir hrir.wav --brir-out bank.wav',
      boundaryNote: 'Android head-tracking client source lives in crates/abras-track-android with zero engine linkage.',
    },
  },
  {
    id: 'room-hptf-eq',
    slot: 'SP-05',
    category: 'Calibration EQ',
    accent: 'teal',
    title: 'Unified DIY Target & Parametric Band Editor + Final IR High-Frequency Bypass',
    description:
      'Unites Room Correction, HpTF calibration, Fit-to-Target curves (Flat, Spatial Diffuse, Harman, custom user CSV — zero embedded restricted targets), the unified DIY Target & Parametric Band Editor (10-band octave target trims + custom parametric EQ bands) on a 2× tall OLED response graph, and a User-Configurable Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz smooth raised-cosine taper preventing coupler/canal treble spikes).',
    badges: ['DIY 10-Band + Parametric EQ', 'Final IR HF Bypass (4–20 kHz / 9.1 kHz)', '2× OLED Graph · Zero Restricted Targets'],
    spec: {
      id: 'room-hptf-eq',
      tierBadge: 'CALIBRATION · DIY TARGET EQ & FINAL IR HF BYPASS',
      title: 'Unified DIY Target & Parametric Band Editor + Final IR High-Frequency Bypass',
      summary:
        'Transparent room and headphone calibration combining non-flat donor diffuse-field curves, unified 10-band octave target trims + parametric EQ bands, and a smooth raised-cosine Final IR high-frequency bypass.',
      highlights: [
        'Unified DIY Target & Parametric Band Editor merges 10-band octave target trims with full custom parametric EQ band sculpting right over the 2× tall OLED response graph displaying non-flat donor diffuse-field curves.',
        'User-Configurable Final IR High-Frequency Bypass spans 4–20 kHz (default 9.1 kHz) with a smooth raised-cosine taper that prevents artificial coupler/ear-canal treble spikes above the crossover.',
        'Fit-to-Target curve matching supports Flat, Spatial Diffuse, Harman, DIY, or custom user CSV target files — shipping zero embedded restricted proprietary targets.',
      ],
      codeLang: 'CLI · DIY TARGET EQ & HF BYPASS',
      codeSnippet: 'abras apply-settings --json \'{"eq":{"fit_target":"diy","ir_hf_bypass_hz":9100,"custom_csv":null}}\'',
      boundaryNote: 'Ships zero restricted proprietary headphone target curves; users customize 10-band DIY targets, parametric bands, HF bypass, and CSV files freely.',
    },
  },
  {
    id: 'offline-batch-precision',
    slot: 'SP-06',
    category: 'Offline Batch Engine',
    accent: 'mint',
    title: 'Offline Batch Renderer — f32 / f64 Engine Precision & CUDA GPU',
    description:
      'High-throughput offline file and batch rendering with user-selectable Engine Precision: f32 default (2× speed & 2× smaller RAM/VRAM footprint) vs. f64 for mathematical purists, plus CUDA GPU acceleration.',
    badges: ['f32 Default (2× Speed & RAM)', 'f64 Mathematical Purist', 'CUDA GPU Acceleration'],
    spec: {
      id: 'offline-batch-precision',
      tierBadge: 'BATCH ENGINE · PRECISION & GPU',
      title: 'Offline Batch & File Renderer (f32 / f64 & CUDA)',
      summary:
        'Render albums, multichannel stems, and feature-length films offline with selectable floating-point precision and optional CUDA GPU acceleration.',
      highlights: [
        'Engine Precision selector defaults to f32 for 2× throughput and 2× smaller RAM/VRAM footprint.',
        'Switch to f64 precision anytime for mathematical purists and archival double-precision processing.',
        'Optional CUDA GPU acceleration speeds up long spatial convolutions and multichannel batch queues.',
      ],
      codeLang: 'CLI · OFFLINE BATCH PRECISION',
      codeSnippet: 'abras stems/*.flac -o rendered/ --precision f32 --normalize streaming',
      boundaryNote: 'Batch execution runs inside the paired local abras-worker companion service.',
    },
  },
  {
    id: 'object-decoders-bridge',
    slot: 'SP-07',
    category: 'Object Decoders Bridge',
    accent: 'indigo',
    title: 'Auto-Discovered Out-of-Process Object Decoders Bridge',
    description:
      'Automatically discovers system-installed out-of-process object decoders (harletty, omniphony/orender, truehdd, or custom paths in Settings — zero linking) and dynamically updates Upmixer & room speaker wiring to follow decoded beds.',
    badges: ['harletty · orender · truehdd', 'Auto-Discovery + Settings Path', 'Dynamic Bed Rewiring'],
    spec: {
      id: 'object-decoders-bridge',
      tierBadge: 'OBJECT AUDIO · OUT-OF-PROCESS BRIDGE',
      title: 'Object Renderers & Decoders Bridge Auto-Discovery',
      summary:
        'Decode discrete object-based movie and music containers over clean OS process pipes with zero library linking and live speaker-bed adaptation.',
      highlights: [
        'Automatically discovers system-installed out-of-process tools: harletty, omniphony / orender, and truehdd (plus custom binary path overrides in Settings).',
        'Zero linking: external decoders run strictly out-of-process over OS pipes with clean error reporting.',
        'Dynamically updates Upmixer channel routing and 3D room speaker wiring to follow the exact decoded bed layout.',
      ],
      codeLang: 'CLI · BRIDGE PROBE',
      codeSnippet: 'abras bridge --list',
      boundaryNote: 'Zero third-party decoder libraries are linked or redistributed with ABRAS.',
    },
  },
  {
    id: 'mkv-movie-pipeline',
    slot: 'SP-08',
    category: 'MKV-to-MKV Cinema',
    accent: 'amber',
    title: 'MKV-to-MKV Movie Audio Extraction & Remux Pipelines',
    description:
      'Automatic MKVToolNix (mkvextract / mkvmerge) discovery on Linux and Windows — with seamless ffmpeg extraction fallback and optional Settings path override — to extract, spatialize, and remux movie audio cleanly back into .mkv.',
    badges: ['MKVToolNix Auto-Discovery', 'Seamless ffmpeg Fallback', 'Lossless Video Remux'],
    spec: {
      id: 'mkv-movie-pipeline',
      tierBadge: 'CINEMA PIPELINE · MKV-TO-MKV',
      title: 'MKV-to-MKV Movie Audio Pipelines',
      summary:
        'Turn multichannel movie containers into spatialized headphone-ready MKV files in one pass without re-encoding video streams or subtitles.',
      highlights: [
        'Automatically discovers MKVToolNix (mkvextract and mkvmerge) across standard Linux and Windows install locations.',
        'Falls back seamlessly to ffmpeg extraction whenever MKVToolNix is unavailable, with optional manual executable overrides in Settings.',
        'Extracts target audio tracks, renders through your chosen room/donor/mastering chain, and remuxes cleanly back into .mkv.',
      ],
      codeLang: 'CLI · MKV-TO-MKV RENDER',
      codeSnippet: 'abras movie.mkv -o movie_spatial.mkv --precision f32 --normalize cinema',
      boundaryNote: 'External container utilities are invoked strictly out-of-process; original video & subtitle tracks pass through untouched.',
    },
  },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 2 — 68-Format Spatial Routing Matrix (#mastering)
--------------------------------------------------------------------------- */

export type FormatCategoryId = 'planar' | 'height' | 'three-layer' | 'ambisonics' | 'custom';

export interface SpatialFormatEntry {
  id: string;
  name: string;
  channels: number;
  category: FormatCategoryId;
  tag: string;
  bedCount: number;
  heightCount: number;
  bottomCount: number;
  lfeCount: number;
  note: string;
}

export interface FormatCategoryMeta {
  id: FormatCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export const FORMAT_CATEGORIES: readonly FormatCategoryMeta[] = [
  {
    id: 'planar',
    label: 'Planar / Surround',
    shortLabel: 'Planar',
    description: 'Mono through 7.1 surround beds plus ITU LoRo matrix compatibility.',
  },
  {
    id: 'height',
    label: 'Bed + Height',
    shortLabel: 'Bed + Height',
    description: '2-layer immersive layouts from 2.0.2 up to full 9.1.6 studio arrays.',
  },
  {
    id: 'three-layer',
    label: '3-Layer / 22.2 & Cube',
    shortLabel: '3-Layer / 22.2',
    description: 'Zenith top-center, lower-layer (+2B / +3B), 22.2 BS.2051 System H, and 8Ch Cube.',
  },
  {
    id: 'ambisonics',
    label: 'UHJ & Ambisonics',
    shortLabel: 'UHJ & HOA',
    description: '2/3/4-ch UHJ plus 1st–7th order AmbiX (up to 64 ch) and 1st–3rd order FuMa.',
  },
  {
    id: 'custom',
    label: 'Custom 1..64 ch',
    shortLabel: 'Custom DIY',
    description: 'Arbitrary N -> M user-defined speaker arrays with custom coordinates, aim, and cabinet size.',
  },
];

export const SPATIAL_ZONES = ['Bed', 'Height', 'Bottom', 'LFE', 'Center', 'Ambient'] as const;
export type SpatialZone = (typeof SPATIAL_ZONES)[number];

// Exact 68 standard spatial configurations across the 4 standard families
export const SPATIAL_FORMATS: readonly SpatialFormatEntry[] = [
  // 1. Planar / Surround (16)
  { id: '1.0', name: '1.0 Mono', channels: 1, category: 'planar', tag: 'ITU', bedCount: 1, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Single center reference channel' },
  { id: '2.0', name: '2.0 Stereo', channels: 2, category: 'planar', tag: 'ITU', bedCount: 2, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Standard +/-30 deg stereo pair' },
  { id: '2.1', name: '2.1 Stereo', channels: 3, category: 'planar', tag: 'LFE', bedCount: 2, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'Stereo pair with dedicated LFE management' },
  { id: 'loro', name: 'LoRo (ITU)', channels: 2, category: 'planar', tag: 'Matrix', bedCount: 2, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Exact fold-down reference stereo bus' },
  { id: '3.0-lcr', name: '3.0 LCR', channels: 3, category: 'planar', tag: 'Front', bedCount: 3, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Left, Center, Right dialogue-anchored stage' },
  { id: '3.1-lcr', name: '3.1 LCR', channels: 4, category: 'planar', tag: 'Front+LFE', bedCount: 3, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'LCR stage with LFE channel' },
  { id: '3.0-tri', name: '3.0 Triangle', channels: 3, category: 'planar', tag: 'Tri', bedCount: 3, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Front L/R + single rear surround' },
  { id: '3.1-tri', name: '3.1 Triangle', channels: 4, category: 'planar', tag: 'Tri+LFE', bedCount: 3, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'Triangle array with LFE channel' },
  { id: '4.0-quad', name: '4.0 Quad', channels: 4, category: 'planar', tag: 'Quad', bedCount: 4, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Symmetric 4-corner quadraphonic layout' },
  { id: '4.1-quad', name: '4.1 Quad', channels: 5, category: 'planar', tag: 'Quad+LFE', bedCount: 4, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'Quadraphonic layout with LFE channel' },
  { id: '5.0', name: '5.0 Surround', channels: 5, category: 'planar', tag: 'BS.775', bedCount: 5, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'ITU-R BS.775 5-channel horizontal bed' },
  { id: '5.1', name: '5.1 Surround', channels: 6, category: 'planar', tag: 'BS.775', bedCount: 5, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'Broadcast & cinema 5.1 surround standard' },
  { id: '6.0', name: '6.0 Surround', channels: 6, category: 'planar', tag: 'Rear C', bedCount: 6, heightCount: 0, bottomCount: 0, lfeCount: 0, note: '5.0 bed plus rear center surround' },
  { id: '6.1', name: '6.1 Surround', channels: 7, category: 'planar', tag: 'Rear C', bedCount: 6, heightCount: 0, bottomCount: 0, lfeCount: 1, note: '6.0 horizontal bed with LFE' },
  { id: '7.0', name: '7.0 Surround', channels: 7, category: 'planar', tag: 'BS.2051', bedCount: 7, heightCount: 0, bottomCount: 0, lfeCount: 0, note: '7-channel side + rear surround ring' },
  { id: '7.1', name: '7.1 Surround', channels: 8, category: 'planar', tag: 'BS.2051', bedCount: 7, heightCount: 0, bottomCount: 0, lfeCount: 1, note: 'Standard 7.1 surround mixing bed' },

  // 2. Bed + Top Height (26)
  { id: '2.0.2', name: '2.0.2', channels: 4, category: 'height', tag: 'Height', bedCount: 2, heightCount: 2, bottomCount: 0, lfeCount: 0, note: 'Stereo bed + 2 top height speakers' },
  { id: '2.1.2', name: '2.1.2', channels: 5, category: 'height', tag: 'Height', bedCount: 2, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '2.1 bed + 2 top height speakers' },
  { id: '3.0.2', name: '3.0.2', channels: 5, category: 'height', tag: 'Height', bedCount: 3, heightCount: 2, bottomCount: 0, lfeCount: 0, note: 'LCR bed + 2 top height speakers' },
  { id: '3.1.2', name: '3.1.2', channels: 6, category: 'height', tag: 'Height', bedCount: 3, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '3.1 LCR bed + 2 top height speakers' },
  { id: '3.0.4', name: '3.0.4', channels: 7, category: 'height', tag: 'Height', bedCount: 3, heightCount: 4, bottomCount: 0, lfeCount: 0, note: 'LCR bed + 4 overhead speakers' },
  { id: '3.1.4', name: '3.1.4', channels: 8, category: 'height', tag: 'Height', bedCount: 3, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '3.1 LCR bed + 4 overhead speakers' },
  { id: '4.0.2', name: '4.0.2', channels: 6, category: 'height', tag: 'Height', bedCount: 4, heightCount: 2, bottomCount: 0, lfeCount: 0, note: 'Quad bed + 2 overhead speakers' },
  { id: '4.1.2', name: '4.1.2', channels: 7, category: 'height', tag: 'Height', bedCount: 4, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '4.1 Quad bed + 2 overhead speakers' },
  { id: '4.0.4', name: '4.0.4', channels: 8, category: 'height', tag: 'Height', bedCount: 4, heightCount: 4, bottomCount: 0, lfeCount: 0, note: 'Quad bed + 4 overhead speakers' },
  { id: '4.1.4', name: '4.1.4', channels: 9, category: 'height', tag: 'Height', bedCount: 4, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '4.1 Quad bed + 4 overhead speakers' },
  { id: '5.0.2', name: '5.0.2', channels: 7, category: 'height', tag: 'BS.2051 C', bedCount: 5, heightCount: 2, bottomCount: 0, lfeCount: 0, note: '5.0 surround + 2 height channels' },
  { id: '5.1.2', name: '5.1.2', channels: 8, category: 'height', tag: 'BS.2051 C', bedCount: 5, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '5.1 surround + 2 height channels' },
  { id: '5.0.4', name: '5.0.4', channels: 9, category: 'height', tag: 'BS.2051 D', bedCount: 5, heightCount: 4, bottomCount: 0, lfeCount: 0, note: '5.0 surround + 4 overhead channels' },
  { id: '5.1.4', name: '5.1.4', channels: 10, category: 'height', tag: 'BS.2051 D', bedCount: 5, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '5.1 surround + 4 overhead channels' },
  { id: '7.0.2', name: '7.0.2', channels: 9, category: 'height', tag: 'Studio', bedCount: 7, heightCount: 2, bottomCount: 0, lfeCount: 0, note: '7.0 bed + 2 overhead channels' },
  { id: '7.1.2', name: '7.1.2', channels: 10, category: 'height', tag: 'Studio', bedCount: 7, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '7.1 bed + 2 overhead channels' },
  { id: '7.0.4', name: '7.0.4', channels: 11, category: 'height', tag: 'BS.2051 J', bedCount: 7, heightCount: 4, bottomCount: 0, lfeCount: 0, note: '7.0 bed + 4 overhead channels' },
  { id: '7.1.4', name: '7.1.4', channels: 12, category: 'height', tag: 'BS.2051 J', bedCount: 7, heightCount: 4, bottomCount: 0, lfeCount: 1, note: 'Reference 12-ch studio immersive standard' },
  { id: '7.0.6', name: '7.0.6', channels: 13, category: 'height', tag: 'Extended', bedCount: 7, heightCount: 6, bottomCount: 0, lfeCount: 0, note: '7.0 bed + 6 overhead channels' },
  { id: '7.1.6', name: '7.1.6', channels: 14, category: 'height', tag: 'Extended', bedCount: 7, heightCount: 6, bottomCount: 0, lfeCount: 1, note: '7.1 bed + 6 overhead channels' },
  { id: '9.0.2', name: '9.0.2', channels: 11, category: 'height', tag: 'Wide', bedCount: 9, heightCount: 2, bottomCount: 0, lfeCount: 0, note: '9-ch wide bed + 2 heights' },
  { id: '9.1.2', name: '9.1.2', channels: 12, category: 'height', tag: 'Wide', bedCount: 9, heightCount: 2, bottomCount: 0, lfeCount: 1, note: '9.1 wide bed + 2 heights' },
  { id: '9.0.4', name: '9.0.4', channels: 13, category: 'height', tag: 'Wide', bedCount: 9, heightCount: 4, bottomCount: 0, lfeCount: 0, note: '9-ch wide bed + 4 heights' },
  { id: '9.1.4', name: '9.1.4', channels: 14, category: 'height', tag: 'Wide', bedCount: 9, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '9.1 wide bed + 4 heights' },
  { id: '9.0.6', name: '9.0.6', channels: 15, category: 'height', tag: 'Flagship', bedCount: 9, heightCount: 6, bottomCount: 0, lfeCount: 0, note: '9-ch wide bed + 6 top canopy channels' },
  { id: '9.1.6', name: '9.1.6', channels: 16, category: 'height', tag: 'Flagship', bedCount: 9, heightCount: 6, bottomCount: 0, lfeCount: 1, note: '16-channel flagship mixing & monitoring array' },

  // 3. Extended 3-Layer, Bottom & 22.2 (13)
  { id: '11.1-ext', name: '11.1 Extended', channels: 12, category: 'three-layer', tag: '7.1+4H/W', bedCount: 7, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '7.1 bed paired with 4 height/wide channels' },
  { id: '9.1-3l', name: '9.1 (3-Layer)', channels: 10, category: 'three-layer', tag: '3-Layer', bedCount: 5, heightCount: 4, bottomCount: 0, lfeCount: 1, note: '5.1 base with 4-channel elevated layer' },
  { id: '10.1-3l', name: '10.1 (3-Layer)', channels: 11, category: 'three-layer', tag: 'Zenith', bedCount: 5, heightCount: 5, bottomCount: 0, lfeCount: 1, note: '5.1 base + 4 heights + zenith top center' },
  { id: '11.1-3l', name: '11.1 (3-Layer)', channels: 12, category: 'three-layer', tag: 'Zenith', bedCount: 5, heightCount: 6, bottomCount: 0, lfeCount: 1, note: '5.1 base + 5 heights + zenith top center' },
  { id: '13.1-3l', name: '13.1 (3-Layer)', channels: 14, category: 'three-layer', tag: 'Zenith', bedCount: 7, heightCount: 6, bottomCount: 0, lfeCount: 1, note: '7.1 base + 5 heights + zenith top center' },
  { id: '5.0.2+2b', name: '5.0.2+2B', channels: 9, category: 'three-layer', tag: 'Bottom', bedCount: 5, heightCount: 2, bottomCount: 2, lfeCount: 0, note: '5.0.2 with 2 lower-elevation speakers' },
  { id: '5.0.4+2b', name: '5.0.4+2B', channels: 11, category: 'three-layer', tag: 'Bottom', bedCount: 5, heightCount: 4, bottomCount: 2, lfeCount: 0, note: '5.0.4 with 2 lower-elevation speakers' },
  { id: '7.0.4+2b', name: '7.0.4+2B', channels: 13, category: 'three-layer', tag: 'Bottom', bedCount: 7, heightCount: 4, bottomCount: 2, lfeCount: 0, note: '7.0.4 with 2 lower-elevation speakers' },
  { id: '9.0.4+2b', name: '9.0.4+2B', channels: 15, category: 'three-layer', tag: 'Bottom', bedCount: 9, heightCount: 4, bottomCount: 2, lfeCount: 0, note: '9.0.4 with 2 lower-elevation speakers' },
  { id: '5.0.5+3b', name: '5.0.5+3B', channels: 13, category: 'three-layer', tag: '3-Layer', bedCount: 5, heightCount: 5, bottomCount: 3, lfeCount: 0, note: '5-ch bed + 5 top + 3 front-lower speakers' },
  { id: '7.0.7+3b', name: '7.0.7+3B', channels: 17, category: 'three-layer', tag: '3-Layer', bedCount: 7, heightCount: 7, bottomCount: 3, lfeCount: 0, note: '7-ch bed + 7 top + 3 front-lower speakers' },
  { id: '22.2', name: '22.2 (BS.2051 H)', channels: 24, category: 'three-layer', tag: 'Broadcast', bedCount: 10, heightCount: 9, bottomCount: 3, lfeCount: 2, note: 'Full 3-layer broadcast array: 10 bed, 9 top, 3 bottom, 2 LFE' },
  { id: '8ch-cube', name: '8Ch Cube', channels: 8, category: 'three-layer', tag: 'Octophonic', bedCount: 4, heightCount: 4, bottomCount: 0, lfeCount: 0, note: 'Symmetric upper/lower octophonic cube' },

  // 4. UHJ & Ambisonics (13)
  { id: 'uhj-2', name: '2-ch UHJ', channels: 2, category: 'ambisonics', tag: 'UHJ', bedCount: 2, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Stereo-compatible 2-channel UHJ encode/decode' },
  { id: 'uhj-3', name: '3-ch UHJ', channels: 3, category: 'ambisonics', tag: 'UHJ', bedCount: 3, heightCount: 0, bottomCount: 0, lfeCount: 0, note: '3-channel horizontal UHJ spatial stream' },
  { id: 'uhj-4', name: '4-ch UHJ', channels: 4, category: 'ambisonics', tag: 'UHJ 3D', bedCount: 3, heightCount: 1, bottomCount: 0, lfeCount: 0, note: 'Full 4-channel with-height UHJ stream' },
  { id: '1oa-ambix', name: '1OA AmbiX', channels: 4, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 4, heightCount: 0, bottomCount: 0, lfeCount: 0, note: '1st-order Ambisonics (4 channels)' },
  { id: '2oa-ambix', name: '2OA AmbiX', channels: 9, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 5, heightCount: 4, bottomCount: 0, lfeCount: 0, note: '2nd-order Ambisonics (9 channels)' },
  { id: '3oa-ambix', name: '3OA AmbiX', channels: 16, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 8, heightCount: 5, bottomCount: 3, lfeCount: 0, note: '3rd-order Ambisonics (16 channels)' },
  { id: '4oa-ambix', name: '4OA AmbiX', channels: 25, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 10, heightCount: 9, bottomCount: 6, lfeCount: 0, note: '4th-order Ambisonics (25 channels)' },
  { id: '5oa-ambix', name: '5OA AmbiX', channels: 36, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 12, heightCount: 12, bottomCount: 12, lfeCount: 0, note: '5th-order Ambisonics (36 channels)' },
  { id: '6oa-ambix', name: '6OA AmbiX', channels: 49, category: 'ambisonics', tag: 'ACN/SN3D', bedCount: 16, heightCount: 18, bottomCount: 15, lfeCount: 0, note: '6th-order Ambisonics (49 channels)' },
  { id: '7oa-ambix', name: '7OA AmbiX', channels: 64, category: 'ambisonics', tag: '64 ch Pro', bedCount: 22, heightCount: 22, bottomCount: 20, lfeCount: 0, note: '7th-order Ambisonics (full 64-channel spatial bus)' },
  { id: '1oa-fuma', name: '1OA FuMa', channels: 4, category: 'ambisonics', tag: 'MaxN', bedCount: 4, heightCount: 0, bottomCount: 0, lfeCount: 0, note: 'Legacy 1st-order Furse-Malham interchange' },
  { id: '2oa-fuma', name: '2OA FuMa', channels: 9, category: 'ambisonics', tag: 'MaxN', bedCount: 5, heightCount: 4, bottomCount: 0, lfeCount: 0, note: 'Legacy 2nd-order Furse-Malham interchange' },
  { id: '3oa-fuma', name: '3OA FuMa', channels: 16, category: 'ambisonics', tag: 'MaxN', bedCount: 8, heightCount: 5, bottomCount: 3, lfeCount: 0, note: 'Legacy 3rd-order Furse-Malham interchange' },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 2B — 3-Stage Mastering Suite + Loudness Delivery
--------------------------------------------------------------------------- */

export const MASTERING_RACK_CARDS: readonly StudioCardItem[] = [
  {
    id: 'unmask-eq',
    slot: 'STAGE 01',
    category: 'Dynamic Spectral Balance',
    accent: 'teal',
    title: 'Unmask EQ',
    description:
      'Dynamic spectral unmasking with Recover (0..200%), Tame (0..200%), Bias (-100..+100%), Brighten (-100..+100%), equal-loudness boost (-50..+50 dB), draggable band-pass / inverted band-reject handles, sidechain, loudness-matched bypass, and delta audition.',
    badges: ['Recover / Tame 0..200%', 'Band-Pass & Inverted Reject', '64-pt Trace · Sidechain & Delta'],
    spec: {
      id: 'unmask-eq',
      tierBadge: 'MASTERING RACK · STAGE 01',
      title: 'Unmask EQ — Dynamic Spectral Unmasking',
      summary:
        'Clarify masked midrange detail and tame harsh resonances automatically with a live 64-point dynamic gain trace while preserving stereo and surround imaging.',
      highlights: [
        'Controls: Recover (0..200%), Tame (0..200%), Bias (-100..+100%), Brighten (-100..+100%), equal-loudness boost (-50..+50 dB), and Maximum gain (0.5..12 dB).',
        'Draggable Low / High frequency handles support both Band-pass (Low <= High) and inverted Band-reject (Low > High) focus ranges.',
        'Includes internal/external sidechain, loudness-matched bypass, and Audition Delta monitoring.',
      ],
      codeLang: 'JSON · UNMASK EQ STAGE',
      codeSnippet: '{"unmask":{"recover":32,"tame":24,"bias":6,"brighten":4,"boost_db":0,"low_hz":80,"high_hz":18000}}',
      boundaryNote: 'All stage controls map directly to public DTO fields and embedded DAW plugin tabs.',
    },
  },
  {
    id: 'detail-contrast',
    slot: 'STAGE 02',
    category: 'Micro-Dynamics & Clarity',
    accent: 'mint',
    title: 'Detail & Contrast',
    description:
      'Three selectable detail engines (Presence cascade, Warm analytic bank, Linear-phase), interactive 9-band Bias Curve (45 Hz..18 kHz, 8 presets), automatic gain compensation (AGC), -3 dBFS soft-knee saturation, M/S trims, and 16-ch FX mask.',
    badges: ['3 Selectable Engines', '9-Band Bias Curve (8 Presets)', 'AGC · M/S · 16-ch FX Mask'],
    spec: {
      id: 'detail-contrast',
      tierBadge: 'MASTERING RACK · STAGE 02',
      title: 'Detail & Contrast Enhancer',
      summary:
        'Bring forward low-level spatial cues, articulation, and perceived contrast without over-compressing peaks or disturbing LFE headroom.',
      highlights: [
        'Three selectable detail engines: Presence cascade, Warm analytic bank, and Linear-phase.',
        'Interactive 9-band Bias Curve spanning 45 Hz..18 kHz with 8 presets (Flat, Presence focus, Air and sheen, Bass definition, Loudness smile, Warm midrange, Tilt bright, De-harsh).',
        'Includes AGC, -3 dBFS soft-knee saturation, Stereo / Mid / Side modes with M/S trims, and a 16-channel FX mask (LFE bypassed by default).',
      ],
      codeLang: 'JSON · DETAIL & CONTRAST STAGE',
      codeSnippet: '{"detail":{"engine":"linear_phase","depth":38,"bias_preset":"presence_focus","agc":true,"lfe_bypass":true}}',
      boundaryNote: 'Operates consistently across stereo, 7.1.4, 9.1.6, and Ambisonic buses.',
    },
  },
  {
    id: 'tp-limiter',
    slot: 'STAGE 03',
    category: 'True-Peak Protection',
    accent: 'amber',
    title: '8-Style True-Peak Limiter & Shaped Dither',
    description:
      'Transparent, Punchy, Dynamic, Allround, Aggressive, Modern, Bus, and Safe styles with Lookahead (0.1..20 ms), linear/minimum-phase Off..32x oversampling, Steering & Ducking meters, codec clip-margin prediction, and 16/20/24-bit shaped dither.',
    badges: ['8 Limiter Styles', 'Off..32x Linear/Min OS', 'Steering & Ducking', 'ISO 226 Dither'],
    spec: {
      id: 'tp-limiter',
      tierBadge: 'MASTERING RACK · STAGE 03',
      title: '8-Style True-Peak Mastering Limiter & Dither',
      summary:
        'Mastering-grade peak protection for stereo and surround stems with directional image stability telemetry and psychoacoustic noise-shaped dither.',
      highlights: [
        '8 character styles: Transparent, Punchy, Dynamic, Allround, Aggressive, Modern, Bus, and Safe.',
        'Continuous Lookahead (0.1..20 ms), independent Transient link & Release link, surround-layer linking, and Linear-phase or Minimum-phase oversampling (Off..32x).',
        'Live Steering (image stability) & Ducking (gain reduction) meters, codec clip-margin prediction, Unity Gain (1:1), Audition Delta, and 16 / 20 / 24-bit shaped dither (Off / Weighted / ISO 226).',
      ],
      codeLang: 'JSON · TRUE-PEAK LIMITER STAGE',
      codeSnippet: '{"limiter":{"style":"transparent","ceiling_dbtp":-1.0,"oversampling":"16x","phase":"linear","dither":"iso226_24"}}',
      boundaryNote: 'Exact lookahead and oversampling latency is exported straight into DAW PDC sample telemetry.',
    },
  },
  {
    id: 'loudness-meter',
    slot: 'DELIVERY',
    category: 'Loudness & 90%-Peak Guard',
    accent: 'indigo',
    title: 'BS.1770-5 Normalization & Active 90%-Peak Transducer Protection',
    description:
      'Integrated ITU-R BS.1770-5 normalization (-14 / -23 / -24 LUFS) paired with Active 90%-Peak Transducer Protection: when transducer assessment is active (32 Ω Dynamic, 32 Ω Planar, 5" Studio Monitor + custom impedance/sensitivity), a stereo-linked protective gain envelope smoothly limits volume so diaphragm excursion and thermal stress never reach 90% of peak transducer performance (transparent below threshold).',
    badges: ['BS.1770-5 (-14 / -23 / -24 LUFS)', 'Active 90%-Peak Protection', '32 Ω Dynamic / Planar / 5" Monitor', 'Stereo-Linked Envelope'],
    spec: {
      id: 'loudness-meter',
      tierBadge: 'MASTERING RACK · DELIVERY & 90%-PEAK PROTECTION',
      title: 'ITU-R BS.1770-5 Loudness & Active 90%-Peak Transducer Protection',
      summary:
        'Deliver broadcast, cinema, and streaming masters at exact integrated loudness targets while actively shielding headphones and studio monitors from excursion and thermal overload.',
      highlights: [
        'One-flag integrated normalization (--normalize) for streaming (-14 LUFS), ebu (-23 LUFS), atsc (-24 LUFS), and cinema (-24 LUFS), with Momentary, Short-Term, Integrated LUFS, LRA, PLR, and True-Peak latches.',
        'Active 90%-Peak Transducer Protection supports calibrated profiles (32 Ω Dynamic, 32 Ω Planar, 5" Studio Monitor) plus custom impedance and sensitivity calibration.',
        'Stereo-linked protective gain envelope stays completely transparent below threshold and smoothly limits volume so physical diaphragm excursion and thermal stress never reach 90% of peak transducer performance.',
      ],
      codeLang: 'CLI · NORMALIZE & TRANSDUCER PROTECTION',
      codeSnippet: 'abras track.wav -o out/ --normalize streaming --assess',
      boundaryNote: 'Meter and protection telemetry stream over local IPC without interrupting real-time audio callbacks.',
    },
  },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 3 — VST3 & CLAP Tabbed Relay + Exact Samples / PDC
--------------------------------------------------------------------------- */

export interface PdcStageRow {
  id: string;
  field: string;
  stage: string;
  samplesAt48k: number;
  defaultEnabled: boolean;
  locked?: boolean;
  note: string;
}

export const PDC_STAGE_ROWS: readonly PdcStageRow[] = [
  {
    id: 'spatial',
    field: 'spatial_samples',
    stage: 'Spatial Room & Binaural',
    samplesAt48k: 512,
    defaultEnabled: true,
    locked: true,
    note: 'Active room synthesis + head profile frame window',
  },
  {
    id: 'upmix',
    field: 'upmix_samples',
    stage: 'Universal Upmix (N -> M)',
    samplesAt48k: 1024,
    defaultEnabled: true,
    note: 'Phase-coherent multichannel scene analysis & fold-down lock',
  },
  {
    id: 'hptf',
    field: 'hptf_samples',
    stage: 'Room Correction & HpTF EQ',
    samplesAt48k: 2048,
    defaultEnabled: true,
    note: 'Linear-phase Room Correction, HpTF, unified DIY Target/Parametric EQ & Final IR HF Bypass (4–20 kHz)',
  },
  {
    id: 'unmask',
    field: 'unmask_samples',
    stage: 'Unmask EQ Stage',
    samplesAt48k: 256,
    defaultEnabled: true,
    note: 'Dynamic spectral unmasking analysis window',
  },
  {
    id: 'enhance',
    field: 'enhance_samples',
    stage: 'Detail & Contrast Stage',
    samplesAt48k: 256,
    defaultEnabled: true,
    note: 'Linear-phase 9-band detail & micro-dynamics frame',
  },
  {
    id: 'limiter',
    field: 'limiter_samples',
    stage: 'True-Peak Limiter (Lookahead)',
    samplesAt48k: 240,
    defaultEnabled: true,
    note: '5.0 ms lookahead + oversampled BS.1770-5 peak guard',
  },
  {
    id: 'preroll',
    field: 'relay_preroll_samples',
    stage: 'Local Relay Pre-Roll',
    samplesAt48k: 256,
    defaultEnabled: true,
    locked: true,
    note: 'Lock-free ABR1 local IPC jitter-absorption buffer',
  },
  {
    id: 'asio',
    field: 'asio_driver_samples',
    stage: 'ASIO Driver Offset (Optional)',
    samplesAt48k: 128,
    defaultEnabled: false,
    note: 'Reported physical/virtual ASIO hardware round-trip offset',
  },
];

export const PLUGIN_TABS: readonly { id: string; label: string; summary: string }[] = [
  { id: 'easy', label: 'Easy', summary: 'Guided 2-step setup wizard, General-Population Donor Picker, headphone/room pairing, and instant profile synthesis.' },
  { id: 'room', label: 'Room & Speakers', summary: '11 enriched spec-accurate rooms (BS.1116 RFZ + racks, SMPTE baffle/risers, 6 concert halls, opt-out sphere) + 3 venues, 3D import, DIY cabinets & 44-ch BRIRs.' },
  { id: 'head', label: 'Head & HpTF EQ', summary: 'General-Population Donor Picker (#1 PP91–#5 PP62, SOTA-Human-139-Avg, .sofa import), unified DIY Target (10-band octave trims) & Parametric Band Editor, and Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz).' },
  { id: 'upmix', label: 'Upmix (N -> M)', summary: '68-format (1..64 ch) upmixer with Exact Fold-Down Lock, auto-discovered object decoders (harletty/orender/truehdd), dialogue protection, 3-band LFE, zone solo/mute & goniometer.' },
  { id: 'master', label: 'Mastering', summary: 'Unmask EQ, Detail & Contrast (3 engines, 9-band curve), 8-style True-Peak Limiter with Steering/Ducking & dither, and Active 90%-Peak Transducer Protection.' },
  { id: 'monitor', label: 'Monitor / ABX / Samples', summary: 'Loudness-matched Wet/Dry A/B, salt-committed blind ABX, backend inspector, and live per-stage Samples / PDC HUD.' },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 3B — Cross-Platform Real-Time Audio Backends
--------------------------------------------------------------------------- */

export interface BackendSpec {
  id: string;
  platform: 'Linux' | 'Windows';
  name: string;
  modeTag: string;
  accent: 'teal' | 'mint' | 'amber' | 'indigo';
  summary: string;
  features: readonly string[];
  spec: SpecDetail;
}

export const AUDIO_BACKENDS: readonly BackendSpec[] = [
  {
    id: 'linux-pipewire',
    platform: 'Linux',
    name: 'PipeWire RealTime',
    modeTag: 'RT_PROCESS · SCHED_FIFO · MLOCK',
    accent: 'teal',
    summary:
      'Primary Linux real-time graph backend exposing a virtual multichannel sink with real-time thread scheduling, locked memory, and glitch-free wet/dry A/B.',
    features: [
      'Real-time RT_PROCESS scheduling under SCHED_FIFO with locked audio memory',
      'Zero-allocation audio callback path paired with lock-free meter telemetry rings',
      'System-wide desktop & multichannel workstation monitoring over Unix domain sockets',
    ],
    spec: {
      id: 'linux-pipewire',
      tierBadge: 'REAL-TIME BACKEND · LINUX',
      title: 'PipeWire RealTime Backend',
      summary:
        'Native Linux audio daemon exposing virtual multichannel sinks and live local IPC control without network listeners.',
      highlights: [
        'Runs audio callbacks with RT priority scheduling and locked buffers for deterministic low-jitter playback.',
        'Supports live room/head switching, loudness-matched A/B, and head tracking without restarting apps.',
        'Publishes exact sample quantum and stage latencies to local CLI, GUI, and DAW relay plugins.',
      ],
      codeLang: 'UNIX SOCKET · CONTROL',
      codeSnippet: 'ABRAS_DAEMON_SOCKET="$XDG_RUNTIME_DIR/abras-pipewire.sock" abras state',
      boundaryNote: 'Audio hardware I/O remains strictly inside the local audio service process.',
    },
  },
  {
    id: 'linux-jack',
    platform: 'Linux',
    name: 'JACK RealTime',
    modeTag: '1..64 Input Ports · Fixed Quantum',
    accent: 'mint',
    summary:
      'Direct JACK real-time port registration exposing 1..64 spatial input ports and calibrated stereo binaural output for Linux studio patchbays.',
    features: [
      'Registers 1..64 input ports mapped cleanly into active spatial room speakers',
      'Lock-free fixed-quantum callback synchronized to the studio JACK transport clock',
      'Exact sample-accurate port latency telemetry (gui.jack_query_status)',
    ],
    spec: {
      id: 'linux-jack',
      tierBadge: 'REAL-TIME BACKEND · LINUX',
      title: 'JACK RealTime Backend',
      summary:
        'Integrates ABRAS binaural spatial monitoring directly into pro-audio Linux JACK graphs and studio patchbays.',
      highlights: [
        'Supports 1..64 discrete spatial input ports downmixed cleanly to calibrated binaural headphones.',
        'Maintains zero dynamic heap allocation on the real-time JACK process callback.',
        'Interoperates cleanly with native JACK and PipeWire-JACK workstation sessions.',
      ],
      codeLang: 'CLI · QUERY TELEMETRY',
      codeSnippet: 'abras subscribe --hz 20 --count 1',
      boundaryNote: 'Controlled identically via public local IPC and worker_rpc operations.',
    },
  },
  {
    id: 'linux-alsa',
    platform: 'Linux',
    name: 'Direct ALSA RealTime',
    modeTag: 'hw: / plughw: · 5-Format Hardware Ladder',
    accent: 'amber',
    summary:
      'Direct hardware PCM output via ALSA hw:, plughw:, and default endpoints using a deterministic 5-format hardware negotiation ladder for bit-transparent DAC playback.',
    features: [
      'Direct hw: / plughw: / default endpoint enumeration (gui.alsa_list_devices)',
      'Deterministic 5-format hardware PCM negotiation ladder avoiding forced desktop resampling',
      'Exact hardware ring delay fed directly into session Samples / PDC reporting',
    ],
    spec: {
      id: 'linux-alsa',
      tierBadge: 'REAL-TIME BACKEND · LINUX',
      title: 'Direct ALSA RealTime Backend',
      summary:
        'Drive dedicated USB or PCIe mastering converters directly on Linux with minimal latency overhead and native sample-rate lock.',
      highlights: [
        'Enumerates hardware endpoints and queries native device capabilities via gui.alsa_list_devices and gui.alsa_query_capabilities.',
        'Negotiates optimal hardware sample format automatically along a deterministic 5-format PCM ladder.',
        'Reports exact hardware period and buffer latency in samples to local clients.',
      ],
      codeLang: 'CLI · DAEMON STATUS',
      codeSnippet: 'abras state',
      boundaryNote: 'Public client binaries never open ALSA devices directly; all I/O stays in the paired local daemon.',
    },
  },
  {
    id: 'win-wasapi',
    platform: 'Windows',
    name: 'Event-Driven WASAPI Shared & Exclusive',
    modeTag: 'Shared Loopback · Exclusive DAC · MMCSS',
    accent: 'indigo',
    summary:
      'Event-driven Windows audio backend covering both Shared-mode loopback monitoring (with process exclusion) and Exclusive-mode low-latency DAC output under Pro Audio scheduling.',
    features: [
      'Event-driven Shared loopback capture with feedback-loop process exclusion',
      'Exclusive-mode output (--mode exclusive) with --render-only or separate capture endpoint',
      'Local owner-only Windows named pipes refusing remote network clients',
    ],
    spec: {
      id: 'win-wasapi',
      tierBadge: 'REAL-TIME BACKEND · WINDOWS',
      title: 'Event-Driven WASAPI Shared & Exclusive',
      summary:
        'Native Windows desktop and mastering audio host combining zero-friction Shared loopback with bit-transparent Exclusive DAC playback.',
      highlights: [
        'Event-driven buffer pacing scheduled under Windows MMCSS Pro Audio priority.',
        'Supports process-excluded loopback capture or virtual cable routing for zero feedback.',
        'Uses local owner-only named pipes (\\\\.\\pipe\\abras-relay-<user>-<instance>) for local IPC.',
      ],
      codeLang: 'POWERSHELL · NAMED PIPE',
      codeSnippet: '$env:ABRAS_RELAY_PIPE = "\\\\.\\pipe\\abras-relay-studio-default"; abras state',
      boundaryNote: 'Named pipes enforce an owner-only security descriptor and refuse remote connections.',
    },
  },
  {
    id: 'win-asio',
    platform: 'Windows',
    name: 'Clean-Room ASIO Host & "ABRAS Virtual ASIO"',
    modeTag: 'Direct ASIO Driver · Multichannel Virtual DAW Bus',
    accent: 'teal',
    summary:
      'Clean-room Windows ASIO host integration for studio converters alongside the "ABRAS Virtual ASIO" multichannel virtual device for ASIO-first DAWs.',
    features: [
      'Enumerates installed ASIO drivers, buffer sizes, and native driver control panels',
      '"ABRAS Virtual ASIO" exposes multichannel DAW buses directly into ABRAS monitoring',
      'Exact driver input/output latency reported into asio_driver_samples & total DAW PDC',
    ],
    spec: {
      id: 'win-asio',
      tierBadge: 'REAL-TIME BACKEND · WINDOWS ASIO',
      title: 'Clean-Room ASIO Host & "ABRAS Virtual ASIO"',
      summary:
        'Low-latency studio ASIO workflow on Windows — driving physical ASIO interfaces directly or presenting a multichannel virtual ASIO bus straight to your DAW.',
      highlights: [
        'Exposes gui.asio_list_drivers, gui.asio_query_capabilities, and gui.asio_open_control_panel over worker_rpc.',
        'Zero-allocation format conversion on the real-time ASIO callback thread.',
        'Feeds exact ASIO driver sample latency directly into total_pdc_samples telemetry.',
      ],
      codeLang: 'POWERSHELL · ASIO LAUNCH',
      codeSnippet: 'abras-gui --autostart-daemon',
      boundaryNote: 'Implemented clean-room from standard Windows COM binary interoperability rules.',
    },
  },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 3C — Public CLI, Local IPC & MCP Reference Cards
--------------------------------------------------------------------------- */

export interface ReferenceCard {
  id: string;
  badge: string;
  title: string;
  summary: string;
  codeLang: string;
  snippet: string;
  notes: readonly string[];
  spec: SpecDetail;
}

export const REFERENCE_CARDS: readonly ReferenceCard[] = [
  {
    id: 'ref-cli',
    badge: 'PUBLIC CLI · abras',
    title: 'Command-Line Controller & Offline Batch Renderer',
    summary:
      'Scriptable local CLI emitting one compact JSON object per line with typed exit codes (0..7) for live control, offline f32/f64 + CUDA batch rendering, MKV-to-MKV movie pipelines, and auto-discovered object decoders.',
    codeLang: 'SHELL · CLI VERBS',
    snippet: [
      '# Live daemon state, room / donor & A-B switching',
      'abras state',
      'abras list-sources && abras set-room control-room',
      'abras set-head donor:pp91 && abras set-ab-side a',
      'abras subscribe --hz 20 --count 5',
      '',
      '# Offline f32 batch or MKV-to-MKV movie render',
      'abras movie.mkv -o out/ --precision f32 --normalize cinema',
    ].join('\n'),
    notes: [
      'Socket precedence: --socket -> $ABRAS_DAEMON_SOCKET -> runtime dir',
      'Auto-discovers mkvextract/mkvmerge (ffmpeg fallback) & harletty/orender/truehdd',
    ],
    spec: {
      id: 'ref-cli',
      tierBadge: 'AUTOMATION · PUBLIC CLI',
      title: 'Public CLI Reference (abras)',
      summary:
        'Automate live monitoring, offline f32/f64 + CUDA batch rendering, MKV-to-MKV movie pipelines, BRIR conversion, and transducer protection cleanly from shell scripts.',
      highlights: [
        'Live commands: state, list-sources, set-room, set-head, set-ab-side, set-match-gain-db, set-output-gain-db, apply-settings, subscribe, shutdown.',
        'Paired commands: render (--precision f32|f64, CUDA GPU, MKV-to-MKV remux), monitor, hptf, export, bridge (auto-discovered harletty/orender/truehdd), presets, benchmark, and --assess.',
        'Typed exit codes 0..7 with strict pre-wire validation before opening any socket.',
      ],
      codeLang: 'SHELL · STANDALONE OFFLINE RENDER',
      codeSnippet: 'abras --socket "$OFFLINE_SOCKET" render master.wav -o master_binaural.flac --precision f32 --profile studio --depth s24',
      boundaryNote: 'Open-source in crates/abras-cli under PolyForm-Noncommercial-1.0.0.',
    },
  },
  {
    id: 'ref-ipc',
    badge: 'LOCAL IPC · ABS1 / RELAY v2 / ABR1',
    title: 'Worker JSON-RPC & ABR1 PCM Protocol',
    summary:
      'Local-only Unix domain sockets and owner-only Windows named pipes carrying JSON-lines control v1/v2, multiplexed ABS1 worker_rpc (28 operations), and 28-byte-header ABR1 binary PCM.',
    codeLang: 'JSON-LINES · RELAY v2 & ABR1',
    snippet: [
      '// Control plane (local socket / named pipe)',
      '{"v":2,"id":1,"cmd":"relay_hello","protocol":2}',
      '{"v":2,"id":2,"cmd":"set_room","target":"studio"}',
      '',
      '// Sibling PCM handshake + 28-byte ABR1 frames',
      '{"v":2,"cmd":"pcm_open","mode":"relay",',
      ' "rate":48000,"channels":2,"format":"f32le"}',
    ].join('\n'),
    notes: [
      '28 typed gui.* / cli.invoke operations + 6 streaming event topics over ABS1',
      'Zero network listeners — strictly local IPC with named refusal codes',
    ],
    spec: {
      id: 'ref-ipc',
      tierBadge: 'AUTOMATION · LOCAL IPC PROTOCOL',
      title: 'Control v1, Relay v2, ABR1 PCM & ABS1 Worker RPC',
      summary:
        'Public local wire contracts cleanly separating open-source clients and DAW plugins from the paired companion worker and audio daemon.',
      highlights: [
        'Relay v2 adds relay_hello capability negotiation, async room/head selection with generation ordering, exact sample_latency_breakdown, and 60 Hz meter events.',
        'Sibling PCM plane carries 28-byte little-endian ABR1 headers (audio, flush, keepalive) + f32le samples.',
        'ABS1 length-prefixed multiplexed stdio RPC connects paired clients to libexec/abras/abras-worker.',
      ],
      codeLang: 'JSON · RELAY HELLO REPLY',
      codeSnippet: '{"v":2,"id":1,"ok":true,"relay":{"protocol":2,"rates":[44100,48000,96000,192000],"max_payload_bytes":65536,"total_pdc_samples":4592,"session":"free"}}',
      boundaryNote: 'Wire codecs and transports live in crates/abras-client-protocol and crates/abras-relay-protocol.',
    },
  },
  {
    id: 'ref-mcp',
    badge: 'MCP STDIO · 23 TOOLS',
    title: 'JSON-RPC 2.0 MCP Server (abras-mcp)',
    summary:
      'Connect studio automation and AI assistants over standard stdio JSON-RPC 2.0 (MCP 2025-11-25) with 6 read-only tools enabled by default and 17 write-gated tools.',
    codeLang: 'JSON-RPC 2.0 · MCP STDIO',
    snippet: [
      '# Read-only default (6 tools); add',
      '# --enable-writes for 17 mutating tools',
      'abras-mcp --service-protocol shared',
      '',
      '// JSON-RPC 2.0 tool discovery on stdio',
      '{"jsonrpc":"2.0","id":1,',
      ' "method":"tools/list","params":{}}',
    ].join('\n'),
    notes: [
      '6 read-only inspection/plan tools active out of the box',
      '17 write tools require both --enable-writes and writable service authorization',
    ],
    spec: {
      id: 'ref-mcp',
      tierBadge: 'AUTOMATION · MCP STDIO SERVER',
      title: 'Model Context Protocol Stdio Server (abras-mcp)',
      summary:
        'Automate studio diagnostics, profile validation, renders, and SOFA/PEQ exports safely over local stdio without opening network ports.',
      highlights: [
        'One UTF-8 JSON-RPC 2.0 message per line on stdout; diagnostics isolated strictly to stderr.',
        'Exposes 23 public shared tools (6 read-only by default + 17 mutating tools behind --enable-writes).',
        'Supports paired worker catalog discovery as well as standalone local socket adapters.',
      ],
      codeLang: 'SHELL · EXPLICIT SOCKET MODE',
      codeSnippet: 'abras-mcp --service-socket "$XDG_RUNTIME_DIR/abras-dsp.sock"',
      boundaryNote: 'Public crates/abras-mcp and crates/abras-mcp-protocol link zero private engine code.',
    },
  },
];

/* ---------------------------------------------------------------------------
   Feature Showcase 4 — Desktop Installation & Quick Start (#install)
--------------------------------------------------------------------------- */

export interface InstallTabSpec {
  id: string;
  label: string;
  badge: string;
  title: string;
  summary: string;
  codeLang: string;
  command: string;
  steps: readonly string[];
  note: string;
}

export const INSTALL_TABS: readonly InstallTabSpec[] = [
  {
    id: 'linux-releases',
    label: 'Linux Pre-Compiled',
    badge: 'LINUX x86-64-v2 / v3 / v4 · FMA & NO-FMA',
    title: 'Linux Desktop — Pre-Compiled AppImage, Engine Worker & VST3/CLAP',
    summary:
      'Download ready-to-run Linux packages straight from GitHub Releases — no compiling required. Grab the Open GUI/CLI/MCP AppImage + VST3/CLAP plugins alongside the matching abras-worker Engine Worker archive for your CPU tier (x86-64-v2, v3, or v4) in Fast-Math (FMA) default or No-FMA purist flavor.',
    codeLang: 'BASH · LINUX PRE-COMPILED RELEASE',
    command: [
      '# 1. Download matching Open GUI AppImage + Engine Worker from:',
      `#    ${PUBLIC_RELEASES_URL}`,
      '#    Pick your CPU tier: x86-64-v2 | x86-64-v3 (AVX2) | x86-64-v4 (AVX-512)',
      '#    Pick math flavor:   fma (default, fastest) | nofma (mathematical purist)',
      '',
      '# 2. Unpack Engine Worker & install pre-compiled VST3 / CLAP plugins',
      'chmod +x ABRAS-*-x86-64-v3-fma.AppImage',
      'tar -xf abras-worker-linux-x86-64-v3-fma.tar.zst -C ~/.local/libexec/abras/',
      'tar -xf abras-plugins-linux-x86-64-v3-fma.tar.zst -C ~/',
      '',
      '# 3. Launch 6-tab desktop studio with local RT daemon',
      './ABRAS-*-x86-64-v3-fma.AppImage --autostart-daemon',
    ].join('\n'),
    steps: [
      'Zero compilation: pre-compiled ABRAS.AppImage (Open GUI, CLI, MCP) + VST3/CLAP plugins + abras-worker Engine Worker publish directly on GitHub Releases.',
      'Choose x86-64-v2 (broad compatibility), x86-64-v3 (AVX2/FMA3 sweet spot), or x86-64-v4 (AVX-512), each offered in Fast-Math (FMA) and No-FMA purist flavors.',
      'Live monitoring connects automatically to PipeWire RT, JACK RT, or Direct ALSA via $XDG_RUNTIME_DIR/abras-pipewire.sock.',
    ],
    note: 'Match the CPU tier and FMA / No-FMA flavor across your Open GUI package and paired abras-worker Engine Worker archive. Optional contributor source-build notes live in the WIP & Labs section below.',
  },
  {
    id: 'windows-releases',
    label: 'Windows Pre-Compiled',
    badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA & NO-FMA',
    title: 'Windows x64 — Pre-Compiled Open GUI, Engine Worker & VST3/CLAP',
    summary:
      'Download pre-compiled Windows .zip release bundles directly from GitHub Releases — no toolchain or compiling required. Extract the Open GUI/CLI/MCP + VST3/CLAP + abras-worker.exe bundle for your CPU tier in Fast-Math (FMA) default or No-FMA purist flavor.',
    codeLang: 'POWERSHELL · WINDOWS PRE-COMPILED RELEASE',
    command: [
      '# 1. Download matching Windows x64 Open GUI + Engine Worker .zip from:',
      `#    ${PUBLIC_RELEASES_URL}`,
      '#    Tiers: x86-64-v2 | x86-64-v3 (AVX2) | x86-64-v4 (AVX-512)',
      '#    Flavors: fma (default) | nofma (mathematical purist)',
      '',
      '# 2. Extract bundle & install pre-compiled VST3 / CLAP DAW plugins',
      'Expand-Archive .\\ABRAS-windows-x86-64-v3-fma.zip -DestinationPath "$env:LOCALAPPDATA\\ABRAS"',
      'Copy-Item "$env:LOCALAPPDATA\\ABRAS\\plugins\\abras_relay_vst3.dll" "$env:ProgramFiles\\Common Files\\VST3\\"',
      'Copy-Item "$env:LOCALAPPDATA\\ABRAS\\plugins\\abras_relay_clap.dll" "$env:ProgramFiles\\Common Files\\CLAP\\"',
      '',
      '# 3. Launch desktop studio (WASAPI Shared/Exclusive or ASIO)',
      '& "$env:LOCALAPPDATA\\ABRAS\\bin\\abras-gui.exe" --autostart-daemon',
    ].join('\n'),
    steps: [
      'Pre-compiled .zip archives include bin\\abras-gui.exe, bin\\abras.exe, bin\\abras-mcp.exe, VST3/CLAP DLLs, and libexec\\abras\\abras-worker.exe.',
      'Available across x86-64-v2, x86-64-v3, and x86-64-v4 in both Fast-Math (FMA) default and No-FMA purist flavors.',
      'Routes live audio over Event-Driven WASAPI Shared/Exclusive or clean-room ASIO / "ABRAS Virtual ASIO" using owner-only local named pipes.',
    ],
    note: 'Portable setups can also export 14-ch HeSuVi WAV + Equalizer APO config.txt directly from Easy Mode with zero system audio hooks.',
  },
  {
    id: 'cpu-tiers-fma',
    label: 'CPU Tiers & FMA / No-FMA',
    badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
    title: 'CPU Microarchitecture Tiers & Fast-Math (FMA) vs. No-FMA Selection Matrix',
    summary:
      'Every GitHub Release publishes both the Engine Worker (abras-worker) and Open GUI / Client + DAW Plugin packages across three x86-64 microarchitecture tiers and two floating-point math flavors.',
    codeLang: 'TEXT · RELEASE FLAVOR SELECTION MATRIX',
    command: [
      '# Check your highest supported x86-64 tier on Linux:',
      '/lib64/ld-linux-x86-64.so.2 --help | grep "supported, searched"',
      '',
      '# Microarchitecture tiers (published for BOTH Engine Worker & Open GUI):',
      '#   x86-64-v2   SSE4.2 / POPCNT — broadest compatibility on older x64 CPUs',
      '#   x86-64-v3   AVX2 + FMA3     — recommended sweet spot for modern Ryzen / Core',
      '#   x86-64-v4   AVX-512         — peak vector throughput on supported workstations',
      '',
      '# Floating-point math flavors (each tier ships both):',
      '#   fma         Default fast-math FMA builds — highest RT & offline throughput',
      '#   nofma       Zero-FMA purist builds       — strict IEEE-754 non-fused parity',
    ].join('\n'),
    steps: [
      'Unsure which tier to pick? Most desktops and laptops made since 2015 support x86-64-v3; fall back to x86-64-v2 on older CPUs or step up to x86-64-v4 on AVX-512 machines.',
      'Fast-Math (FMA) is the default for everyday mixing, gaming, and batch renders; No-FMA purist (nofma) builds avoid fused multiply-add contraction for strict cross-platform reproducibility.',
      'Both the Open GUI / CLI / MCP / VST3 / CLAP bundle and the paired Engine Worker (abras-worker) ship in matching tier + flavor pairs on GitHub Releases.',
    ],
    note: 'Inside the app, offline batch rendering also lets you toggle f32 (default — 2× speed & 2× smaller RAM/VRAM) vs. f64 precision independently of your release build flavor.',
  },
  {
    id: 'object-mkv-setup',
    label: 'Object Decoders & MKV',
    badge: 'AUTO-DISCOVERED OUT-OF-PROCESS TOOLS · ZERO LINKING',
    title: 'Optional Companion Tools — Object Decoders & MKVToolNix',
    summary:
      'Install standard system object-audio decoders and MKVToolNix once — ABRAS discovers them automatically on Linux and Windows (with Settings path overrides and seamless ffmpeg fallback) with zero in-process library linking.',
    codeLang: 'SHELL · OPTIONAL SYSTEM COMPANION TOOLS',
    command: [
      '# Linux (Arch / Debian / Fedora) — install MKVToolNix & ffmpeg:',
      'sudo pacman -S mkvtoolnix-cli ffmpeg        # Arch / CachyOS',
      '# sudo apt install mkvtoolnix ffmpeg        # Debian / Ubuntu',
      '',
      '# Windows (winget) — install MKVToolNix & ffmpeg:',
      '# winget install MoritzBunkus.MKVToolNix Gyan.FFmpeg',
      '',
      '# Out-of-process object decoders auto-discovered on PATH or via Settings:',
      '#   harletty | omniphony / orender | truehdd',
      'abras bridge --list',
    ].join('\n'),
    steps: [
      'Object Renderers & Decoders Bridge auto-discovers harletty, omniphony/orender, and truehdd (or custom paths in Settings) and dynamically updates Upmixer & room speaker wiring to follow decoded beds.',
      'MKV-to-MKV movie pipelines auto-discover mkvextract and mkvmerge on Linux and Windows, falling back seamlessly to ffmpeg extraction whenever MKVToolNix is absent.',
      'All companion utilities run strictly out-of-process over OS pipes with zero third-party decoder libraries linked into ABRAS.',
    ],
    note: 'Both MKVToolNix and object decoders are optional — stereo, surround, Ambisonics, WAV/FLAC/MKA rendering, and real-time monitoring work out of the box without them.',
  },
];

/* ---------------------------------------------------------------------------
   Work In Progress & Experimental Labs (#wip-labs)
--------------------------------------------------------------------------- */

export const WIP_LABS_CARDS: readonly StudioCardItem[] = [
  {
    id: 'wip-personal-scans',
    slot: 'WIP-01',
    category: 'WIP · Personalization',
    accent: 'amber',
    title: 'Personal Head & Ear Scans (WIP / Labs)',
    description:
      'In-progress personal head and pinna scan workflows (abras-scan, metric ID-1 card / AprilTag scaling, and ear-geometry grafting) kept in Labs while the production app defaults to the benchmarked General-Population Donor Picker.',
    badges: ['WIP / Labs Track', 'abras-scan', 'Metric Scale Anchors'],
    spec: {
      id: 'wip-personal-scans',
      tierBadge: 'WIP & LABS · PERSONAL HEAD SCANS',
      title: 'Personal Head & Ear Scans (WIP / Labs)',
      summary:
        'Experimental personal head and ear calibration pipeline under active validation — separate from the production General-Population Donor Picker (#1 PP91–#5 PP62 & SOTA-Human-139-Avg).',
      highlights: [
        'Explores calibrated personal ear/head scanning with physical ID-1 card or AprilTag metric reference anchors.',
        'Production users today should rely on the General-Population Donor Picker (#1 PP91–#5 PP62 for 3D localization, SOTA-Human-139-Avg for neutral stereo) or existing .sofa imports.',
        'Will graduate out of WIP / Labs once end-to-end consumer capture reliability matches studio donor benchmarks.',
      ],
      boundaryNote: 'Experimental R&D feature — not part of the default Easy Mode or production desktop onboarding flow.',
    },
  },
  {
    id: 'wip-photogrammetry',
    slot: 'WIP-02',
    category: 'WIP · Capture',
    accent: 'indigo',
    title: 'Multi-View Photogrammetry Capture (WIP / Labs)',
    description:
      'Experimental smartphone and multi-view camera capture protocols for turntable and guided ring photography, exposure normalization, and sparse-to-dense correspondence checks.',
    badges: ['WIP / Labs Track', 'Smartphone / Multi-View', 'Guided Ring Capture'],
    spec: {
      id: 'wip-photogrammetry',
      tierBadge: 'WIP & LABS · PHOTOGRAMMETRY CAPTURE',
      title: 'Multi-View Photogrammetry Capture (WIP / Labs)',
      summary:
        'Research capture pipeline investigating repeatable smartphone and multi-camera ring acquisitions for future personal ear/head geometry workflows.',
      highlights: [
        'Tests multi-view capture guidance, lighting consistency diagnostics, and metric scale verification.',
        'Designed to work offline on desktop hardware without uploading personal biometric imagery to cloud servers.',
        'Remains strictly in WIP / Labs while capture tolerances and camera-sensor variance are hardened.',
      ],
      boundaryNote: 'Local-only experimental capture research; no cloud upload or external processing services.',
    },
  },
  {
    id: 'wip-mesh-solver',
    slot: 'WIP-03',
    category: 'WIP · Acoustic Solver',
    accent: 'teal',
    title: '3D Head/Pinna Mesh & Acoustic Solver Pipeline (WIP / Labs)',
    description:
      'Experimental 3D head and pinna surface mesh reconstruction, watertight remeshing, and boundary acoustic solver pipeline targeting future custom .sofa output.',
    badges: ['WIP / Labs Track', 'Head/Pinna Mesh', 'Future Custom .sofa'],
    spec: {
      id: 'wip-mesh-solver',
      tierBadge: 'WIP & LABS · MESH & SOLVER PIPELINE',
      title: '3D Head/Pinna Mesh & Acoustic Solver Pipeline (WIP / Labs)',
      summary:
        'End-to-end experimental geometry-to-acoustics pipeline converting reconstructed head/pinna surfaces into personalized directional acoustic profiles.',
      highlights: [
        'Focuses on clean watertight head/pinna surface preparation and high-frequency directional acoustic simulation.',
        'Targets standard AES69 .sofa output compatible with ABRAS and third-party spatial audio tools.',
        'Kept in WIP / Labs pending broader cross-subject listening verification against measured HUTUBS/SADIE benchmarks.',
      ],
      boundaryNote: 'Public overview only; internal solver internals remain outside public client crates.',
    },
  },
  {
    id: 'wip-experimental-labs',
    slot: 'WIP-04',
    category: 'Labs · Ctrl+9 & Source',
    accent: 'mint',
    title: 'Experimental Labs (Ctrl+9) — Ozaki-2 Precision & Optional Source-Build Notes',
    description:
      'Hidden studio Labs drawer unlocked with Ctrl+9 for Ozaki-2 extended-precision research experiments, plus optional contributor notes for compiling open-source client shells from source.',
    badges: ['Ctrl+9 Labs Unlock', 'Ozaki-2 Precision', 'Optional Contributor Source Build'],
    spec: {
      id: 'wip-experimental-labs',
      tierBadge: 'WIP & LABS · CTRL+9 & SOURCE NOTES',
      title: 'Experimental Labs (Ctrl+9), Ozaki-2 Precision & Optional Source-Build Notes',
      summary:
        'Power-user experimental controls unlocked inside ABRAS via Ctrl+9 alongside optional developer source-build notes moved out of the primary pre-compiled Install flow.',
      highlights: [
        'Press Ctrl+9 inside the desktop studio to toggle Experimental Labs, including Ozaki-2 extended-precision testing modes.',
        'Standard users should install pre-compiled Linux & Windows builds (x86-64-v2/v3/v4, FMA & No-FMA) from GitHub Releases — compiling is never required.',
        'Contributors modifying open-source GUI, CLI, MCP, or VST3/CLAP relay shells can build the public Rust workspace locally with stable Rust (edition 2024, floor 1.100) and run offline tests against synthetic loopback mocks.',
      ],
      codeLang: 'BASH · OPTIONAL CONTRIBUTOR BUILD (PUBLIC SHELLS ONLY)',
      codeSnippet: [
        '# Most users: use pre-compiled GitHub Releases instead!',
        '# Optional contributor build of public open-source client shells:',
        'cargo build --locked --release --workspace --features paired-install',
        'cargo test --offline --locked --workspace',
      ].join('\n'),
      boundaryNote: 'Public client crates compile strictly with zero private engine dependencies.',
    },
  },
];

/* ---------------------------------------------------------------------------
   General-Population Head Benchmark — Measured Human Heads vs Average Merges
--------------------------------------------------------------------------- */

export interface HrtfBenchmarkRow {
  id: string;
  candidate: string;
  jUniv: string;
  qe: string;
  cvar75Qe: string;
  pe: string;
  pbc: string;
  ext: string;
  selfQe: string;
  sadieZeroShot: string;
  rowKind: 'localization' | 'human' | 'neutral' | 'merge' | 'dummy';
  bestCells?: readonly ('jUniv' | 'qe' | 'cvar75Qe' | 'pe' | 'pbc' | 'ext' | 'selfQe' | 'sadieZeroShot')[];
}

export const HRTF_BENCHMARK_ROWS: readonly HrtfBenchmarkRow[] = [
  {
    id: 'pp91',
    candidate: '#1 PP91 (top1_pp91.sofa)',
    jUniv: '1.0887',
    qe: '22.34%',
    cvar75Qe: '30.86%',
    pe: '42.39°',
    pbc: '1.300 sones',
    ext: '0.290',
    selfQe: '12.52%',
    sadieZeroShot: '1.4509 / 25.11% / 2.711',
    rowKind: 'localization',
    bestCells: ['jUniv', 'qe', 'sadieZeroShot'],
  },
  {
    id: 'pp76',
    candidate: '#2 PP76 (top2_pp76.sofa)',
    jUniv: '1.1134',
    qe: '22.72%',
    cvar75Qe: '30.45%',
    pe: '42.62°',
    pbc: '1.371',
    ext: '0.285',
    selfQe: '12.00%',
    sadieZeroShot: '1.5707 / 26.41% / 2.895',
    rowKind: 'human',
    bestCells: ['cvar75Qe', 'selfQe'],
  },
  {
    id: 'pp52',
    candidate: '#3 PP52 (top3_pp52.sofa)',
    jUniv: '1.1286',
    qe: '25.28%',
    cvar75Qe: '32.73%',
    pe: '42.13°',
    pbc: '1.266',
    ext: '0.288',
    selfQe: '14.07%',
    sadieZeroShot: '1.5404 / 29.29% / 2.556',
    rowKind: 'human',
    bestCells: ['pbc'],
  },
  {
    id: 'pp65',
    candidate: '#4 PP65 (top4_pp65.sofa)',
    jUniv: '1.1297',
    qe: '24.59%',
    cvar75Qe: '31.92%',
    pe: '42.00°',
    pbc: '1.353',
    ext: '0.294',
    selfQe: '14.51%',
    sadieZeroShot: '1.5749 / 28.78% / 2.918',
    rowKind: 'human',
  },
  {
    id: 'pp62',
    candidate: '#5 PP62 (top5_pp62.sofa)',
    jUniv: '1.1365',
    qe: '25.36%',
    cvar75Qe: '35.52%',
    pe: '41.78°',
    pbc: '1.278',
    ext: '0.307',
    selfQe: '13.95%',
    sadieZeroShot: '1.4036 / 27.47% / 2.684',
    rowKind: 'human',
    bestCells: ['pe'],
  },
  {
    id: 'sota-human-139',
    candidate: 'SOTA-Human-139-Avg (48 kHz)',
    jUniv: '1.7052',
    qe: '35.84%',
    cvar75Qe: '41.35%',
    pe: '45.86°',
    pbc: '1.615',
    ext: '0.313',
    selfQe: '30.18%',
    sadieZeroShot: '1.8884 / 40.60% / 1.871',
    rowKind: 'neutral',
    bestCells: ['ext', 'sadieZeroShot'],
  },
  {
    id: 'sota-all-141',
    candidate: 'SOTA-All-141-Avg (48 kHz)',
    jUniv: '1.7133',
    qe: '35.98%',
    cvar75Qe: '41.49%',
    pe: '45.91°',
    pbc: '1.617',
    ext: '0.314',
    selfQe: '30.55%',
    sadieZeroShot: '1.9082 / 40.96% / 1.897',
    rowKind: 'merge',
    bestCells: ['ext'],
  },
  {
    id: 'ku100',
    candidate: 'Neumann KU100 (SADIE D1 dummy)',
    jUniv: '1.6308',
    qe: '29.86%',
    cvar75Qe: '37.14%',
    pe: '45.09°',
    pbc: '2.308',
    ext: '0.269',
    selfQe: '13.24%',
    sadieZeroShot: '—',
    rowKind: 'dummy',
  },
  {
    id: 'kemar',
    candidate: 'GRAS KEMAR (SADIE D2 dummy)',
    jUniv: '1.8722',
    qe: '36.56%',
    cvar75Qe: '42.15%',
    pe: '46.05°',
    pbc: '2.236',
    ext: '0.267',
    selfQe: '21.46%',
    sadieZeroShot: '—',
    rowKind: 'dummy',
  },
];
