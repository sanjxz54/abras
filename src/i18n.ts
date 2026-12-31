/**
 * Multi-language internationalization (i18n) engine for the ABRAS site.
 * Supports 6 locales: en, ru, de, es, ja, zh.
 * Auto-detects navigator.language on first visit, persists manual overrides
 * in localStorage, updates <html lang> & <title>, and updates every static
 * and dynamic UI surface live without reloading or losing state.
 */
import { getSiteStorageKey } from './chrome';
import { closeUxPopover } from './ux-settings';

export type Locale = 'en' | 'ru' | 'de' | 'es' | 'ja' | 'zh';

export interface LocaleInfo {
  code: Locale;
  short: string;
  nativeName: string;
  htmlLang: string;
}

export const LOCALES: readonly LocaleInfo[] = [
  { code: 'en', short: 'EN', nativeName: 'English', htmlLang: 'en' },
  { code: 'ru', short: 'RU', nativeName: 'Русский', htmlLang: 'ru' },
  { code: 'de', short: 'DE', nativeName: 'Deutsch', htmlLang: 'de' },
  { code: 'es', short: 'ES', nativeName: 'Español', htmlLang: 'es' },
  { code: 'ja', short: 'JA', nativeName: '日本語', htmlLang: 'ja' },
  { code: 'zh', short: 'ZH', nativeName: '简体中文', htmlLang: 'zh-Hans' },
];

export const EN_STRINGS = {
  'meta.title': 'ABRAS — Desktop Spatial Audio, 3D Virtual Rooms & Mastering Studio',
  'meta.description':
    'Desktop workstation spatial audio for Linux and Windows: 60-second Easy Mode with General-Population Donor Picker, 11 spec-accurate 3D rooms, Room/HpTF Fit-to-Target EQ, 68-format upmixing, offline f32/f64 + CUDA & MKV-to-MKV pipelines, 3-stage mastering with Active 90%-Peak Transducer Protection, native RT backends, and open-source VST3/CLAP DAW relay plugins.',

  'skip.content': 'Skip to content',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'Guides',
  'nav.screenshots': 'Screenshots',
  'nav.spatial': 'Spatial & Rooms',
  'nav.benchmark': 'Benchmarks',
  'nav.mastering': 'Upmix & Mastering',
  'nav.backends': 'Backends & DAW',
  'nav.install': 'Install',
  'nav.wipLabs': 'WIP & Labs',
  'nav.ux': 'Studio UX',
  'nav.installBuild': 'Install Build',
  'nav.shortcutsAria': 'Keyboard shortcuts',
  'nav.langAria': 'Select language',
  'nav.menuOpen': 'Open navigation menu',
  'nav.menuClose': 'Close navigation menu',

  'flyout.sections': 'Sections',
  'flyout.s1': '01 · 3-Tier User Guide',
  'flyout.sScreens': '02 · Live App Screenshots',
  'flyout.sScreenshots': '02 · Live App Screenshots',
  'flyout.s2': '03 · Spatial Engine & 3D Rooms',
  'flyout.sBench': '04 · General-Population Head Benchmark',
  'flyout.s3': '05 · 68-Format Upmix & Mastering',
  'flyout.s4': '06 · RT Backends & DAW Plugins',
  'flyout.s5': '07 · Desktop Install & License',
  'flyout.sWip': '08 · WIP & Experimental Labs',
  'flyout.prefs': 'Studio Preferences',
  'flyout.openUx': 'Studio UX & Themes',
  'flyout.shortcutsToggle': 'Keyboard shortcuts',
  'flyout.language': 'Language',
  'flyout.installPwa': 'Install ABRAS Docs',
  'flyout.quickRef': 'Quick Reference',
  'flyout.shortcutMap': 'Shortcut map',
  'flyout.licenseBtn': 'Licensing & Public Boundary',

  'ux.title': 'Studio UX & Appearance',
  'ux.closeAria': 'Close Studio UX settings',
  'ux.themeLabel': 'Theme Palette (ABRAS App)',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': 'Dark',
  'ux.theme.system': 'System',
  'ux.theme.warmLight': 'Warm light',
  'ux.theme.light': 'Light',
  'ux.toneLabel': 'Color Tone',
  'ux.tone.muted': 'Muted',
  'ux.tone.balanced': 'Balanced',
  'ux.tone.vivid': 'Vivid',
  'ux.glowLabel': 'Ambient Glow',
  'ux.glow.off': 'Off',
  'ux.glow.subtle': 'Subtle',
  'ux.glow.vivid': 'Vivid',
  'ux.heroGradientLabel': 'Hero Gradient',
  'ux.smokeLabel': 'Fluid Smoke',
  'ux.smokeIntensity': 'Smoke Intensity',
  'ux.constellationLabel': 'Constellations',
  'ux.constellationBrightness': 'Constellation Brightness',
  'ux.plateLabel': 'Text Block Backdrop',
  'ux.motionLabel': 'Card Tilt & Motion',
  'ux.on': 'ON',
  'ux.off': 'OFF',
  'ux.reset': 'Reset Defaults',
  'ux.resetToast': 'Studio UX settings restored to defaults.',

  'hero.eyebrow': 'DESKTOP SPATIAL AUDIO WORKSTATION · LINUX & WINDOWS',
  'hero.titleMain': 'Spec-Accurate 3D Rooms & 64-Channel Spatial Studio —',
  'hero.titleAccent': 'Easy Mode to Mastering Pro.',
  'hero.tagline':
    'Calibrate headphones and studio rooms in 60 seconds with the General-Population Donor Picker, unified DIY Target & Parametric Band Editor, and Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz), or step into 14 enriched physical-standard 3D rooms (BS.1116 ControlRoom RFZ/racks, SMPTE baffle/risers & 6 concert halls), 68-format upmixing with auto-discovered object decoders, offline f32/f64 + CUDA & MKV-to-MKV movie pipelines, 3-stage mastering with Active 90%-Peak Transducer Protection, native RT backends, and zero-allocation VST3 & CLAP plugins.',
  'hero.ctaTier1': 'Get Started — Tier 1 Easy Mode',
  'hero.ctaExplore': 'Explore Screenshots & Features',
  'hero.ctaInstall': 'Download Pre-Compiled Build',

  'dome.title': '3D SPATIAL CONSTELLATION',
  'dome.modeRoomSpec': 'Room-Spec Placement',
  'dome.modeStaticSphere': 'Static Sphere (Opt-Out)',
  'dome.gridRes': 'Dynamic Grid',
  'dome.roomLabel': 'Room Acoustics',
  'dome.speakerLabel': 'Speaker Array',
  'dome.groupStudio': 'Studio & Cinema',
  'dome.groupHalls': 'Concert Halls',
  'dome.dragHint': 'DRAG TO ORBIT 3D SCENE',
  'dome.frontLabel': 'FRONT 0°',
  'dome.freeField': 'Free-field',
  'dome.legendBed': 'Bed',
  'dome.legendHeight': 'Height',
  'dome.legendBottom': 'Bottom / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '1..64 ch Spatial',
  'cap.1.lbl': '68 standard formats + custom DIY arrays',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': 'Algebraic phase-coherent downmix meter',
  'cap.3.val': '0-Alloc RT Audio',
  'cap.3.lbl': 'PipeWire, JACK, ALSA, WASAPI & ASIO',
  'cap.4.val': 'VST3 & CLAP Plugins',
  'cap.4.lbl': 'Embedded 6-tab editor + exact Samples PDC',

  'guides.eyebrow': 'INTERACTIVE WORKFLOW GUIDE · PRESS 1 / 2 / 3',
  'guides.title': 'One Studio Architecture Across Three Mastery Tiers',
  'guides.lead':
    'Start in 60-second Easy Mode with the General-Population Donor Picker and automatic maximum-quality synthesis, graduate into spec-accurate 3D rooms, Room/HpTF EQ, offline f32/f64 + MKV pipelines, and 3-stage mastering, or integrate real-time audio backends, DAW relay plugins, and local automation.',
  'guides.stepPrefix': 'STEP',
  'guides.builtFor': 'Built for:',

  'screens.eyebrow': 'LIVE APPLICATION PREVIEW · REAL DESKTOP SCREENSHOTS',
  'rooms.credits': 'About the models and textures',
  'rooms.title': 'Explore 14 acoustic rooms',
  'rooms.overview': 'Overview',
  'rooms.listener': 'Listener',
  'rooms.reverse': 'Reverse',
  'rooms.detail': 'Detail',
  'rooms.cutaway': 'Cutaway',
  'rooms.map': 'Channel map',
  'rooms.decay': 'Target RT60',
  'screens.title': 'Inside ABRAS — Real Desktop Studio & Mastering Workspace',
  'screens.lead':
    'Inspect the live desktop workstation tabs: General-Population Donor Picker & 14 enriched spec-accurate 3D rooms, 2× tall OLED unified DIY Target & Parametric Band Editor with Final IR High-Frequency Bypass (4–20 kHz / 9.1 kHz), offline f32/f64 + CUDA & MKV-to-MKV batch pipelines, and the 3-stage mastering rack with Active 90%-Peak Transducer Protection. Click any preview to zoom full-size.',
  'screenshots.eyebrow': 'LIVE APPLICATION PREVIEW · REAL DESKTOP SCREENSHOTS',
  'screenshots.title': 'Inside ABRAS — Real Desktop Studio & Mastering Workspace',
  'screenshots.lead':
    'Inspect the live desktop workstation tabs: General-Population Donor Picker & 14 enriched spec-accurate 3D rooms, 2× tall OLED unified DIY Target & Parametric Band Editor with Final IR High-Frequency Bypass (4–20 kHz / 9.1 kHz), offline f32/f64 + CUDA & MKV-to-MKV batch pipelines, and the 3-stage mastering rack with Active 90%-Peak Transducer Protection. Click any preview to zoom full-size.',
  'screenshots.zoomBtn': 'Inspect Full View',
  'screenshots.modalClose': 'Close full view',

  'spatial.eyebrow': 'FEATURE SHOWCASE 01 · SPATIAL ENGINE, CALIBRATION EQ & OFFLINE PIPELINES',
  'spatial.title': 'Spec-Accurate 3D Rooms, Room/HpTF EQ, Object Decoders & MKV Pipelines',
  'spatial.lead':
    'Monitor inside 14 enriched room-standard architectural spaces (BS.1116 ControlRoom outboard racks + RFZ cloud, SMPTE screen baffle/risers & 6 concert halls, with opt-out static sphere), select General-Population Donors (#1 PP91–#5 PP62 & SOTA-Human-139-Avg) or import .sofa files, shape curves with the unified DIY Target & Parametric Band Editor + Final IR High-Frequency Bypass (4–20 kHz, default 9.1 kHz), and run offline f32/f64 + CUDA batch, auto-discovered object decoders, and MKV-to-MKV movie pipelines.',

  'mastering.eyebrow': 'FEATURE SHOWCASE 02 · UNIVERSAL N → M UPMIXING & MASTERING SUITE',
  'mastering.title': '68-Format Spatial Routing Matrix & 3-Stage Mastering Rack',
  'mastering.lead':
    'Route, upmix, cross-mix, or fold down between any 1..64 channel format with algebraic Fold-Down Lock and zone isolation, then finish mixes through Unmask EQ, Detail & Contrast, the 8-style True-Peak Limiter with BS.1770-5 loudness compliance, and Active 90%-Peak Transducer Protection.',
  'matrix.kicker': 'ANYTHING-TO-ANYTHING (N → M) SPATIAL UPMIXER',
  'matrix.title': '68 Standard Spatial Formats + Custom 1..64 ch DIY Speaker Arrays',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': 'Dynamic Active-Channel Staging',
  'matrix.searchPlaceholder': 'Filter 68 formats (e.g. 9.1.6, 22.2, 7OA, UHJ, +2B)…',
  'matrix.customLabel': 'Custom DIY Array Channel Count (1..64 ch)',
  'matrix.customHint':
    'Configure arbitrary speaker (x, y, z) coordinates, (yaw, pitch, roll) aim angles, LFE designation, and physical cabinet dimensions [W × D × H] across any N → M path.',
  'matrix.zoneLabel': 'SOLO SPATIAL ZONE',
  'matrix.flagFoldLabel': 'Fold-Down Compatibility',
  'matrix.flagStageLabel': 'Active-Channel Staging',
  'matrix.foldLocked': '100% LOCKED · Algebraic fold-down null verified',
  'matrix.foldFree': 'FREE · Wide surround & elevation expansion',
  'matrix.stageActive': 'ACTIVE · Whole-track channel probe · 1x deferred EQ refresh',
  'matrix.stageStatic': 'STATIC · Stages full declared container layout',
  'matrix.empty': 'No formats match your filter.',
  'matrix.customName': 'Custom DIY Array',
  'matrix.customNote':
    'Arbitrary N → M custom speaker coordinates, distances, aim angles, and physical cabinet footprints.',
  'mastering.rackTitle': '3-Stage Studio Mastering Rack, BS.1770-5 & Active 90%-Peak Transducer Protection',
  'mastering.rackLead':
    'Click any stage to inspect full public parameter ranges, presets, protective transducer envelopes, and metering contracts.',

  'backends.eyebrow': 'FEATURE SHOWCASE 03 · REAL-TIME BACKENDS & DAW PLUGIN RELAY',
  'backends.title': 'Linux & Windows RT Audio Backends, Tabbed VST3/CLAP Relay & Local IPC',
  'backends.lead':
    'Native real-time audio backends across Linux and Windows pair cleanly with open-source tabbed VST3 & CLAP DAW plugins that report exact integer per-stage Samples PDC while keeping audio threads 100% allocation-free.',
  'backends.rtTitle': 'Real-Time Desktop Audio Backends',
  'backends.rtLead':
    'Linux PipeWire RT, JACK RT, and Direct ALSA hardware 5-format ladder alongside Windows WASAPI Shared/Exclusive and clean-room ASIO.',
  'backends.win1Title': 'Real-Time Desktop Audio Backends & VST3 / CLAP DAW Relay',
  'backends.win1Lead':
    'Linux PipeWire RT, JACK RT & Direct ALSA alongside Windows WASAPI & ASIO, unified with the embedded 6-tab VST3/CLAP editor and exact per-stage Samples / PDC calculator.',
  'backends.win1All': 'All Backends & Plugins',
  'backends.filterAll': 'All Backends (5)',
  'backends.filterLinux': 'Linux RT (3)',
  'backends.filterWindows': 'Windows RT (2)',
  'backends.filterPlugins': 'VST3 / CLAP & PDC',
  'backends.scrollHint': 'Scroll inside window to inspect all cards',
  'pdc.kicker': 'OPEN-SOURCE VST3 & CLAP RELAY PLUGINS · ZERO-ALLOCATION RT CALLBACK',
  'pdc.title': 'Embedded 6-Tab DAW Editor & Live Samples / PDC HUD',
  'pdc.pluginSpecBtn': 'Plugin spec',
  'pdc.tabsLabel': 'EMBEDDED WORKSPACE TABS (IPlugView / clap_plugin_gui)',
  'pdc.colStage': 'Pipeline Stage (Click to Toggle)',
  'pdc.colField': 'Telemetry Field',
  'pdc.colSamples': 'Samples',
  'pdc.colTime': 'Time',
  'pdc.colRole': 'Stage Role',
  'pdc.totalLabel': 'Total Host DAW PDC Reported',
  'pdc.tailSuffix': 'processed / queued / xrun live HUD',
  'ref.title': 'Public CLI, Local JSON-RPC / ABR1 IPC & 23-Tool MCP Server',
  'ref.lead': 'Copyable local commands and protocol contracts with zero network listeners in public client crates.',
  'ref.filterAll': 'All Contracts (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': 'Local IPC / RPC',
  'ref.filterMcp': 'MCP Server',

  'install.eyebrow': 'FEATURE SHOWCASE 04 · PRE-COMPILED RELEASES & LICENSING',
  'install.title': 'Pre-Compiled Linux & Windows Builds, CPU Tiers & Honest Licensing',
  'install.lead':
    'Download pre-compiled Linux and Windows packages directly from GitHub Releases across x86-64-v2, v3, and v4 in both Fast-Math (FMA) default and No-FMA purist flavors for the Open GUI/client suite and paired local Engine Worker — zero compiling required.',
  'install.releasesCta': 'Download Pre-Compiled Builds (GitHub Releases)',
  'install.copyCommands': 'Copy commands',
  'license.kicker': 'OPEN-SOURCE CLIENTS · CLEAR COMMERCIAL OPTION',
  'license.title': 'Split-Repository Boundary & Public-Scope Disclosure',
  'license.desc1':
    'Public desktop clients (abras-gui, abras, abras-mcp), open-source VST3 & CLAP relay plugins, local wire protocol crates, and the Android head tracker are licensed under PolyForm-Noncommercial-1.0.0 for personal, research, educational, and noncommercial studio workflows.',
  'license.desc2':
    'All real-time audio synthesis and hardware device I/O execute inside the paired local Engine Worker (libexec/abras/abras-worker) and local audio daemon over Unix sockets or owner-only Windows named pipes. Public clients link zero private audio crates and open zero network listeners.',
  'license.box1Kicker': 'OPEN GUI & CLIENTS (GITHUB RELEASES)',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    'Pre-compiled Open GUI, CLI, MCP, VST3/CLAP relay plugins, wire codecs & Android tracker across x86-64-v2/v3/v4 (FMA & No-FMA).',
  'license.box2Kicker': 'PAIRED ENGINE WORKER & COMMERCIAL',
  'license.box2Title': 'Proprietary Companion + Commercial License',
  'license.box2Body':
    'Pre-compiled local-only IPC Engine Worker (FMA & No-FMA); separate written commercial licensing available for commercial studio, OEM, or SaaS deployment.',
  'license.readFull': 'Read full boundary & licensing summary',

  'wip.eyebrow': 'WORK IN PROGRESS · EXPERIMENTAL LABS',
  'wip.title': 'Experimental Features, Personal Head Scans & Developer Labs',
  'wip.lead':
    'Personal head & ear scanning, multi-view photogrammetry capture, 3D head/pinna mesh & acoustic solver pipelines, Experimental Labs (Ctrl+9) with Ozaki-2 precision, and optional contributor source-build notes live here as active R&D tracks separate from the ready-to-run desktop release.',
  'wip.badge': 'WIP · EXPERIMENTAL',

  'btn.copy': 'Copy',
  'btn.copied': 'Copied',
  'btn.copySnippet': 'Copy snippet',
  'btn.inspectSpec': 'Inspect spec',
  'btn.inspectBackend': 'Inspect backend',
  'btn.protocolDetails': 'Protocol details',

  'footer.tagline':
    'Desktop Spatial Audio Workstation, 3D Virtual Rooms, 68-Format Upmixing & Studio Mastering.',
  'footer.guides': '3-Tier Guide',
  'footer.screenshots': 'Screenshots',
  'footer.spatial': 'Spatial & Rooms',
  'footer.benchmark': 'Head Benchmark',
  'footer.mastering': 'Upmix & Mastering',
  'footer.backends': 'RT Backends & DAW',
  'footer.install': 'Desktop Install',
  'footer.wipLabs': 'WIP & Labs',
  'footer.shortcuts': 'Shortcuts (?)',
  'footer.licensing': 'Licensing & Scope',
  'footer.pubClients': 'Public clients:',

  'modal.shortcutsTitle': 'Keyboard Shortcuts',
  'modal.shortcutsLead': 'Single-key navigation can be toggled on or off anytime.',
  'modal.sc1':
    'Jump to Interactive Guide Tier 1 (Easy Mode), Tier 2 (Advanced Studio), or Tier 3 (RT & DAW)',
  'modal.sc2': 'Jump to and focus the 68-Format Spatial Matrix filter',
  'modal.sc3': 'Open this keyboard shortcuts reference',
  'modal.sc4': 'Close the active modal, popover, or navigation drawer',

  'modal.licenseTitle': 'Licensing & Public Client Boundary',
  'modal.licenseLead':
    'ABRAS maintains a strict split-repository boundary separating open-source desktop clients and DAW plugins from the local audio engine service.',
  'modal.lic1':
    'Public Clients & Plugins (PolyForm-Noncommercial-1.0.0): Covers abras-gui, abras, abras-mcp, VST3/CLAP relay plugins, local IPC protocol codecs, and Android head-tracking source for personal, educational, research, and noncommercial studio use.',
  'modal.lic2':
    'Zero Private Linkage & Zero Network Listeners: Public client crates never link private engine libraries, never open audio hardware directly, and communicate strictly over local Unix domain sockets or owner-only Windows named pipes.',
  'modal.lic3':
    'Pre-Compiled Releases & Paired Engine Worker: Pre-compiled Linux and Windows packages publish on GitHub Releases across x86-64-v2, v3, and v4 in both Fast-Math (FMA) default and No-FMA purist flavors for the Open GUI/client suite and paired local Engine Worker.',
  'modal.lic4':
    'Commercial Licensing: Commercial studio deployment, closed-source redistribution, OEM/hardware bundling, or SaaS hosting is available under a separate written commercial agreement.',

  'modal.copyTitle': 'Manual Copy',
  'modal.copyLead':
    'Clipboard access was restricted by your browser. Select and copy the snippet below:',
  'modal.copyAgain': 'Copy again',

  'pwa.updateReady': 'A newer build of ABRAS Docs is ready.',
  'pwa.reload': 'Reload',
  'pwa.later': 'Later',
  'pwa.installTitle': 'Install ABRAS Docs',
  'pwa.installBody': 'Save for offline workstation reference & routing matrix access.',
  'pwa.installBtn': 'Install',
  'pwa.notNow': 'Not Now',

  'toast.copied': 'Copied to clipboard.',
  'toast.shortcutsOn': 'Keyboard shortcuts enabled (/, 1-3, ?)',
  'bench.eyebrow': 'GENERAL-POPULATION HEAD BENCHMARK · HUTUBS-90 & ZERO-SHOT SADIE-II-18',
  'bench.title': 'Best General-Population Head: Measured Human Head vs. 139/141-Subject Average Merge',
  'bench.lead':
    'Cross-subject acoustic evaluation comparing top measured individual human heads against 139/141-subject average merges and classic acoustic dummy heads across 3D localization accuracy, timbral neutrality, externalization, and out-of-lab zero-shot generalization.',
  'bench.tableKicker':
    '9-CANDIDATE CROSS-SUBJECT EVALUATION · LOWER J_UNIV / QE / PE / PBC IS BETTER · HIGHER EXT IS BETTER',
  'bench.tableTitle': 'HUTUBS-90 Population Metrics & Zero-Shot SADIE-II-18 Generalization',
  'bench.legendLoc': '#1 3D Localization: PP91',
  'bench.legendNeutral': '#1 Zero-Shot Neutrality: 139-Avg',
  'bench.colCandidate': 'Candidate Profile',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': 'Best 3D',
  'bench.tagLowestPbc': 'Lowest PBC',
  'bench.tagDummy': 'Dummy',
  'bench.tableNote':
    'Metrics: J_univ = composite population localization/timbre objective; QE = front/back & elevation quadrant reversal rate; CVaR75 QE = worst-quartile listener tail reversals; PE = polar elevation error; PBC = perceptual spectral coloration (sones); Ext = externalization index; selfQE = self-subject reversal floor.',
  'bench.c1Badge': 'TIMBRAL NEUTRALITY & EXTERNALIZATION',
  'bench.c1Title': 'Where the 139/141-Subject Average Merge Wins',
  'bench.c1Body':
    'On zero-shot SADIE-II-18 (out-of-lab), SOTA-Human-139-Avg achieves the lowest timbral coloration (PBC = 1.871 sones vs 2.556–2.918 sones for individual heads) and ties for #1 externalization (Ext = 0.313–0.314) while preserving a deep 11.25 dB frontal N1 notch at 7.36 kHz with zero comb-filtering.',
  'bench.c2Badge': '3D PINNA CAVITY PHYSICS',
  'bench.c2Title': 'Why Real Measured Human Heads Win Decisively on 3D Localization',
  'bench.c2Body':
    '22.34% vs 35.84% QE on HUTUBS-90 and 25.11% vs 40.60% on SADIE-II-18. Front/back and elevation disambiguation depends on coupled multi-notch trajectories (N1, N2, P1, P2) across -45°..+90° elevation from wave interference inside a single physical pinna cavity. Secondary concha/scapha modes bifurcate at different elevations across 139 individuals, so averaging smooths high-elevation spectral gradients (selfQE = 30.18% vs PP91\'s 12.52%), costing +13.5 to +15.5 pp more reversals.',
  'bench.c3Badge': 'STUDIO & GAMING GUIDANCE',
  'bench.c3Title': 'Practical Takeaway',
  'bench.c3Body':
    'Default to #1 PP91 (General-Population Donor Picker: top1_pp91.sofa..top5_pp62.sofa, or any imported .sofa file) for 3D spatial gaming and directional accuracy; pick SOTA-Human-139-Avg (48 kHz) when you want an ultra-neutral, lowest-coloration stereo/music reference.',
  'toast.shortcutsOff': 'Keyboard shortcuts disabled',
} as const;

export type I18nKey = keyof typeof EN_STRINGS;
type TranslationDict = Record<I18nKey, string>;

const RU_STRINGS: TranslationDict = {
  'meta.title': 'ABRAS — Настольная студия пространственного звука, 3D-комнат и мастеринга',
  'meta.description':
    'Настольная рабочая станция пространственного звука для Linux и Windows: Easy Mode за 60 с с подбором доноров (#1 PP91..#5 PP62 и SOTA-Human-139-Avg), 14 акустических 3D-комнат по стандартам, Room/HpTF EQ, 68-форматный апмикс, офлайн-рендер f32/f64 + CUDA и MKV-в-MKV, 3-ступенчатый мастеринг с активной защитой 90% пика, RT-бэкенды и открытые VST3/CLAP плагины.',

  'skip.content': 'Перейти к содержимому',
  'nav.brandPill': 'LINUX И WINDOWS',
  'nav.guides': 'Руководство',
  'nav.screenshots': 'Скриншоты',
  'nav.spatial': '3D-комнаты',
  'nav.benchmark': 'Тесты',
  'nav.mastering': 'Апмикс и мастеринг',
  'nav.backends': 'RT-бэкенды и DAW',
  'nav.install': 'Установка',
  'nav.wipLabs': 'WIP и Labs',
  'nav.ux': 'Настройки UX',
  'nav.installBuild': 'Установить',
  'nav.shortcutsAria': 'Горячие клавиши',
  'nav.langAria': 'Выбрать язык',
  'nav.menuOpen': 'Открыть меню навигации',
  'nav.menuClose': 'Закрыть меню навигации',

  'flyout.sections': 'Разделы',
  'flyout.s1': '01 · 3-уровневое руководство',
  'flyout.sScreens': '02 · Скриншоты настольного приложения',
  'flyout.sScreenshots': '02 · Скриншоты настольного приложения',
  'flyout.s2': '03 · Пространственный движок и 3D-комнаты',
  'flyout.sBench': '04 · Тест профилей головы (HUTUBS-90)',
  'flyout.s3': '05 · 68-форматный апмикс и мастеринг',
  'flyout.s4': '06 · RT-бэкенды и DAW-плагины',
  'flyout.s5': '07 · Установка с GitHub Releases и лицензия',
  'flyout.sWip': '08 · WIP и экспериментальные Labs',
  'flyout.prefs': 'Параметры студии',
  'flyout.openUx': 'Настройки UX и темы',
  'flyout.shortcutsToggle': 'Горячие клавиши',
  'flyout.language': 'Язык',
  'flyout.installPwa': 'Установить ABRAS Docs',
  'flyout.quickRef': 'Справка',
  'flyout.shortcutMap': 'Карта клавиш',
  'flyout.licenseBtn': 'Лицензия и публичная граница',

  'ux.title': 'Интерфейс и внешний вид',
  'ux.closeAria': 'Закрыть настройки UX',
  'ux.themeLabel': 'Палитра темы (как в приложении)',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': 'Тёмная',
  'ux.theme.system': 'Система',
  'ux.theme.warmLight': 'Тёплая',
  'ux.theme.light': 'Светлая',
  'ux.toneLabel': 'Насыщенность палитры',
  'ux.tone.muted': 'Приглушённая',
  'ux.tone.balanced': 'Баланс',
  'ux.tone.vivid': 'Яркая',
  'ux.glowLabel': 'Фоновое свечение',
  'ux.glow.off': 'Выкл',
  'ux.glow.subtle': 'Мягкое',
  'ux.glow.vivid': 'Яркое',
  'ux.heroGradientLabel': 'Градиент заголовка',
  'ux.smokeLabel': 'Флюидный дым',
  'ux.smokeIntensity': 'Интенсивность дыма',
  'ux.constellationLabel': 'Созвездия',
  'ux.constellationBrightness': 'Яркость созвездий',
  'ux.plateLabel': 'Подложка текстовых блоков',
  'ux.motionLabel': 'Наклон карточек и анимации',
  'ux.on': 'ВКЛ',
  'ux.off': 'ВЫКЛ',
  'ux.reset': 'Сбросить настройки',
  'ux.resetToast': 'Настройки UX возвращены к значениям по умолчанию.',

  'hero.eyebrow': 'НАСТОЛЬНАЯ СТУДИЯ ПРОСТРАНСТВЕННОГО ЗВУКА · LINUX И WINDOWS',
  'hero.titleMain': 'Точные 3D-комнаты по стандартам и 64-канальная студия —',
  'hero.titleAccent': 'от Easy Mode до про-мастеринга.',
  'hero.tagline':
    'Откалибруйте наушники и студийные залы за 60 секунд с подбором доноров (#1 PP91..#5 PP62 и SOTA-Human-139-Avg), объединённым редактором DIY Target и параметрических полос и настраиваемым ВЧ-байпасом итогового IR (4–20 кГц, по умолчанию 9.1 кГц), либо переходите к 14 архитектурно детализированным 3D-залам (BS.1116 ControlRoom с рэками и RFZ-облаком, экран/подъёмы SMPTE и 6 концертных залов), 68-форматному апмиксу с декодерами объектов, офлайн f32/f64 + CUDA и MKV-в-MKV, 3-ступенчатому мастерингу с защитой <90% пика, RT-бэкендам и zero-allocation плагинам VST3 и CLAP.',
  'hero.ctaTier1': 'Начать — Уровень 1 (Easy Mode)',
  'hero.ctaExplore': 'Скриншоты и возможности',
  'hero.ctaInstall': 'Скачать готовые сборки',

  'dome.title': '3D ПРОСТРАНСТВЕННОЕ СОЗВЕЗДИЕ',
  'dome.modeRoomSpec': 'По стандарту зала',
  'dome.modeStaticSphere': 'Статическая сфера (откл.)',
  'dome.gridRes': 'Динамическая сетка',
  'dome.roomLabel': 'Акустика зала',
  'dome.speakerLabel': 'Акустическая система',
  'dome.groupStudio': 'Студии и кинозалы',
  'dome.groupHalls': 'Концертные залы',
  'dome.dragHint': 'ПОТЯНИТЕ ДЛЯ ВРАЩЕНИЯ 3D-СЦЕНЫ',
  'dome.frontLabel': 'ФРОНТ 0°',
  'dome.freeField': 'Свободное поле',
  'dome.legendBed': 'База',
  'dome.legendHeight': 'Верх',
  'dome.legendBottom': 'Низ / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '1..64 кан. 3D-звук',
  'cap.1.lbl': '68 стандартных форматов + свои массивы',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': 'Алгебраический контроль фазового даунмикса',
  'cap.3.val': '0-Alloc RT-аудио',
  'cap.3.lbl': 'PipeWire, JACK, ALSA, WASAPI и ASIO',
  'cap.4.val': 'Плагины VST3 и CLAP',
  'cap.4.lbl': '6-вкладочный редактор + точный Samples PDC',

  'guides.eyebrow': 'ИНТЕРАКТИВНОЕ РУКОВОДСТВО · КЛАВИШИ 1 / 2 / 3',
  'guides.title': 'Единая архитектура студии в трёх уровнях освоения',
  'guides.lead':
    'Начните с 60-секундного Easy Mode с подбором доноров (#1 PP91..#5 PP62 и SOTA-Human-139-Avg) и максимальным качеством синтеза, перейдите к точным 3D-комнатам, Room/HpTF EQ, офлайн-рендеру f32/f64 + MKV и 3-ступенчатому мастерингу или подключите RT-бэкенды, DAW-плагины и локальную автоматизацию.',
  'guides.stepPrefix': 'ШАГ',
  'guides.builtFor': 'Для кого:',

  'screens.eyebrow': 'ЖИВОЙ ОБЗОР ПРИЛОЖЕНИЯ · РЕАЛЬНЫЕ СКРИНШОТЫ',
  'rooms.credits': 'О моделях и текстурах',
  'rooms.title': '14 акустических помещений',
  'rooms.overview': 'Обзор',
  'rooms.listener': 'Слушатель',
  'rooms.reverse': 'Обратный вид',
  'rooms.detail': 'Детали',
  'rooms.cutaway': 'Разрез',
  'rooms.map': 'Каналы',
  'rooms.decay': 'Целевое RT60',
  'screens.title': 'Внутри ABRAS — Настольная студия пространственного звука и мастеринга',
  'screens.lead':
    'Оцените реальные вкладки приложения: подбор доноров и 14 архитектурно детализированных 3D-залов, 2× OLED-график с объединённым DIY Target и параметрическим редактором + ВЧ-байпасом итогового IR (4–20 кГц / 9.1 кГц), офлайн-рендер f32/f64 + CUDA и MKV-в-MKV, а также 3-ступенчатый мастеринг с активной защитой излучателей <90% пика. Нажмите на превью для полного просмотра.',
  'screenshots.eyebrow': 'ЖИВОЙ ОБЗОР ПРИЛОЖЕНИЯ · РЕАЛЬНЫЕ СКРИНШОТЫ',
  'screenshots.title': 'Внутри ABRAS — Настольная студия пространственного звука и мастеринга',
  'screenshots.lead':
    'Оцените реальные вкладки приложения: подбор доноров и 14 архитектурно детализированных 3D-залов, 2× OLED-график с объединённым DIY Target и параметрическим редактором + ВЧ-байпасом итогового IR (4–20 кГц / 9.1 кГц), офлайн-рендер f32/f64 + CUDA и MKV-в-MKV, а также 3-ступенчатый мастеринг с активной защитой излучателей <90% пика. Нажмите на превью для полного просмотра.',
  'screenshots.zoomBtn': 'Открыть полностью',
  'screenshots.modalClose': 'Закрыть просмотр',

  'spatial.eyebrow': 'ОБЗОР 01 · ПРОСТРАНСТВЕННЫЙ ДВИЖОК, ЭКВАЛИЗАЦИЯ И ОФЛАЙН-ПАЙПЛАЙНЫ',
  'spatial.title': 'Точные 3D-комнаты, Room/HpTF EQ, декодеры объектов и MKV-пайплайны',
  'spatial.lead':
    'Мониторьте в 14 архитектурно проработанных залах по стандартам (BS.1116 ControlRoom с рэками и RFZ-облаком, экран/подъёмы SMPTE и 6 концертных залов, опция статической сферы), выбирайте доноров (#1 PP91..#5 PP62 и SOTA-Human-139-Avg) или .sofa, настраивайте кривые в объединённом редакторе DIY Target и параметрических полос с ВЧ-байпасом итогового IR (4–20 кГц, 9.1 кГц) и запускайте f32/f64 + CUDA, декодеры объектов и MKV-в-MKV.',

  'mastering.eyebrow': 'ОБЗОР 02 · УНИВЕРСАЛЬНЫЙ N → M АПМИКС И МАСТЕРИНГ',
  'mastering.title': 'Матрица 68 форматов и 3-ступенчатый мастеринг-рэк',
  'mastering.lead':
    'Преобразуйте любые форматы 1..64 кан. с Exact Fold-Down Lock и изоляцией зон, а затем доводите микс через Unmask EQ, Detail & Contrast, 8-стильный True-Peak лимитер по стандарту BS.1770-5 и активную защиту излучателей ниже 90% пика.',
  'matrix.kicker': 'УНИВЕРСАЛЬНЫЙ (N → M) ПРОСТРАНСТВЕННЫЙ АПМИКСЕР',
  'matrix.title': '68 стандартных форматов + пользовательские массивы 1..64 кан.',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': 'Динамический стейджинг каналов',
  'matrix.searchPlaceholder': 'Фильтр 68 форматов (напр., 9.1.6, 22.2, 7OA, UHJ, +2B)…',
  'matrix.customLabel': 'Число каналов пользовательского массива (1..64 кан.)',
  'matrix.customHint':
    'Задайте произвольные координаты (x, y, z), углы наведения (yaw, pitch, roll), канал LFE и физические габариты кабинетов [Ш × Г × В] для любого N → M маршрута.',
  'matrix.zoneLabel': 'СОЛО ПРОСТРАНСТВЕННОЙ ЗОНЫ',
  'matrix.flagFoldLabel': 'Совместимость даунмикса',
  'matrix.flagStageLabel': 'Стейджинг активных каналов',
  'matrix.foldLocked': '100% БЛОКИРОВКА · Алгебраический даунмикс подтверждён',
  'matrix.foldFree': 'СВОБОДНО · Широкое расширение окружения и высоты',
  'matrix.stageActive': 'АКТИВЕН · Проверка активных каналов · 1x обновление EQ',
  'matrix.stageStatic': 'СТАТИЧНО · Активна полная раскладка контейнера',
  'matrix.empty': 'Нет форматов, подходящих под запрос.',
  'matrix.customName': 'Свой массив DIY',
  'matrix.customNote':
    'Произвольные N → M координаты колонок, дистанции, углы направленности и физические габариты корпусов.',
  'mastering.rackTitle': '3-ступенчатый мастеринг-рэк, BS.1770-5 и активная защита 90% пика',
  'mastering.rackLead':
    'Нажмите на любой каскад, чтобы открыть диапазоны параметров, пресеты, защитную огибающую излучателей и контракты измерителей.',

  'backends.eyebrow': 'ОБЗОР 03 · RT-БЭКЕНДЫ И DAW-ПЛАГИНЫ РЕЛЕЯ',
  'backends.title': 'RT-бэкенды Linux и Windows, 6-вкладочные VST3/CLAP и локальный IPC',
  'backends.lead':
    'Нативные аудио-бэкенды реального времени для Linux и Windows сочетаются с открытыми VST3 и CLAP плагинами, передающими точную целочисленную компенсацию задержки (Samples PDC) без единой аллокации в аудиопотоке.',
  'backends.rtTitle': 'Настольные аудио-бэкенды реального времени',
  'backends.rtLead':
    'Linux PipeWire RT, JACK RT и Direct ALSA с 5-форматной аппаратной лестницей, а также Windows WASAPI Shared/Exclusive и clean-room ASIO.',
  'backends.win1Title': 'RT-бэкенды рабочего стола и релейные плагины VST3 / CLAP',
  'backends.win1Lead':
    'Linux PipeWire RT, JACK RT и Direct ALSA вместе с Windows WASAPI и ASIO, объединённые со встроенным 6-вкладочным редактором VST3/CLAP и калькулятором Samples / PDC.',
  'backends.win1All': 'Все бэкенды и плагины',
  'backends.filterAll': 'Все бэкенды (5)',
  'backends.filterLinux': 'Linux RT (3)',
  'backends.filterWindows': 'Windows RT (2)',
  'backends.filterPlugins': 'VST3 / CLAP и PDC',
  'backends.scrollHint': 'Прокручивайте внутри окна для просмотра всех карточек',
  'pdc.kicker': 'ОТКРЫТЫЕ VST3 И CLAP ПЛАГИНЫ · ZERO-ALLOCATION RT-КОЛБЭК',
  'pdc.title': 'Встроенный 6-вкладочный редактор DAW и живой счётчик Samples / PDC',
  'pdc.pluginSpecBtn': 'Спецификация',
  'pdc.tabsLabel': 'ВСТРОЕННЫЕ ВКЛАДКИ (IPlugView / clap_plugin_gui)',
  'pdc.colStage': 'Каскад тракта (клик для переключения)',
  'pdc.colField': 'Поле телеметрии',
  'pdc.colSamples': 'Сэмплы',
  'pdc.colTime': 'Время',
  'pdc.colRole': 'Назначение каскада',
  'pdc.totalLabel': 'Итоговый PDC, передаваемый DAW',
  'pdc.tailSuffix': 'живая телеметрия processed / queued / xrun',
  'ref.title': 'Публичный CLI, локальный JSON-RPC / ABR1 IPC и 23-инструментный MCP',
  'ref.lead': 'Готовые локальные команды и протоколы без сетевых сокетов в публичных клиентах.',
  'ref.filterAll': 'Все протоколы (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': 'Локальный IPC / RPC',
  'ref.filterMcp': 'MCP-сервер',

  'install.eyebrow': 'ОБЗОР 04 · ГОТОВЫЕ СБОРКИ GITHUB RELEASES И ЛИЦЕНЗИЯ',
  'install.title': 'Готовые сборки Linux и Windows (x86-64-v2/v3/v4), FMA/No-FMA и лицензия',
  'install.lead':
    'Скачивайте готовые пакеты для Linux и Windows прямо с GitHub Releases — уровни x86-64-v2, v3 и v4 в версиях Fast-Math (FMA) и No-FMA для Open GUI и парного Engine Worker без компиляции из исходников.',
  'install.releasesCta': 'Скачать готовые сборки (GitHub Releases)',
  'install.copyCommands': 'Копировать команды',
  'license.kicker': 'ОТКРЫТЫЕ КЛИЕНТЫ · ПОНЯТНЫЙ КОММЕРЧЕСКИЙ ВАРИАНТ',
  'license.title': 'Граница разделённых репозиториев и публичная область',
  'license.desc1':
    'Публичные клиенты (abras-gui, abras, abras-mcp), открытые плагины VST3 и CLAP, крейты локального протокола и Android-трекер головы распространяются по лицензии PolyForm-Noncommercial-1.0.0 для личного, научного, учебного и некоммерческого студийного использования.',
  'license.desc2':
    'Весь синтез в реальном времени и аппаратный ввод-вывод выполняются в парном локальном Engine Worker (libexec/abras/abras-worker) и локальном аудио-демоне через Unix-сокеты или локальные именованные каналы Windows. Публичные клиенты не линкуют закрытые аудио-библиотеки и не открывают сетевых портов.',
  'license.box1Kicker': 'OPEN GUI И КЛИЕНТЫ (GITHUB RELEASES)',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    'Готовые сборки Open GUI, CLI, MCP, VST3/CLAP плагинов, кодеков IPC и Android-трекера для x86-64-v2/v3/v4 (FMA и No-FMA).',
  'license.box2Kicker': 'ПАРНЫЙ ENGINE WORKER И КОММЕРЦИЯ',
  'license.box2Title': 'Проприетарный движок + коммерческая лицензия',
  'license.box2Body':
    'Готовый локальный IPC Engine Worker (FMA и No-FMA); для коммерческих студий, OEM и SaaS доступно отдельное письменное коммерческое соглашение.',
  'license.readFull': 'Полная сводка о лицензии и границе',

  'wip.eyebrow': 'В РАЗРАБОТКЕ · ЭКСПЕРИМЕНТАЛЬНЫЕ LABS',
  'wip.title': 'Экспериментальные функции, сканы головы и раздел Labs',
  'wip.lead':
    'Персональное сканирование головы и ушей, многоракурсная фотограмметрия, 3D-сетки и акустический решатель, скрытая панель Labs (Ctrl+9) с точностью Ozaki-2 и заметки для сборки исходников находятся здесь как активные R&D-направления отдельно от стабильных сборок.',
  'wip.badge': 'WIP · ЭКСПЕРИМЕНТ',

  'btn.copy': 'Копировать',
  'btn.copied': 'Скопировано',
  'btn.copySnippet': 'Копировать фрагмент',
  'btn.inspectSpec': 'Спецификация',
  'btn.inspectBackend': 'О бэкенде',
  'btn.protocolDetails': 'О протоколе',

  'footer.tagline':
    'Настольная студия пространственного звука, 3D-комнаты, 68-форматный апмикс и мастеринг.',
  'footer.guides': '3-уровневый гид',
  'footer.screenshots': 'Скриншоты',
  'footer.spatial': '3D-комнаты',
  'footer.benchmark': 'Тест профилей',
  'footer.mastering': 'Апмикс и мастеринг',
  'footer.backends': 'RT-бэкенды и DAW',
  'footer.install': 'Установка',
  'footer.wipLabs': 'WIP и Labs',
  'footer.shortcuts': 'Клавиши (?)',
  'footer.licensing': 'Лицензия',
  'footer.pubClients': 'Публичные клиенты:',

  'modal.shortcutsTitle': 'Горячие клавиши',
  'modal.shortcutsLead': 'Одноклавишную навигацию можно включать и отключать в любой момент.',
  'modal.sc1':
    'Переход к Уровню 1 (Easy Mode), Уровню 2 (Студия) или Уровню 3 (RT и DAW)',
  'modal.sc2': 'Переход к поиску по матрице 68 форматов',
  'modal.sc3': 'Открыть эту справку по горячим клавишам',
  'modal.sc4': 'Закрыть активное окно, поповер или боковое меню',

  'modal.licenseTitle': 'Лицензирование и граница публичных клиентов',
  'modal.licenseLead':
    'ABRAS поддерживает строгую границу между открытыми настольными клиентами / плагинами DAW и локальным сервисом аудиодвижка.',
  'modal.lic1':
    'Публичные клиенты и плагины (PolyForm-Noncommercial-1.0.0): abras-gui, abras, abras-mcp, VST3/CLAP релейные плагины, кодеки локального IPC и исходники Android-трекера для личного, учебного, научного и некоммерческого использования.',
  'modal.lic2':
    'Ноль закрытых зависимостей и сетевых сокетов: публичные крейты никогда не линкуют приватный движок, не открывают аудиоустройства напрямую и общаются только через локальные Unix-сокеты или каналы Windows.',
  'modal.lic3':
    'Готовые сборки и парный Engine Worker: скомпилированные пакеты Linux и Windows выходят на GitHub Releases для x86-64-v2, v3 и v4 в версиях Fast-Math (FMA) и No-FMA для Open GUI и парного локального Engine Worker.',
  'modal.lic4':
    'Коммерческое лицензирование: коммерческие студии, закрытое распространение, OEM и SaaS оформляются по отдельному письменному соглашению.',

  'modal.copyTitle': 'Ручное копирование',
  'modal.copyLead':
    'Браузер ограничил доступ к буферу обмена. Выделите и скопируйте фрагмент ниже:',
  'modal.copyAgain': 'Скопировать снова',

  'pwa.updateReady': 'Доступна новая сборка ABRAS Docs.',
  'pwa.reload': 'Обновить',
  'pwa.later': 'Позже',
  'pwa.installTitle': 'Установить ABRAS Docs',
  'pwa.installBody': 'Сохраните для офлайн-справочника и матрицы маршрутизации.',
  'pwa.installBtn': 'Установить',
  'pwa.notNow': 'Не сейчас',

  'toast.copied': 'Скопировано в буфер обмена.',
  'toast.shortcutsOn': 'Горячие клавиши включены (/, 1-3, ?)',
  'bench.eyebrow': 'ТЕСТ ПРОФИЛЕЙ ГОЛОВЫ ДЛЯ ШИРОКОЙ АУДИТОРИИ · HUTUBS-90 И ZERO-SHOT SADIE-II-18',
  'bench.title': 'Лучший универсальный профиль головы: измеренная голова человека против усреднения 139/141 субъектов',
  'bench.lead':
    'Кросс-субъектная акустическая оценка лучших индивидуально измеренных человеческих голов, усреднённых слияний по 139/141 субъектам и классических акустических манекенов по точности 3D-локализации, тембральной нейтральности, экстернализации и внелабораторному обобщению.',
  'bench.tableKicker':
    '9 КАНДИДАТОВ · НИЖЕ J_UNIV / QE / PE / PBC — ЛУЧШЕ · ВЫШЕ EXT — ЛУЧШЕ',
  'bench.tableTitle': 'Метрики популяции HUTUBS-90 и Zero-Shot обобщение на SADIE-II-18',
  'bench.legendLoc': '№1 3D-локализация: PP91',
  'bench.legendNeutral': '№1 Zero-Shot нейтральность: 139-Avg',
  'bench.colCandidate': 'Профиль-кандидат',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': 'Лучший 3D',
  'bench.tagLowestPbc': 'Мин. PBC',
  'bench.tagDummy': 'Манекен',
  'bench.tableNote':
    'Метрики: J_univ — сводный индекс популяции; QE — доля квадрантных инверсий (перед/тыл и высота); CVaR75 QE — хвост худшего квартиля слушателей; PE — полярная ошибка угла места; PBC — перцептивная окраска тембра (соны); Ext — индекс экстернализации; selfQE — собственный предел инверсий.',
  'bench.c1Badge': 'ТЕМБРАЛЬНАЯ НЕЙТРАЛЬНОСТЬ И ЭКСТЕРНАЛИЗАЦИЯ',
  'bench.c1Title': 'Где побеждает усреднённый профиль по 139/141 субъектам',
  'bench.c1Body':
    'На внелабораторном zero-shot наборе SADIE-II-18 профиль SOTA-Human-139-Avg даёт минимальную окраску тембра (PBC = 1.871 sones против 2.556–2.918 sones у индивидуальных голов) и делит №1 по экстернализации (Ext = 0.313–0.314), сохраняя глубокий фронтальный вырез N1 11.25 dB на 7.36 kHz без гребенчатой фильтрации.',
  'bench.c2Badge': 'ФИЗИКА УШНОЙ РАКОВИНЫ В 3D',
  'bench.c2Title': 'Почему реальные измеренные головы уверенно побеждают в 3D-локализации',
  'bench.c2Body':
    '22.34% против 35.84% QE на HUTUBS-90 и 25.11% против 40.60% на SADIE-II-18. Различение «перед/тыл» и высоты зависит от связанных траекторий нескольких спектральных вырезов (N1, N2, P1, P2) в диапазоне угла места -45°..+90° от интерференции волн внутри единой физической полости ушной раковины. Вторичные моды конхи/ладьи разветвляются на разных углах у 139 человек, поэтому усреднение сглаживает высотные градиенты (selfQE = 30.18% против 12.52% у PP91), добавляя +13.5..+15.5 п.п. инверсий.',
  'bench.c3Badge': 'ПРАКТИЧЕСКАЯ РЕКОМЕНДАЦИЯ',
  'bench.c3Title': 'Практический вывод',
  'bench.c3Body':
    'Выбирайте по умолчанию №1 PP91 (подбор доноров: top1_pp91.sofa..top5_pp62.sofa или любой импортированный .sofa) для 3D-игр и максимальной точности направлений; используйте SOTA-Human-139-Avg (48 kHz), когда нужен максимально нейтральный стерео-/музыкальный референс с наименьшей окраской.',
  'toast.shortcutsOff': 'Горячие клавиши отключены',
};

const DE_STRINGS: TranslationDict = {
  'meta.title': 'ABRAS — Desktop-Spatial-Audio, 3D-Räume & Mastering-Studio',
  'meta.description':
    'Desktop-Workstation für räumliches Audio auf Linux und Windows: 60-Sekunden-Easy-Mode mit Populations-Donor-Auswahl (#1 PP91..#5 PP62 & SOTA-Human-139-Avg), 11 normgerechte 3D-Räume, Room/HpTF Fit-to-Target EQ, 68-Format-Upmixing, Offline-f32/f64 + CUDA & MKV-zu-MKV, 3-Stufen-Mastering mit aktivem 90%-Peak-Schutz, RT-Backends und Open-Source-VST3/CLAP-Plugins.',

  'skip.content': 'Zum Inhalt springen',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'Leitfaden',
  'nav.screenshots': 'Screenshots',
  'nav.spatial': '3D-Räume',
  'nav.benchmark': 'Benchmarks',
  'nav.mastering': 'Upmix & Mastering',
  'nav.backends': 'RT-Backends & DAW',
  'nav.install': 'Installation',
  'nav.wipLabs': 'WIP & Labs',
  'nav.ux': 'Studio UX',
  'nav.installBuild': 'Installieren',
  'nav.shortcutsAria': 'Tastenkürzel',
  'nav.langAria': 'Sprache wählen',
  'nav.menuOpen': 'Navigationsmenü öffnen',
  'nav.menuClose': 'Navigationsmenü schließen',

  'flyout.sections': 'Bereiche',
  'flyout.s1': '01 · 3-Stufen-Benutzerhandbuch',
  'flyout.sScreens': '02 · Live-App-Screenshots',
  'flyout.sScreenshots': '02 · Live-App-Screenshots',
  'flyout.s2': '03 · Spatial-Engine & 3D-Räume',
  'flyout.sBench': '04 · Kopfprofil-Benchmark (HUTUBS-90)',
  'flyout.s3': '05 · 68-Format-Upmix & Mastering',
  'flyout.s4': '06 · RT-Backends & DAW-Plugins',
  'flyout.s5': '07 · GitHub-Releases & Lizenz',
  'flyout.sWip': '08 · WIP & Experimentelle Labs',
  'flyout.prefs': 'Studio-Einstellungen',
  'flyout.openUx': 'Studio UX & Designs',
  'flyout.shortcutsToggle': 'Tastenkürzel',
  'flyout.language': 'Sprache',
  'flyout.installPwa': 'ABRAS Docs installieren',
  'flyout.quickRef': 'Kurzreferenz',
  'flyout.shortcutMap': 'Tastenkürzel-Übersicht',
  'flyout.licenseBtn': 'Lizenz & öffentliche Grenze',

  'ux.title': 'Studio UX & Darstellung',
  'ux.closeAria': 'Studio UX schließen',
  'ux.themeLabel': 'Farbschema (ABRAS App)',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': 'Dunkel',
  'ux.theme.system': 'System',
  'ux.theme.warmLight': 'Warm Hell',
  'ux.theme.light': 'Hell',
  'ux.toneLabel': 'Farbton',
  'ux.tone.muted': 'Gedämpft',
  'ux.tone.balanced': 'Ausgewogen',
  'ux.tone.vivid': 'Lebendig',
  'ux.glowLabel': 'Umgebungsleuchten',
  'ux.glow.off': 'Aus',
  'ux.glow.subtle': 'Dezent',
  'ux.glow.vivid': 'Stark',
  'ux.heroGradientLabel': 'Hero-Farbverlauf',
  'ux.smokeLabel': 'Fluid-Rauch',
  'ux.smokeIntensity': 'Rauch-Intensität',
  'ux.constellationLabel': 'Konstellationen',
  'ux.constellationBrightness': 'Konstellations-Helligkeit',
  'ux.plateLabel': 'Textblock-Hintergrund',
  'ux.motionLabel': 'Karten-Neigung & Bewegung',
  'ux.on': 'AN',
  'ux.off': 'AUS',
  'ux.reset': 'Standard wiederherstellen',
  'ux.resetToast': 'Studio-UX-Einstellungen auf Standard zurückgesetzt.',

  'hero.eyebrow': 'DESKTOP SPATIAL AUDIO WORKSTATION · LINUX & WINDOWS',
  'hero.titleMain': 'Normgerechte 3D-Räume & 64-Kanal-Spatial-Studio —',
  'hero.titleAccent': 'vom Easy Mode bis Mastering Pro.',
  'hero.tagline':
    'Kalibrieren Sie Kopfhörer und Studioräume in 60 Sekunden mit Populations-Donor-Auswahl (#1 PP91..#5 PP62 & SOTA-Human-139-Avg), vereintem DIY-Target- & Parametrischem Band-Editor sowie konfigurierbarem Final-IR-HF-Bypass (4–20 kHz, Standard 9,1 kHz), oder nutzen Sie 11 architektonisch detaillierte 3D-Räume (BS.1116 ControlRoom Racks + RFZ-Cloud, SMPTE-Leinwandwand/Riser & 6 Konzertsäle), 68-Format-Upmixing mit auto-erkannten Objektdecodern, Offline-f32/f64 + CUDA & MKV-zu-MKV, 3-Stufen-Mastering mit aktivem 90%-Peak-Wandlerschutz, native RT-Backends und allokationsfreie VST3- & CLAP-Plugins.',
  'hero.ctaTier1': 'Starten — Stufe 1 Easy Mode',
  'hero.ctaExplore': 'Screenshots & Funktionen',
  'hero.ctaInstall': 'Fertige Builds laden',

  'dome.title': '3D-SPATIAL-KONSTELLATION',
  'dome.modeRoomSpec': 'Raum-Standard',
  'dome.modeStaticSphere': 'Statische Sphäre (Opt-Out)',
  'dome.gridRes': 'Dynamisches Raster',
  'dome.roomLabel': 'Raumakustik',
  'dome.speakerLabel': 'Lautsprecher-Array',
  'dome.groupStudio': 'Studio & Kino',
  'dome.groupHalls': 'Konzertsäle',
  'dome.dragHint': 'ZIEHEN ZUM DREHEN DER 3D-SZENE',
  'dome.frontLabel': 'FRONT 0°',
  'dome.freeField': 'Freifeld',
  'dome.legendBed': 'Ebene',
  'dome.legendHeight': 'Höhe',
  'dome.legendBottom': 'Unten / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '1..64 Kan. Spatial',
  'cap.1.lbl': '68 Standardformate + eigene DIY-Arrays',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': 'Algebraisch phasenstabiles Downmix-Meter',
  'cap.3.val': '0-Alloc RT-Audio',
  'cap.3.lbl': 'PipeWire, JACK, ALSA, WASAPI & ASIO',
  'cap.4.val': 'VST3- & CLAP-Plugins',
  'cap.4.lbl': '6-Tab-Editor + exakte Samples-PDC',

  'guides.eyebrow': 'INTERAKTIVER WORKFLOW-LEITFADEN · TASTEN 1 / 2 / 3',
  'guides.title': 'Eine Studio-Architektur in drei Ausbaustufen',
  'guides.lead':
    'Starten Sie im 60-Sekunden-Easy-Mode mit Populations-Donor-Auswahl und automatischer Höchstqualität, wechseln Sie zu normgerechten 3D-Räumen, Room/HpTF EQ, Offline-f32/f64 + MKV-Pipelines und 3-Stufen-Mastering oder integrieren Sie RT-Backends, DAW-Plugins und lokale Automatisierung.',
  'guides.stepPrefix': 'SCHRITT',
  'guides.builtFor': 'Ideal für:',

  'screens.eyebrow': 'LIVE-ANWENDUNGSVORSCHAU · ECHTE DESKTOP-SCREENSHOTS',
  'rooms.credits': 'Modelle und Texturen',
  'rooms.title': '14 akustische Räume erkunden',
  'rooms.overview': 'Übersicht',
  'rooms.listener': 'Hörplatz',
  'rooms.reverse': 'Gegenansicht',
  'rooms.detail': 'Detail',
  'rooms.cutaway': 'Schnitt',
  'rooms.map': 'Kanalplan',
  'rooms.decay': 'Ziel-RT60',
  'screens.title': 'Einblick in ABRAS — Echter Desktop-Studio- & Mastering-Arbeitsplatz',
  'screens.lead':
    'Prüfen Sie die echten Desktop-Tabs: Populations-Donor-Auswahl & 11 detaillierte normgerechte 3D-Räume, doppelt hoher OLED-Graph mit vereintem DIY-Target- & Parametrischem Band-Editor + Final-IR-HF-Bypass (4–20 kHz / 9,1 kHz), Offline-f32/f64 + CUDA & MKV-zu-MKV-Pipelines sowie das 3-Stufen-Mastering-Rack mit aktivem 90%-Peak-Wandlerschutz. Zum Vergrößern anklicken.',
  'screenshots.eyebrow': 'LIVE-ANWENDUNGSVORSCHAU · ECHTE DESKTOP-SCREENSHOTS',
  'screenshots.title': 'Einblick in ABRAS — Echter Desktop-Studio- & Mastering-Arbeitsplatz',
  'screenshots.lead':
    'Prüfen Sie die echten Desktop-Tabs: Populations-Donor-Auswahl & 11 detaillierte normgerechte 3D-Räume, doppelt hoher OLED-Graph mit vereintem DIY-Target- & Parametrischem Band-Editor + Final-IR-HF-Bypass (4–20 kHz / 9,1 kHz), Offline-f32/f64 + CUDA & MKV-zu-MKV-Pipelines sowie das 3-Stufen-Mastering-Rack mit aktivem 90%-Peak-Wandlerschutz. Zum Vergrößern anklicken.',
  'screenshots.zoomBtn': 'Vollbild ansehen',
  'screenshots.modalClose': 'Vollbild schließen',

  'spatial.eyebrow': 'FEATURE-SHOWCASE 01 · SPATIAL-ENGINE, KALIBRIERUNGS-EQ & OFFLINE-PIPELINES',
  'spatial.title': 'Normgerechte 3D-Räume, Room/HpTF EQ, Objektdecoder & MKV-Pipelines',
  'spatial.lead':
    'Hören Sie in 11 architektonisch detaillierten Norm-Räumen ab (BS.1116 ControlRoom Outboard-Racks + RFZ-Cloud, SMPTE-Leinwandwand/Riser & 6 Konzertsäle, mit Opt-Out zur statischen Sphäre), wählen Sie Donoren (#1 PP91..#5 PP62 & SOTA-Human-139-Avg) oder .sofa, formen Sie Kurven im vereinten DIY-Target- & Parametrischen Band-Editor + Final-IR-HF-Bypass (4–20 kHz, 9,1 kHz) und nutzen Sie Offline-f32/f64 + CUDA, Objektdecoder und MKV-zu-MKV.',

  'mastering.eyebrow': 'FEATURE-SHOWCASE 02 · UNIVERSELLES N → M UPMIXING & MASTERING',
  'mastering.title': '68-Format-Routing-Matrix & 3-Stufen-Mastering-Rack',
  'mastering.lead':
    'Routen und mischen Sie beliebig zwischen 1..64 Kanälen mit Exact Fold-Down Lock und Zonen-Solo, und vollenden Sie Mixe mit Unmask EQ, Detail & Contrast, dem 8-Stil-True-Peak-Limiter nach BS.1770-5 und aktivem 90%-Peak-Wandlerschutz.',
  'matrix.kicker': 'ALLES-ZU-ALLEM (N → M) SPATIAL-UPMIXER',
  'matrix.title': '68 Standardformate + eigene 1..64-Kan. DIY-Lautsprecher-Arrays',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': 'Dynamisches Kanal-Staging',
  'matrix.searchPlaceholder': '68 Formate filtern (z. B. 9.1.6, 22.2, 7OA, UHJ, +2B)…',
  'matrix.customLabel': 'Eigene DIY-Array-Kanalzahl (1..64 Kan.)',
  'matrix.customHint':
    'Konfigurieren Sie beliebige (x, y, z)-Koordinaten, Ausrichtungswinkel (Yaw, Pitch, Roll), LFE-Zuweisung und Gehäusemaße [B × T × H] für jeden N → M Pfad.',
  'matrix.zoneLabel': 'RAUMZONE SOLO',
  'matrix.flagFoldLabel': 'Fold-Down-Kompatibilität',
  'matrix.flagStageLabel': 'Aktivkanal-Staging',
  'matrix.foldLocked': '100% GESPERRT · Algebraischer Fold-Down geprüft',
  'matrix.foldFree': 'FREI · Breite Surround- & Höhenexpansion',
  'matrix.stageActive': 'AKTIV · Vollspur-Kanalanalyse · 1x EQ-Abgleich',
  'matrix.stageStatic': 'STATISCH · Volles deklariertes Container-Layout',
  'matrix.empty': 'Keine passenden Formate gefunden.',
  'matrix.customName': 'Eigenes DIY-Array',
  'matrix.customNote':
    'Beliebige N → M Lautsprecherkoordinaten, Distanzen, Winkel und physische Gehäuseabmessungen.',
  'mastering.rackTitle': '3-Stufen-Mastering-Rack, BS.1770-5 & aktiver 90%-Peak-Wandlerschutz',
  'mastering.rackLead':
    'Klicken Sie auf eine Stufe, um Parameterbereiche, Presets, Wandlerschutz-Hüllkurven und Metering-Verträge anzuzeigen.',

  'backends.eyebrow': 'FEATURE-SHOWCASE 03 · ECHTZEIT-BACKENDS & DAW-PLUGIN-RELAY',
  'backends.title': 'Linux- & Windows-RT-Backends, VST3/CLAP-Relay & lokales IPC',
  'backends.lead':
    'Native Echtzeit-Audio-Backends für Linux und Windows arbeiten nahtlos mit offenen VST3- & CLAP-Plugins zusammen, die exakte ganzzahlige Samples-PDC melden und Audio-Threads zu 100 % allokationsfrei halten.',
  'backends.rtTitle': 'Echtzeit-Desktop-Audio-Backends',
  'backends.rtLead':
    'Linux PipeWire RT, JACK RT und Direct ALSA mit 5-Format-Hardwareleiter sowie Windows WASAPI Shared/Exclusive und Clean-Room-ASIO.',
  'backends.win1Title': 'Echtzeit-Desktop-Audio-Backends & VST3 / CLAP DAW-Relay',
  'backends.win1Lead':
    'Linux PipeWire RT, JACK RT & Direct ALSA neben Windows WASAPI & ASIO, vereint mit dem eingebetteten 6-Tab-VST3/CLAP-Editor und dem exakten Samples-/PDC-Rechner.',
  'backends.win1All': 'Alle Backends & Plugins',
  'backends.filterAll': 'Alle Backends (5)',
  'backends.filterLinux': 'Linux RT (3)',
  'backends.filterWindows': 'Windows RT (2)',
  'backends.filterPlugins': 'VST3 / CLAP & PDC',
  'backends.scrollHint': 'Im Fenster scrollen, um alle Einträge zu sehen',
  'pdc.kicker': 'OPEN-SOURCE VST3 & CLAP RELAY-PLUGINS · ZERO-ALLOCATION RT-CALLBACK',
  'pdc.title': 'Eingebetteter 6-Tab-DAW-Editor & Live-Samples / PDC-HUD',
  'pdc.pluginSpecBtn': 'Plugin-Spezifikation',
  'pdc.tabsLabel': 'EINGEBETTETE WORKSPACE-TABS (IPlugView / clap_plugin_gui)',
  'pdc.colStage': 'Pipeline-Stufe (Klicken zum Umschalten)',
  'pdc.colField': 'Telemetrie-Feld',
  'pdc.colSamples': 'Samples',
  'pdc.colTime': 'Zeit',
  'pdc.colRole': 'Aufgabe der Stufe',
  'pdc.totalLabel': 'Gemeldete Gesamt-DAW-PDC',
  'pdc.tailSuffix': 'Live-HUD für processed / queued / xrun',
  'ref.title': 'Öffentliche CLI, lokales JSON-RPC / ABR1-IPC & 23-Tool-MCP-Server',
  'ref.lead': 'Kopierbare lokale Befehle und Protokolle ohne Netzwerk-Listener in öffentlichen Client-Crates.',
  'ref.filterAll': 'Alle Verträge (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': 'Lokales IPC / RPC',
  'ref.filterMcp': 'MCP-Server',

  'install.eyebrow': 'FEATURE-SHOWCASE 04 · VORKOMPILIERTE RELEASES & LIZENZIERUNG',
  'install.title': 'Vorkompilierte Linux- & Windows-Builds, CPU-Tiers & transparente Lizenz',
  'install.lead':
    'Laden Sie vorkompilierte Linux- und Windows-Pakete direkt über GitHub Releases für x86-64-v2, v3 und v4 als Fast-Math (FMA) oder No-FMA-Purist-Variante für Open GUI und Engine Worker — ganz ohne Selbstkompilieren.',
  'install.releasesCta': 'Vorkompilierte Builds laden (GitHub Releases)',
  'install.copyCommands': 'Befehle kopieren',
  'license.kicker': 'OPEN-SOURCE-CLIENTS · KLARE KOMMERZIELLE OPTION',
  'license.title': 'Repository-Grenze & Offenlegung des öffentlichen Bereichs',
  'license.desc1':
    'Öffentliche Desktop-Clients (abras-gui, abras, abras-mcp), Open-Source-VST3- & CLAP-Relay-Plugins, lokale Protokoll-Crates und der Android-Head-Tracker stehen unter PolyForm-Noncommercial-1.0.0 für persönliche, wissenschaftliche, schulische und nichtkommerzielle Studioarbeit.',
  'license.desc2':
    'Sämtliche Echtzeit-Audiosynthese und Hardware-I/O laufen im gekoppelten lokalen Engine Worker (libexec/abras/abras-worker) und lokalen Audio-Daemon über Unix-Sockets oder besitzergebundene Windows-Named-Pipes. Öffentliche Clients binden keine privaten Audio-Crates ein und öffnen keine Netzwerkports.',
  'license.box1Kicker': 'OPEN GUI & CLIENTS (GITHUB RELEASES)',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    'Vorkompilierte Open GUI, CLI, MCP, VST3/CLAP-Relay-Plugins, IPC-Codecs & Android-Tracker für x86-64-v2/v3/v4 (FMA & No-FMA).',
  'license.box2Kicker': 'GEKOPPELTER ENGINE WORKER & KOMMERZIELL',
  'license.box2Title': 'Proprietärer Begleitdienst + kommerzielle Lizenz',
  'license.box2Body':
    'Vorkompilierter lokaler IPC Engine Worker (FMA & No-FMA); separate schriftliche kommerzielle Lizenz für kommerzielle Studios, OEM oder SaaS verfügbar.',
  'license.readFull': 'Vollständige Lizenz- & Grenzübersicht',

  'wip.eyebrow': 'IN ARBEIT · EXPERIMENTELLE LABS',
  'wip.title': 'Experimentelle Funktionen, persönliche Kopfscans & Entwickler-Labs',
  'wip.lead':
    'Persönliche Kopf- und Ohrscans, Multi-View-Photogrammetrie, 3D-Kopf-/Ohrmuschel-Mesh- & Akustik-Solver-Pipelines, Experimentelle Labs (Ctrl+9) mit Ozaki-2-Präzision sowie optionale Hinweise zum Selbstkompilieren leben hier als aktive R&D-Tracks getrennt vom fertigen Desktop-Release.',
  'wip.badge': 'WIP · EXPERIMENTELL',

  'btn.copy': 'Kopieren',
  'btn.copied': 'Kopiert',
  'btn.copySnippet': 'Snippet kopieren',
  'btn.inspectSpec': 'Spezifikation',
  'btn.inspectBackend': 'Backend-Details',
  'btn.protocolDetails': 'Protokolldetails',

  'footer.tagline':
    'Desktop-Workstation für räumliches Audio, 3D-Räume, 68-Format-Upmixing & Studio-Mastering.',
  'footer.guides': '3-Stufen-Guide',
  'footer.screenshots': 'Screenshots',
  'footer.spatial': '3D-Räume',
  'footer.benchmark': 'Kopf-Benchmark',
  'footer.mastering': 'Upmix & Mastering',
  'footer.backends': 'RT-Backends & DAW',
  'footer.install': 'Installation',
  'footer.wipLabs': 'WIP & Labs',
  'footer.shortcuts': 'Kürzel (?)',
  'footer.licensing': 'Lizenz & Rahmen',
  'footer.pubClients': 'Öffentliche Clients:',

  'modal.shortcutsTitle': 'Tastenkürzel',
  'modal.shortcutsLead': 'Einzel-Tasten-Navigation lässt sich jederzeit ein- oder ausschalten.',
  'modal.sc1':
    'Direkt zu Stufe 1 (Easy Mode), Stufe 2 (Studio) oder Stufe 3 (RT & DAW) springen',
  'modal.sc2': 'Filter der 68-Format-Spatial-Matrix fokussieren',
  'modal.sc3': 'Diese Tastenkürzel-Übersicht öffnen',
  'modal.sc4': 'Aktives Fenster, Popover oder Menü schließen',

  'modal.licenseTitle': 'Lizenzierung & Grenze öffentlicher Clients',
  'modal.licenseLead':
    'ABRAS trennt Open-Source-Desktop-Clients und DAW-Plugins strikt vom lokalen Audio-Engine-Dienst.',
  'modal.lic1':
    'Öffentliche Clients & Plugins (PolyForm-Noncommercial-1.0.0): Umfasst abras-gui, abras, abras-mcp, VST3/CLAP-Relay-Plugins, lokale IPC-Codecs und Android-Tracking-Quellcode für private, akademische und nichtkommerzielle Nutzung.',
  'modal.lic2':
    'Keine private Verknüpfung, keine Netzwerk-Listener: Öffentliche Crates linken keine privaten Bibliotheken, öffnen keine Audiogeräte direkt und nutzen ausschließlich lokale Sockets/Named Pipes.',
  'modal.lic3':
    'Vorkompilierte Releases & Engine Worker: Offizielle vorkompilierte Linux- und Windows-Pakete erscheinen auf GitHub Releases für x86-64-v2, v3 und v4 als Fast-Math (FMA) und No-FMA-Purist-Builds für Open GUI und Engine Worker.',
  'modal.lic4':
    'Kommerzielle Lizenz: Kommerzieller Studioeinsatz, geschlossene Weitergabe, OEM oder SaaS über separate schriftliche Vereinbarung.',

  'modal.copyTitle': 'Manuelles Kopieren',
  'modal.copyLead':
    'Der Browser hat den Zugriff auf die Zwischenablage eingeschränkt. Markieren und kopieren Sie den Text:',
  'modal.copyAgain': 'Erneut kopieren',

  'pwa.updateReady': 'Eine neuere Version von ABRAS Docs ist bereit.',
  'pwa.reload': 'Neu laden',
  'pwa.later': 'Später',
  'pwa.installTitle': 'ABRAS Docs installieren',
  'pwa.installBody': 'Für Offline-Referenz & 68-Format-Matrix speichern.',
  'pwa.installBtn': 'Installieren',
  'pwa.notNow': 'Später',

  'toast.copied': 'In die Zwischenablage kopiert.',
  'toast.shortcutsOn': 'Tastenkürzel aktiviert (/, 1-3, ?)',
  'bench.eyebrow': 'POPULATIONS-KOPF-BENCHMARK · HUTUBS-90 & ZERO-SHOT SADIE-II-18',
  'bench.title': 'Bester universeller Kopf: Gemessener Menschenkopf vs. 139/141-Personen-Durchschnitt',
  'bench.lead':
    'Überregionale akustische Auswertung der besten individuell gemessenen Menschenköpfe im Vergleich zu 139/141-Personen-Durchschnittsprofilen und klassischen Kunstköpfen hinsichtlich 3D-Ortung, Klangneutralität, Externalisierung und laborübergreifender Zero-Shot-Generalisierung.',
  'bench.tableKicker':
    '9-KANDIDATEN-EVALUATION · NIEDRIGER J_UNIV / QE / PE / PBC IST BESSER · HÖHER EXT IST BESSER',
  'bench.tableTitle': 'HUTUBS-90 Populationsmetriken & Zero-Shot SADIE-II-18 Generalisierung',
  'bench.legendLoc': '#1 3D-Ortung: PP91',
  'bench.legendNeutral': '#1 Zero-Shot Neutralität: 139-Avg',
  'bench.colCandidate': 'Kandidatenprofil',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': 'Bestes 3D',
  'bench.tagLowestPbc': 'Min. PBC',
  'bench.tagDummy': 'Kunstkopf',
  'bench.tableNote':
    'Metriken: J_univ = kombinierter Populationsscore; QE = Quadranten-Verwechslungsrate (Vorne/Hinten & Höhe); CVaR75 QE = oberstes Fehlerquartil; PE = polarer Höhenfehler; PBC = wahrnehmbare Verfärbung (Sone); Ext = Externalisierungsindex; selfQE = Eigen-Verwechslungsuntergrenze.',
  'bench.c1Badge': 'KLANGNEUTRALITÄT & EXTERNALISIERUNG',
  'bench.c1Title': 'Wo der 139/141-Personen-Durchschnitt gewinnt',
  'bench.c1Body':
    'Beim laborfremden Zero-Shot-Test SADIE-II-18 erzielt SOTA-Human-139-Avg die geringste Klangverfärbung (PBC = 1.871 sones gegenüber 2.556–2.918 sones bei Einzelköpfen) und teilt sich Platz #1 bei der Externalisierung (Ext = 0.313–0.314) mit einem tiefen 11.25 dB Frontal-N1-Notch bei 7.36 kHz ohne Kammfiltereffekte.',
  'bench.c2Badge': '3D-OHRMUSCHEL-PHYSIK',
  'bench.c2Title': 'Warum echte gemessene Menschenköpfe bei der 3D-Ortung klar gewinnen',
  'bench.c2Body':
    '22.34% vs. 35.84% QE auf HUTUBS-90 und 25.11% vs. 40.60% auf SADIE-II-18. Vorne/Hinten- und Höhenauflösung beruht auf gekoppelten Mehrfach-Notch-Verläufen (N1, N2, P1, P2) über -45°..+90° Elevation durch Welleninterferenz innerhalb einer einzelnen physischen Ohrmuschel. Sekundäre Concha-/Scapha-Moden verzweigen bei 139 Personen auf unterschiedlichen Elevationen, sodass Mittelung hohe spektrale Gradienten glättet (selfQE = 30.18% vs. 12.52% bei PP91) und +13.5 bis +15.5 pp mehr Verwechslungen verursacht.',
  'bench.c3Badge': 'PRAXISEMPFEHLUNG',
  'bench.c3Title': 'Praktisches Fazit',
  'bench.c3Body':
    'Standardmäßig #1 PP91 (Populations-Donor-Auswahl: top1_pp91.sofa..top5_pp62.sofa oder jede importierte .sofa-Datei) für 3D-Gaming und präzise Richtungsortung wählen; SOTA-Human-139-Avg (48 kHz) nutzen, wenn eine ultraneutrale Stereo-/Musikreferenz mit minimaler Verfärbung gefragt ist.',
  'toast.shortcutsOff': 'Tastenkürzel deaktiviert',
};

const ES_STRINGS: TranslationDict = {
  'meta.title': 'ABRAS — Audio Espacial de Escritorio, Salas 3D Virtuales y Estudio de Masterización',
  'meta.description':
    'Estación de audio espacial para Linux y Windows: Modo Fácil en 60 s con Selector de Donantes (#1 PP91..#5 PP62 y SOTA-Human-139-Avg), 14 salas 3D según norma, EQ Room/HpTF Fit-to-Target, upmixing de 68 formatos, pipelines offline f32/f64 + CUDA y MKV-a-MKV, masterización de 3 etapas con protección activa <90% de pico, backends RT y plugins VST3/CLAP.',

  'skip.content': 'Ir al contenido',
  'nav.brandPill': 'LINUX Y WINDOWS',
  'nav.guides': 'Guías',
  'nav.screenshots': 'Capturas',
  'nav.spatial': 'Salas 3D',
  'nav.benchmark': 'Pruebas',
  'nav.mastering': 'Upmix y Master',
  'nav.backends': 'Backends y DAW',
  'nav.install': 'Instalar',
  'nav.wipLabs': 'WIP y Labs',
  'nav.ux': 'Ajustes UX',
  'nav.installBuild': 'Instalar',
  'nav.shortcutsAria': 'Atajos de teclado',
  'nav.langAria': 'Seleccionar idioma',
  'nav.menuOpen': 'Abrir menú de navegación',
  'nav.menuClose': 'Cerrar menú de navegación',

  'flyout.sections': 'Secciones',
  'flyout.s1': '01 · Guía de usuario en 3 niveles',
  'flyout.sScreens': '02 · Capturas reales de la app',
  'flyout.sScreenshots': '02 · Capturas reales de la app',
  'flyout.s2': '03 · Motor espacial y salas 3D',
  'flyout.sBench': '04 · Comparativa de cabezas (HUTUBS-90)',
  'flyout.s3': '05 · Upmix de 68 formatos y masterización',
  'flyout.s4': '06 · Backends RT y plugins DAW',
  'flyout.s5': '07 · Descargas GitHub Releases y licencia',
  'flyout.sWip': '08 · WIP y Labs experimentales',
  'flyout.prefs': 'Preferencias del estudio',
  'flyout.openUx': 'Ajustes UX y temas',
  'flyout.shortcutsToggle': 'Atajos de teclado',
  'flyout.language': 'Idioma',
  'flyout.installPwa': 'Instalar ABRAS Docs',
  'flyout.quickRef': 'Referencia rápida',
  'flyout.shortcutMap': 'Mapa de atajos',
  'flyout.licenseBtn': 'Licencia y límite público',

  'ux.title': 'Ajustes UX y Apariencia',
  'ux.closeAria': 'Cerrar ajustes UX',
  'ux.themeLabel': 'Paleta de tema (App ABRAS)',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': 'Oscuro',
  'ux.theme.system': 'Sistema',
  'ux.theme.warmLight': 'Claro cálido',
  'ux.theme.light': 'Claro',
  'ux.toneLabel': 'Tono de color',
  'ux.tone.muted': 'Suave',
  'ux.tone.balanced': 'Equilibrado',
  'ux.tone.vivid': 'Intenso',
  'ux.glowLabel': 'Resplandor ambiental',
  'ux.glow.off': 'Apagado',
  'ux.glow.subtle': 'Sutil',
  'ux.glow.vivid': 'Intenso',
  'ux.heroGradientLabel': 'Degradado titular',
  'ux.smokeLabel': 'Humo fluido',
  'ux.smokeIntensity': 'Intensidad del humo',
  'ux.constellationLabel': 'Constelaciones',
  'ux.constellationBrightness': 'Brillo de constelaciones',
  'ux.plateLabel': 'Fondo de bloques de texto',
  'ux.motionLabel': 'Inclinación y movimiento',
  'ux.on': 'ON',
  'ux.off': 'OFF',
  'ux.reset': 'Restablecer valores',
  'ux.resetToast': 'Ajustes UX restablecidos por defecto.',

  'hero.eyebrow': 'ESTACIÓN DE AUDIO ESPACIAL DE ESCRITORIO · LINUX Y WINDOWS',
  'hero.titleMain': 'Salas 3D Según Norma y Estudio Espacial de 64 Canales —',
  'hero.titleAccent': 'de Modo Fácil a Masterización Pro.',
  'hero.tagline':
    'Calibra auriculares y salas en 60 segundos con el Selector de Donantes (#1 PP91..#5 PP62 y SOTA-Human-139-Avg), el Editor Unificado DIY Target y Paramétrico y el Bypass HF del IR Final (4–20 kHz, 9,1 kHz por defecto), o entra en 14 salas 3D enriquecidas según norma (racks + nube RFZ BS.1116, bafle/gradas SMPTE y 6 salas de concierto), upmixing de 68 formatos con decodificadores de objetos, render offline f32/f64 + CUDA y MKV-a-MKV, masterización de 3 etapas con protección <90% de pico, backends RT nativos y plugins VST3 y CLAP sin asignaciones.',
  'hero.ctaTier1': 'Empezar — Nivel 1 Modo Fácil',
  'hero.ctaExplore': 'Ver capturas y funciones',
  'hero.ctaInstall': 'Descargar compilación',

  'dome.title': 'CONSTELACIÓN ESPACIAL 3D',
  'dome.modeRoomSpec': 'Según norma de sala',
  'dome.modeStaticSphere': 'Esfera estática (opcional)',
  'dome.gridRes': 'Rejilla dinámica',
  'dome.roomLabel': 'Acústica de sala',
  'dome.speakerLabel': 'Arreglo de altavoces',
  'dome.groupStudio': 'Estudio y Cine',
  'dome.groupHalls': 'Salas de Concierto',
  'dome.dragHint': 'MUEVE PARA ORBITAR LA ESCENA 3D',
  'dome.frontLabel': 'FRENTE 0°',
  'dome.freeField': 'Campo libre',
  'dome.legendBed': 'Base',
  'dome.legendHeight': 'Altura',
  'dome.legendBottom': 'Inferior / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': 'Espacial 1..64 can.',
  'cap.1.lbl': '68 formatos estándar + arreglos DIY',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': 'Medidor algebraico de mezcla coherente',
  'cap.3.val': 'Audio RT 0-Alloc',
  'cap.3.lbl': 'PipeWire, JACK, ALSA, WASAPI y ASIO',
  'cap.4.val': 'Plugins VST3 y CLAP',
  'cap.4.lbl': 'Editor de 6 pestañas + Samples PDC exacto',

  'guides.eyebrow': 'GUÍA INTERACTIVA · PULSA 1 / 2 / 3',
  'guides.title': 'Una sola arquitectura de estudio en tres niveles de dominio',
  'guides.lead':
    'Empieza en 60 segundos con Modo Fácil, Selector de Donantes y síntesis máxima automática; avanza a salas 3D según norma, EQ Room/HpTF, lotes offline f32/f64 + MKV y masterización de 3 etapas, o integra backends RT, plugins DAW y automatización local.',
  'guides.stepPrefix': 'PASO',
  'guides.builtFor': 'Diseñado para:',

  'screens.eyebrow': 'VISTA PREVIA EN VIVO · CAPTURAS REALES DE ESCRITORIO',
  'rooms.credits': 'Sobre los modelos y las texturas',
  'rooms.title': 'Explora 14 salas acústicas',
  'rooms.overview': 'Vista general',
  'rooms.listener': 'Oyente',
  'rooms.reverse': 'Vista inversa',
  'rooms.detail': 'Detalle',
  'rooms.cutaway': 'Sección',
  'rooms.map': 'Canales',
  'rooms.decay': 'RT60 objetivo',
  'screens.title': 'Dentro de ABRAS — Estudio Espacial y Masterización de Escritorio',
  'screens.lead':
    'Explora las pestañas reales de la estación: Selector de Donantes y 14 salas 3D enriquecidas según norma, gráfica OLED 2× con Editor Unificado DIY Target y Paramétrico + Bypass HF del IR Final (4–20 kHz / 9,1 kHz), render offline f32/f64 + CUDA y MKV-a-MKV, y el rack de masterización con Protección Activa <90% de Pico. Haz clic para ampliar.',
  'screenshots.eyebrow': 'VISTA PREVIA EN VIVO · CAPTURAS REALES DE ESCRITORIO',
  'screenshots.title': 'Dentro de ABRAS — Estudio Espacial y Masterización de Escritorio',
  'screenshots.lead':
    'Explora las pestañas reales de la estación: Selector de Donantes y 14 salas 3D enriquecidas según norma, gráfica OLED 2× con Editor Unificado DIY Target y Paramétrico + Bypass HF del IR Final (4–20 kHz / 9,1 kHz), render offline f32/f64 + CUDA y MKV-a-MKV, y el rack de masterización con Protección Activa <90% de Pico. Haz clic para ampliar.',
  'screenshots.zoomBtn': 'Ver a tamaño completo',
  'screenshots.modalClose': 'Cerrar vista completa',

  'spatial.eyebrow': 'DESTACADO 01 · MOTOR ESPACIAL, EQ DE CALIBRACIÓN Y PIPELINES OFFLINE',
  'spatial.title': 'Salas 3D Según Norma, EQ Room/HpTF, Decodificadores de Objetos y MKV',
  'spatial.lead':
    'Monitoriza en 14 salas arquitectónicas enriquecidas según norma (racks + nube RFZ BS.1116, bafle/gradas SMPTE y 6 salas de concierto, con opción de esfera estática), elige Donantes (#1 PP91..#5 PP62 y SOTA-Human-139-Avg) o .sofa, ajusta curvas con el Editor Unificado DIY Target y Paramétrico + Bypass HF del IR Final (4–20 kHz, 9,1 kHz) y ejecuta lotes f32/f64 + CUDA, decodificadores de objetos y flujos MKV-a-MKV.',

  'mastering.eyebrow': 'DESTACADO 02 · UPMIXING UNIVERSAL N → M Y MASTERIZACIÓN',
  'mastering.title': 'Matriz de 68 Formatos y Rack de Masterización de 3 Etapas',
  'mastering.lead':
    'Enruta o realiza upmix/downmix entre 1..64 canales con Exact Fold-Down Lock y aislamiento por zonas, y finaliza mezclas con Unmask EQ, Detail & Contrast, Limitador True-Peak de 8 estilos BS.1770-5 y Protección Activa de Transductores <90% de Pico.',
  'matrix.kicker': 'UPMIXER ESPACIAL UNIVERSAL (N → M)',
  'matrix.title': '68 Formatos Espaciales Estándar + Arreglos DIY de 1..64 can.',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': 'Escenificación Dinámica de Canales',
  'matrix.searchPlaceholder': 'Filtrar 68 formatos (ej. 9.1.6, 22.2, 7OA, UHJ, +2B)…',
  'matrix.customLabel': 'Canales del arreglo DIY personalizado (1..64 can.)',
  'matrix.customHint':
    'Configura coordenadas (x, y, z), ángulos de orientación (yaw, pitch, roll), canal LFE y dimensiones físicas [A × P × Al] en cualquier ruta N → M.',
  'matrix.zoneLabel': 'SOLO DE ZONA ESPACIAL',
  'matrix.flagFoldLabel': 'Compatibilidad Fold-Down',
  'matrix.flagStageLabel': 'Escenificación Activa',
  'matrix.foldLocked': '100% BLOQUEADO · Nulo algebraico de downmix verificado',
  'matrix.foldFree': 'LIBRE · Expansión amplia de surround y altura',
  'matrix.stageActive': 'ACTIVO · Sondeo completo de canales · 1x refresco EQ',
  'matrix.stageStatic': 'ESTÁTICO · Escenifica todo el contenedor declarado',
  'matrix.empty': 'Ningún formato coincide con tu búsqueda.',
  'matrix.customName': 'Arreglo DIY Personalizado',
  'matrix.customNote':
    'Coordenadas, distancias, ángulos de orientación y tamaños de caja físicos arbitrarios N → M.',
  'mastering.rackTitle': 'Rack de Masterización de 3 Etapas, BS.1770-5 y Protección Activa <90% de Pico',
  'mastering.rackLead':
    'Haz clic en cualquier etapa para revisar parámetros, presets, envolventes de protección de transductores y medición.',

  'backends.eyebrow': 'DESTACADO 03 · BACKENDS EN TIEMPO REAL Y PLUGINS DAW',
  'backends.title': 'Backends RT en Linux/Windows, Plugins VST3/CLAP e IPC Local',
  'backends.lead':
    'Los backends nativos de baja latencia en Linux y Windows se integran con plugins VST3 y CLAP de código abierto que informan Samples PDC exactos por etapa con hilos de audio 100 % libres de asignaciones.',
  'backends.rtTitle': 'Backends de Audio de Escritorio en Tiempo Real',
  'backends.rtLead':
    'PipeWire RT, JACK RT y Direct ALSA con escalera hardware de 5 formatos en Linux junto a WASAPI Shared/Exclusive y ASIO limpio en Windows.',
  'backends.win1Title': 'Backends de Audio RT y Plugins Relay VST3 / CLAP',
  'backends.win1Lead':
    'Linux PipeWire RT, JACK RT y Direct ALSA junto a Windows WASAPI y ASIO, unificados con el editor integrado de 6 pestañas VST3/CLAP y el calculador exacto de Samples / PDC.',
  'backends.win1All': 'Todos los Backends y Plugins',
  'backends.filterAll': 'Todos (5)',
  'backends.filterLinux': 'Linux RT (3)',
  'backends.filterWindows': 'Windows RT (2)',
  'backends.filterPlugins': 'VST3 / CLAP y PDC',
  'backends.scrollHint': 'Desplázate dentro de la ventana para ver todas las tarjetas',
  'pdc.kicker': 'PLUGINS VST3 Y CLAP DE CÓDIGO ABIERTO · CALLBACK RT ZERO-ALLOC',
  'pdc.title': 'Editor DAW de 6 Pestañas y HUD en Vivo de Samples / PDC',
  'pdc.pluginSpecBtn': 'Especificación',
  'pdc.tabsLabel': 'PESTAÑAS INTEGRADAS (IPlugView / clap_plugin_gui)',
  'pdc.colStage': 'Etapa del flujo (clic para alternar)',
  'pdc.colField': 'Campo de telemetría',
  'pdc.colSamples': 'Muestras',
  'pdc.colTime': 'Tiempo',
  'pdc.colRole': 'Función de la etapa',
  'pdc.totalLabel': 'PDC Total Reportado al DAW',
  'pdc.tailSuffix': 'HUD en vivo processed / queued / xrun',
  'ref.title': 'CLI Pública, JSON-RPC / ABR1 IPC Local y Servidor MCP de 23 Herramientas',
  'ref.lead': 'Comandos locales listos para copiar sin sockets de red en los clientes públicos.',
  'ref.filterAll': 'Todos (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': 'IPC / RPC Local',
  'ref.filterMcp': 'Servidor MCP',

  'install.eyebrow': 'DESTACADO 04 · VERSIONES PRECOMPILADAS Y LICENCIA',
  'install.title': 'Compilaciones Linux y Windows (x86-64-v2/v3/v4), FMA/No-FMA y Licencia',
  'install.lead':
    'Descarga paquetes precompilados para Linux y Windows directamente desde GitHub Releases en niveles x86-64-v2, v3 y v4 con sabores Fast-Math (FMA) y No-FMA para Open GUI y el Engine Worker local — sin compilar nada.',
  'install.releasesCta': 'Descargar Binarios Precompilados (GitHub Releases)',
  'install.copyCommands': 'Copiar comandos',
  'license.kicker': 'CLIENTES ABIERTOS · OPCIÓN COMERCIAL CLARA',
  'license.title': 'Límite entre Repositorios y Alcance Público',
  'license.desc1':
    'Los clientes públicos (abras-gui, abras, abras-mcp), los plugins VST3 y CLAP, los protocolos locales y el rastreador Android se licencian bajo PolyForm-Noncommercial-1.0.0 para uso personal, investigación, educación y estudios no comerciales.',
  'license.desc2':
    'Toda la síntesis de audio en tiempo real y el acceso a hardware se ejecutan dentro del Engine Worker local emparejado (libexec/abras/abras-worker) y el demonio de audio local vía sockets Unix o tuberías nombradas exclusivas del usuario en Windows. Los clientes públicos no enlazan bibliotecas privadas ni abren puertos de red.',
  'license.box1Kicker': 'OPEN GUI Y CLIENTES (GITHUB RELEASES)',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    'Open GUI, CLI, MCP, plugins VST3/CLAP, códecs IPC y rastreador Android precompilados en x86-64-v2/v3/v4 (FMA y No-FMA).',
  'license.box2Kicker': 'ENGINE WORKER EMPAREJADO Y COMERCIAL',
  'license.box2Title': 'Servicio Propietario + Licencia Comercial',
  'license.box2Body':
    'Engine Worker local precompilado solo IPC (FMA y No-FMA); licencia comercial escrita disponible aparte para estudios comerciales, OEM o SaaS.',
  'license.readFull': 'Leer resumen completo de licencia y límites',

  'wip.eyebrow': 'EN DESARROLLO · LABS EXPERIMENTALES',
  'wip.title': 'Funciones Experimentales, Escaneos Personales y Labs',
  'wip.lead':
    'Escaneos personales de cabeza y oído, captura fotogramétrica multivista, mallas 3D y solucionador acústico, panel Experimental Labs (Ctrl+9) con precisión Ozaki-2 y notas opcionales de compilación desde fuente viven aquí como líneas activas de I+D separadas de la versión lista para usar.',
  'wip.badge': 'WIP · EXPERIMENTAL',

  'btn.copy': 'Copiar',
  'btn.copied': 'Copiado',
  'btn.copySnippet': 'Copiar código',
  'btn.inspectSpec': 'Ver detalles',
  'btn.inspectBackend': 'Ver backend',
  'btn.protocolDetails': 'Detalles protocolo',

  'footer.tagline':
    'Estación de audio espacial, salas 3D virtuales, upmixing de 68 formatos y masterización.',
  'footer.guides': 'Guía 3 niveles',
  'footer.screenshots': 'Capturas',
  'footer.spatial': 'Salas 3D',
  'footer.benchmark': 'Comparativa HRTF',
  'footer.mastering': 'Upmix y Master',
  'footer.backends': 'Backends y DAW',
  'footer.install': 'Instalación',
  'footer.wipLabs': 'WIP y Labs',
  'footer.shortcuts': 'Atajos (?)',
  'footer.licensing': 'Licencia',
  'footer.pubClients': 'Clientes públicos:',

  'modal.shortcutsTitle': 'Atajos de Teclado',
  'modal.shortcutsLead': 'La navegación de una sola tecla se puede activar o desactivar en cualquier momento.',
  'modal.sc1':
    'Ir al Nivel 1 (Modo Fácil), Nivel 2 (Estudio Avanzado) o Nivel 3 (RT y DAW)',
  'modal.sc2': 'Ir al filtro de la Matriz Espacial de 68 Formatos',
  'modal.sc3': 'Abrir esta referencia de atajos',
  'modal.sc4': 'Cerrar el diálogo, menú emergente o cajón lateral activo',

  'modal.licenseTitle': 'Licencia y Límite de Clientes Públicos',
  'modal.licenseLead':
    'ABRAS mantiene un límite estricto que separa los clientes y plugins abiertos del servicio local del motor de audio.',
  'modal.lic1':
    'Clientes y Plugins Públicos (PolyForm-Noncommercial-1.0.0): Cubre abras-gui, abras, abras-mcp, plugins VST3/CLAP, códecs IPC y código Android para uso personal, académico y no comercial.',
  'modal.lic2':
    'Cero enlace privado y cero red: Los clientes públicos nunca enlazan el motor privado, no acceden al hardware directamente y usan solo sockets Unix o tuberías locales de Windows.',
  'modal.lic3':
    'Versiones Precompiladas y Engine Worker: Los paquetes oficiales para Linux y Windows se publican en GitHub Releases para x86-64-v2, v3 y v4 en versiones Fast-Math (FMA) y No-FMA tanto para Open GUI como para el Engine Worker local.',
  'modal.lic4':
    'Licencia comercial: Uso comercial en estudio, redistribución cerrada, OEM o SaaS mediante acuerdo comercial por escrito.',

  'modal.copyTitle': 'Copia Manual',
  'modal.copyLead':
    'El navegador restringió el acceso al portapapeles. Selecciona y copia el texto:',
  'modal.copyAgain': 'Copiar de nuevo',

  'pwa.updateReady': 'Hay una nueva compilación de ABRAS Docs lista.',
  'pwa.reload': 'Recargar',
  'pwa.later': 'Más tarde',
  'pwa.installTitle': 'Instalar ABRAS Docs',
  'pwa.installBody': 'Guárdalo para consulta sin conexión y acceso a la matriz.',
  'pwa.installBtn': 'Instalar',
  'pwa.notNow': 'Ahora no',

  'toast.copied': 'Copiado al portapapeles.',
  'toast.shortcutsOn': 'Atajos de teclado activados (/, 1-3, ?)',
  'bench.eyebrow': 'BENCHMARK POBLACIONAL DE CABEZA · HUTUBS-90 Y ZERO-SHOT SADIE-II-18',
  'bench.title': 'Mejor cabeza general: Cabeza humana medida frente a fusión promedio de 139/141 sujetos',
  'bench.lead':
    'Evaluación acústica entre sujetos que compara las mejores cabezas humanas medidas individualmente frente a fusiones promedio de 139/141 sujetos y maniquíes acústicos clásicos en localización 3D, neutralidad tímbrica, externalización y generalización zero-shot fuera del laboratorio.',
  'bench.tableKicker':
    'EVALUACIÓN DE 9 CANDIDATOS · MENOR J_UNIV / QE / PE / PBC ES MEJOR · MAYOR EXT ES MEJOR',
  'bench.tableTitle': 'Métricas poblacionales HUTUBS-90 y generalización Zero-Shot SADIE-II-18',
  'bench.legendLoc': '#1 Localización 3D: PP91',
  'bench.legendNeutral': '#1 Neutralidad Zero-Shot: 139-Avg',
  'bench.colCandidate': 'Perfil candidato',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': 'Mejor 3D',
  'bench.tagLowestPbc': 'Mín. PBC',
  'bench.tagDummy': 'Maniquí',
  'bench.tableNote':
    'Métricas: J_univ = objetivo poblacional compuesto; QE = tasa de inversión de cuadrante (frente/detrás y elevación); CVaR75 QE = cola del peor cuartil; PE = error polar de elevación; PBC = coloración espectral perceptual (sones); Ext = índice de externalización; selfQE = piso propio de inversiones.',
  'bench.c1Badge': 'NEUTRALIDAD TÍMBRICA Y EXTERNALIZACIÓN',
  'bench.c1Title': 'Dónde gana la fusión promedio de 139/141 sujetos',
  'bench.c1Body':
    'En SADIE-II-18 zero-shot (fuera del laboratorio), SOTA-Human-139-Avg logra la menor coloración tímbrica (PBC = 1.871 sones frente a 2.556–2.918 sones en cabezas individuales) y empata en el puesto #1 de externalización (Ext = 0.313–0.314), conservando una muesca frontal N1 profunda de 11.25 dB en 7.36 kHz sin filtrado de peine.',
  'bench.c2Badge': 'FÍSICA 3D DEL PABELLÓN AUDITIVO',
  'bench.c2Title': 'Por qué las cabezas humanas medidas ganan claramente en localización 3D',
  'bench.c2Body':
    '22.34% frente a 35.84% de QE en HUTUBS-90 y 25.11% frente a 40.60% en SADIE-II-18. Distinguir frente/detrás y elevación depende de trayectorias acopladas de múltiples muescas (N1, N2, P1, P2) en -45°..+90° generadas por interferencia de ondas dentro de una única cavidad física del pabellón. Los modos secundarios de concha y escafa se bifurcan a distintas elevaciones entre 139 personas, de modo que promediar suaviza los gradientes espectrales altos (selfQE = 30.18% frente a 12.52% en PP91), costando entre +13.5 y +15.5 pp más inversiones.',
  'bench.c3Badge': 'GUÍA PRÁCTICA',
  'bench.c3Title': 'Conclusión práctica',
  'bench.c3Body':
    'Usa por defecto #1 PP91 (Selector de Donantes: top1_pp91.sofa..top5_pp62.sofa o cualquier archivo .sofa importado) para juegos espaciales 3D y precisión direccional; elige SOTA-Human-139-Avg (48 kHz) cuando busques una referencia estéreo/musical ultraneutral con la mínima coloración.',
  'toast.shortcutsOff': 'Atajos de teclado desactivados',
};

const JA_STRINGS: TranslationDict = {
  'meta.title': 'ABRAS — デスクトップ空間オーディオ・3Dバーチャルルーム＆マスタリングスタジオ',
  'meta.description':
    'Linux/Windows向けデスクトップ空間オーディオワークステーション：一般集団ドナー選択（#1 PP91..#5 PP62 & SOTA-Human-139-Avg）対応60秒イージーモード、規格準拠11種の3Dルーム、Room/HpTF Fit-to-Target EQ、68形式アップミックス、f32/f64＋CUDAオフライン＆MKV-to-MKV、アクティブ90%ピーク保護付き3段マスタリング、RTバックエンド、VST3/CLAPプラグイン。',

  'skip.content': '本文へスキップ',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'ガイド',
  'nav.screenshots': '画面紹介',
  'nav.spatial': '空間・3Dルーム',
  'nav.benchmark': '検証',
  'nav.mastering': 'アップミックス＆マスタリング',
  'nav.backends': 'RTバックエンド＆DAW',
  'nav.install': 'インストール',
  'nav.wipLabs': 'WIP & Labs',
  'nav.ux': 'Studio UX',
  'nav.installBuild': 'ビルド導入',
  'nav.shortcutsAria': 'キーボードショートカット',
  'nav.langAria': '言語を選択',
  'nav.menuOpen': 'ナビゲーションメニューを開く',
  'nav.menuClose': 'ナビゲーションメニューを閉じる',

  'flyout.sections': 'セクション',
  'flyout.s1': '01 · 3段階ユーザーガイド',
  'flyout.sScreens': '02 · 実機スクリーンショット',
  'flyout.sScreenshots': '02 · 実機スクリーンショット',
  'flyout.s2': '03 · 空間エンジン＆3Dルーム',
  'flyout.sBench': '04 · 汎用頭部ベンチマーク (HUTUBS-90)',
  'flyout.s3': '05 · 68形式アップミックス＆マスタリング',
  'flyout.s4': '06 · RTバックエンド＆DAWプラグイン',
  'flyout.s5': '07 · GitHub Releases導入＆ライセンス',
  'flyout.sWip': '08 · WIP＆実験的Labs',
  'flyout.prefs': 'スタジオ設定',
  'flyout.openUx': 'Studio UX とテーマ',
  'flyout.shortcutsToggle': 'キーボードショートカット',
  'flyout.language': '言語',
  'flyout.installPwa': 'ABRAS Docs をインストール',
  'flyout.quickRef': 'クイックリファレンス',
  'flyout.shortcutMap': 'ショートカット一覧',
  'flyout.licenseBtn': 'ライセンスと公開境界',

  'ux.title': 'Studio UX と外観設定',
  'ux.closeAria': 'Studio UX 設定を閉じる',
  'ux.themeLabel': 'テーマパレット（ABRASアプリ準拠）',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': 'ダーク',
  'ux.theme.system': 'システム',
  'ux.theme.warmLight': 'ウォームライト',
  'ux.theme.light': 'ライト',
  'ux.toneLabel': 'カラートーン',
  'ux.tone.muted': '控えめ',
  'ux.tone.balanced': 'バランス',
  'ux.tone.vivid': '鮮やか',
  'ux.glowLabel': 'アンビエントグロー',
  'ux.glow.off': 'オフ',
  'ux.glow.subtle': '控えめ',
  'ux.glow.vivid': '強め',
  'ux.heroGradientLabel': '見出しグラデーション',
  'ux.smokeLabel': '流体スモーク',
  'ux.smokeIntensity': 'スモーク強度',
  'ux.constellationLabel': 'コンステレーション',
  'ux.constellationBrightness': 'コンステレーション輝度',
  'ux.plateLabel': 'テキスト背景の不透明度',
  'ux.motionLabel': 'カードチルト＆モーション',
  'ux.on': 'ON',
  'ux.off': 'OFF',
  'ux.reset': '初期設定に戻す',
  'ux.resetToast': 'Studio UX 設定を初期状態に戻しました。',

  'hero.eyebrow': 'デスクトップ空間オーディオワークステーション · LINUX & WINDOWS',
  'hero.titleMain': '規格準拠3Dルーム＆64ch空間スタジオ —',
  'hero.titleAccent': 'イージーモードからマスタリングまで。',
  'hero.tagline':
    '一般集団ドナー選択（#1 PP91..#5 PP62 & SOTA-Human-139-Avg）、統合DIYターゲット＆パラメトリック帯域エディタ、ユーザー設定可能な最終IR高域バイパス（4–20 kHz、既定9.1 kHz）で60秒校正。BS.1116コントロール室のアウトボードラック＋RFZクラウド・SMPTEスクリーンバッフル/段床・6大コンサートホールを含む規格準拠14空間、68形式アップミックス、f32/f64＋CUDA＆MKV-to-MKV、アクティブ90%ピーク保護付き3段マスタリング、RTバックエンド、ゼロアロケーションVST3/CLAPを統合。',
  'hero.ctaTier1': 'はじめる — Tier 1 イージーモード',
  'hero.ctaExplore': 'スクリーンショットと機能',
  'hero.ctaInstall': 'ビルド済みパッケージを入手',

  'dome.title': '3D 空間コンステレーション',
  'dome.modeRoomSpec': 'ルーム規格配置',
  'dome.modeStaticSphere': '静的スフィア（任意切替）',
  'dome.gridRes': '動的グリッド',
  'dome.roomLabel': 'ルーム音響',
  'dome.speakerLabel': 'スピーカー配列',
  'dome.groupStudio': 'スタジオ＆シネマ',
  'dome.groupHalls': 'コンサートホール',
  'dome.dragHint': 'ドラッグで3Dシーンを回転',
  'dome.frontLabel': '前方 0°',
  'dome.freeField': '自由音場',
  'dome.legendBed': 'ベッド',
  'dome.legendHeight': 'ハイト',
  'dome.legendBottom': 'ボトム / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '1..64ch 空間オーディオ',
  'cap.1.lbl': '68標準フォーマット＋カスタムDIY配列',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': '代数的な位相同期ダウンミックス計測',
  'cap.3.val': '0-Alloc RTオーディオ',
  'cap.3.lbl': 'PipeWire / JACK / ALSA / WASAPI / ASIO',
  'cap.4.val': 'VST3 & CLAP プラグイン',
  'cap.4.lbl': '6タブ内蔵エディタ＋正確なSamples PDC',

  'guides.eyebrow': 'インタラクティブ導入ガイド · キー 1 / 2 / 3',
  'guides.title': '3つの熟練度に対応する一貫したスタジオ設計',
  'guides.lead':
    '一般集団ドナー選択と最高品質自動合成の60秒イージーモードから始め、規格準拠3Dルーム・Room/HpTF EQ・f32/f64＋MKVオフライン処理・3段マスタリングへ発展し、さらにRTバックエンド・DAWプラグイン・ローカル自動化まで拡張できます。',
  'guides.stepPrefix': 'STEP',
  'guides.builtFor': '対象ユーザー：',

  'screens.eyebrow': '実機アプリケーションプレビュー · デスクトップ画面',
  'rooms.credits': 'モデルとテクスチャについて',
  'rooms.title': '14の音響空間を探索',
  'rooms.overview': '全景',
  'rooms.listener': 'リスナー',
  'rooms.reverse': '反対側',
  'rooms.detail': '詳細',
  'rooms.cutaway': '断面',
  'rooms.map': 'チャンネル配置',
  'rooms.decay': '目標RT60',
  'screens.title': 'ABRAS の実画面 — デスクトップ空間オーディオ＆マスタリングスタジオ',
  'screens.lead':
    '主要ワークスペースタブを確認：一般集団ドナー選択＆建築精細化14空間、2倍高OLEDグラフ上の統合DIYターゲット＆パラメトリック帯域エディタ＋最終IR高域バイパス（4–20 kHz / 9.1 kHz）、f32/f64＋CUDA＆MKV-to-MKVオフラインバッチ、アクティブ90%ピーク振動板保護付き3段マスタリングラック。クリックで全画面拡大できます。',
  'screenshots.eyebrow': '実機アプリケーションプレビュー · デスクトップ画面',
  'screenshots.title': 'ABRAS の実画面 — デスクトップ空間オーディオ＆マスタリングスタジオ',
  'screenshots.lead':
    '主要ワークスペースタブを確認：一般集団ドナー選択＆建築精細化14空間、2倍高OLEDグラフ上の統合DIYターゲット＆パラメトリック帯域エディタ＋最終IR高域バイパス（4–20 kHz / 9.1 kHz）、f32/f64＋CUDA＆MKV-to-MKVオフラインバッチ、アクティブ90%ピーク振動板保護付き3段マスタリングラック。クリックで全画面拡大できます。',
  'screenshots.zoomBtn': 'フルサイズで表示',
  'screenshots.modalClose': '拡大表示を閉じる',

  'spatial.eyebrow': '機能紹介 01 · 空間エンジン、校正EQ＆オフラインパイプライン',
  'spatial.title': '規格準拠3Dルーム、Room/HpTF EQ、オブジェクトデコーダ＆MKV処理',
  'spatial.lead':
    'BS.1116コントロール室ラック＋RFZクラウド・SMPTEスクリーンバッフル/段床・6大コンサートホールを含む規格準拠14空間（静的スフィアへ任意切替可）でモニター。一般集団ドナー（#1 PP91..#5 PP62 & SOTA-Human-139-Avg）または .sofa 読込、統合DIYターゲット＆パラメトリック帯域エディタ＋最終IR高域バイパス（4–20 kHz、既定9.1 kHz）、f32/f64＋CUDAオフラインバッチ、自動検出オブジェクトデコーダ、MKV-to-MKVに対応。',

  'mastering.eyebrow': '機能紹介 02 · 汎用 N → M アップミックス＆マスタリング',
  'mastering.title': '68形式空間ルーティング行列＆3段マスタリングラック',
  'mastering.lead':
    'Exact Fold-Down Lockとゾーンソロを備え1..64ch間で自在にルーティング。Unmask EQ、Detail & Contrast、BS.1770-5準拠の8スタイルTrue-Peakリミッター、アクティブ90%ピーク振動板保護で仕上げます。',
  'matrix.kicker': '任意形式変換 (N → M) 空間アップミキサー',
  'matrix.title': '68標準空間フォーマット＋カスタム 1..64ch DIY配列',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': '動的アクティブチャンネル配置',
  'matrix.searchPlaceholder': '68形式を検索 (例: 9.1.6, 22.2, 7OA, UHJ, +2B)…',
  'matrix.customLabel': 'カスタムDIY配列のチャンネル数 (1..64 ch)',
  'matrix.customHint':
    '任意のN → M経路でスピーカー座標 (x, y, z)、指向角 (yaw, pitch, roll)、LFE指定、物理キャビネット寸法 [W × D × H] を設定できます。',
  'matrix.zoneLabel': '空間ゾーンソロ',
  'matrix.flagFoldLabel': 'フォールドダウン互換性',
  'matrix.flagStageLabel': 'アクティブチャンネル配置',
  'matrix.foldLocked': '100% ロック済 · 代数ダウンミックス検証済',
  'matrix.foldFree': 'フリー · 広域サラウンド＆ハイト展開',
  'matrix.stageActive': '有効 · 全トラック解析 · 1回遅延EQ更新',
  'matrix.stageStatic': '静的 · 宣言された全チャンネルを配置',
  'matrix.empty': '条件に一致するフォーマットがありません。',
  'matrix.customName': 'カスタムDIY配列',
  'matrix.customNote':
    '任意のN → Mスピーカー座標、距離、指向角、物理キャビネット寸法。',
  'mastering.rackTitle': '3段スタジオマスタリングラック、BS.1770-5＆アクティブ90%ピーク保護',
  'mastering.rackLead':
    '各ステージをクリックするとパラメータ範囲、プリセット、保護エンベロープ、メータリング仕様を確認できます。',

  'backends.eyebrow': '機能紹介 03 · リアルタイムバックエンド＆DAWプラグイン',
  'backends.title': 'Linux / Windows RTバックエンド、6タブVST3/CLAP＆ローカルIPC',
  'backends.lead':
    'LinuxとWindowsのネイティブ低遅延バックエンドに、オーディオスレッド100%ゼロアロケーションで正確な整数Samples PDCを報告するオープンソースVST3/CLAPプラグインを組み合わせています。',
  'backends.rtTitle': 'リアルタイム・デスクトップオーディオバックエンド',
  'backends.rtLead':
    'LinuxのPipeWire RT・JACK RT・Direct ALSA（5形式ハードウェア交渉）およびWindowsのWASAPI Shared/Exclusive・クリーンルームASIO。',
  'backends.win1Title': 'リアルタイム・オーディオバックエンド＆VST3 / CLAP DAWリレー',
  'backends.win1Lead':
    'Linux PipeWire RT・JACK RT・Direct ALSAおよびWindows WASAPI・ASIOと、内蔵6タブVST3/CLAPエディタ＆正確なSamples / PDC計算機を統合表示。',
  'backends.win1All': 'すべて（バックエンド＆プラグイン）',
  'backends.filterAll': 'すべて (5)',
  'backends.filterLinux': 'Linux RT (3)',
  'backends.filterWindows': 'Windows RT (2)',
  'backends.filterPlugins': 'VST3 / CLAP & PDC',
  'backends.scrollHint': 'ウィンドウ内をスクロールして全項目を表示',
  'pdc.kicker': 'オープンソース VST3 & CLAP プラグイン · ZERO-ALLOCATION RTコールバック',
  'pdc.title': '内蔵6タブDAWエディタ＆リアルタイム Samples / PDC HUD',
  'pdc.pluginSpecBtn': 'プラグイン仕様',
  'pdc.tabsLabel': '内蔵ワークスペースタブ (IPlugView / clap_plugin_gui)',
  'pdc.colStage': 'パイプライン段階（クリックで切替）',
  'pdc.colField': 'テレメトリ項目',
  'pdc.colSamples': 'サンプル数',
  'pdc.colTime': '時間',
  'pdc.colRole': '役割',
  'pdc.totalLabel': 'DAWへ報告する合計PDC',
  'pdc.tailSuffix': 'processed / queued / xrun リアルタイムHUD',
  'ref.title': '公開CLI、ローカルJSON-RPC / ABR1 IPC＆23ツールMCPサーバー',
  'ref.lead': '公開クライアントクレートにネットワーク待ち受けを持たないローカル専用コマンド群。',
  'ref.filterAll': 'すべて (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': 'ローカル IPC / RPC',
  'ref.filterMcp': 'MCP サーバー',

  'install.eyebrow': '機能紹介 04 · ビルド済みリリース＆ライセンス',
  'install.title': 'Linux / Windows ビルド済み配布 (x86-64-v2/v3/v4)、FMA/No-FMA＆ライセンス',
  'install.lead':
    'GitHub Releases から Linux / Windows 向けビルド済みパッケージを直接ダウンロード。Open GUI およびローカル Engine Worker の双方を x86-64-v2 / v3 / v4 の Fast-Math (FMA) 標準版と No-FMA 厳密版で提供 — ローカルビルド不要です。',
  'install.releasesCta': 'ビルド済みパッケージを入手 (GitHub Releases)',
  'install.copyCommands': 'コマンドをコピー',
  'license.kicker': 'オープンソースクライアント · 明確な商用ライセンス',
  'license.title': '分離リポジトリ境界と公開スコープの開示',
  'license.desc1':
    '公開デスクトップクライアント（abras-gui, abras, abras-mcp）、VST3/CLAPリレープラグイン、ローカル通信プロトコル、Androidヘッドトラッカーは、個人・研究・教育・非商用スタジオ向けに PolyForm-Noncommercial-1.0.0 で提供されます。',
  'license.desc2':
    'リアルタイム音響合成とハードウェアI/Oはすべてペア導入のローカル Engine Worker（libexec/abras/abras-worker）およびローカルオーディオデーモン内でUnixソケット／Windows所有者限定名前付きパイプ経由で実行されます。公開クライアントは非公開ライブラリをリンクせず、ネットワークポートも開きません。',
  'license.box1Kicker': 'OPEN GUI＆クライアント（GITHUB RELEASES）',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    'x86-64-v2/v3/v4（FMA＆No-FMA）対応のビルド済み Open GUI、CLI、MCP、VST3/CLAPプラグイン、IPCコーデック、Androidトラッカー。',
  'license.box2Kicker': 'ペア導入 ENGINE WORKER＆商用利用',
  'license.box2Title': 'プロプライエタリ・コンパニオン＋商用ライセンス',
  'license.box2Body':
    'ビルド済みローカルIPC専用 Engine Worker（FMA＆No-FMA）。商用スタジオ・OEM・SaaS向けには別途書面による商用契約を用意しています。',
  'license.readFull': 'ライセンスと境界の詳細を読む',

  'wip.eyebrow': '開発中 · 実験的 LABS',
  'wip.title': '実験機能、個人頭部スキャン＆開発者向け Labs',
  'wip.lead':
    '個人頭部・耳介スキャン、多視点フォトグラメトリ、3D頭部/耳介メッシュ＆音響ソルバ、Ozaki-2高精度モードを含む実験パネル（Ctrl+9）、およびコントリビュータ向け任意のソースビルド手順は、すぐ使える製品版とは分離されたR&Dトラックとしてここに配置しています。',
  'wip.badge': 'WIP · 実験機能',

  'btn.copy': 'コピー',
  'btn.copied': 'コピー完了',
  'btn.copySnippet': 'コードをコピー',
  'btn.inspectSpec': '仕様を見る',
  'btn.inspectBackend': 'バックエンド詳細',
  'btn.protocolDetails': 'プロトコル詳細',

  'footer.tagline':
    'デスクトップ空間オーディオ・3Dバーチャルルーム・68形式アップミックス＆マスタリングスタジオ。',
  'footer.guides': '3段階ガイド',
  'footer.screenshots': '画面紹介',
  'footer.spatial': '3Dルーム',
  'footer.benchmark': '頭部ベンチマーク',
  'footer.mastering': 'アップミックス＆マスタリング',
  'footer.backends': 'RTバックエンド＆DAW',
  'footer.install': 'インストール',
  'footer.wipLabs': 'WIP & Labs',
  'footer.shortcuts': 'ショートカット (?)',
  'footer.licensing': 'ライセンス＆境界',
  'footer.pubClients': '公開クライアント：',

  'modal.shortcutsTitle': 'キーボードショートカット',
  'modal.shortcutsLead': '単一キー操作はいつでもオン／オフできます。',
  'modal.sc1':
    'ガイドの Tier 1（イージーモード）、Tier 2（スタジオ）、Tier 3（RT＆DAW）へ移動',
  'modal.sc2': '68形式空間マトリックスの検索欄へフォーカス',
  'modal.sc3': 'このショートカット一覧を開く',
  'modal.sc4': '開いているモーダル、ポップオーバー、メニューを閉じる',

  'modal.licenseTitle': 'ライセンスと公開クライアント境界',
  'modal.licenseLead':
    'ABRASはオープンソースのデスクトップクライアント／DAWプラグインとローカルオーディオエンジンを厳格に分離しています。',
  'modal.lic1':
    '公開クライアント＆プラグイン (PolyForm-Noncommercial-1.0.0)：abras-gui、abras、abras-mcp、VST3/CLAPプラグイン、ローカルIPCコーデック、Androidトラッカーソースの個人・学術・非商用利用を対象とします。',
  'modal.lic2':
    '非公開リンク・ネットワーク待受ゼロ：公開クレートは非公開エンジンを一切リンクせず、ローカルソケット／所有者限定パイプのみで通信します。',
  'modal.lic3':
    'ビルド済み配布＆Engine Worker：Linux / Windows向け公式ビルド済みパッケージは GitHub Releases にて x86-64-v2 / v3 / v4 の Fast-Math (FMA) 標準版・No-FMA 厳密版の両方で Open GUI と Engine Worker を提供します。',
  'modal.lic4':
    '商用ライセンス：商用スタジオ導入、クローズド再配布、OEM組込み、SaaS提供は別途書面契約にて対応します。',

  'modal.copyTitle': '手動コピー',
  'modal.copyLead':
    'ブラウザによりクリップボードへのアクセスが制限されました。以下を選択してコピーしてください：',
  'modal.copyAgain': 'もう一度コピー',

  'pwa.updateReady': '新しいビルドの ABRAS Docs が利用可能です。',
  'pwa.reload': '再読み込み',
  'pwa.later': '後で',
  'pwa.installTitle': 'ABRAS Docs をインストール',
  'pwa.installBody': 'オフラインでのワークステーション参照とマトリックス閲覧用に保存します。',
  'pwa.installBtn': 'インストール',
  'pwa.notNow': '今はしない',

  'toast.copied': 'クリップボードにコピーしました。',
  'toast.shortcutsOn': 'キーボードショートカットを有効化しました (/, 1-3, ?)',
  'bench.eyebrow': '一般集団向け頭部ベンチマーク · HUTUBS-90 ＆ ZERO-SHOT SADIE-II-18',
  'bench.title': '最適な一般集団向け頭部モデル：実測ヒト頭部 vs 139/141名平均統合モデル',
  'bench.lead':
    '上位の実測ヒト頭部プロファイル、139/141名平均統合モデル、および定番ダミーヘッドを、3D定位精度・音色ニュートラル性・頭外定位・ラボ外Zero-Shot汎化性能の観点で横断評価しました。',
  'bench.tableKicker':
    '9候補クロス被験者評価 · J_UNIV / QE / PE / PBC は低いほど優秀 · EXT は高いほど優秀',
  'bench.tableTitle': 'HUTUBS-90 集団指標 ＆ Zero-Shot SADIE-II-18 汎化評価',
  'bench.legendLoc': '#1 3D定位: PP91',
  'bench.legendNeutral': '#1 Zero-Shot 中立性: 139-Avg',
  'bench.colCandidate': '候補プロファイル',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': '3D最優秀',
  'bench.tagLowestPbc': '最小PBC',
  'bench.tagDummy': 'ダミー',
  'bench.tableNote':
    '指標：J_univ = 総合集団スコア、QE = 前後・仰角の象限反転率、CVaR75 QE = 最悪四分位の反転率、PE = 極角（仰角）誤差、PBC = 知覚的音色着色（sones）、Ext = 頭外定位指数、selfQE = 自己被験者の下限反転率。',
  'bench.c1Badge': '音色ニュートラル性 ＆ 頭外定位',
  'bench.c1Title': '139/141名平均統合モデルが優位な領域',
  'bench.c1Body':
    'ラボ外Zero-Shot評価のSADIE-II-18において、SOTA-Human-139-Avgは最小の音色着色（PBC = 1.871 sones、個別頭部の2.556–2.918 sonesを大きく下回る）を達成し、頭外定位でも1位タイ（Ext = 0.313–0.314）を記録。さらにコムフィルタを発生させず7.36 kHzに11.25 dBの深い正面N1ノッチを保持します。',
  'bench.c2Badge': '3D耳介キャビティの音響物理',
  'bench.c2Title': '3D定位で実測ヒト頭部が圧倒的に優れる理由',
  'bench.c2Body':
    'HUTUBS-90で22.34% vs 35.84% QE、SADIE-II-18で25.11% vs 40.60% QE。前後および仰角の弁別は、単一の物理的な耳介キャビティ内の波動干渉が生む-45°..+90°の連動マルチノッチ軌跡（N1, N2, P1, P2）に依存します。副次的な耳甲介・舟状窩モードは139名で異なる仰角に分岐するため、平均化すると高仰角のスペクトル勾配が平坦化され（selfQE = 30.18% vs PP91の12.52%）、反転率が+13.5〜+15.5 pp増加します。',
  'bench.c3Badge': '実用ガイドライン',
  'bench.c3Title': '実践的な選択指針',
  'bench.c3Body':
    '3D空間ゲームや高精度な方向定位には標準の #1 PP91（一般集団ドナー選択: top1_pp91.sofa..top5_pp62.sofa、または任意の .sofa 読込）を推奨。着色の極めて少ない超高中立なステレオ／音楽リファレンスには SOTA-Human-139-Avg (48 kHz) を選択してください。',
  'toast.shortcutsOff': 'キーボードショートカットを無効化しました',
};

const ZH_STRINGS: TranslationDict = {
  'meta.title': 'ABRAS — 桌面空间音频、3D 虚拟声学房间与母带工作室',
  'meta.description':
    '面向 Linux 与 Windows 的桌面空间音频工作站：集成通用人群供体选择器（#1 PP91..#5 PP62 与 SOTA-Human-139-Avg）的 60 秒简易模式、14 个标准 3D 声学房间、Room/HpTF Fit-to-Target 均衡、68 格式上混、离线 f32/f64 + CUDA 与 MKV-to-MKV 管线、含主动 90% 峰值换能器保护的 3 级母带机架、实时音频后端及开源 VST3/CLAP 插件。',

  'skip.content': '跳至正文',
  'nav.brandPill': 'LINUX 与 WINDOWS',
  'nav.guides': '使用指南',
  'nav.screenshots': '软件截图',
  'nav.spatial': '3D 房间',
  'nav.benchmark': '基准',
  'nav.mastering': '上混与母带',
  'nav.backends': '实时后端与 DAW',
  'nav.install': '安装部署',
  'nav.wipLabs': 'WIP 与实验室',
  'nav.ux': '界面设置',
  'nav.installBuild': '下载构建',
  'nav.shortcutsAria': '键盘快捷键',
  'nav.langAria': '选择语言',
  'nav.menuOpen': '打开导航菜单',
  'nav.menuClose': '关闭导航菜单',

  'flyout.sections': '页面分区',
  'flyout.s1': '01 · 三级用户指南',
  'flyout.sScreens': '02 · 实机界面截图',
  'flyout.sScreenshots': '02 · 实机界面截图',
  'flyout.s2': '03 · 空间引擎与 3D 房间',
  'flyout.sBench': '04 · 通用头部基准测试 (HUTUBS-90)',
  'flyout.s3': '05 · 68 格式上混与母带',
  'flyout.s4': '06 · 实时后端与 DAW 插件',
  'flyout.s5': '07 · GitHub Releases 下载与许可',
  'flyout.sWip': '08 · WIP 与实验性功能实验室',
  'flyout.prefs': '工作室偏好',
  'flyout.openUx': '界面 UX 与主题',
  'flyout.shortcutsToggle': '键盘快捷键',
  'flyout.language': '语言',
  'flyout.installPwa': '安装 ABRAS 文档',
  'flyout.quickRef': '快速参考',
  'flyout.shortcutMap': '快捷键一览',
  'flyout.licenseBtn': '许可与公开边界',

  'ux.title': '工作室 UX 与外观',
  'ux.closeAria': '关闭 UX 设置',
  'ux.themeLabel': '主题配色（与桌面应用一致）',
  'ux.theme.oled': 'OLED',
  'ux.theme.dark': '深色',
  'ux.theme.system': '跟随系统',
  'ux.theme.warmLight': '暖白',
  'ux.theme.light': '浅色',
  'ux.toneLabel': '色彩浓郁度',
  'ux.tone.muted': '柔和内敛',
  'ux.tone.balanced': '均衡',
  'ux.tone.vivid': '鲜明',
  'ux.glowLabel': '环境辉光',
  'ux.glow.off': '关闭',
  'ux.glow.subtle': '柔和',
  'ux.glow.vivid': '鲜明',
  'ux.heroGradientLabel': '标题渐变',
  'ux.smokeLabel': '流体烟雾',
  'ux.smokeIntensity': '烟雾强度',
  'ux.constellationLabel': '星图连线',
  'ux.constellationBrightness': '星图亮度',
  'ux.plateLabel': '文本块背板不透明度',
  'ux.motionLabel': '卡片倾斜与动效',
  'ux.on': '开',
  'ux.off': '关',
  'ux.reset': '恢复默认',
  'ux.resetToast': '已恢复默认 UX 设置。',

  'hero.eyebrow': '桌面空间音频工作站 · LINUX 与 WINDOWS',
  'hero.titleMain': '规范级 3D 声学房间与 64 声道空间工作室 —',
  'hero.titleAccent': '从简易模式到专业母带。',
  'hero.tagline':
    '借助通用人群供体选择器（#1 PP91..#5 PP62 与 SOTA-Human-139-Avg）、统一 DIY 目标与参量频段编辑器及可调最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz）60 秒完成校准，或深入 14 个建筑精细化规范 3D 房间（BS.1116 控制室机架 + RFZ 吸声云、SMPTE 银幕障板/阶梯坐席与 6 大音乐厅）、68 格式上混、离线 f32/f64 + CUDA 与 MKV-to-MKV、含主动 90% 峰值换能器保护的 3 级母带、原生实时后端与零分配 VST3/CLAP 插件。',
  'hero.ctaTier1': '快速上手 — 一级简易模式',
  'hero.ctaExplore': '浏览截图与全部功能',
  'hero.ctaInstall': '下载预编译构建',

  'dome.title': '3D 空间声场星图',
  'dome.modeRoomSpec': '房间规范摆位',
  'dome.modeStaticSphere': '静态球面（可选切换）',
  'dome.gridRes': '动态网格',
  'dome.roomLabel': '房间声学',
  'dome.speakerLabel': '扬声器阵列',
  'dome.groupStudio': '录音室与影院',
  'dome.groupHalls': '音乐厅',
  'dome.dragHint': '拖动以旋转 3D 场景',
  'dome.frontLabel': '正前 0°',
  'dome.freeField': '自由场',
  'dome.legendBed': '平面层',
  'dome.legendHeight': '天空层',
  'dome.legendBottom': '底层 / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '1..64 声道空间',
  'cap.1.lbl': '68 种标准格式 + 自定义 DIY 阵列',
  'cap.2.val': 'Exact Fold-Down Lock',
  'cap.2.lbl': '代数相位一致的缩混校验表',
  'cap.3.val': '零分配实时音频',
  'cap.3.lbl': 'PipeWire、JACK、ALSA、WASAPI 与 ASIO',
  'cap.4.val': 'VST3 与 CLAP 插件',
  'cap.4.lbl': '嵌入式 6 标签编辑器 + 精确 Samples PDC',

  'guides.eyebrow': '交互式工作流指南 · 按键 1 / 2 / 3',
  'guides.title': '一套工作室架构覆盖三级进阶路径',
  'guides.lead':
    '从集成通用人群供体选择器与自动最高质量合成的 60 秒简易模式起步，进阶至规范级 3D 房间、Room/HpTF 均衡、离线 f32/f64 + MKV 管线与 3 级母带机架，或接入实时音频后端、DAW 插件与本地自动化。',
  'guides.stepPrefix': '步骤',
  'guides.builtFor': '适用人群：',

  'screens.eyebrow': '实机界面预览 · 真实桌面截图',
  'rooms.credits': '模型与纹理说明',
  'rooms.title': '探索 14 个声学空间',
  'rooms.overview': '全景',
  'rooms.listener': '听音位',
  'rooms.reverse': '反向视角',
  'rooms.detail': '细节',
  'rooms.cutaway': '剖面',
  'rooms.map': '声道布局',
  'rooms.decay': '目标 RT60',
  'screens.title': '深入 ABRAS — 真实桌面空间音频与母带工作区',
  'screens.lead':
    '查看桌面工作站核心标签页：通用人群供体选择器与 14 个建筑精细化规范 3D 房间、2× 高度 OLED 统一 DIY 目标与参量频段编辑器及最终 IR 高频旁通（4–20 kHz / 9.1 kHz）、离线 f32/f64 + CUDA 与 MKV-to-MKV 批处理管线，以及含主动 90% 峰值换能器保护的 3 级母带机架。点击任意截图查看大图。',
  'screenshots.eyebrow': '实机界面预览 · 真实桌面截图',
  'screenshots.title': '深入 ABRAS — 真实桌面空间音频与母带工作区',
  'screenshots.lead':
    '查看桌面工作站核心标签页：通用人群供体选择器与 14 个建筑精细化规范 3D 房间、2× 高度 OLED 统一 DIY 目标与参量频段编辑器及最终 IR 高频旁通（4–20 kHz / 9.1 kHz）、离线 f32/f64 + CUDA 与 MKV-to-MKV 批处理管线，以及含主动 90% 峰值换能器保护的 3 级母带机架。点击任意截图查看大图。',
  'screenshots.zoomBtn': '查看完整大图',
  'screenshots.modalClose': '关闭大图查看',

  'spatial.eyebrow': '核心展示 01 · 空间引擎、校准均衡与离线管线',
  'spatial.title': '规范级 3D 房间、Room/HpTF EQ、对象解码桥接与 MKV 管线',
  'spatial.lead':
    '在 14 个建筑精细化物理规范空间（BS.1116 控制室机架 + RFZ 吸声云、SMPTE 银幕障板/阶梯坐席与 6 大音乐厅，可切回静态球面）中监听，选用供体（#1 PP91..#5 PP62 与 SOTA-Human-139-Avg）或导入 .sofa，使用统一 DIY 目标与参量频段编辑器 + 最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz）精修响应，并运行 f32/f64 + CUDA 批处理、自动发现对象解码器及 MKV-to-MKV 影视管线。',

  'mastering.eyebrow': '核心展示 02 · 通用 N → M 上混与母带套件',
  'mastering.title': '68 格式空间路由矩阵与 3 级母带处理机架',
  'mastering.lead':
    '在 1..64 声道任意格式间路由、上混或缩混，配合 Exact Fold-Down Lock 与声区独奏，再经 Unmask EQ、Detail & Contrast、符合 BS.1770-5 的 8 风格真峰值限制器及主动 90% 峰值换能器保护完成母带。',
  'matrix.kicker': '任意格式转换 (N → M) 空间上混器',
  'matrix.title': '68 种标准空间格式 + 自定义 1..64 声道 DIY 阵列',
  'matrix.foldLock': 'Exact Fold-Down Lock',
  'matrix.activeStaging': '动态活跃声道部署',
  'matrix.searchPlaceholder': '筛选 68 种格式（如 9.1.6、22.2、7OA、UHJ、+2B）…',
  'matrix.customLabel': '自定义 DIY 阵列声道数 (1..64 ch)',
  'matrix.customHint':
    '在任意 N → M 通路中配置扬声器 (x, y, z) 坐标、(yaw, pitch, roll) 指向角、LFE 标记与物理箱体尺寸 [宽 × 深 × 高]。',
  'matrix.zoneLabel': '空间分区独奏',
  'matrix.flagFoldLabel': '缩混兼容性',
  'matrix.flagStageLabel': '活跃声道部署',
  'matrix.foldLocked': '100% 锁定 · 代数缩混零差验证',
  'matrix.foldFree': '自由模式 · 宽广环绕与天空声场扩展',
  'matrix.stageActive': '已启用 · 全轨声道探测 · 单次延迟 EQ 刷新',
  'matrix.stageStatic': '静态 · 部署容器声明的全部声道',
  'matrix.empty': '没有匹配当前筛选条件的格式。',
  'matrix.customName': '自定义 DIY 阵列',
  'matrix.customNote':
    '支持任意 N → M 扬声器坐标、距离、指向角度及物理音箱箱体尺寸。',
  'mastering.rackTitle': '3 级工作室母带机架、BS.1770-5 与主动 90% 峰值换能器保护',
  'mastering.rackLead':
    '点击任意处理级即可查看完整公开参数范围、预设、换能器保护包络与计量契约。',

  'backends.eyebrow': '核心展示 03 · 实时音频后端与 DAW 插件中继',
  'backends.title': 'Linux / Windows 实时音频后端、6 标签 VST3/CLAP 与本地 IPC',
  'backends.lead':
    '原生 Linux 与 Windows 实时音频后端配合开源 6 标签 VST3 与 CLAP 插件，精确报告各级整数 Samples PDC，并确保音频实时线程 100% 零动态内存分配。',
  'backends.rtTitle': '桌面实时音频后端',
  'backends.rtLead':
    'Linux 下的 PipeWire RT、JACK RT、Direct ALSA 5 格式硬件协商阶梯，以及 Windows 下的 WASAPI 共享/独占与净室 ASIO。',
  'backends.win1Title': '实时桌面音频后端与 VST3 / CLAP DAW 中继插件',
  'backends.win1Lead':
    '将 Linux PipeWire RT、JACK RT、Direct ALSA 与 Windows WASAPI、ASIO 和嵌入式 6 标签 VST3/CLAP 编辑器及精确 Samples / PDC 计算器整合在同一窗口中。',
  'backends.win1All': '全部后端与插件',
  'backends.filterAll': '全部后端 (5)',
  'backends.filterLinux': 'Linux 实时 (3)',
  'backends.filterWindows': 'Windows 实时 (2)',
  'backends.filterPlugins': 'VST3 / CLAP 与 PDC',
  'backends.scrollHint': '在窗口内滚动以浏览全部卡片',
  'pdc.kicker': '开源 VST3 与 CLAP 中继插件 · 零分配实时回调',
  'pdc.title': '嵌入式 6 标签 DAW 编辑器与实时 Samples / PDC 监视面板',
  'pdc.pluginSpecBtn': '插件规范',
  'pdc.tabsLabel': '嵌入式工作区标签 (IPlugView / clap_plugin_gui)',
  'pdc.colStage': '管线处理级（点击切换）',
  'pdc.colField': '遥测字段',
  'pdc.colSamples': '采样数',
  'pdc.colTime': '时长',
  'pdc.colRole': '处理级职责',
  'pdc.totalLabel': '上报给宿主 DAW 的总 PDC',
  'pdc.tailSuffix': 'processed / queued / xrun 实时遥测',
  'ref.title': '公开 CLI、本地 JSON-RPC / ABR1 IPC 与 23 工具 MCP 服务器',
  'ref.lead': '可直接复制的本地控制命令与协议契约，公开客户端 crate 零网络监听。',
  'ref.filterAll': '全部协议 (3)',
  'ref.filterCli': 'CLI',
  'ref.filterRpc': '本地 IPC / RPC',
  'ref.filterMcp': 'MCP 服务器',

  'install.eyebrow': '核心展示 04 · 预编译发行版与许可说明',
  'install.title': 'Linux 与 Windows 预编译构建 (x86-64-v2/v3/v4)、FMA/No-FMA 与透明许可',
  'install.lead':
    '直接从 GitHub Releases 下载开箱即用的 Linux 与 Windows 预编译安装包 — 覆盖 x86-64-v2、v3、v4 三个指令集层级及默认 Fast-Math (FMA) 与纯净 No-FMA 两种风味，同时提供 Open GUI 与配对 Engine Worker，无需本地编译源码。',
  'install.releasesCta': '下载预编译构建 (GitHub Releases)',
  'install.copyCommands': '复制命令',
  'license.kicker': '开源客户端 · 清晰商业授权方案',
  'license.title': '分仓边界与公开范围披露',
  'license.desc1':
    '公开桌面客户端（abras-gui、abras、abras-mcp）、开源 VST3 与 CLAP 中继插件、本地通信协议 crate 以及 Android 头部追踪客户端采用 PolyForm-Noncommercial-1.0.0 许可，面向个人、科研、教育及非商业工作室流程。',
  'license.desc2':
    '所有实时音频合成与硬件设备 I/O 均在配对本地 Engine Worker（libexec/abras/abras-worker）与本地音频守护进程内通过 Unix 套接字或仅限当前用户的 Windows 命名管道执行。公开客户端不链接任何私有音频库，也不开启网络端口。',
  'license.box1Kicker': 'OPEN GUI 与客户端（GITHUB RELEASES）',
  'license.box1Title': 'PolyForm-Noncommercial-1.0.0',
  'license.box1Body':
    '提供 x86-64-v2/v3/v4（FMA 与 No-FMA）预编译 Open GUI、CLI、MCP、VST3/CLAP 中继插件、IPC 编解码器与 Android 追踪器。',
  'license.box2Kicker': '配对 ENGINE WORKER 与商业许可',
  'license.box2Title': '闭源伴随引擎 + 商业许可',
  'license.box2Body':
    '纯本地 IPC 预编译 Engine Worker（FMA 与 No-FMA）；商业录音室、OEM 或 SaaS 部署可另行签署书面商业许可协议。',
  'license.readFull': '阅读完整边界与许可摘要',

  'wip.eyebrow': '开发中 · 实验性实验室',
  'wip.title': '实验性功能、个人头耳扫描与开发者实验室',
  'wip.lead':
    '个人头耳扫描、多视角摄影测量采集、3D 头耳网格与声学求解管线、含 Ozaki-2 扩展精度的实验面板（Ctrl+9）以及面向贡献者的可选源码编译说明均集中于此，作为独立研发分支与开箱即用的桌面发行版清晰区分。',
  'wip.badge': 'WIP · 实验特性',

  'btn.copy': '复制',
  'btn.copied': '已复制',
  'btn.copySnippet': '复制片段',
  'btn.inspectSpec': '查看规范',
  'btn.inspectBackend': '查看后端',
  'btn.protocolDetails': '协议详情',

  'footer.tagline':
    '桌面空间音频工作站、3D 虚拟房间、68 格式上混与母带工作室。',
  'footer.guides': '三级指南',
  'footer.screenshots': '软件截图',
  'footer.spatial': '3D 房间',
  'footer.benchmark': '头部基准',
  'footer.mastering': '上混与母带',
  'footer.backends': '实时后端与 DAW',
  'footer.install': '桌面安装',
  'footer.wipLabs': 'WIP 与实验室',
  'footer.shortcuts': '快捷键 (?)',
  'footer.licensing': '许可与边界',
  'footer.pubClients': '公开客户端：',

  'modal.shortcutsTitle': '键盘快捷键',
  'modal.shortcutsLead': '单键导航可随时开启或关闭。',
  'modal.sc1':
    '跳转至交互式指南一级（简易模式）、二级（高级工作室）或三级（实时后端与 DAW）',
  'modal.sc2': '跳转并聚焦至 68 格式空间矩阵筛选栏',
  'modal.sc3': '打开本快捷键参考窗口',
  'modal.sc4': '关闭当前弹窗、设置浮层或导航抽屉',

  'modal.licenseTitle': '许可与公开客户端边界',
  'modal.licenseLead':
    'ABRAS 保持严格的分仓边界，将开源桌面客户端与 DAW 插件和本地音频引擎服务清晰隔离。',
  'modal.lic1':
    '公开客户端与插件 (PolyForm-Noncommercial-1.0.0)：涵盖 abras-gui、abras、abras-mcp、VST3/CLAP 中继插件、本地 IPC 编解码器与 Android 追踪器源码，供个人、教学、科研与非商业工作室使用。',
  'modal.lic2':
    '零私有链接、零网络监听：公开 crate 永不链接私有引擎库、不直接打开音频硬件，仅通过本地 Unix 套接字或所有者专属 Windows 命名管道通信。',
  'modal.lic3':
    '预编译发行版与配对 Engine Worker：官方预编译 Linux 与 Windows 安装包直接在 GitHub Releases 发布，涵盖 x86-64-v2、v3、v4 与 Fast-Math (FMA) / No-FMA 两种风味，覆盖 Open GUI 与本地 Engine Worker。',
  'modal.lic4':
    '商业许可：商业工作室部署、闭源再分发、OEM/硬件捆绑或 SaaS 托管均可通过单独的书面商业协议授权。',

  'modal.copyTitle': '手动复制',
  'modal.copyLead':
    '浏览器限制了剪贴板访问权限。请选中并复制下方代码片段：',
  'modal.copyAgain': '再次复制',

  'pwa.updateReady': 'ABRAS 文档已有新版构建就绪。',
  'pwa.reload': '立即刷新',
  'pwa.later': '稍后',
  'pwa.installTitle': '安装 ABRAS 文档',
  'pwa.installBody': '保存至本地以离线查阅工作站文档与空间路由矩阵。',
  'pwa.installBtn': '安装',
  'pwa.notNow': '暂不',

  'toast.copied': '已复制到剪贴板。',
  'toast.shortcutsOn': '已启用键盘快捷键 (/, 1-3, ?)',
  'bench.eyebrow': '通用人群头部基准 · HUTUBS-90 与 ZERO-SHOT SADIE-II-18',
  'bench.title': '最佳通用人群头部：实测人类头部对比 139/141 人平均融合模型',
  'bench.lead':
    '面向跨受试者人群的声学基准评测，对比排名领先的实测人类个体头部、139/141 人平均融合模型以及经典声学人工头在 3D 定位精度、音色中性度、头外化与跨实验室零样本泛化中的表现。',
  'bench.tableKicker':
    '9 个候选模型跨受试者评测 · J_UNIV / QE / PE / PBC 越低越好 · EXT 越高越好',
  'bench.tableTitle': 'HUTUBS-90 人群指标与 Zero-Shot SADIE-II-18 跨库泛化表现',
  'bench.legendLoc': '#1 3D 定位：PP91',
  'bench.legendNeutral': '#1 零样本中性度：139-Avg',
  'bench.colCandidate': '候选配置',
  'bench.colJUniv': 'HUTUBS-90 J_univ',
  'bench.colQe': 'QE',
  'bench.colCvar': 'CVaR75 QE',
  'bench.colPe': 'PE',
  'bench.colPbc': 'PBC',
  'bench.colExt': 'Ext',
  'bench.colSelfQe': 'selfQE',
  'bench.colSadie': 'Zero-Shot SADIE-II-18 (J / QE / PBC)',
  'bench.tagBest3d': '最佳 3D',
  'bench.tagLowestPbc': '最低 PBC',
  'bench.tagDummy': '人工头',
  'bench.tableNote':
    '指标说明：J_univ = 综合人群目标分数；QE = 前后与俯仰象限反转率；CVaR75 QE = 最差四分位听众尾部反转率；PE = 极角仰角误差；PBC = 感知频谱音染（sones）；Ext = 头外化指数；selfQE = 自身受试者反转下限。',
  'bench.c1Badge': '音色中性度与头外化',
  'bench.c1Title': '139/141 人平均融合模型的优势所在',
  'bench.c1Body':
    '在跨实验室零样本测试 SADIE-II-18 上，SOTA-Human-139-Avg 取得了最低的音色染色（PBC = 1.871 sones，对比个体头部的 2.556–2.918 sones），并并列第 1 的头外化表现（Ext = 0.313–0.314），同时在 7.36 kHz 完整保留了 11.25 dB 深度的正面 N1 陷波且无梳状滤波。',
  'bench.c2Badge': '3D 耳廓腔体物理机制',
  'bench.c2Title': '为什么真实实测人类头部在 3D 定位上具有决定性优势',
  'bench.c2Body':
    'HUTUBS-90 上 QE 为 22.34% 对比 35.84%，SADIE-II-18 上为 25.11% 对比 40.60%。前后与仰角辨别依赖单个物理耳廓腔体内声波干涉在 -45°..+90° 仰角形成的耦合多陷波轨迹（N1, N2, P1, P2）。由于次级耳甲腔/耳舟模态在 139 位个体中于不同仰角处分叉，平均融合会抹平高仰角频谱梯度（selfQE = 30.18% 对比 PP91 的 12.52%），带来多出 +13.5 至 +15.5 个百分点的反转。',
  'bench.c3Badge': '实用选择建议',
  'bench.c3Title': '实用结论',
  'bench.c3Body':
    '进行 3D 空间游戏和精确方向定位时，默认选用 #1 PP91（通用人群供体选择器：top1_pp91.sofa..top5_pp62.sofa 或任意导入的 .sofa 文件）；需要极度中性、最低音染的立体声/音乐参考监听时，选用 SOTA-Human-139-Avg (48 kHz)。',
  'toast.shortcutsOff': '已关闭键盘快捷键',
};

const DICTIONARIES: Record<Locale, TranslationDict> = {
  en: EN_STRINGS,
  ru: RU_STRINGS,
  de: DE_STRINGS,
  es: ES_STRINGS,
  ja: JA_STRINGS,
  zh: ZH_STRINGS,
};

const STORAGE_FIELD = 'locale_v1';
let currentLocale: Locale = 'en';
const localeListeners = new Set<(locale: Locale) => void>();

function isLocale(val: unknown): val is Locale {
  return (
    val === 'en' ||
    val === 'ru' ||
    val === 'de' ||
    val === 'es' ||
    val === 'ja' ||
    val === 'zh'
  );
}

function detectInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(getSiteStorageKey(STORAGE_FIELD));
    if (isLocale(saved)) return saved;
  } catch {
    /* ignore storage error */
  }
  const langs = navigator.languages && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language || 'en'];
  for (const raw of langs) {
    const base = raw.toLowerCase().split('-')[0];
    if (isLocale(base)) return base;
  }
  return 'en';
}

export function getLocale(): Locale {
  return currentLocale;
}

export function getLocaleInfo(locale: Locale = currentLocale): LocaleInfo {
  return LOCALES.find((item) => item.code === locale) ?? LOCALES[0];
}

export function t(key: I18nKey): string {
  return DICTIONARIES[currentLocale][key] ?? EN_STRINGS[key];
}

export function onLocaleChange(cb: (locale: Locale) => void): () => void {
  localeListeners.add(cb);
  return () => localeListeners.delete(cb);
}

export function applyStaticTranslations(): void {
  const info = getLocaleInfo(currentLocale);
  document.documentElement.lang = info.htmlLang;
  document.title = t('meta.title');

  const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (metaDesc) metaDesc.content = t('meta.description');

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n as I18nKey | undefined;
    if (key && key in EN_STRINGS) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder as I18nKey | undefined;
    if (key && key in EN_STRINGS && el instanceof HTMLInputElement) {
      el.placeholder = t(key);
    }
  });

  document.querySelectorAll<HTMLElement>('[data-i18n-aria-label]').forEach((el) => {
    const key = el.dataset.i18nAriaLabel as I18nKey | undefined;
    if (key && key in EN_STRINGS) {
      el.setAttribute('aria-label', t(key));
    }
  });

  const codeEl = document.getElementById('lang-btn-code');
  if (codeEl) codeEl.textContent = info.short;

  document.querySelectorAll<HTMLButtonElement>('[data-set-locale]').forEach((btn) => {
    const active = btn.dataset.setLocale === currentLocale;
    btn.setAttribute('aria-checked', String(active));
    btn.setAttribute('aria-pressed', String(active));
  });
}

export function setLocale(next: Locale): void {
  if (!isLocale(next)) return;
  const changed = next !== currentLocale;
  currentLocale = next;
  try {
    localStorage.setItem(getSiteStorageKey(STORAGE_FIELD), next);
  } catch {
    /* non-fatal */
  }
  applyStaticTranslations();
  if (changed) {
    for (const cb of localeListeners) {
      cb(currentLocale);
    }
  }
}

let langMenuCloseFn: ((restoreFocus?: boolean) => boolean) | null = null;

export function closeLangMenu(restoreFocus = true): boolean {
  return langMenuCloseFn ? langMenuCloseFn(restoreFocus) : false;
}

export function setupI18n(): void {
  currentLocale = detectInitialLocale();
  applyStaticTranslations();

  const btn = document.getElementById('lang-btn');
  const menu = document.getElementById('lang-menu');

  if (btn instanceof HTMLButtonElement && menu instanceof HTMLElement) {
    const setOpen = (open: boolean, restoreFocus = false): boolean => {
      const wasOpen = !menu.hidden;
      if (wasOpen === open) return false;
      if (open) closeUxPopover(false);
      menu.hidden = !open;
      menu.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (open) {
        const active =
          menu.querySelector<HTMLButtonElement>('[aria-checked="true"]') ??
          menu.querySelector<HTMLButtonElement>('button');
        active?.focus({ preventScroll: true });
      } else if (restoreFocus) {
        btn.focus({ preventScroll: true });
      }
      return true;
    };

    langMenuCloseFn = (restoreFocus = true) => setOpen(false, restoreFocus);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(menu.hidden, false);
    });

    document.addEventListener('click', (e) => {
      if (menu.hidden) return;
      if (e.target instanceof Node && (menu.contains(e.target) || btn.contains(e.target))) return;
      setOpen(false, false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false, true);
      }
    });
  }

  document.querySelectorAll<HTMLButtonElement>('[data-set-locale]').forEach((item) => {
    item.addEventListener('click', () => {
      const code = item.dataset.setLocale;
      if (isLocale(code)) {
        setLocale(code);
        closeLangMenu(true);
      }
    });
  });

  // Ensure opening UX popover closes lang menu
  const uxBtn = document.getElementById('ux-settings-btn');
  uxBtn?.addEventListener('click', () => closeLangMenu(false));
}
