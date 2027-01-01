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
  'meta.title': 'ABRAS — Spatial audio for headphones',
  'meta.description': 'ABRAS places virtual speakers around you for movies, games and music. Explore 14 rooms, from a studio to a concert hall.',

  'skip.content': 'Skip to content',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'Guides',
  'nav.screenshots': 'Screenshots',
  'nav.spatial': 'Spatial & Rooms',
  'nav.benchmark': 'Benchmarks',
  'nav.mastering': 'Upmix & Mastering',
  'nav.backends': 'Audio & DAW',
  'nav.install': 'Releases',
  'nav.wipLabs': 'Labs',
  'nav.ux': 'Appearance',
  'nav.shortcutsAria': 'Keyboard shortcuts',
  'nav.langAria': 'Select language',
  'nav.menuOpen': 'Open navigation menu',
  'nav.menuClose': 'Close navigation menu',

  'flyout.sections': 'Sections',
  'flyout.s1': '01 · Guides',
  'flyout.sScreens': '02 · Screenshots',
  'flyout.sScreenshots': '02 · Screenshots',
  'flyout.s2': '03 · Spatial & Rooms',
  'flyout.sBench': '04 · Benchmarks',
  'flyout.s3': '05 · Upmix & Mastering',
  'flyout.s4': '06 · Audio & DAW',
  'flyout.s5': '07 · Releases',
  'flyout.sWip': '08 · Labs',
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

  'hero.eyebrow': 'WINDOWS & LINUX · COMING SOON',
  'hero.titleMain': 'Spatial audio for',
  'hero.titleAccent': 'your headphones.',
  'hero.tagline': 'ABRAS places virtual speakers around you for movies, games and music. Explore 14 rooms, from a studio to a concert hall.',
  'hero.ctaTier1': 'How it works',
  'hero.ctaExplore': 'See the app',
  'hero.ctaInstall': 'Release status',

  'dome.title': 'Room explorer',
  'dome.modeRoomSpec': 'Room layout',
  'dome.modeStaticSphere': 'Fixed distance',
  'dome.gridRes': 'Dynamic Grid',
  'dome.roomLabel': 'Room',
  'dome.speakerLabel': 'Speaker layout',
  'dome.groupStudio': 'Studio & Cinema',
  'dome.groupHalls': 'Concert Halls',
  'dome.dragHint': 'DRAG TO ROTATE',
  'dome.frontLabel': 'FRONT 0°',
  'dome.freeField': 'Free-field',
  'dome.legendBed': 'Bed',
  'dome.legendHeight': 'Height',
  'dome.legendBottom': 'Bottom / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14 virtual rooms',
  'cap.1.lbl': 'Studios, cinemas and concert halls',
  'cap.2.val': 'Stereo to surround',
  'cap.2.lbl': 'Upmix music and movies',
  'cap.3.val': 'System audio',
  'cap.3.lbl': 'Listen directly from your PC',
  'cap.4.val': 'VST3 & CLAP',
  'cap.4.lbl': 'Use ABRAS in your DAW',

  'guides.eyebrow': 'QUICK START · 1 / 2 / 3',
  'guides.title': 'How do you listen?',
  'guides.lead': 'Start with headphones, work on a mix or connect your DAW.',
  'guides.commands': 'Command examples',
  'guides.stepPrefix': 'STEP',
  'guides.builtFor': 'Built for:',

  'screens.eyebrow': 'DESKTOP APP',
  'screens.title': 'Inside ABRAS',
  'screens.lead': 'Choose a tab, then open the screenshot for a closer look.',
  'screenshots.eyebrow': 'DESKTOP APP',
  'screenshots.title': 'Inside ABRAS',
  'screenshots.lead': 'Choose a tab, then open the screenshot for a closer look.',
  'screenshots.zoomBtn': 'Inspect Full View',
  'screenshots.modalClose': 'Close full view',

  'spatial.eyebrow': 'SPATIAL AUDIO',
  'spatial.title': 'Rooms and headphones',
  'spatial.lead': 'Place the speakers, choose a head profile and adjust headphone EQ.',

  'mastering.eyebrow': 'STUDIO',
  'mastering.title': 'Upmixing and mastering',
  'mastering.lead': 'Pick a speaker layout, check the channel map and set output levels.',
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

  'backends.eyebrow': 'CONNECTIONS',
  'backends.title': 'System audio and plugins',
  'backends.lead': 'Route audio from your PC or add ABRAS to a track in your DAW.',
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

  'install.title': 'Setup and licensing',
  'install.releasesCta': 'Windows and Linux builds are coming soon. The app repositories are still private.',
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

  'wip.eyebrow': 'IN DEVELOPMENT',
  'wip.title': 'Experimental features',
  'wip.lead': 'Explore work in progress, including personal head and ear scans.',
  'wip.badge': 'WIP · EXPERIMENTAL',

  'btn.copy': 'Copy',
  'btn.copied': 'Copied',
  'btn.copySnippet': 'Copy snippet',
  'btn.inspectSpec': 'Inspect spec',
  'btn.inspectBackend': 'Inspect backend',
  'btn.protocolDetails': 'Protocol details',

  'footer.tagline': 'Spatial audio for headphones on Windows and Linux.',
  'footer.guides': 'Guides',
  'footer.screenshots': 'Screenshots',
  'footer.spatial': 'Spatial & Rooms',
  'footer.benchmark': 'Head Benchmark',
  'footer.mastering': 'Upmix & Mastering',
  'footer.backends': 'RT Backends & DAW',
  'footer.install': 'Releases',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': 'How head profiles compare',
  'bench.lead': 'Compare measured and averaged profiles for direction, distance and tonal balance.',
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
  'meta.title': 'ABRAS — Пространственный звук в наушниках',
  'meta.description': 'ABRAS имитирует колонки вокруг вас в фильмах, играх и музыке. На выбор 14 помещений, от небольшой студии до концертного зала.',

  'skip.content': 'Перейти к содержимому',
  'nav.brandPill': 'LINUX И WINDOWS',
  'nav.guides': 'Руководство',
  'nav.screenshots': 'Скриншоты',
  'nav.spatial': '3D-комнаты',
  'nav.benchmark': 'Тесты',
  'nav.mastering': 'Апмикс и мастеринг',
  'nav.backends': 'Аудио и DAW',
  'nav.install': 'Релизы',
  'nav.wipLabs': 'Лаборатория',
  'nav.ux': 'Оформление',
  'nav.shortcutsAria': 'Горячие клавиши',
  'nav.langAria': 'Выбрать язык',
  'nav.menuOpen': 'Открыть меню навигации',
  'nav.menuClose': 'Закрыть меню навигации',

  'flyout.sections': 'Разделы',
  'flyout.s1': '01 · Руководство',
  'flyout.sScreens': '02 · Скриншоты',
  'flyout.sScreenshots': '02 · Скриншоты',
  'flyout.s2': '03 · 3D-комнаты',
  'flyout.sBench': '04 · Тесты',
  'flyout.s3': '05 · Апмикс и мастеринг',
  'flyout.s4': '06 · Аудио и DAW',
  'flyout.s5': '07 · Релизы',
  'flyout.sWip': '08 · Лаборатория',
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

  'hero.eyebrow': 'СКОРО НА WINDOWS И LINUX',
  'hero.titleMain': 'Объёмный звук',
  'hero.titleAccent': 'в наушниках.',
  'hero.tagline': 'ABRAS имитирует колонки вокруг вас в фильмах, играх и музыке. На выбор 14 помещений, от небольшой студии до концертного зала.',
  'hero.ctaTier1': 'Как это работает',
  'hero.ctaExplore': 'Интерфейс',
  'hero.ctaInstall': 'Когда выйдет',

  'dome.title': '3D-комнаты',
  'dome.modeRoomSpec': 'По залу',
  'dome.modeStaticSphere': 'Равное расстояние',
  'dome.gridRes': 'Динамическая сетка',
  'dome.roomLabel': 'Помещение',
  'dome.speakerLabel': 'Расстановка колонок',
  'dome.groupStudio': 'Студии и кинозалы',
  'dome.groupHalls': 'Концертные залы',
  'dome.dragHint': 'ПОТЯНИТЕ ДЛЯ ПОВОРОТА',
  'dome.frontLabel': 'ФРОНТ 0°',
  'dome.freeField': 'Свободное поле',
  'dome.legendBed': 'База',
  'dome.legendHeight': 'Верх',
  'dome.legendBottom': 'Низ / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14 помещений',
  'cap.1.lbl': 'Студии, кинозалы и концертные залы',
  'cap.2.val': 'Из стерео в объёмный звук',
  'cap.2.lbl': 'Апмикс музыки и фильмов',
  'cap.3.val': 'Звук системы',
  'cap.3.lbl': 'Звук из приложений на ПК',
  'cap.4.val': 'VST3 и CLAP',
  'cap.4.lbl': 'ABRAS в вашей DAW',

  'guides.eyebrow': 'БЫСТРЫЙ СТАРТ · 1 / 2 / 3',
  'guides.title': 'Как вы слушаете звук?',
  'guides.lead': 'Настройте наушники, поработайте с миксом или подключите DAW.',
  'guides.commands': 'Примеры команд',
  'guides.stepPrefix': 'ШАГ',
  'guides.builtFor': 'Для кого:',

  'screens.eyebrow': 'ПРИЛОЖЕНИЕ ДЛЯ ПК',
  'screens.title': 'Интерфейс ABRAS',
  'screens.lead': 'Выберите вкладку и нажмите на снимок, чтобы увеличить его.',
  'screenshots.eyebrow': 'ПРИЛОЖЕНИЕ ДЛЯ ПК',
  'screenshots.title': 'Интерфейс ABRAS',
  'screenshots.lead': 'Выберите вкладку и нажмите на снимок, чтобы увеличить его.',
  'screenshots.zoomBtn': 'Открыть полностью',
  'screenshots.modalClose': 'Закрыть просмотр',

  'spatial.eyebrow': 'ПРОСТРАНСТВЕННЫЙ ЗВУК',
  'spatial.title': 'Помещения и наушники',
  'spatial.lead': 'Расставьте колонки, выберите профиль головы и настройте эквалайзер наушников.',

  'mastering.eyebrow': 'СТУДИЯ',
  'mastering.title': 'Апмикс и мастеринг',
  'mastering.lead': 'Выберите расстановку колонок, проверьте каналы и настройте уровни.',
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

  'backends.eyebrow': 'ПОДКЛЮЧЕНИЕ',
  'backends.title': 'Системный звук и плагины',
  'backends.lead': 'Направьте звук с ПК в ABRAS или добавьте плагин на дорожку в DAW.',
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

  'install.title': 'Установка и лицензии',
  'install.releasesCta': 'Версии для Windows и Linux скоро выйдут. Репозитории приложения пока закрыты.',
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

  'wip.eyebrow': 'В РАЗРАБОТКЕ',
  'wip.title': 'Экспериментальные функции',
  'wip.lead': 'Здесь мы тестируем новые функции, в том числе сканирование головы и ушей.',
  'wip.badge': 'WIP · ЭКСПЕРИМЕНТ',

  'btn.copy': 'Копировать',
  'btn.copied': 'Скопировано',
  'btn.copySnippet': 'Копировать фрагмент',
  'btn.inspectSpec': 'Спецификация',
  'btn.inspectBackend': 'О бэкенде',
  'btn.protocolDetails': 'О протоколе',

  'footer.tagline': 'Пространственный звук в наушниках на Windows и Linux.',
  'footer.guides': 'Инструкции',
  'footer.screenshots': 'Скриншоты',
  'footer.spatial': '3D-комнаты',
  'footer.benchmark': 'Тест профилей',
  'footer.mastering': 'Апмикс и мастеринг',
  'footer.backends': 'RT-бэкенды и DAW',
  'footer.install': 'Релизы',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': 'Сравнение профилей головы',
  'bench.lead': 'Сравните измеренные и усреднённые профили по локализации и тембру.',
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
  'meta.title': 'ABRAS — Raumklang für Kopfhörer',
  'meta.description': 'ABRAS platziert virtuelle Lautsprecher um dich herum. Wähle für Filme, Spiele und Musik aus 14 Räumen vom Studio bis zum Konzertsaal.',

  'skip.content': 'Zum Inhalt springen',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'Leitfaden',
  'nav.screenshots': 'Screenshots',
  'nav.spatial': '3D-Räume',
  'nav.benchmark': 'Benchmarks',
  'nav.mastering': 'Upmix & Mastering',
  'nav.backends': 'Audio & DAW',
  'nav.install': 'Versionen',
  'nav.wipLabs': 'Labor',
  'nav.ux': 'Ansicht',
  'nav.shortcutsAria': 'Tastenkürzel',
  'nav.langAria': 'Sprache wählen',
  'nav.menuOpen': 'Navigationsmenü öffnen',
  'nav.menuClose': 'Navigationsmenü schließen',

  'flyout.sections': 'Bereiche',
  'flyout.s1': '01 · Leitfaden',
  'flyout.sScreens': '02 · Screenshots',
  'flyout.sScreenshots': '02 · Screenshots',
  'flyout.s2': '03 · 3D-Räume',
  'flyout.sBench': '04 · Benchmarks',
  'flyout.s3': '05 · Upmix & Mastering',
  'flyout.s4': '06 · Audio & DAW',
  'flyout.s5': '07 · Versionen',
  'flyout.sWip': '08 · Labor',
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

  'hero.eyebrow': 'BALD FÜR WINDOWS UND LINUX',
  'hero.titleMain': 'Raumklang für',
  'hero.titleAccent': 'deine Kopfhörer.',
  'hero.tagline': 'ABRAS platziert virtuelle Lautsprecher um dich herum. Wähle für Filme, Spiele und Musik aus 14 Räumen vom Studio bis zum Konzertsaal.',
  'hero.ctaTier1': 'So geht’s',
  'hero.ctaExplore': 'App ansehen',
  'hero.ctaInstall': 'Verfügbarkeit',

  'dome.title': '3D-Räume',
  'dome.modeRoomSpec': 'Raumlayout',
  'dome.modeStaticSphere': 'Fester Abstand',
  'dome.gridRes': 'Dynamisches Raster',
  'dome.roomLabel': 'Raum',
  'dome.speakerLabel': 'Lautsprecher',
  'dome.groupStudio': 'Studio & Kino',
  'dome.groupHalls': 'Konzertsäle',
  'dome.dragHint': 'ZUM DREHEN ZIEHEN',
  'dome.frontLabel': 'FRONT 0°',
  'dome.freeField': 'Freifeld',
  'dome.legendBed': 'Ebene',
  'dome.legendHeight': 'Höhe',
  'dome.legendBottom': 'Unten / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14 virtuelle Räume',
  'cap.1.lbl': 'Studios, Kinos und Konzertsäle',
  'cap.2.val': 'Stereo zu Surround',
  'cap.2.lbl': 'Upmix für Musik und Filme',
  'cap.3.val': 'Systemton',
  'cap.3.lbl': 'Direkt vom PC hören',
  'cap.4.val': 'VST3 & CLAP',
  'cap.4.lbl': 'ABRAS in deiner DAW',

  'guides.eyebrow': 'EINSTIEG · 1 / 2 / 3',
  'guides.title': 'Wie hörst du?',
  'guides.lead': 'Richte Kopfhörer ein, bearbeite einen Mix oder verbinde deine DAW.',
  'guides.commands': 'Befehlsbeispiele',
  'guides.stepPrefix': 'SCHRITT',
  'guides.builtFor': 'Ideal für:',

  'screens.eyebrow': 'DESKTOP-APP',
  'screens.title': 'ABRAS im Überblick',
  'screens.lead': 'Wähle einen Reiter und öffne das Bild zum Vergrößern.',
  'screenshots.eyebrow': 'DESKTOP-APP',
  'screenshots.title': 'ABRAS im Überblick',
  'screenshots.lead': 'Wähle einen Reiter und öffne das Bild zum Vergrößern.',
  'screenshots.zoomBtn': 'Vollbild ansehen',
  'screenshots.modalClose': 'Vollbild schließen',

  'spatial.eyebrow': 'RAUMKLANG',
  'spatial.title': 'Räume und Kopfhörer',
  'spatial.lead': 'Stelle die Lautsprecher auf und passe Kopfprofil und Kopfhörer-EQ an.',

  'mastering.eyebrow': 'STUDIO',
  'mastering.title': 'Upmix und Mastering',
  'mastering.lead': 'Wähle die Aufstellung, prüfe die Kanäle und passe die Pegel an.',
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

  'backends.eyebrow': 'ANSCHLÜSSE',
  'backends.title': 'Systemton und Plug-ins',
  'backends.lead': 'Verarbeite den PC-Ton oder nutze ABRAS auf einer Spur in deiner DAW.',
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

  'install.title': 'Installation und Lizenz',
  'install.releasesCta': 'Versionen für Windows und Linux folgen bald. Die App-Repositories sind noch privat.',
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

  'wip.eyebrow': 'IN ENTWICKLUNG',
  'wip.title': 'Experimentelle Funktionen',
  'wip.lead': 'Ein Blick auf neue Funktionen wie Kopf- und Ohrscans.',
  'wip.badge': 'WIP · EXPERIMENTELL',

  'btn.copy': 'Kopieren',
  'btn.copied': 'Kopiert',
  'btn.copySnippet': 'Snippet kopieren',
  'btn.inspectSpec': 'Spezifikation',
  'btn.inspectBackend': 'Backend-Details',
  'btn.protocolDetails': 'Protokolldetails',

  'footer.tagline': 'Raumklang für Kopfhörer unter Windows und Linux.',
  'footer.guides': 'Anleitungen',
  'footer.screenshots': 'Screenshots',
  'footer.spatial': '3D-Räume',
  'footer.benchmark': 'Kopf-Benchmark',
  'footer.mastering': 'Upmix & Mastering',
  'footer.backends': 'RT-Backends & DAW',
  'footer.install': 'Versionen',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': 'Kopfprofile im Vergleich',
  'bench.lead': 'Vergleiche gemessene und gemittelte Profile nach Ortung und Klangfarbe.',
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
  'meta.title': 'ABRAS — Audio espacial para auriculares',
  'meta.description': 'ABRAS te rodea de altavoces virtuales para películas, juegos y música. Elige entre 14 salas, desde un estudio hasta una sala de conciertos.',

  'skip.content': 'Ir al contenido',
  'nav.brandPill': 'LINUX Y WINDOWS',
  'nav.guides': 'Guías',
  'nav.screenshots': 'Capturas',
  'nav.spatial': 'Salas 3D',
  'nav.benchmark': 'Pruebas',
  'nav.mastering': 'Upmix y Master',
  'nav.backends': 'Audio y DAW',
  'nav.install': 'Versiones',
  'nav.wipLabs': 'Laboratorio',
  'nav.ux': 'Apariencia',
  'nav.shortcutsAria': 'Atajos de teclado',
  'nav.langAria': 'Seleccionar idioma',
  'nav.menuOpen': 'Abrir menú de navegación',
  'nav.menuClose': 'Cerrar menú de navegación',

  'flyout.sections': 'Secciones',
  'flyout.s1': '01 · Guías',
  'flyout.sScreens': '02 · Capturas',
  'flyout.sScreenshots': '02 · Capturas',
  'flyout.s2': '03 · Salas 3D',
  'flyout.sBench': '04 · Pruebas',
  'flyout.s3': '05 · Upmix y Master',
  'flyout.s4': '06 · Audio y DAW',
  'flyout.s5': '07 · Versiones',
  'flyout.sWip': '08 · Laboratorio',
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

  'hero.eyebrow': 'PRÓXIMAMENTE EN WINDOWS Y LINUX',
  'hero.titleMain': 'Audio espacial para',
  'hero.titleAccent': 'tus auriculares.',
  'hero.tagline': 'ABRAS te rodea de altavoces virtuales para películas, juegos y música. Elige entre 14 salas, desde un estudio hasta una sala de conciertos.',
  'hero.ctaTier1': 'Cómo funciona',
  'hero.ctaExplore': 'Ver la aplicación',
  'hero.ctaInstall': 'Disponibilidad',

  'dome.title': 'Salas en 3D',
  'dome.modeRoomSpec': 'Según la sala',
  'dome.modeStaticSphere': 'Distancia fija',
  'dome.gridRes': 'Rejilla dinámica',
  'dome.roomLabel': 'Sala',
  'dome.speakerLabel': 'Altavoces',
  'dome.groupStudio': 'Estudio y Cine',
  'dome.groupHalls': 'Salas de Concierto',
  'dome.dragHint': 'ARRASTRA PARA GIRAR',
  'dome.frontLabel': 'FRENTE 0°',
  'dome.freeField': 'Campo libre',
  'dome.legendBed': 'Base',
  'dome.legendHeight': 'Altura',
  'dome.legendBottom': 'Inferior / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14 salas virtuales',
  'cap.1.lbl': 'Estudios, cines y salas de conciertos',
  'cap.2.val': 'De estéreo a envolvente',
  'cap.2.lbl': 'Mezcla música y películas',
  'cap.3.val': 'Audio del sistema',
  'cap.3.lbl': 'Escucha desde tu PC',
  'cap.4.val': 'VST3 y CLAP',
  'cap.4.lbl': 'Usa ABRAS en tu DAW',

  'guides.eyebrow': 'INICIO · 1 / 2 / 3',
  'guides.title': '¿Cómo escuchas el audio?',
  'guides.lead': 'Configura tus auriculares, trabaja en una mezcla o conecta tu DAW.',
  'guides.commands': 'Ejemplos de comandos',
  'guides.stepPrefix': 'PASO',
  'guides.builtFor': 'Diseñado para:',

  'screens.eyebrow': 'APLICACIÓN DE ESCRITORIO',
  'screens.title': 'ABRAS por dentro',
  'screens.lead': 'Elige una pestaña y abre la captura para ampliarla.',
  'screenshots.eyebrow': 'APLICACIÓN DE ESCRITORIO',
  'screenshots.title': 'ABRAS por dentro',
  'screenshots.lead': 'Elige una pestaña y abre la captura para ampliarla.',
  'screenshots.zoomBtn': 'Ver a tamaño completo',
  'screenshots.modalClose': 'Cerrar vista completa',

  'spatial.eyebrow': 'AUDIO ESPACIAL',
  'spatial.title': 'Salas y auriculares',
  'spatial.lead': 'Coloca los altavoces y ajusta el perfil de cabeza y la ecualización.',

  'mastering.eyebrow': 'ESTUDIO',
  'mastering.title': 'Remezcla y masterización',
  'mastering.lead': 'Elige la distribución, revisa los canales y ajusta los niveles.',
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

  'backends.eyebrow': 'CONEXIONES',
  'backends.title': 'Audio del sistema y plugins',
  'backends.lead': 'Procesa el audio del PC o usa ABRAS en una pista de tu DAW.',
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

  'install.title': 'Instalación y licencia',
  'install.releasesCta': 'Pronto habrá versiones para Windows y Linux. Los repositorios de la app siguen siendo privados.',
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

  'wip.eyebrow': 'EN DESARROLLO',
  'wip.title': 'Funciones experimentales',
  'wip.lead': 'Prueba funciones en desarrollo, como el escaneo de cabeza y orejas.',
  'wip.badge': 'WIP · EXPERIMENTAL',

  'btn.copy': 'Copiar',
  'btn.copied': 'Copiado',
  'btn.copySnippet': 'Copiar código',
  'btn.inspectSpec': 'Ver detalles',
  'btn.inspectBackend': 'Ver backend',
  'btn.protocolDetails': 'Detalles protocolo',

  'footer.tagline': 'Audio espacial para auriculares en Windows y Linux.',
  'footer.guides': 'Guías',
  'footer.screenshots': 'Capturas',
  'footer.spatial': 'Salas 3D',
  'footer.benchmark': 'Comparativa HRTF',
  'footer.mastering': 'Upmix y Master',
  'footer.backends': 'Backends y DAW',
  'footer.install': 'Versiones',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': 'Comparación de perfiles',
  'bench.lead': 'Compara la localización y el timbre de perfiles medidos y promediados.',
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
  'meta.title': 'ABRAS — ヘッドホンで楽しむ空間オーディオ',
  'meta.description': '映画、ゲーム、音楽を仮想スピーカーで包み込むように再現。小さなスタジオからコンサートホールまで、14の部屋を選べます。',

  'skip.content': '本文へスキップ',
  'nav.brandPill': 'LINUX & WINDOWS',
  'nav.guides': 'ガイド',
  'nav.screenshots': '画面紹介',
  'nav.spatial': '空間・3Dルーム',
  'nav.benchmark': '検証',
  'nav.mastering': 'アップミックス＆マスタリング',
  'nav.backends': '音声とDAW',
  'nav.install': 'リリース',
  'nav.wipLabs': 'ラボ',
  'nav.ux': '表示設定',
  'nav.shortcutsAria': 'キーボードショートカット',
  'nav.langAria': '言語を選択',
  'nav.menuOpen': 'ナビゲーションメニューを開く',
  'nav.menuClose': 'ナビゲーションメニューを閉じる',

  'flyout.sections': 'セクション',
  'flyout.s1': '01 · ガイド',
  'flyout.sScreens': '02 · 画面紹介',
  'flyout.sScreenshots': '02 · 画面紹介',
  'flyout.s2': '03 · 空間・3Dルーム',
  'flyout.sBench': '04 · 検証',
  'flyout.s3': '05 · アップミックス＆マスタリング',
  'flyout.s4': '06 · 音声とDAW',
  'flyout.s5': '07 · リリース',
  'flyout.sWip': '08 · ラボ',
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

  'hero.eyebrow': 'WINDOWS・LINUX 版を近日公開',
  'hero.titleMain': 'ヘッドホンで楽しむ',
  'hero.titleAccent': '空間オーディオ。',
  'hero.tagline': '映画、ゲーム、音楽を仮想スピーカーで包み込むように再現。小さなスタジオからコンサートホールまで、14の部屋を選べます。',
  'hero.ctaTier1': '使い方',
  'hero.ctaExplore': 'アプリを見る',
  'hero.ctaInstall': '公開情報',

  'dome.title': '3Dルーム',
  'dome.modeRoomSpec': '部屋に合わせる',
  'dome.modeStaticSphere': '等距離',
  'dome.gridRes': '動的グリッド',
  'dome.roomLabel': '部屋',
  'dome.speakerLabel': 'スピーカー配置',
  'dome.groupStudio': 'スタジオ＆シネマ',
  'dome.groupHalls': 'コンサートホール',
  'dome.dragHint': 'ドラッグで回転',
  'dome.frontLabel': '前方 0°',
  'dome.freeField': '自由音場',
  'dome.legendBed': 'ベッド',
  'dome.legendHeight': 'ハイト',
  'dome.legendBottom': 'ボトム / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14の仮想空間',
  'cap.1.lbl': 'スタジオ、映画館、コンサートホール',
  'cap.2.val': 'ステレオからサラウンドへ',
  'cap.2.lbl': '音楽や映画をアップミックス',
  'cap.3.val': 'システム音声',
  'cap.3.lbl': 'PCの音をそのまま再生',
  'cap.4.val': 'VST3・CLAP',
  'cap.4.lbl': 'DAWでABRASを使う',

  'guides.eyebrow': 'クイックガイド · 1 / 2 / 3',
  'guides.title': '使い方を選ぶ',
  'guides.lead': 'ヘッドホンの設定、ミックスの調整、DAWとの連携から選べます。',
  'guides.commands': 'コマンド例',
  'guides.stepPrefix': 'STEP',
  'guides.builtFor': '対象ユーザー：',

  'screens.eyebrow': 'デスクトップアプリ',
  'screens.title': 'ABRASの画面',
  'screens.lead': 'タブを選び、画像を押すと拡大できます。',
  'screenshots.eyebrow': 'デスクトップアプリ',
  'screenshots.title': 'ABRASの画面',
  'screenshots.lead': 'タブを選び、画像を押すと拡大できます。',
  'screenshots.zoomBtn': 'フルサイズで表示',
  'screenshots.modalClose': '拡大表示を閉じる',

  'spatial.eyebrow': '空間オーディオ',
  'spatial.title': '部屋とヘッドホン',
  'spatial.lead': 'スピーカー配置、頭部プロファイル、ヘッドホンEQを調整します。',

  'mastering.eyebrow': 'スタジオ',
  'mastering.title': 'アップミックスとマスタリング',
  'mastering.lead': '配置を選び、チャンネルと出力レベルを確認します。',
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

  'backends.eyebrow': '接続',
  'backends.title': 'システム音声とプラグイン',
  'backends.lead': 'PCの音声を処理するか、DAWのトラックにABRASを追加します。',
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

  'install.title': '導入とライセンス',
  'install.releasesCta': 'Windows・Linux 版を近日公開します。アプリのリポジトリは現在非公開です。',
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

  'wip.eyebrow': '開発中',
  'wip.title': '実験機能',
  'wip.lead': '頭部や耳のスキャンなど、開発中の機能を紹介します。',
  'wip.badge': 'WIP · 実験機能',

  'btn.copy': 'コピー',
  'btn.copied': 'コピー完了',
  'btn.copySnippet': 'コードをコピー',
  'btn.inspectSpec': '仕様を見る',
  'btn.inspectBackend': 'バックエンド詳細',
  'btn.protocolDetails': 'プロトコル詳細',

  'footer.tagline': 'Windows・Linux 向けのヘッドホン空間オーディオ。',
  'footer.guides': 'ガイド',
  'footer.screenshots': '画面紹介',
  'footer.spatial': '3Dルーム',
  'footer.benchmark': '頭部ベンチマーク',
  'footer.mastering': 'アップミックス＆マスタリング',
  'footer.backends': 'RTバックエンド＆DAW',
  'footer.install': 'リリース',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': '頭部プロファイルの比較',
  'bench.lead': '実測と平均のプロファイルで定位や音色を比較できます。',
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
  'meta.title': 'ABRAS — 耳机空间音频',
  'meta.description': 'ABRAS 用虚拟扬声器重现电影、游戏和音乐的环绕声。从小型录音室到音乐厅，任你挑选 14 个空间。',

  'skip.content': '跳至正文',
  'nav.brandPill': 'LINUX 与 WINDOWS',
  'nav.guides': '使用指南',
  'nav.screenshots': '软件截图',
  'nav.spatial': '3D 房间',
  'nav.benchmark': '基准',
  'nav.mastering': '上混与母带',
  'nav.backends': '音频与 DAW',
  'nav.install': '版本',
  'nav.wipLabs': '实验室',
  'nav.ux': '外观',
  'nav.shortcutsAria': '键盘快捷键',
  'nav.langAria': '选择语言',
  'nav.menuOpen': '打开导航菜单',
  'nav.menuClose': '关闭导航菜单',

  'flyout.sections': '页面分区',
  'flyout.s1': '01 · 使用指南',
  'flyout.sScreens': '02 · 软件截图',
  'flyout.sScreenshots': '02 · 软件截图',
  'flyout.s2': '03 · 3D 房间',
  'flyout.sBench': '04 · 基准',
  'flyout.s3': '05 · 上混与母带',
  'flyout.s4': '06 · 音频与 DAW',
  'flyout.s5': '07 · 版本',
  'flyout.sWip': '08 · 实验室',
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

  'hero.eyebrow': 'WINDOWS 和 LINUX 版即将发布',
  'hero.titleMain': '戴上耳机，',
  'hero.titleAccent': '体验空间音频。',
  'hero.tagline': 'ABRAS 用虚拟扬声器重现电影、游戏和音乐的环绕声。从小型录音室到音乐厅，任你挑选 14 个空间。',
  'hero.ctaTier1': '使用方法',
  'hero.ctaExplore': '查看界面',
  'hero.ctaInstall': '发布状态',

  'dome.title': '三维房间',
  'dome.modeRoomSpec': '房间布局',
  'dome.modeStaticSphere': '固定距离',
  'dome.gridRes': '动态网格',
  'dome.roomLabel': '房间',
  'dome.speakerLabel': '扬声器布局',
  'dome.groupStudio': '录音室与影院',
  'dome.groupHalls': '音乐厅',
  'dome.dragHint': '拖动旋转',
  'dome.frontLabel': '正前 0°',
  'dome.freeField': '自由场',
  'dome.legendBed': '平面层',
  'dome.legendHeight': '天空层',
  'dome.legendBottom': '底层 / LFE',
  'dome.legendHoa': 'HOA',

  'cap.1.val': '14 个虚拟空间',
  'cap.1.lbl': '录音室、电影院和音乐厅',
  'cap.2.val': '立体声转环绕声',
  'cap.2.lbl': '为音乐和电影扩展声道',
  'cap.3.val': '系统音频',
  'cap.3.lbl': '直接处理电脑声音',
  'cap.4.val': 'VST3 和 CLAP',
  'cap.4.lbl': '在 DAW 中使用 ABRAS',

  'guides.eyebrow': '快速上手 · 1 / 2 / 3',
  'guides.title': '你想怎么听？',
  'guides.lead': '设置耳机、调整混音或连接 DAW。',
  'guides.commands': '命令示例',
  'guides.stepPrefix': '步骤',
  'guides.builtFor': '适用人群：',

  'screens.eyebrow': '桌面应用',
  'screens.title': 'ABRAS 界面',
  'screens.lead': '选择标签，点击截图即可放大。',
  'screenshots.eyebrow': '桌面应用',
  'screenshots.title': 'ABRAS 界面',
  'screenshots.lead': '选择标签，点击截图即可放大。',
  'screenshots.zoomBtn': '查看完整大图',
  'screenshots.modalClose': '关闭大图查看',

  'spatial.eyebrow': '空间音频',
  'spatial.title': '房间与耳机',
  'spatial.lead': '摆放扬声器，选择头部模型并调整耳机均衡。',

  'mastering.eyebrow': '工作室',
  'mastering.title': '声道扩展与母带处理',
  'mastering.lead': '选择扬声器布局，检查声道并设置输出电平。',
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

  'backends.eyebrow': '连接',
  'backends.title': '系统音频和插件',
  'backends.lead': '处理电脑声音，或在 DAW 的音轨上添加 ABRAS。',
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

  'install.title': '安装与许可',
  'install.releasesCta': 'Windows 和 Linux 版即将发布。应用代码仓库目前为私有仓库。',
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

  'wip.eyebrow': '开发中',
  'wip.title': '实验功能',
  'wip.lead': '查看头部及耳部扫描等尚在开发的功能。',
  'wip.badge': 'WIP · 实验特性',

  'btn.copy': '复制',
  'btn.copied': '已复制',
  'btn.copySnippet': '复制片段',
  'btn.inspectSpec': '查看规范',
  'btn.inspectBackend': '查看后端',
  'btn.protocolDetails': '协议详情',

  'footer.tagline': '适用于 Windows 和 Linux 的耳机空间音频。',
  'footer.guides': '指南',
  'footer.screenshots': '软件截图',
  'footer.spatial': '3D 房间',
  'footer.benchmark': '头部基准',
  'footer.mastering': '上混与母带',
  'footer.backends': '实时后端与 DAW',
  'footer.install': '版本',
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
  'bench.eyebrow': 'HUTUBS · SADIE II',
  'bench.title': '头部模型对比',
  'bench.lead': '比较实测模型与平均模型的定位和音色。',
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
