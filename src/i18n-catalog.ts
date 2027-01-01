/**
 * Localized dynamic catalog copy for ru / de / es / ja / zh.
 * English ('en') uses the canonical data.ts and hero-dome.ts records directly;
 * non-English locales overlay translated titles, summaries, badges, steps,
 * checklists, screenshots, WIP cards, room labels, speaker summaries, and stage
 * notes while keeping all technical identifiers (PipeWire, JACK, ALSA, WASAPI,
 * ASIO, VST3, CLAP, BS.1770-5, BS.1116, BS.2051, SMPTE ST 202, PP91, PP62,
 * SOTA-Human-139-Avg, 7.1.4, f32/f64, CUDA, MKVToolNix, harletty, orender,
 * truehdd, x86-64-v2/v3/v4, FMA/No-FMA, CLI verbs) exact in every language.
 */
import type { Locale } from './i18n';
import type {
  AppScreenshotItem,
  BackendSpec,
  FormatCategoryId,
  GuideTierSpec,
  InstallTabSpec,
  PdcStageRow,
  ReferenceCard,
  SpatialZone,
  StudioCardItem,
} from './data';
import type { HeroPresetId, HeroRoomId } from './hero-dome';

type NonEnLocale = Exclude<Locale, 'en'>;

interface RoomText {
  name: string;
  note: string;
}

interface PresetText {
  buttonLabel?: string;
  fullName: string;
  layerSummary: string;
  routingNote: string;
}

interface CardText {
  category: string;
  title: string;
  description: string;
  badges?: readonly string[];
}

interface ScreenshotText {
  tabLabel: string;
  badge: string;
  title: string;
  caption: string;
  alt: string;
  highlights: readonly string[];
}

interface GuideTierText {
  tabLabel: string;
  tabSub: string;
  eyebrow: string;
  title: string;
  lead: string;
  audience: string;
  steps: readonly { title: string; detail: string; tag: string }[];
  highlights: readonly { label: string; value: string }[];
  checklistTitle: string;
  checklist: readonly string[];
  jumpLabel: string;
}

interface BackendText {
  name?: string;
  summary: string;
  features: readonly string[];
}

interface RefCardText {
  title: string;
  summary: string;
  notes: readonly string[];
}

interface InstallTabText {
  label: string;
  badge: string;
  title: string;
  summary: string;
  steps: readonly string[];
  note: string;
}

interface CatalogLocalePack {
  rooms: Partial<Record<HeroRoomId, RoomText>>;
  presets: Record<HeroPresetId, PresetText>;
  categories: Record<'all' | FormatCategoryId, string>;
  zones: Record<SpatialZone, string>;
  screenshots: Record<AppScreenshotItem['id'], ScreenshotText>;
  guideTiers: Record<'1' | '2' | '3', GuideTierText>;
  spatialCards: Record<string, CardText>;
  masteringCards: Record<string, CardText>;
  wipCards: Record<string, CardText>;
  backends: Record<string, BackendText>;
  pluginTabs: Record<string, { label: string; summary: string }>;
  pdcStages: Record<string, { stage: string; note: string }>;
  refCards: Record<string, RefCardText>;
  installTabs: Record<string, InstallTabText>;
}

const CATALOG_PACKS: Record<NonEnLocale, CatalogLocalePack> = {
  ru: {
    rooms: {
      anechoic: { name: 'Безэховая (Anechoic)', note: 'Свободное поле без стен и отражений.' },
      'control-room': { name: 'Контрольная комната', note: 'Эталонная аппаратная ITU-R BS.1116 с вынесенными рэками без перекрытия обзора и потолочным RFZ-облаком.' },
      'studio-live': { name: 'Тон-зал студии', note: 'Живое студийное помещение с контролируемыми ранними отражениями.' },
      'theater-stage': { name: 'Театральная сцена', note: 'Зал сведения с перфорированным экраном SMPTE, подъёмами рядов и чёткой речью.' },
      'lecture-theatre': { name: 'Лекционный зал', note: 'Аудитория с подъёмами рядов, сбалансированной артикуляцией и диффузией.' },
      cinema: { name: 'Кинозал (Cinema)', note: 'Кинозал SMPTE ST 202 с перфорированным экраном, подъёмами кресел и потолочными фермами.' },
      wigmore: { name: 'Wigmore Hall', note: 'Камерный концертный зал с ясной локализацией и теплотой.' },
      stadtcasino: { name: 'Stadtcasino Basel', note: 'Классический концертный зал с богатым объёмом и огибанием.' },
      'boston-symphony': { name: 'Boston Symphony Hall', note: 'Симфонический зал «обувная коробка» с длинным ровным хвостом.' },
      carnegie: { name: 'Carnegie Hall', note: 'Крупный концертный зал с широкой сценой и тёплым низом.' },
      concertgebouw: { name: 'Concertgebouw', note: 'Широкий симфонический зал с глубокой реверберацией.' },
      musikverein: { name: 'Musikverein', note: 'Золотой зал Вены — узкая геометрия и выраженные боковые отражения.' },
    },
    presets: {
      '2.0': { fullName: '2.0 Стереопара', layerSummary: '2 базы (±30°)', routingNote: 'Классический равносторонний стереотреугольник для мониторинга.' },
      '5.1': { fullName: '5.1 Surround (BS.775)', layerSummary: '5 базы · 1 LFE', routingNote: 'Вещательный и кинотеатральный стандарт 5.1 с выделенным LFE.' },
      '7.1.4': { fullName: '7.1.4 Иммерсивная студия', layerSummary: '7 база · 4 верх · 1 LFE', routingNote: 'Эталонная студийная раскладка с алгебраическим Fold-Down Lock.' },
      '9.1.6': { fullName: '9.1.6 Флагманский купол', layerSummary: '9 база · 6 верх · 1 LFE', routingNote: 'Широкая фронтальная сцена (Lw/Rw) и 6 верхних каналов.' },
      '22.2': { fullName: '22.2 Трёхслойный BS.2051 H', layerSummary: '10 база · 9 верх · 3 низ · 2 LFE', routingNote: 'Полный трёхъярусный купол с зенитом и нижней триадой.' },
      '7oa': { buttonLabel: '7OA Ambisonics', fullName: '7OA AmbiX 64-канальная шина', layerSummary: '64 сферических гармоники (7-й порядок)', routingNote: 'Полносферическое звуковое поле с плавным 6-DoF вращением.' },
    },
    categories: {
      all: 'Все форматы',
      planar: 'Плоские',
      height: 'База + верх',
      'three-layer': '3 слоя / 22.2',
      ambisonics: 'UHJ и HOA',
      custom: 'Свой DIY',
    },
    zones: {
      Bed: 'База',
      Height: 'Верх',
      Bottom: 'Низ',
      LFE: 'LFE',
      Center: 'Центр',
      Ambient: 'Окружение',
    },
    screenshots: {
      'sound-donor-room': {
        tabLabel: 'Звук, донор и 3D-зал',
        badge: 'РАБОЧАЯ ОБЛАСТЬ · ПОДБОР ДОНОРОВ И ТОЧНЫЕ ЗАЛЫ',
        title: 'Подбор доноров (#1 PP91..#5 PP62), 11 залов и расстановка по стандартам',
        caption:
          'Выбирайте измеренные профили #1 PP91–#5 PP62 для точной 3D-локализации или SOTA-Human-139-Avg для сверхнейтрального стерео (либо импортируйте .sofa), переключайтесь между 11 архитектурно детализированными залами (BS.1116 ControlRoom с рэками и RFZ-облаком, экран/подъёмы SMPTE и 6 концертных залов) с опцией статической сферы.',
        alt: 'Рабочая область ABRAS: подбор доноров, 11 архитектурных залов и 3D-вьюпорт расстановки АС по стандартам',
        highlights: [
          'Подбор доноров (#1 PP91–#5 PP62, SOTA-Human-139-Avg) + прямой импорт .sofa',
          '11 залов: BS.1116 ControlRoom (рэки + RFZ-облако), экран/подъёмы SMPTE и 6 залов (Musikverein, Boston, Concertgebouw, Wigmore, Carnegie, Basel Stadtcasino)',
          'Точные координаты АС и динамическая сетка FDTD (preview/standard/production/ultra) + откат к статической сфере',
        ],
      },
      'room-hptf-eq': {
        tabLabel: 'Room и HpTF EQ',
        badge: 'КАЛИБРОВКА EQ · DIY TARGET + ПАРАМЕТРИКА · ВЧ-БАЙПАС IR',
        title: 'Room Correction, HpTF, объединённый редактор DIY Target/Параметрики и ВЧ-байпас IR',
        caption:
          'Наблюдайте реальные диффузные кривые доноров на 2× OLED-графике, настраивайте кривые в объединённом редакторе DIY Target и параметрических полос (10-полосные октавные подстройки + параметрический EQ, плюс Flat, Spatial Diffuse, Harman или свой CSV) и задавайте ВЧ-байпас итогового IR (4–20 кГц, по умолчанию 9.1 кГц с плавным косинусным спадом без пиков ВЧ).',
        alt: 'Вкладка Room Correction и HpTF EQ в ABRAS с 2× OLED-графиком, объединённым редактором DIY Target/Параметрики и ВЧ-байпасом IR',
        highlights: [
          'Объединённый редактор DIY Target и параметрических полос: 10 октавных подстроек + параметрический EQ, Flat / Spatial Diffuse / Harman / свой CSV',
          'Настраиваемый ВЧ-байпас итогового IR (4–20 кГц, по умолчанию 9.1 кГц, плавный косинусный спад против пиков ВЧ)',
          'Room Correction + HpTF на 2× высоком OLED-графике с реальными кривыми доноров (ноль закрытых целевых кривых)',
        ],
      },
      'offline-decoders-mkv': {
        tabLabel: 'Офлайн, декодеры и MKV',
        badge: 'ПАКЕТНЫЙ ПАЙПЛАЙН · f32 / f64, CUDA И MKV-В-MKV',
        title: 'Офлайн-рендер, автопоиск декодеров объектов и конвейеры MKV-в-MKV',
        caption:
          'Запускайте пакетный офлайн-рендер с выбором точности (f32 по умолчанию — 2× скорость и 2× меньше RAM/VRAM против f64 для математических пуристов) и ускорением CUDA, автопоиском внешних декодеров (harletty, omniphony/orender, truehdd) и чистым ремуксом MKV-в-MKV.',
        alt: 'Офлайн-рендер ABRAS с выбором точности f32/f64, ускорением CUDA, автопоиском декодеров и MKV-в-MKV',
        highlights: [
          'Выбор точности движка: f32 по умолчанию (2× скорость и 2× меньше памяти) или f64 + ускорение CUDA GPU',
          'Автопоиск системных harletty, omniphony/orender и truehdd (ноль линковки) с автоподстройкой апмиксера и АС',
          'Автопоиск MKVToolNix (mkvextract/mkvmerge) на Linux и Windows с плавным откатом на ffmpeg и путями в Настройках',
        ],
      },
      'mastering-rack': {
        tabLabel: 'Мастеринг и защита',
        badge: '3 КАСКАДА · BS.1770-5 И АКТИВНАЯ ЗАЩИТА 90% ПИКА',
        title: '3-ступенчатый мастеринг-рэк, BS.1770-5 и активная защита излучателей <90% пика',
        caption:
          'Объединяйте Unmask EQ, Detail & Contrast и 8-стильный True-Peak лимитер с нормализацией ITU-R BS.1770-5 и стереосвязанной активной защитой излучателей, которая плавно предотвращает перегрузку по смещению и нагреву ниже 90% пика, оставаясь полностью прозрачной до порога.',
        alt: '3-ступенчатый мастеринг-рэк ABRAS: Unmask EQ, Detail & Contrast, 8-стильный лимитер, BS.1770-5 и активная защита 90% пика',
        highlights: [
          'Unmask EQ, Detail & Contrast (3 движка, 9-полосная кривая) и 8-стильный True-Peak лимитер (Off..32x OS)',
          'Активная защита излучателей <90% пика (32 Ω динамические, 32 Ω планарные, 5" студийный монитор + свои Ом/дБ)',
          'Стереосвязанная защитная огибающая прозрачна ниже порога и не допускает выхода на 90% пиковой нагрузки',
        ],
      },
    },
    guideTiers: {
      '1': {
        tabLabel: 'Уровень 1 — Easy Mode',
        tabSub: 'Эталонный звук за 60 секунд без сложной настройки',
        eyebrow: 'УРОВЕНЬ 01 · БЫСТРЫЙ СТАРТ С МАКСИМАЛЬНЫМ КАЧЕСТВОМ',
        title: 'Настройка за 60 секунд — автоматический синтез высшего качества',
        lead: 'Откройте вкладку Easy в abras-gui или плагине DAW. Выберите наушники или мониторы, профиль из подбора доноров и зал по стандартам — ABRAS автоматически включит синтез комнаты, калибровку Room/HpTF Fit-to-Target и выровненное по громкости сравнение A/B.',
        audience: 'Слушатели, звукорежиссёры и продюсеры, которым нужен мгновенный контроль микса.',
        steps: [
          { title: 'Выбор аппаратуры и зала по стандартам', detail: 'Укажите наушники или стереопару и выберите один из 11 залов с физической расстановкой АС (ITU-R BS.775/BS.2051/BS.1116, SMPTE ST 202, концертные залы) с опцией перехода на статическую сферу, плюс 3 дизайнерских зала или безэховый режим.', tag: 'МАСТЕР ЗАЛОВ' },
          { title: 'Подбор доноров (#1 PP91..#5 PP62) и импорт .sofa', detail: 'Выберите измеренные человеческие головы #1 PP91–#5 PP62 для точной 3D-локализации, SOTA-Human-139-Avg для сверхнейтрального стерео или импортируйте готовые файлы .sofa.', tag: 'ПОДБОР ДОНОРОВ' },
          { title: 'Объединённый DIY Target/Параметрический EQ и ВЧ-байпас итогового IR', detail: 'Примените Room Correction и HpTF, подгоните кривую (Flat, Spatial Diffuse, Harman, свой CSV), настройте 10-полосный DIY Target + параметрические полосы на 2× OLED-графике и задайте ВЧ-байпас итогового IR (4–20 кГц, по умолчанию 9.1 кГц, плавный косинусный спад).', tag: 'DIY EQ + ВЧ-БАЙПАС' },
          { title: 'Сравнение A/B, защита 90% пика и экспорт', detail: 'Переключайтесь без щелчков между Wet (A) и выровненным по задержке и LUFS Dry (B), при желании включите активную защиту излучателей <90% пика и экспортируйте HeSuVi + Equalizer APO.', tag: 'A/B + ЭКСПОРТ' },
        ],
        highlights: [
          { label: 'Время старта', value: '< 60 сек' },
          { label: 'Залы по стандартам', value: '11 комнат + 3 зала' },
          { label: 'Профили доноров', value: 'PP91–PP62 + 139-Avg' },
          { label: 'Экспорт', value: 'HeSuVi + Eq APO' },
        ],
        checklistTitle: 'Что Easy Mode настраивает автоматически',
        checklist: [
          'Физическую расстановку АС по стандарту зала с динамическим разрешением сетки (с опцией статической сферы)',
          'Подбор доноров (#1 PP91–#5 PP62 или SOTA-Human-139-Avg) плюс прямой импорт файлов .sofa',
          'Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, свой CSV) и параметрический редактор полос',
          'Выровненное сравнение Wet/Dry, активную защиту излучателей <90% пика и двойной слепой тест ABX',
        ],
        jumpLabel: 'Смотреть скриншоты',
      },
      '2': {
        tabLabel: 'Уровень 2 — Продвинутая студия',
        tabSub: 'Точные 3D-комнаты, апмикс 68 форматов, офлайн f32/f64, MKV и мастеринг',
        eyebrow: 'УРОВЕНЬ 02 · ПОЛНОЕ СТУДИЙНОЕ РАБОЧЕЕ ПРОСТРАНСТВО',
        title: '3D-сцены, апмикс 68 форматов, декодеры объектов, офлайн MKV и мастеринг',
        lead: 'Перейдите в полные вкладки студии для расстановки АС по стандартам зала, импорта 3D-геометрии, автопоиска декодеров объектов, пакетного рендера f32/f64 + CUDA и MKV-в-MKV, 3-ступенчатого мастеринга с активной защитой <90% пика и слепого ABX.',
        audience: 'Инженеры иммерсивного сведения, мастеринг-инженеры, акустики и специалисты домашнего кино.',
        steps: [
          { title: 'Расстановка по стандарту зала (opt-out) и 3D-импорт', detail: 'Все 11 залов расставляют АС по физическим нормам с динамическим разрешением сетки; отказ открывает ручную дистанцию и сферу. Импорт оболочек .obj/.ply/.stl/.gltf/.glb/--room-json и DIY-кабинетов [Ш × Г × В].', tag: '3D-ВЬЮПОРТ' },
          { title: '68-форматный N → M апмикс и автопоиск декодеров', detail: 'Маршрутизация 1..64 кан. с Exact Fold-Down Lock и автопоиск внешних декодеров (harletty, omniphony/orender, truehdd — ноль линковки), автоматически перестраивающих апмиксер и колонки зала.', tag: 'N → M + ДЕКОДЕРЫ' },
          { title: '3-ступенчатый мастеринг, EQ и защита 90% пика', detail: 'Room Correction + HpTF + Fit-to-Target EQ вместе с Unmask EQ, Detail & Contrast, 8-стильным True-Peak лимитером (BS.1770-5) и стереосвязанной защитой излучателей (32 Ω динамические/планарные, 5" монитор) ниже 90% пика.', tag: '3 КАСКАДА + 90%' },
          { title: 'Офлайн-рендер (f32 / f64 + CUDA), MKV-в-MKV и ABX', detail: 'Пакетный рендер с выбором f32 (2× скорость и память) или f64 + CUDA GPU, автопоиск MKVToolNix (mkvextract/mkvmerge) с откатом на ffmpeg для ремукса MKV-в-MKV и двойной слепой ABX.', tag: 'ОФЛАЙН + MKV' },
        ],
        highlights: [
          { label: 'Матрица', value: '68 форматов · 1..64 кан.' },
          { label: 'Точность офлайн', value: 'f32 (2×) / f64 + CUDA' },
          { label: 'Защита драйвера', value: 'Активная <90% пика' },
          { label: 'Кино-пайплайн', value: 'MKVToolNix + ffmpeg' },
        ],
        checklistTitle: 'Инструменты продвинутой студии',
        checklist: [
          '7 камер 3D-вьюпорта: Обзор, Сверху, Фронт, Тыл, Слева, Справа и Вид слушателя',
          'Расстановка АС по стандарту зала по умолчанию + переключение на статическую сферу в один клик',
          'Автопоиск внешних декодеров (harletty, omniphony/orender, truehdd) с живой перестройкой схемы колонок',
          'Подавление перекрёстных помех (XTC), 44-кан. WAV BRIR и слепой ABX с крипто-солью',
        ],
        jumpLabel: 'Открыть матрицу 68 форматов',
      },
      '3': {
        tabLabel: 'Уровень 3 — RT-бэкенды, DAW и автоматизация',
        tabSub: 'Linux/Windows RT I/O, VST3/CLAP PDC HUD, CLI и MCP',
        eyebrow: 'УРОВЕНЬ 03 · РЕАЛЬНОЕ ВРЕМЯ И АВТОМАТИЗАЦИЯ',
        title: 'Нативные RT-бэкенды Linux/Windows, VST3/CLAP плагины и локальное IPC',
        lead: 'Подключайте готовые сборки ABRAS к низколатентным аудиосистемам Linux и Windows, открывайте 6-вкладочный интерфейс прямо в DAW через zero-allocation VST3/CLAP и автоматизируйте живые и офлайн-задачи через CLI, ABS1 и MCP.',
        audience: 'Студии сведения в DAW, pro-audio окружения Linux/Windows и разработчики пайплайнов.',
        steps: [
          { title: 'Нативные RT-бэкенды Linux', detail: 'PipeWire RT (SCHED_FIFO, блокировка памяти), JACK RT (1..64 входных порта) и Direct ALSA (hw:/plughw: с 5-форматной аппаратной лестницей).', tag: 'LINUX RT' },
          { title: 'Нативные RT-бэкенды Windows', detail: 'WASAPI Shared (захват без обратной связи), WASAPI Exclusive (прямой вывод на ЦАП) и clean-room ASIO Host + «ABRAS Virtual ASIO».', tag: 'WINDOWS RT' },
          { title: 'Открытые VST3 и CLAP релейные плагины', detail: 'Встраивают 6-вкладочный интерфейс в DAW (IPlugView / clap_plugin_gui) поверх локального IPC при 100% zero-allocation аудио-колбэке и точном Samples PDC.', tag: 'VST3 И CLAP' },
          { title: 'CLI, ABS1/ABR1 IPC и 23-инструментный MCP', detail: 'Скриптовое управление и офлайн-рендер f32/f64 + MKV через abras (JSON-lines), бинарный PCM ABR1 и локальный MCP-сервер (6 чтения по умолчанию, 17 записи за флагом).', tag: 'CLI · IPC · MCP' },
        ],
        highlights: [
          { label: 'Linux', value: 'PipeWire · JACK · ALSA' },
          { label: 'Windows', value: 'WASAPI · ASIO Virtual' },
          { label: 'Аудиопоток DAW', value: '0-Alloc · Lock-Free' },
          { label: 'Автоматизация', value: 'CLI · ABS1 · 23 MCP' },
        ],
        checklistTitle: 'Гарантии реального времени и локальности',
        checklist: [
          'Точная посегментная телеметрия задержек в сэмплах для автоматической компенсации PDC в DAW',
          'Автоматическое уведомление хоста (restartComponent / request_restart) при изменении задержки',
          'Ноль сетевых портов: только локальные Unix-сокеты и защищённые именованные каналы Windows',
          'Режим «только чтение» в MCP по умолчанию и двойная авторизация операций записи',
        ],
        jumpLabel: 'Перейти к PDC и бэкендам',
      },
    },
    spatialCards: {
      'virtual-rooms': {
        category: 'Залы по стандартам',
        title: '11 архитектурно проработанных залов и расстановка АС (opt-out)',
        description: 'Точные координаты АС и динамическая сетка FDTD (preview/standard/production/ultra) во всех 11 залах: BS.1116 ControlRoom (вынесенные рэки + RFZ-облако), экран и подъёмы рядов SMPTE и 6 уникальных концертных залов (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — с откатом к статической сфере.',
        badges: ['BS.1116 RFZ + экран/подъёмы SMPTE', '6 концертных залов', 'Сетка FDTD + сфера'],
      },
      'mesh-import': {
        category: '3D-сцены комнат',
        title: 'Импорт 3D-геометрии и чистый 3D-вьюпорт',
        description: 'Загружайте реальные стены, столы, консоли и препятствия из .obj, .ply, .stl, .gltf/.glb или --room-json и осматривайте сцену с 7 камер.',
        badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7 камер обзора'],
      },
      'diy-cabinets': {
        category: 'Корпуса колонок',
        title: 'Физические DIY-кабинеты и динамический стейджинг',
        description: 'Размещайте мониторы в точных координатах (x, y, z) с углами наведения и габаритами [Ш × Г × В] на стойке, стене или столе с авто-анализом активных каналов.',
        badges: ['Габариты [Ш × Г × В]', 'FreeStanding / FlushWall / DeskStand', 'Авто-проба каналов'],
      },
      'donor-brir-xtc': {
        category: 'Доноры, BRIR и XTC',
        title: 'Подбор доноров, измеренные BRIR, XTC и 6-DoF трекинг',
        description: 'Выбирайте #1 PP91–#5 PP62 для 3D-локализации, SOTA-Human-139-Avg для сверхнейтрального стерео или импортируйте .sofa, воспроизводите 44-кан. WAV / HeSuVi BRIR, стерео-XTC и живой 6-DoF трекинг.',
        badges: ['#1 PP91–#5 PP62 и 139-Avg', 'Импорт .sofa и 44-кан. BRIR', 'Стерео XTC и 6-DoF'],
      },
      'room-hptf-eq': {
        category: 'Калибровочный EQ',
        title: 'Объединённый редактор DIY Target и параметрики + ВЧ-байпас итогового IR',
        description: 'Объединяет Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, свой CSV), единый редактор DIY Target и параметрических полос (10 октавных подстроек + параметрический EQ на 2× OLED-графике) и настраиваемый ВЧ-байпас итогового IR (4–20 кГц, по умолчанию 9.1 кГц с плавным косинусным спадом против пиков ВЧ).',
        badges: ['DIY 10 полос + Параметрика', 'ВЧ-байпас IR (4–20 / 9.1 кГц)', '2× OLED · Без закрытых кривых'],
      },
      'offline-batch-precision': {
        category: 'Офлайн-движок',
        title: 'Офлайн-рендер — точность f32 / f64 и ускорение CUDA GPU',
        description: 'Высокоскоростной пакетный офлайн-рендер с выбором точности: f32 по умолчанию (2× скорость и 2× меньше RAM/VRAM) против f64 для математических пуристов, плюс ускорение CUDA GPU.',
        badges: ['f32 по умолчанию (2× скорость)', 'f64 для пуристов', 'Ускорение CUDA GPU'],
      },
      'object-decoders-bridge': {
        category: 'Мост декодеров',
        title: 'Автопоиск внешних декодеров объектного аудио',
        description: 'Автоматически находит установленные в системе декодеры (harletty, omniphony/orender, truehdd или свой путь в Настройках — ноль линковки) и динамически обновляет маршрутизацию апмиксера и АС зала.',
        badges: ['harletty · orender · truehdd', 'Автопоиск + путь в Настройках', 'Динамическая перестройка АС'],
      },
      'mkv-movie-pipeline': {
        category: 'Кино MKV-в-MKV',
        title: 'Конвейеры извлечения и ремукса фильмов MKV-в-MKV',
        description: 'Автопоиск MKVToolNix (mkvextract / mkvmerge) на Linux и Windows с бесшовным откатом на ffmpeg и настройкой путей — извлекайте, пространственно рендерите и собирайте звук обратно в .mkv без перекодирования видео.',
        badges: ['Автопоиск MKVToolNix', 'Откат на ffmpeg', 'Ремукс без потерь видео'],
      },
    },
    masteringCards: {
      'unmask-eq': {
        category: 'Динамический баланс',
        title: 'Unmask EQ',
        description: 'Динамическое размаскирование: Recover/Tame (0..200%), Bias/Brighten, равногромкостный подъём, полосовой и режекторный диапазоны, сайдчейн и Delta-прослушивание.',
        badges: ['Recover / Tame 0..200%', 'Band-Pass и режекция', '64-точ. график · Сайдчейн и Delta'],
      },
      'detail-contrast': {
        category: 'Микродинамика',
        title: 'Detail & Contrast',
        description: 'Три движка детализации (Presence, Warm analytic, Linear-phase), 9-полосная кривая Bias (8 пресетов), AGC, мягкое насыщение -3 dBFS, M/S и 16-кан. маска FX.',
        badges: ['3 движка', '9-полосная кривая (8 пресетов)', 'AGC · M/S · маска 16 кан.'],
      },
      'tp-limiter': {
        category: 'Защита пиков',
        title: '8-стильный True-Peak лимитер и дитеринг',
        description: '8 характеров (Transparent..Safe), Lookahead 0.1..20 мс, передискретизация Off..32x, индикаторы Steering и Ducking, прогноз клиппинга кодеков и дитеринг ISO 226.',
        badges: ['8 стилей', 'Off..32x передискретизация', 'Steering и Ducking', 'Дитеринг ISO 226'],
      },
      'loudness-meter': {
        category: 'Громкость и защита 90%',
        title: 'Нормализация BS.1770-5 и активная защита излучателей <90% пика',
        description: 'Нормализация BS.1770-5 (-14 / -23 / -24 LUFS) плюс активная защита излучателей (32 Ω динамические, 32 Ω планарные, 5" монитор + свои Ом/дБ): стереосвязанная огибающая прозрачна ниже порога и удерживает смещение и нагрев ниже 90% пика.',
        badges: ['BS.1770-5 (-14 / -23 / -24 LUFS)', 'Активная защита 90% пика', '32 Ω / Планар / 5" монитор', 'Стереосвязанная огибающая'],
      },
    },
    wipCards: {
      'wip-personal-scans': {
        category: 'WIP · Персонализация',
        title: 'Персональные сканы головы и ушей (WIP / Labs)',
        description: 'Экспериментальные пайплайны сканирования (abras-scan, масштаб ID-1 / AprilTag, прививка геометрии уха), оставленные в Labs, пока основной релиз опирается на проверенный подбор доноров.',
        badges: ['Ветка WIP / Labs', 'abras-scan', 'Метрические эталоны'],
      },
      'wip-photogrammetry': {
        category: 'WIP · Захват',
        title: 'Многоракурсная фотограмметрия (WIP / Labs)',
        description: 'Исследовательские протоколы круговой съёмки смартфоном и несколькими камерами, нормализация экспозиции и проверка соответствий — локально без отправки фото в облако.',
        badges: ['Ветка WIP / Labs', 'Смартфон / мульти-камера', 'Круговой захват'],
      },
      'wip-mesh-solver': {
        category: 'WIP · Решатель',
        title: '3D-сетка головы/уха и акустический решатель (WIP / Labs)',
        description: 'Экспериментальная реконструкция водонепроницаемой поверхности головы и ушной раковины и граничное акустическое моделирование для будущего экспорта .sofa.',
        badges: ['Ветка WIP / Labs', '3D-сетка головы/уха', 'Будущий экспорт .sofa'],
      },
      'wip-experimental-labs': {
        category: 'Labs · Ctrl+9 и исходники',
        title: 'Experimental Labs (Ctrl+9) — точность Ozaki-2 и сборка из исходников',
        description: 'Скрытая панель Labs по Ctrl+9 с экспериментами расширенной точности Ozaki-2, а также необязательные заметки для контрибьюторов по сборке открытых клиентов из исходников.',
        badges: ['Открытие Ctrl+9', 'Точность Ozaki-2', 'Опциональная сборка исходников'],
      },
    },
    backends: {
      'linux-pipewire': {
        summary: 'Основной Linux RT-бэкенд: виртуальный многоканальный приёмник с планированием SCHED_FIFO, блокировкой памяти и бесшовным A/B.',
        features: [
          'Приоритет реального времени SCHED_FIFO и заблокированные аудио-буферы',
          'Нулевые аллокации в аудио-колбэке и lock-free кольца телеметрии',
          'Системный многоканальный мониторинг через локальный Unix-сокет',
        ],
      },
      'linux-jack': {
        summary: 'Прямая регистрация 1..64 входных портов JACK и калиброванного бинаурального выхода для студийных коммутаторов Linux.',
        features: [
          'От 1 до 64 дискретных входных портов на активные виртуальные колонки',
          'Фиксированный квант с синхронизацией по студийному клоку JACK',
          'Точная посемпльная телеметрия задержек портов (gui.jack_query_status)',
        ],
      },
      'linux-alsa': {
        summary: 'Прямой аппаратный вывод PCM через hw:, plughw: и default с детерминированной 5-форматной лестницей согласования ЦАП.',
        features: [
          'Прямой список устройств hw:/plughw:/default (gui.alsa_list_devices)',
          '5-форматная аппаратная лестница без принудительного ресемплинга ОС',
          'Точная задержка аппаратного кольца передаётся напрямую в Samples / PDC',
        ],
      },
      'win-wasapi': {
        summary: 'Событийный бэкенд Windows: Shared loopback с исключением петли и Exclusive-вывод на ЦАП с приоритетом MMCSS Pro Audio.',
        features: [
          'Событийный захват Shared loopback с исключением обратной связи процесса',
          'Эксклюзивный вывод (--mode exclusive) для побитовой передачи на ЦАП',
          'Именованные каналы Windows только для владельца без удалённого доступа',
        ],
      },
      'win-asio': {
        summary: 'Чистая реализация хоста ASIO для студийных интерфейсов и многоканальный виртуальный драйвер «ABRAS Virtual ASIO» для DAW.',
        features: [
          'Список драйверов ASIO, размеров буфера и открытие их панелей управления',
          '«ABRAS Virtual ASIO» принимает многоканальные шины напрямую из DAW',
          'Точная задержка драйвера включается в asio_driver_samples и общий PDC',
        ],
      },
    },
    pluginTabs: {
      easy: { label: 'Easy', summary: 'Мастер 2 шагов: подбор доноров, пара наушники/зал и мгновенный синтез профиля.' },
      room: { label: 'Комната и колонки', summary: '11 проработанных залов (BS.1116 RFZ + рэки, экран/подъёмы SMPTE, 6 концертных залов, опция сферы) + 3 зала, 3D-импорт, DIY-кабинеты и 44-кан. BRIR.' },
      head: { label: 'Донор и HpTF EQ', summary: 'Доноры (#1 PP91–#5 PP62, 139-Avg, .sofa), объединённый DIY Target (10 октавных полос) + параметрический редактор и ВЧ-байпас итогового IR (4–20 кГц, 9.1 кГц).' },
      upmix: { label: 'Апмикс (N → M)', summary: '68 форматов (1..64 кан.) с Fold-Down Lock, автопоиском декодеров (harletty/orender/truehdd), 3-полосным LFE и соло зон.' },
      master: { label: 'Мастеринг', summary: 'Unmask EQ, Detail & Contrast (3 движка, 9 полос), 8-стильный True-Peak лимитер и активная защита <90% пика.' },
      monitor: { label: 'Монитор / ABX / PDC', summary: 'Выровненное Wet/Dry A/B, слепой ABX с солью, инспектор бэкендов и живой счётчик Samples / PDC.' },
    },
    pdcStages: {
      spatial: { stage: 'Пространственный зал и бинаурал', note: 'Окно активного синтеза комнаты и профиля головы' },
      upmix: { stage: 'Универсальный апмикс (N → M)', note: 'Фазово-когерентный анализ сцены и Fold-Down Lock' },
      hptf: { stage: 'Room Correction и HpTF EQ', note: 'Линейно-фазовый фильтр коррекции зала, HpTF и Fit-to-Target EQ' },
      unmask: { stage: 'Каскад Unmask EQ', note: 'Окно динамического спектрального размаскирования' },
      enhance: { stage: 'Каскад Detail & Contrast', note: 'Линейно-фазовый 9-полосный кадр микродинамики' },
      limiter: { stage: 'True-Peak лимитер (Lookahead)', note: 'Предпросмотр 5.0 мс + передискретизация BS.1770-5' },
      preroll: { stage: 'Буфер локального релея', note: 'Lock-free буфер сглаживания джиттера ABR1 IPC' },
      asio: { stage: 'Смещение драйвера ASIO (опц.)', note: 'Заявленная аппаратная/виртуальная задержка ASIO' },
    },
    refCards: {
      'ref-cli': {
        title: 'CLI-контроллер и пакетный рендер',
        summary: 'Скриптовый CLI с JSON-lines выводом и кодами возврата (0..7) для живого управления, офлайн-рендера f32/f64 + CUDA, MKV-в-MKV и автопоиска декодеров.',
        notes: [
          'Приоритет сокета: --socket → $ABRAS_DAEMON_SOCKET → каталог runtime',
          'Автопоиск mkvextract/mkvmerge (откат ffmpeg) и harletty/orender/truehdd',
        ],
      },
      'ref-ipc': {
        title: 'JSON-RPC воркера и PCM ABR1',
        summary: 'Только локальные Unix-сокеты и именованные каналы Windows с JSON-lines Control v1/v2, мультиплексированным ABS1 и бинарным PCM ABR1.',
        notes: [
          '28 типизированных операций gui.* / cli.invoke + 6 потоков событий ABS1',
          'Ноль сетевых слушателей — строго локальный IPC',
        ],
      },
      'ref-mcp': {
        title: 'MCP-сервер JSON-RPC 2.0 (abras-mcp)',
        summary: 'Локальный stdio-сервер MCP 2025-11-25 с 6 инструментами чтения по умолчанию и 17 инструментами записи за явным флагом.',
        notes: [
          '6 инструментов диагностики и планирования доступны сразу',
          '17 инструментов записи требуют --enable-writes и прав сервиса',
        ],
      },
    },
    installTabs: {
      'linux-releases': {
        label: 'Linux (готовые)',
        badge: 'LINUX x86-64-v2 / v3 / v4 · FMA И NO-FMA',
        title: 'Linux — Готовые AppImage, Engine Worker и плагины VST3/CLAP',
        summary: 'Скачайте готовые пакеты Linux с GitHub Releases без компиляции: Open GUI AppImage + VST3/CLAP и парный архив abras-worker под ваш уровень CPU (x86-64-v2, v3, v4) в варианте Fast-Math (FMA) или No-FMA.',
        steps: [
          'Без компиляции: готовые ABRAS.AppImage (GUI, CLI, MCP), плагины VST3/CLAP и Engine Worker выходят на GitHub Releases.',
          'Выберите x86-64-v2 (широкая совместимость), x86-64-v3 (AVX2/FMA3) или x86-64-v4 (AVX-512) в версиях FMA или No-FMA.',
          'Живой мониторинг автоматически подключается к PipeWire RT, JACK RT или Direct ALSA.',
        ],
        note: 'Совмещайте одинаковый уровень CPU и вариант FMA / No-FMA для Open GUI и abras-worker. Инструкции для контрибьюторов по сборке исходников вынесены в WIP и Labs.',
      },
      'windows-releases': {
        label: 'Windows (готовые)',
        badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA И NO-FMA',
        title: 'Windows x64 — Готовые Open GUI, Engine Worker и VST3/CLAP',
        summary: 'Скачайте готовый .zip с GitHub Releases без установки компилятора: распакуйте Open GUI/CLI/MCP + DLL VST3/CLAP + abras-worker.exe для нужного CPU-уровня в версии FMA или No-FMA.',
        steps: [
          'Готовые архивы содержат bin\\abras-gui.exe, bin\\abras.exe, bin\\abras-mcp.exe, DLL VST3/CLAP и libexec\\abras\\abras-worker.exe.',
          'Доступны уровни x86-64-v2, v3 и v4 в версиях Fast-Math (FMA) по умолчанию и строгой No-FMA.',
          'Аудио работает через WASAPI Shared/Exclusive или ASIO / «ABRAS Virtual ASIO» через локальные именованные каналы.',
        ],
        note: 'Из Easy Mode также можно экспортировать 14-кан. HeSuVi WAV + Equalizer APO config.txt без системных перехватчиков.',
      },
      'cpu-tiers-fma': {
        label: 'Уровни CPU и FMA / No-FMA',
        badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
        title: 'Матрица уровней CPU и вариантов Fast-Math (FMA) против No-FMA',
        summary: 'Каждый релиз на GitHub публикует одновременно Engine Worker (abras-worker) и пакет Open GUI / клиентов + DAW-плагинов в трёх уровнях x86-64 и двух математических вариантах.',
        steps: [
          'Большинство ПК после 2015 г. поддерживают x86-64-v3; для старых CPU выберите v2, для станций с AVX-512 — v4.',
          'Fast-Math (FMA) — выбор по умолчанию для максимальной скорости; No-FMA исключает слияние FMA ради строгой кроссплатформенной побитовой идентичности.',
          'И Open GUI, и парный Engine Worker публикуются согласованными парами (уровень + FMA/No-FMA) на GitHub Releases.',
        ],
        note: 'Внутри приложения офлайн-рендер также позволяет отдельно переключать точность f32 (2× быстрее) и f64.',
      },
      'object-mkv-setup': {
        label: 'Декодеры объектов и MKV',
        badge: 'АВТОПОИСК ВНЕШНИХ УТИЛИТ · НОЛЬ ЛИНКОВКИ',
        title: 'Опциональные утилиты — декодеры объектов и MKVToolNix',
        summary: 'Установите системные декодеры и MKVToolNix один раз — ABRAS найдёт их автоматически на Linux и Windows (с откатом на ffmpeg и переопределением путей в Настройках) без какой-либо линковки.',
        steps: [
          'Мост декодеров автоматически находит harletty, omniphony/orender и truehdd и динамически перенастраивает апмиксер и колонки.',
          'Конвейеры MKV-в-MKV автоматически находят mkvextract и mkvmerge, а при их отсутствии бесшовно используют ffmpeg.',
          'Все утилиты запускаются строго в отдельных процессах ОС; сторонние библиотеки никогда не линкуются в ABRAS.',
        ],
        note: 'Оба набора опциональны — стерео, сурраунд, Ambisonics, WAV/FLAC/MKA и RT-мониторинг работают из коробки без них.',
      },
    },
  },

  de: {
    rooms: {
      anechoic: { name: 'Reflexionsfrei (Anechoic)', note: 'Freifeld ohne Wände oder Raumreflexionen.' },
      'control-room': { name: 'Regieraum (Control Room)', note: 'ITU-R BS.1116 Referenzregie mit sichtlinienfreien Outboard-Racks und RFZ-Deckenwolke.' },
      'studio-live': { name: 'Studio-Aufnahmeraum', note: 'Lebendiger Studioraum mit kontrollierten Erstreflexionen.' },
      'theater-stage': { name: 'Theaterbühne', note: 'Referenz-Mischbühne mit SMPTE-Leinwandwand, ansteigenden Sitzreihen und klarer Sprache.' },
      'lecture-theatre': { name: 'Hörsaal', note: 'Ausgewogener Vortragsraum mit ansteigenden Sitzreihen und definierter Diffusion.' },
      cinema: { name: 'Kino (Cinema)', note: 'SMPTE ST 202 Kinosaal mit perforierter Leinwandwand, Sitzstufen und Decken-Trusses.' },
      wigmore: { name: 'Wigmore Hall', note: 'Kammermusiksaal mit präziser Ortung und warmer Akustik.' },
      stadtcasino: { name: 'Stadtcasino Basel', note: 'Klassischer Konzertsaal mit reichhaltiger Umhüllung.' },
      'boston-symphony': { name: 'Boston Symphony Hall', note: 'Referenz-Schuhschachtelsaal mit gleichmäßigem Nachhall.' },
      carnegie: { name: 'Carnegie Hall', note: 'Großer Konzertsaal mit weiter Bühne und warmem Fundament.' },
      concertgebouw: { name: 'Concertgebouw', note: 'Breiter Symphoniesaal mit tiefer, voller Nachhallfahne.' },
      musikverein: { name: 'Musikverein', note: 'Goldener Saal Wien — schmaler Grundriss, starke Seitenreflexionen.' },
    },
    presets: {
      '2.0': { fullName: '2.0 Stereo-Referenz', layerSummary: '2 Ebene (±30°)', routingNote: 'Klassisches Stereodreieck für präzises Nahfeld-Monitoring.' },
      '5.1': { fullName: '5.1 Surround (BS.775)', layerSummary: '5 Ebene · 1 LFE', routingNote: 'Broadcast- und Kino-Standard 5.1 mit eigenem LFE-Kanal.' },
      '7.1.4': { fullName: '7.1.4 Immersive Studio', layerSummary: '7 Ebene · 4 Höhe · 1 LFE', routingNote: 'Referenz-Mastering-Layout mit exaktem Fold-Down Lock.' },
      '9.1.6': { fullName: '9.1.6 Flaggschiff-Kuppel', layerSummary: '9 Ebene · 6 Höhe · 1 LFE', routingNote: 'Breite Frontbühne (Lw/Rw) plus 6 Deckenlautsprecher.' },
      '22.2': { fullName: '22.2 Broadcast 3-Ebenen', layerSummary: '10 Ebene · 9 Höhe · 3 Unten · 2 LFE', routingNote: 'Vollständige Drei-Ebenen-Kuppel nach BS.2051 System H.' },
      '7oa': { buttonLabel: '7OA Ambisonics', fullName: '7OA AmbiX 64-Kanal-Bus', layerSummary: '64 Kugelflächenfunktionen (Ordnung 7)', routingNote: 'Vollständiges 64-Kanal-Schallfeld mit stufenloser 6-DoF-Drehung.' },
    },
    categories: {
      all: 'Alle Formate',
      planar: 'Planar',
      height: 'Ebene + Höhe',
      'three-layer': '3-Ebenen / 22.2',
      ambisonics: 'UHJ & HOA',
      custom: 'Eigenes DIY',
    },
    zones: {
      Bed: 'Ebene',
      Height: 'Höhe',
      Bottom: 'Unten',
      LFE: 'LFE',
      Center: 'Center',
      Ambient: 'Raum',
    },
    screenshots: {
      'sound-donor-room': {
        tabLabel: 'Sound, Donor & 3D-Raum',
        badge: 'LIVE-WORKSPACE · DONOR-AUSWAHL & NORMGERECHTE RÄUME',
        title: 'Populations-Donor-Auswahl, 11 Architekturräume & normgerechte 3D-Platzierung',
        caption:
          'Wählen Sie gemessene Köpfe #1 PP91–#5 PP62 für 3D-Ortung oder SOTA-Human-139-Avg für neutrale Stereoreferenz (oder .sofa-Import) und wechseln Sie durch 11 architektonisch detaillierte Räume (BS.1116 ControlRoom Racks + RFZ-Cloud, SMPTE-Leinwandwand/Riser & 6 Konzertsäle) mit Opt-Out zur statischen Sphäre.',
        alt: 'ABRAS Desktop-Studio mit Populations-Donor-Auswahl, 11 Räumen und normgerechter 3D-Lautsprecherplatzierung',
        highlights: [
          'Populations-Donor-Auswahl (#1 PP91–#5 PP62, SOTA-Human-139-Avg) + direkter .sofa-Import',
          '11 detaillierte Räume: BS.1116 ControlRoom Racks + RFZ-Cloud, SMPTE-Baffle/Riser & 6 Konzertsäle (Musikverein, Boston, Concertgebouw, Wigmore, Carnegie, Basel Stadtcasino)',
          'Exakte Norm-Koordinaten & dynamische FDTD-Stufen (preview/standard/production/ultra) mit Opt-Out zur statischen Sphäre',
        ],
      },
      'room-hptf-eq': {
        tabLabel: 'Room & HpTF EQ',
        badge: 'KALIBRIER-EQ · DIY-TARGET + PARAMETRIK · FINAL-IR-HF-BYPASS',
        title: 'Room Correction, HpTF, vereinter DIY-Target- & Band-Editor & Final-IR-HF-Bypass',
        caption:
          'Betrachten Sie reale Diffusfeldkurven der Donoren im 2× OLED-Graph, kombinieren Sie im vereinten DIY-Target- & Parametrischen Band-Editor 10-Band-Oktavtrims mit freien Parametrikbändern (plus Flat, Spatial Diffuse, Harman, eigene CSV) und stellen Sie den Final-IR-Hochton-Bypass (4–20 kHz, Standard 9,1 kHz Raised-Cosine-Übergang gegen Koppler-/Gehörgang-Spitzen) ein.',
        alt: 'ABRAS Room Correction und HpTF EQ Tab mit 2x OLED-Graph, vereintem DIY-Target-/Band-Editor und Final-IR-HF-Bypass',
        highlights: [
          'Vereinter DIY-Target- & Parametrischer Band-Editor: 10-Band-Oktavtrims + freie Parametrik neben Flat, Spatial Diffuse, Harman & eigener CSV',
          'Konfigurierbarer Final-IR-Hochton-Bypass (4–20 kHz, Standard 9,1 kHz Raised-Cosine-Taper gegen Hochtonspitzen)',
          'Room Correction + HpTF über 2× hohem OLED-Graph mit realen Donor-Diffusfeldkurven (keine proprietären Kurven)',
        ],
      },
      'offline-decoders-mkv': {
        tabLabel: 'Offline, Decoder & MKV',
        badge: 'BATCH-PIPELINE · f32 / f64 PRÄZISION, CUDA & MKV-ZU-MKV',
        title: 'Offline-Batch-Renderer, auto-erkannte Objektdecoder & MKV-zu-MKV-Pipelines',
        caption:
          'Rendern Sie Batches offline mit wählbarer Engine-Präzision (f32 Standard — 2× Tempo & halber RAM/VRAM vs. f64 für Puristen) und CUDA-GPU, automatischer Erkennung externer Decoder (harletty, omniphony/orender, truehdd) und sauberem MKV-zu-MKV-Remux.',
        alt: 'ABRAS Offline-Batch-Renderer mit f32/f64-Wahl, CUDA-GPU, Objektdecodern und MKV-zu-MKV-Pipeline',
        highlights: [
          'Engine-Präzision: f32 Standard (2× schneller & 2× kompakter) vs. f64 Purist + CUDA-GPU',
          'Erkennt systeminstallierte harletty, omniphony/orender & truehdd (kein Linking) und verdrahtet Upmixer/Raum live',
          'Automatische MKVToolNix-Erkennung (mkvextract/mkvmerge) unter Linux & Windows mit nahtlosem ffmpeg-Fallback',
        ],
      },
      'mastering-rack': {
        tabLabel: 'Mastering & Schutz',
        badge: '3-STUFEN-RACK · BS.1770-5 & AKTIVER 90%-PEAK-SCHUTZ',
        title: '3-Stufen-Mastering-Rack, BS.1770-5 & Aktiver 90%-Peak-Wandlerschutz',
        caption:
          'Kombinieren Sie Unmask EQ, Detail & Contrast und den 8-Stil-True-Peak-Limiter mit ITU-R BS.1770-5 sowie stereogekoppeltem Aktivem 90%-Peak-Wandlerschutz gegen Membran-Überhub und Überhitzung — komplett transparent unterhalb des Schwellenwerts.',
        alt: 'ABRAS 3-Stufen-Mastering-Rack mit Unmask EQ, Detail & Contrast, 8-Stil-Limiter, BS.1770-5 und 90%-Peak-Wandlerschutz',
        highlights: [
          'Unmask EQ, Detail & Contrast (3 Engines, 9-Band-Kurve) & 8-Stil-True-Peak-Limiter (Off..32x OS)',
          'Aktiver 90%-Peak-Wandlerschutz (32 Ω Dynamik, 32 Ω Planar, 5"-Studiomonitor + eigene Impedanz/Empfindlichkeit)',
          'Stereogekoppelte Schutzhüllkurve — unterhalb der Schwelle transparent, erreicht nie 90 % Peak-Belastung',
        ],
      },
    },
    guideTiers: {
      '1': {
        tabLabel: 'Stufe 1 — Easy Mode',
        tabSub: 'Referenzqualität in 60 Sekunden ohne manuelle Abstimmung',
        eyebrow: 'STUFE 01 · SOFORTIGE REFERENZQUALITÄT',
        title: '60-Sekunden-Einrichtung — Automatische Höchstqualität',
        lead: 'Öffnen Sie den Easy-Tab in abras-gui oder im DAW-Plugin. Wählen Sie Kopfhörer oder Monitore, einen Populations-Donor und einen normgerechten Raum — ABRAS aktiviert automatisch maximale Synthesequalität, Room/HpTF Fit-to-Target EQ und lautheitsabgeglichenes A/B.',
        audience: 'Hörer, Misch- und Kopfhörer-Engineers mit sofortigem Referenzbedarf.',
        steps: [
          { title: 'Wiedergabegerät & normgerechten Raum wählen', detail: 'Wählen Sie Kopfhörer oder Monitore sowie einen von 11 kalibrierten Räumen mit normgerechter 3D-Aufstellung (ITU-R BS.775/BS.2051/BS.1116, SMPTE ST 202, Konzertsaal) samt Opt-Out zur statischen Sphäre, plus 3 Design-Venues oder Anechoic.', tag: 'RAUM-ASSISTENT' },
          { title: 'Populations-Donor-Auswahl & .sofa-Import', detail: 'Wählen Sie gemessene Menschenköpfe #1 PP91–#5 PP62 für 3D-Ortung, SOTA-Human-139-Avg für neutrale Stereoreferenz oder importieren Sie vorhandene .sofa-Dateien.', tag: 'DONOR-AUSWAHL' },
          { title: 'Vereinter DIY-Target-/Band-Editor & Final-IR-HF-Bypass', detail: 'Wenden Sie Room Correction und HpTF an, passen Sie Flat/Spatial Diffuse/Harman/CSV an, nutzen Sie den vereinten DIY-Target- & Band-Editor (10 Oktavtrims + Parametrik) im 2× OLED-Graph und stellen Sie den Final-IR-HF-Bypass (4–20 kHz, Standard 9,1 kHz Raised-Cosine) ein.', tag: 'DIY EQ + HF-BYPASS' },
          { title: 'A/B-Abgleich, 90%-Peak-Schutz & Export', detail: 'Schalten Sie klickfrei zwischen Wet (A) und zeit-/LUFS-abgeglichenem Dry (B), aktivieren Sie optional den 90%-Peak-Wandlerschutz und exportieren Sie HeSuVi + Equalizer APO.', tag: 'A/B + EXPORT' },
        ],
        highlights: [
          { label: 'Einrichtzeit', value: '< 60 Sek.' },
          { label: 'Norm-Räume', value: '11 + 3 Venues' },
          { label: 'Donor-Profile', value: 'PP91–PP62 + 139-Avg' },
          { label: 'Export', value: 'HeSuVi + Eq APO' },
        ],
        checklistTitle: 'Was der Easy Mode automatisch konfiguriert',
        checklist: [
          'Normgerechte 3D-Lautsprecherplatzierung bei dynamischer Rasterauflösung (Opt-Out zur statischen Sphäre)',
          'Populations-Donor-Auswahl (#1 PP91–#5 PP62 oder SOTA-Human-139-Avg) plus direkter .sofa-Import',
          'Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, eigene CSV) & Band-Editor',
          'Lautheitsabgeglichenes Wet/Dry A/B, aktiver 90%-Peak-Wandlerschutz & Doppelblind-ABX',
        ],
        jumpLabel: 'Live-Screenshots ansehen',
      },
      '2': {
        tabLabel: 'Stufe 2 — Erweitertes Studio',
        tabSub: 'Norm-3D-Räume, 68-Format-Upmixer, Offline f32/f64, MKV & Mastering',
        eyebrow: 'STUFE 02 · VOLLER STUDIO-ARBEITSPLATZ',
        title: '3D-Räume, 68-Format-Upmix, Auto-Decoder, Offline-MKV & Mastering',
        lead: 'Nutzen Sie alle Studio-Tabs für normgerechte Raumplatzierung, eigene 3D-Geometrie, automatisch erkannte Objektdecoder, Offline-f32/f64 + CUDA & MKV-zu-MKV-Pipelines, 3-Stufen-Mastering mit 90%-Peak-Wandlerschutz und Blind-ABX.',
        audience: 'Immersive-Mix-Engineers, Mastering-Studios, Akustiker und Heimkino-Designer.',
        steps: [
          { title: 'Norm-Platzierung (Opt-Out) & 3D-Geometrie-Import', detail: 'Alle 11 Räume platzieren Lautsprecher nach Norm bei dynamischem Solver-Raster (Opt-Out für Distanz/Sphäre). Importieren Sie .obj/.ply/.stl/.gltf/.glb/--room-json und DIY-Gehäuse [B × T × H].', tag: '3D-VIEWPORT' },
          { title: '68-Format-Upmixer & auto-erkannte Objektdecoder', detail: 'Routen Sie 1..64 Kan. mit Exact Fold-Down Lock; extern installierte Decoder (harletty, omniphony/orender, truehdd — kein Linking) werden automatisch erkannt und passen Upmixer & Raum an.', tag: 'N → M + DECODER' },
          { title: '3-Stufen-Mastering, Kalibrier-EQ & 90%-Peak-Schutz', detail: 'Room/HpTF Fit-to-Target EQ + Unmask EQ, Detail & Contrast, 8-Stil-Limiter (BS.1770-5) und aktiver 90%-Peak-Wandlerschutz (32 Ω Dynamik/Planar, 5"-Monitor + eigene Werte).', tag: '3-STUFEN + 90%' },
          { title: 'Offline-Batch (f32 / f64 + CUDA), MKV-zu-MKV & ABX', detail: 'Wählen Sie f32 (2× schneller & kompakter) oder f64 + CUDA GPU; MKVToolNix (mkvextract/mkvmerge) + ffmpeg-Fallback remuxen Filme sauber MKV-zu-MKV; Blind-ABX prüft statistisch.', tag: 'OFFLINE + MKV' },
        ],
        highlights: [
          { label: 'Matrix', value: '68 Formate · 1..64 Kan.' },
          { label: 'Offline-Präzision', value: 'f32 (2×) / f64 + CUDA' },
          { label: 'Wandlerschutz', value: 'Aktiv <90% Peak' },
          { label: 'Film-Pipeline', value: 'MKVToolNix + ffmpeg' },
        ],
        checklistTitle: 'Enthaltene Studio-Werkzeuge',
        checklist: [
          '7 Clean-Room-3D-Kameras: Übersicht, Oben, Front, Hinten, Links, Rechts, Hörer-POV',
          'Standardmäßig normgerechte Aufstellung + Ein-Klick-Opt-Out zur statischen Sphäre',
          'Auto-Erkennung externer Objektdecoder (harletty, omniphony/orender, truehdd) ohne Fremdbibliotheken im Prozess',
          'Stereo-Lautsprecher-XTC, 44-Kan.-WAV-BRIR-Wiedergabe und Salt-Committed-ABX',
        ],
        jumpLabel: '68-Format-Explorer öffnen',
      },
      '3': {
        tabLabel: 'Stufe 3 — RT-Backends, DAW & Automatisierung',
        tabSub: 'Linux/Windows RT I/O, VST3/CLAP PDC HUD, CLI & MCP',
        eyebrow: 'STUFE 03 · ECHTZEIT-INFRASTRUKTUR & AUTOMATISIERUNG',
        title: 'Native RT-Backends, 6-Tab VST3/CLAP-Plugins & lokale Automatisierung',
        lead: 'Integrieren Sie vorkompilierte ABRAS-Builds in Linux- und Windows-Workstations, nutzen Sie den 6-Tab-Editor per allokationsfreiem VST3/CLAP-Relay in der DAW und steuern Sie Live- und Offline-Jobs per CLI, ABS1 oder MCP.',
        audience: 'DAW-Mischstudios, Linux-/Windows-Pro-Audio-Setups und Automatisierungsteams.',
        steps: [
          { title: 'Native Linux-Echtzeit-Backends', detail: 'PipeWire RT (SCHED_FIFO, MLOCK), JACK RT (1..64 Ports) und Direct ALSA (hw:/plughw: mit 5-Format-Hardwareleiter).', tag: 'LINUX RT' },
          { title: 'Native Windows-Echtzeit-Backends', detail: 'WASAPI Shared (Loopback mit Rückkopplungsschutz), WASAPI Exclusive und Clean-Room ASIO Host + „ABRAS Virtual ASIO“.', tag: 'WINDOWS RT' },
          { title: 'Open-Source VST3- & CLAP-Relay-Plugins', detail: 'Betten das 6-Tab-Studio per IPlugView / clap_plugin_gui in die DAW ein — 100 % allokationsfreier RT-Callback und exakte Samples-PDC.', tag: 'VST3 & CLAP' },
          { title: 'CLI, ABS1/ABR1-IPC & 23-Tool-MCP', detail: 'Skriptbare CLI (inkl. Offline-f32/f64 & MKV), binäres ABR1-PCM und lokaler MCP-Stdio-Server (6 Lese-Tools Standard, 17 Schreib-Tools geschützt).', tag: 'CLI · IPC · MCP' },
        ],
        highlights: [
          { label: 'Linux', value: 'PipeWire · JACK · ALSA' },
          { label: 'Windows', value: 'WASAPI · ASIO Virtual' },
          { label: 'DAW-Audio-Thread', value: '0-Alloc · Lock-Free' },
          { label: 'Automatisierung', value: 'CLI · ABS1 · 23 MCP' },
        ],
        checklistTitle: 'Echtzeit- & Lokalitätsgarantien',
        checklist: [
          'Exakte stufenweise Sample-Telemetrie steuert die DAW-PDC automatisch',
          'Automatische Host-Benachrichtigung bei jeder Latenzänderung der Kette',
          'Keine Netzwerk-Listener: ausschließlich lokale Unix-Sockets / Windows Named Pipes',
          'Read-Only-Standard für MCP plus doppelte Schreibfreigabe',
        ],
        jumpLabel: 'PDC & Backends prüfen',
      },
    },
    spatialCards: {
      'virtual-rooms': {
        category: 'Normgerechte Räume',
        title: '11 detaillierte Architekturräume & normgerechte Aufstellung (Opt-Out)',
        description: 'Exakte Norm-Lautsprecherkoordinaten & dynamische FDTD-Stufen (preview/standard/production/ultra) mit echter Raumarchitektur: sichtlinienfreie BS.1116 ControlRoom Outboard-Racks + RFZ-Cloud, SMPTE-Leinwandwand/Sitzstufen und 6 Konzertsäle (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — samt Opt-Out zur statischen Sphäre.',
        badges: ['BS.1116 RFZ + SMPTE Baffle/Riser', '6 Konzertsäle', 'FDTD-Raster + Opt-Out'],
      },
      'mesh-import': {
        category: '3D-Raumszenen',
        title: 'Eigene 3D-Raumgeometrie & Clean-Room-Viewport',
        description: 'Importieren Sie reale Räume, Tische und Hindernisse als .obj, .ply, .stl, .gltf/.glb oder --room-json und prüfen Sie alles in 7 Kameras.',
        badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7 Kameraansichten'],
      },
      'diy-cabinets': {
        category: 'Lautsprechergehäuse',
        title: 'Physische DIY-Gehäuse & aktives Kanal-Staging',
        description: 'Positionieren Sie Monitore exakt nach (x, y, z), Ausrichtung und Abmessungen [B × T × H] (FreeStanding, FlushWall, DeskStand) mit automatischer Kanalprüfung.',
        badges: ['[B × T × H] Gehäuse', 'FreeStanding / FlushWall / DeskStand', 'Dynamisches Probing'],
      },
      'donor-brir-xtc': {
        category: 'Donoren, BRIR & XTC',
        title: 'Populations-Donor-Auswahl, gemessene BRIRs, XTC & 6-DoF-Tracking',
        description: 'Wählen Sie #1 PP91–#5 PP62 für 3D-Ortung, SOTA-Human-139-Avg für neutrale Stereoreferenz oder importieren Sie .sofa, spielen Sie 44-Kan.-WAV-/HeSuVi-BRIRs, Stereo-XTC und 6-DoF-Head-Tracking.',
        badges: ['#1 PP91–#5 PP62 & 139-Avg', '.sofa-Import & 44-Kan. BRIR', 'Stereo-XTC & 6-DoF'],
      },
      'room-hptf-eq': {
        category: 'Kalibrierungs-EQ',
        title: 'Vereinter DIY-Target- & Band-Editor + Final-IR-HF-Bypass',
        description: 'Vereint Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, eigene CSV), den kombinierten DIY-Target- & Parametrischen Band-Editor (10-Band-Oktavtrims + Parametrik im 2× OLED-Graph) und den konfigurierbaren Final-IR-Hochton-Bypass (4–20 kHz, Standard 9,1 kHz Raised-Cosine-Taper gegen Koppler-/Kanal-Spitzen).',
        badges: ['DIY 10-Band + Parametrik', 'Final-IR-HF-Bypass (4–20 / 9,1 kHz)', '2× OLED · Keine Sperrkurven'],
      },
      'offline-batch-precision': {
        category: 'Offline-Batch-Engine',
        title: 'Offline-Batch-Renderer — f32 / f64 Präzision & CUDA-GPU',
        description: 'Schnelles Offline-Rendering mit wählbarer Präzision: f32 Standard (2× Geschwindigkeit & halber RAM/VRAM) vs. f64 für mathematische Puristen sowie CUDA-GPU-Beschleunigung.',
        badges: ['f32 Standard (2× Tempo)', 'f64 Puristen-Modus', 'CUDA-GPU-Beschleunigung'],
      },
      'object-decoders-bridge': {
        category: 'Objektdecoder-Bridge',
        title: 'Automatisch erkannte Out-of-Process-Objektdecoder-Bridge',
        description: 'Erkennt systeminstallierte externe Decoder automatisch (harletty, omniphony/orender, truehdd oder eigener Pfad — kein Linking) und passt Upmixer & Raumlautsprecher dynamisch an.',
        badges: ['harletty · orender · truehdd', 'Auto-Erkennung + Pfad-Option', 'Dynamische Bed-Anpassung'],
      },
      'mkv-movie-pipeline': {
        category: 'MKV-zu-MKV Kino',
        title: 'MKV-zu-MKV Film-Extraktions- & Remux-Pipelines',
        description: 'Automatische MKVToolNix-Erkennung (mkvextract / mkvmerge) auf Linux und Windows mit nahtlosem ffmpeg-Fallback — extrahiert, verräumlicht und remuxt Filmton sauber zurück nach .mkv.',
        badges: ['MKVToolNix Auto-Erkennung', 'Nahtloser ffmpeg-Fallback', 'Verlustfreier Video-Remux'],
      },
    },
    masteringCards: {
      'unmask-eq': {
        category: 'Spektrale Balance',
        title: 'Unmask EQ',
        description: 'Dynamische Entmaskierung mit Recover/Tame (0..200 %), Bias/Brighten, Bandpass-/Sperrfilter-Griffen, Sidechain, lautheitsgleichem Bypass und Delta-Abhörfunktion.',
        badges: ['Recover / Tame 0..200%', 'Bandpass & Sperrfilter', '64-Pkt-Kurve · Sidechain & Delta'],
      },
      'detail-contrast': {
        category: 'Mikrodynamik',
        title: 'Detail & Contrast',
        description: 'Drei Detail-Engines (Presence, Warm analytic, Linear-phase), 9-Band-Bias-Kurve (8 Presets), AGC, -3 dBFS Soft-Knee, M/S-Trims und 16-Kanal-FX-Maske.',
        badges: ['3 Detail-Engines', '9-Band-Kurve (8 Presets)', 'AGC · M/S · 16-Kan. FX-Maske'],
      },
      'tp-limiter': {
        category: 'True-Peak-Schutz',
        title: '8-Stil True-Peak-Limiter & Shaped Dither',
        description: '8 Charakterstile (Transparent..Safe), Lookahead 0,1..20 ms, Off..32x Oversampling, Steering- & Ducking-Meter, Codec-Clip-Prognose und ISO-226-Dither.',
        badges: ['8 Limiter-Stile', 'Off..32x Oversampling', 'Steering & Ducking', 'ISO 226 Dither'],
      },
      'loudness-meter': {
        category: 'Lautheit & 90%-Schutz',
        title: 'BS.1770-5 Normalisierung & Aktiver 90%-Peak-Wandlerschutz',
        description: 'BS.1770-5 Normalisierung (-14 / -23 / -24 LUFS) plus Aktiver 90%-Peak-Wandlerschutz (32 Ω Dynamik, 32 Ω Planar, 5"-Monitor + eigene Werte): stereogekoppelte Hüllkurve bleibt unter Schwelle transparent und hält Hub/Hitze unter 90 %.',
        badges: ['BS.1770-5 (-14 / -23 / -24 LUFS)', 'Aktiver 90%-Peak-Schutz', '32 Ω / Planar / 5"-Monitor', 'Stereogekoppelt'],
      },
    },
    wipCards: {
      'wip-personal-scans': {
        category: 'WIP · Personalisierung',
        title: 'Persönliche Kopf- & Ohrscans (WIP / Labs)',
        description: 'Experimentelle Kopf- und Ohrmuschel-Scan-Workflows (abras-scan, ID-1-/AprilTag-Skalierung) bleiben in den Labs, während die stabile App auf die Populations-Donor-Auswahl setzt.',
        badges: ['WIP / Labs-Track', 'abras-scan', 'Metrische Anker'],
      },
      'wip-photogrammetry': {
        category: 'WIP · Aufnahme',
        title: 'Multi-View-Photogrammetrie-Aufnahme (WIP / Labs)',
        description: 'Experimentelle Smartphone- und Mehrkamera-Ringaufnahmeprotokolle mit Belichtungsnormierung — rein lokal auf dem Desktop ohne Cloud-Upload.',
        badges: ['WIP / Labs-Track', 'Smartphone / Multi-View', 'Geführter Ring-Scan'],
      },
      'wip-mesh-solver': {
        category: 'WIP · Akustik-Solver',
        title: '3D-Kopf-/Ohrmuschel-Mesh & Akustik-Solver (WIP / Labs)',
        description: 'Experimentelle wasserdichte 3D-Oberflächenrekonstruktion und akustische Grenzflächen-Simulation für künftige benutzerdefinierte .sofa-Profile.',
        badges: ['WIP / Labs-Track', 'Kopf-/Pinna-Mesh', 'Künftiges .sofa'],
      },
      'wip-experimental-labs': {
        category: 'Labs · Ctrl+9 & Quellcode',
        title: 'Experimentelle Labs (Ctrl+9) — Ozaki-2-Präzision & optionaler Source-Build',
        description: 'Versteckte Labs-Schublade per Ctrl+9 für Ozaki-2-Präzisionsexperimente sowie optionale Entwicklerhinweise zum Kompilieren der Open-Source-Client-Shells.',
        badges: ['Ctrl+9 Labs', 'Ozaki-2-Präzision', 'Optionaler Source-Build'],
      },
    },
    backends: {
      'linux-pipewire': {
        summary: 'Primäres Linux-Echtzeit-Backend mit virtuellem Mehrkanal-Sink, SCHED_FIFO-Priorität, gesperrtem Speicher und klickfreiem A/B.',
        features: [
          'RT_PROCESS-Scheduling unter SCHED_FIFO mit gesperrten Puffern',
          'Null-Allokations-Callback und lock-free Metering-Ringe',
          'Systemweites Mehrkanal-Monitoring über lokale Unix-Sockets',
        ],
      },
      'linux-jack': {
        summary: 'Direkte JACK-Registrierung für 1..64 räumliche Eingangsports und kalibrierten Stereo-Binauralausgang.',
        features: [
          '1..64 diskrete Eingangsports direkt auf aktive virtuelle Lautsprecher',
          'Lock-free Callback mit fester Quantisierung am JACK-Studio-Clock',
          'Sample-genaue Port-Latenztelemetrie (gui.jack_query_status)',
        ],
      },
      'linux-alsa': {
        summary: 'Direkte Hardware-PCM-Ausgabe über hw:, plughw: und default mit deterministischer 5-Format-Hardwareleiter.',
        features: [
          'Direkte Geräteaufzählung (gui.alsa_list_devices)',
          'Deterministische 5-Format-PCM-Aushandlung ohne Zwang-Resampling',
          'Exakte Hardware-Ringlatenz direkt in Samples / PDC eingespeist',
        ],
      },
      'win-wasapi': {
        summary: 'Event-gesteuertes Windows-Audio für Shared-Loopback (mit Rückkopplungsschutz) und Exclusive-DAC-Ausgabe unter MMCSS Pro Audio.',
        features: [
          'Shared-Loopback-Erfassung mit Prozessausschluss gegen Schleifen',
          'Exclusive-Ausgabe (--mode exclusive) für bittransparente Wandler',
          'Besitzergebundene Windows Named Pipes ohne Fernzugriff',
        ],
      },
      'win-asio': {
        summary: 'Clean-Room-ASIO-Host für Studiointerfaces plus mehrkanaliges „ABRAS Virtual ASIO“-Gerät für ASIO-DAWs.',
        features: [
          'Listet ASIO-Treiber, Puffergrößen und native Kontrollfelder auf',
          '„ABRAS Virtual ASIO“ routet Mehrkanal-Busse direkt aus der DAW',
          'Exakte Treiberlatenz fließt direkt in asio_driver_samples & PDC ein',
        ],
      },
    },
    pluginTabs: {
      easy: { label: 'Easy', summary: 'Geführter 2-Schritt-Assistent mit Populations-Donor-Auswahl, Raum-Pairing und Sofortsynthese.' },
      room: { label: 'Raum & Boxen', summary: '11 detaillierte Norm-Räume (BS.1116 RFZ + Racks, SMPTE-Baffle/Riser, 6 Konzertsäle, Opt-Out-Sphäre) + 3 Venues, 3D-Import, DIY-Gehäuse & 44-Kan.-BRIRs.' },
      head: { label: 'Donor & HpTF EQ', summary: 'Populations-Donoren (#1 PP91–#5 PP62, 139-Avg, .sofa), vereinter DIY-Target- (10 Oktavtrims) & Parametrischer Band-Editor sowie Final-IR-HF-Bypass (4–20 kHz, 9,1 kHz).' },
      upmix: { label: 'Upmix (N → M)', summary: '68 Formate (1..64 Kan.) mit Fold-Down Lock, auto-erkannten Decodern (harletty/orender/truehdd), 3-Band-LFE & Zonen-Solo.' },
      master: { label: 'Mastering', summary: 'Unmask EQ, Detail & Contrast, 8-Stil-True-Peak-Limiter & Aktiver 90%-Peak-Wandlerschutz.' },
      monitor: { label: 'Monitor / ABX / PDC', summary: 'Wet/Dry-A/B, Salt-Committed-ABX, Backend-Inspektor & Live-Samples / PDC-HUD.' },
    },
    pdcStages: {
      spatial: { stage: 'Spatial-Raum & Binaural', note: 'Aktive Raumsynthese und Kopfprofil-Rahmenfenster' },
      upmix: { stage: 'Universal-Upmix (N → M)', note: 'Phasenkohärente Mehrkanalanalyse & Fold-Down Lock' },
      hptf: { stage: 'Room Correction & HpTF EQ', note: 'Linearphasiges Room-Correction-, HpTF- & Fit-to-Target-Filter' },
      unmask: { stage: 'Unmask-EQ-Stufe', note: 'Analysefenster für dynamische Entmaskierung' },
      enhance: { stage: 'Detail & Contrast', note: 'Linearphasiger 9-Band-Mikrodynamik-Rahmen' },
      limiter: { stage: 'True-Peak-Limiter (Lookahead)', note: '5,0 ms Lookahead + Oversampling nach BS.1770-5' },
      preroll: { stage: 'Lokaler Relay-Vorlauf', note: 'Lock-free ABR1-IPC-Jitterpuffer' },
      asio: { stage: 'ASIO-Treiber-Offset (opt.)', note: 'Gemeldeter Hardware-/Virtual-ASIO-Roundtrip' },
    },
    refCards: {
      'ref-cli': {
        title: 'CLI-Steuerung & Offline-Batch-Renderer',
        summary: 'Skriptbare CLI mit JSON-Lines-Ausgabe und Exit-Codes (0..7) für Live-Steuerung, Offline-f32/f64 + CUDA-Render, MKV-zu-MKV und auto-erkannte Decoder.',
        notes: [
          'Socket-Reihenfolge: --socket → $ABRAS_DAEMON_SOCKET → Runtime-Ordner',
          'Erkennt mkvextract/mkvmerge (ffmpeg-Fallback) & harletty/orender/truehdd automatisch',
        ],
      },
      'ref-ipc': {
        title: 'Worker JSON-RPC & ABR1-PCM',
        summary: 'Rein lokale Unix-Sockets und Windows Named Pipes für Control v1/v2, gemultiplextes ABS1-RPC und binäres ABR1-PCM.',
        notes: [
          '28 typisierte gui.* / cli.invoke-Aufrufe + 6 Event-Streams über ABS1',
          'Keine Netzwerk-Listener — strikt lokales IPC',
        ],
      },
      'ref-mcp': {
        title: 'JSON-RPC-2.0 MCP-Server (abras-mcp)',
        summary: 'Lokaler Stdio-MCP-Server (2025-11-25) mit 6 schreibgeschützten Standard-Tools und 17 geschützten Schreib-Tools.',
        notes: [
          '6 Diagnose- und Planungs-Tools sofort aktiv',
          '17 Schreib-Tools erfordern --enable-writes und Service-Freigabe',
        ],
      },
    },
    installTabs: {
      'linux-releases': {
        label: 'Linux Vorkompiliert',
        badge: 'LINUX x86-64-v2 / v3 / v4 · FMA & NO-FMA',
        title: 'Linux — Vorkompilierte AppImage, Engine Worker & VST3/CLAP',
        summary: 'Laden Sie fertige Linux-Pakete direkt von GitHub Releases — ohne Kompilieren. Open GUI AppImage + VST3/CLAP sowie passendes abras-worker-Archiv für x86-64-v2, v3 oder v4 als FMA oder No-FMA.',
        steps: [
          'Null Kompilieren: Vorkompilierte ABRAS.AppImage, VST3/CLAP-Plugins und Engine Worker erscheinen auf GitHub Releases.',
          'Wählen Sie x86-64-v2, x86-64-v3 (AVX2/FMA3) oder x86-64-v4 (AVX-512) als Fast-Math (FMA) oder No-FMA.',
          'Live-Monitoring verbindet sich automatisch mit PipeWire RT, JACK RT oder Direct ALSA.',
        ],
        note: 'Verwenden Sie für Open GUI und abras-worker denselben CPU-Tier und FMA/No-FMA-Typ. Optionale Source-Build-Hinweise finden Sie unter WIP & Labs.',
      },
      'windows-releases': {
        label: 'Windows Vorkompiliert',
        badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA & NO-FMA',
        title: 'Windows x64 — Vorkompilierte Open GUI, Engine Worker & VST3/CLAP',
        summary: 'Laden Sie fertige Windows-.zip-Bundles direkt von GitHub Releases ohne Toolchain: entpacken Sie Open GUI/CLI/MCP + VST3/CLAP-DLLs + abras-worker.exe für Ihren CPU-Tier (FMA oder No-FMA).',
        steps: [
          'Fertige .zip-Archive enthalten bin\\abras-gui.exe, bin\\abras.exe, bin\\abras-mcp.exe, VST3/CLAP-DLLs und libexec\\abras\\abras-worker.exe.',
          'Verfügbar in x86-64-v2, v3 und v4 jeweils als Fast-Math (FMA) Standard und No-FMA Purist.',
          'Live-Audio über WASAPI Shared/Exclusive oder ASIO / „ABRAS Virtual ASIO“ über lokale Named Pipes.',
        ],
        note: 'Portable Setups können direkt aus dem Easy Mode 14-Kan. HeSuVi WAV + Equalizer APO config.txt exportieren.',
      },
      'cpu-tiers-fma': {
        label: 'CPU-Tiers & FMA / No-FMA',
        badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
        title: 'CPU-Mikroarchitektur-Tiers & Fast-Math (FMA) vs. No-FMA Matrix',
        summary: 'Jedes GitHub-Release veröffentlicht sowohl Engine Worker (abras-worker) als auch Open GUI + DAW-Plugins in drei x86-64-Tiers und zwei Gleitkomma-Varianten.',
        steps: [
          'Die meisten PCs ab 2015 unterstützen x86-64-v3; ältere CPUs nutzen v2, AVX-512-Workstations v4.',
          'Fast-Math (FMA) liefert höchste Leistung im Alltag; No-FMA verzichtet auf FMA-Kontraktion für strikte IEEE-754-Parität.',
          'Open GUI und Engine Worker erscheinen immer paarweise für jeden Tier + FMA/No-FMA auf GitHub Releases.',
        ],
        note: 'Im Offline-Batch-Renderer lässt sich f32 (Standard, 2× schneller) vs. f64 unabhängig vom Release-Build umschalten.',
      },
      'object-mkv-setup': {
        label: 'Objektdecoder & MKV',
        badge: 'AUTO-ERKANNTE EXTERNE TOOLS · KEIN LINKING',
        title: 'Optionale Begleittools — Objektdecoder & MKVToolNix',
        summary: 'Installieren Sie Standard-Objektdecoder und MKVToolNix einmalig — ABRAS erkennt sie unter Linux und Windows automatisch (mit ffmpeg-Fallback und Pfad-Option) ganz ohne In-Process-Linking.',
        steps: [
          'Objektdecoder-Bridge erkennt harletty, omniphony/orender und truehdd automatisch und passt Upmixer & Raumlautsprecher an.',
          'MKV-zu-MKV-Pipelines erkennen mkvextract/mkvmerge automatisch und weichen nahtlos auf ffmpeg aus.',
          'Alle Begleittools laufen strikt als getrennte OS-Prozesse über Pipes ohne Fremdbibliotheken in ABRAS.',
        ],
        note: 'Beide sind optional — Stereo, Surround, Ambisonics, WAV/FLAC/MKA und RT-Monitoring funktionieren sofort ohne sie.',
      },
    },
  },

  es: {
    rooms: {
      anechoic: { name: 'Anecoica (Anechoic)', note: 'Campo libre sin paredes ni reflexiones.' },
      'control-room': { name: 'Sala de Control', note: 'Sala de referencia ITU-R BS.1116 con racks outboard despejados de línea visual y nube RFZ.' },
      'studio-live': { name: 'Sala Viva de Estudio', note: 'Sala de grabación con reflexiones tempranas controladas.' },
      'theater-stage': { name: 'Escenario de Teatro', note: 'Sala teatral de mezcla con bafle de pantalla SMPTE, gradas escalonadas y diálogo nítido.' },
      'lecture-theatre': { name: 'Auditorio / Aula', note: 'Sala de conferencias con gradas escalonadas y difusión equilibrada.' },
      cinema: { name: 'Cine (Cinema)', note: 'Sala SMPTE ST 202 con bafle de pantalla perforada, gradas de butacas y cerchas superiores.' },
      wigmore: { name: 'Wigmore Hall', note: 'Sala de cámara con localización precisa y calidez.' },
      stadtcasino: { name: 'Stadtcasino Basel', note: 'Sala de conciertos clásica con gran envolvimiento.' },
      'boston-symphony': { name: 'Boston Symphony Hall', note: 'Sala sinfónica rectangular de cola homogénea.' },
      carnegie: { name: 'Carnegie Hall', note: 'Gran sala de conciertos de escena ancha y graves cálidos.' },
      concertgebouw: { name: 'Concertgebouw', note: 'Amplia sala sinfónica con reverberación profunda.' },
      musikverein: { name: 'Musikverein', note: 'Sala Dorada de Viena — proporciones esbeltas y fuertes reflejos laterales.' },
    },
    presets: {
      '2.0': { fullName: '2.0 Estéreo', layerSummary: '2 Base (±30°)', routingNote: 'Triángulo estéreo clásico de monitorización de referencia.' },
      '5.1': { fullName: '5.1 Surround (BS.775)', layerSummary: '5 Base · 1 LFE', routingNote: 'Estándar 5.1 de cine y difusión con canal LFE dedicado.' },
      '7.1.4': { fullName: '7.1.4 Estudio Inmersivo', layerSummary: '7 Base · 4 Altura · 1 LFE', routingNote: 'Referencia inmersiva de estudio con Exact Fold-Down Lock.' },
      '9.1.6': { fullName: '9.1.6 Cúpula Insignia', layerSummary: '9 Base · 6 Altura · 1 LFE', routingNote: 'Escena frontal ancha (Lw/Rw) y 6 canales superiores.' },
      '22.2': { fullName: '22.2 Broadcast 3 Capas', layerSummary: '10 Base · 9 Altura · 3 Inferior · 2 LFE', routingNote: 'Cúpula completa de tres niveles BS.2051 Sistema H.' },
      '7oa': { buttonLabel: '7OA Ambisonics', fullName: 'Bus Espacial 7OA AmbiX', layerSummary: '64 Armónicos Esféricos (Orden 7)', routingNote: 'Campo sonoro completo de 64 canales con rotación 6-DoF continua.' },
    },
    categories: {
      all: 'Todos',
      planar: 'Planar',
      height: 'Base + Altura',
      'three-layer': '3 Capas / 22.2',
      ambisonics: 'UHJ y HOA',
      custom: 'DIY Propio',
    },
    zones: {
      Bed: 'Base',
      Height: 'Altura',
      Bottom: 'Inferior',
      LFE: 'LFE',
      Center: 'Centro',
      Ambient: 'Ambiente',
    },
    screenshots: {
      'sound-donor-room': {
        tabLabel: 'Sonido, Donante y Sala 3D',
        badge: 'ESPACIO EN VIVO · SELECTOR DE DONANTES Y SALAS SEGÚN NORMA',
        title: 'Selector de Donantes, 11 Salas Arquitectónicas y Colocación 3D Según Norma',
        caption:
          'Elige cabezas humanas medidas #1 PP91–#5 PP62 para localización 3D o SOTA-Human-139-Avg para referencia estéreo neutra (o importa .sofa), alterna entre 11 salas arquitectónicamente enriquecidas (racks + nube RFZ BS.1116, bafle/gradas SMPTE y 6 salas de concierto) con opción de esfera estática.',
        alt: 'Estudio ABRAS mostrando Selector de Donantes, 11 salas arquitectónicas y visor 3D con colocación según norma',
        highlights: [
          'Selector de Donantes (#1 PP91–#5 PP62, SOTA-Human-139-Avg) + importación directa de .sofa',
          '11 salas enriquecidas: racks + nube RFZ BS.1116, bafle/gradas SMPTE y 6 salas (Musikverein, Boston, Concertgebouw, Wigmore, Carnegie, Basel Stadtcasino)',
          'Coordenadas exactas y rejilla dinámica FDTD (preview/standard/production/ultra) con cambio opcional a esfera estática',
        ],
      },
      'room-hptf-eq': {
        tabLabel: 'EQ de Sala y HpTF',
        badge: 'EQ DE CALIBRACIÓN · EDITOR DIY TARGET/PARAMÉTRICO · BYPASS HF IR',
        title: 'Room Correction, HpTF, Editor Unificado DIY Target/Paramétrico y Bypass HF del IR Final',
        caption:
          'Visualiza curvas difusas reales en la gráfica OLED 2×, ajusta en el Editor Unificado DIY Target y Paramétrico (10 bandas de octava + bandas paramétricas libres, junto con Flat, Spatial Diffuse, Harman o CSV propio) y configura el Bypass de Altas Frecuencias del IR Final (4–20 kHz, 9,1 kHz por defecto con transición suave raised-cosine que evita picos agudos de acoplador/canal).',
        alt: 'Pestaña Room Correction y HpTF EQ de ABRAS con gráfica OLED 2x, Editor Unificado DIY Target/Paramétrico y Bypass HF del IR Final',
        highlights: [
          'Editor Unificado DIY Target y Paramétrico: 10 ajustes de octava + bandas paramétricas junto a Flat, Spatial Diffuse, Harman y CSV propio',
          'Bypass de Altas Frecuencias del IR Final configurable (4–20 kHz, 9,1 kHz raised-cosine suave contra picos agudos)',
          'Room Correction + HpTF sobre gráfica OLED 2× con curvas difusas reales de donantes (cero objetivos restringidos)',
        ],
      },
      'offline-decoders-mkv': {
        tabLabel: 'Offline, Decodificadores y MKV',
        badge: 'PIPELINE POR LOTES · f32 / f64, CUDA Y MKV-A-MKV',
        title: 'Render Offline por Lotes, Decodificadores de Objetos y Flujos MKV-a-MKV',
        caption:
          'Procesa lotes offline con precisión seleccionable (f32 por defecto — 2× velocidad y mitad de RAM/VRAM frente a f64 purista) y aceleración CUDA GPU, autodescubrimiento de decodificadores externos (harletty, omniphony/orender, truehdd) y remux limpio MKV-a-MKV.',
        alt: 'Render Offline ABRAS con selector f32/f64, CUDA GPU, decodificadores autodescubiertos y flujo MKV-a-MKV',
        highlights: [
          'Precisión del motor: f32 por defecto (2× más rápido y ligero) frente a f64 purista + aceleración CUDA GPU',
          'Autodescubre harletty, omniphony/orender y truehdd (cero enlace) y actualiza Upmixer y altavoces en vivo',
          'Autodescubre MKVToolNix (mkvextract/mkvmerge) en Linux y Windows con respaldo fluido de ffmpeg',
        ],
      },
      'mastering-rack': {
        tabLabel: 'Masterización y Protección',
        badge: 'RACK 3 ETAPAS · BS.1770-5 Y PROTECCIÓN ACTIVA <90% DE PICO',
        title: 'Rack de Masterización de 3 Etapas, BS.1770-5 y Protección Activa <90% de Pico',
        caption:
          'Combina Unmask EQ, Detail & Contrast y el Limitador True-Peak de 8 estilos con BS.1770-5 y Protección Activa de Transductores <90% de Pico vinculada en estéreo, que evita excursión y estrés térmico permaneciendo transparente bajo el umbral.',
        alt: 'Rack de masterización ABRAS con Unmask EQ, Detail & Contrast, Limitador de 8 estilos, BS.1770-5 y Protección <90% de Pico',
        highlights: [
          'Unmask EQ, Detail & Contrast (3 motores, curva de 9 bandas) y Limitador True-Peak de 8 estilos (Off..32x OS)',
          'Protección Activa <90% de Pico (32 Ω Dinámico, 32 Ω Planar, Monitor 5" + impedancia/sensibilidad propia)',
          'Envolvente protectora estéreo transparente bajo umbral — nunca alcanza el 90 % de carga pico',
        ],
      },
    },
    guideTiers: {
      '1': {
        tabLabel: 'Nivel 1 — Modo Fácil',
        tabSub: 'Calidad de referencia sin configuración en 60 segundos',
        eyebrow: 'NIVEL 01 · REFERENCIA INSTANTÁNEA',
        title: 'Configuración en 60 segundos — Síntesis Acústica Automática',
        lead: 'Abre la pestaña Easy en abras-gui o en el plugin DAW. Elige auriculares o monitores, un Donante poblacional y una sala según norma: ABRAS activa síntesis máxima, EQ Room/HpTF Fit-to-Target y audición A/B igualada en sonoridad.',
        audience: 'Oyentes, ingenieros de mezcla y productores que buscan traslación inmediata.',
        steps: [
          { title: 'Elige tu equipo y sala según norma', detail: 'Selecciona auriculares o monitores estéreo y elige entre 11 salas con colocación 3D estándar (ITU-R BS.775/BS.2051/BS.1116, SMPTE ST 202, salas de concierto) con opción a esfera estática, 3 recintos o anecoico.', tag: 'ASISTENTE DE SALA' },
          { title: 'Selector de Donantes e importación .sofa', detail: 'Elige cabezas medidas #1 PP91–#5 PP62 para localización 3D, SOTA-Human-139-Avg para referencia estéreo ultraneutra o importa archivos .sofa.', tag: 'DONANTES' },
          { title: 'Editor Unificado DIY Target/Paramétrico y Bypass HF del IR Final', detail: 'Aplica Room Correction y HpTF, ajusta Flat/Spatial Diffuse/Harman/CSV, edita 10 octavas DIY + bandas paramétricas en la gráfica OLED 2× y fija el Bypass HF del IR Final (4–20 kHz, 9,1 kHz por defecto raised-cosine).', tag: 'EQ DIY + BYPASS HF' },
          { title: 'A/B igualado, protección <90% y exportación', detail: 'Alterna sin clics entre Wet (A) y Dry (B) igualado en retardo y LUFS, activa protección de transductores <90% de pico si lo deseas y exporta HeSuVi + Equalizer APO.', tag: 'A/B + EXPORT' },
        ],
        highlights: [
          { label: 'Puesta a punto', value: '< 60 seg' },
          { label: 'Salas estándar', value: '11 + 3 recintos' },
          { label: 'Donantes', value: 'PP91–PP62 + 139-Avg' },
          { label: 'Exportación', value: 'HeSuVi + Eq APO' },
        ],
        checklistTitle: 'Qué configura automáticamente el Modo Fácil',
        checklist: [
          'Colocación 3D según norma con rejilla dinámica (opción de cambio a esfera estática)',
          'Selector de Donantes (#1 PP91–#5 PP62 o SOTA-Human-139-Avg) + importación .sofa',
          'Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, CSV propio) y Editor Paramétrico',
          'Comparación Wet/Dry igualada, Protección Activa <90% de Pico y prueba doble ciego ABX',
        ],
        jumpLabel: 'Ver capturas en vivo',
      },
      '2': {
        tabLabel: 'Nivel 2 — Estudio Avanzado',
        tabSub: 'Salas 3D según norma, upmixer 68 formatos, offline f32/f64, MKV y master',
        eyebrow: 'NIVEL 02 · ESPACIO COMPLETO DE ESTUDIO',
        title: 'Salas 3D, Upmixing de 68 Formatos, Decodificadores, MKV Offline y Masterización',
        lead: 'Accede a todas las pestañas para colocación por norma, geometría 3D propia, decodificadores de objetos autodescubiertos, flujos offline f32/f64 + CUDA y MKV-a-MKV, masterización de 3 etapas con protección <90% y ABX doble ciego.',
        audience: 'Ingenieros inmersivos, estudios de masterización, acústicos y cine en casa.',
        steps: [
          { title: 'Colocación según norma (opt-out) y 3D propio', detail: 'Las 11 salas usan coordenadas físicas estándar y rejilla dinámica (desactivable a esfera estática). Importa .obj/.ply/.stl/.gltf/.glb/--room-json y cajas DIY [A × P × Al].', tag: 'VISOR 3D' },
          { title: 'Upmixer 68 formatos y decodificadores de objetos', detail: 'Convierte 1..64 can. con Exact Fold-Down Lock; autodescubre harletty, omniphony/orender y truehdd (cero enlace) reconfigurando Upmixer y altavoces en vivo.', tag: 'N → M + DECODERS' },
          { title: 'Rack de 3 etapas, EQ y Protección <90% de Pico', detail: 'Room/HpTF Fit-to-Target EQ + Unmask EQ, Detail & Contrast, Limitador 8 estilos (BS.1770-5) y Protección Activa <90% (32 Ω Dinámico/Planar, Monitor 5" + personalizado).', tag: '3 ETAPAS + 90%' },
          { title: 'Lotes Offline (f32 / f64 + CUDA), MKV-a-MKV y ABX', detail: 'Elige precisión f32 (2× velocidad/RAM) o f64 + CUDA GPU; MKVToolNix + respaldo ffmpeg remuxan películas MKV-a-MKV; ABX con sal verifica decisiones.', tag: 'OFFLINE + MKV' },
        ],
        highlights: [
          { label: 'Matriz Espacial', value: '68 Formatos · 1..64 can.' },
          { label: 'Precisión Offline', value: 'f32 (2×) / f64 + CUDA' },
          { label: 'Protección Driver', value: 'Activa <90% Pico' },
          { label: 'Pipeline Cine', value: 'MKVToolNix + ffmpeg' },
        ],
        checklistTitle: 'Instrumentos avanzados incluidos',
        checklist: [
          '7 cámaras 3D: General, Superior, Frontal, Trasera, Izquierda, Derecha y POV oyente',
          'Colocación física estándar por defecto + cambio en un clic a esfera estática',
          'Autodescubrimiento de harletty, omniphony/orender y truehdd sin bibliotecas de terceros en proceso',
          'Cancelación XTC estéreo, BRIR WAV de 44 canales y prueba doble ciego ABX',
        ],
        jumpLabel: 'Abrir Explorador 68 Formatos',
      },
      '3': {
        tabLabel: 'Nivel 3 — Backends RT, DAW y Automatización',
        tabSub: 'E/S RT Linux/Windows, HUD VST3/CLAP PDC, CLI y MCP',
        eyebrow: 'NIVEL 03 · INFRAESTRUCTURA RT Y AUTOMATIZACIÓN',
        title: 'Backends RT Nativos, Plugins VST3/CLAP y Automatización Local',
        lead: 'Integra compilaciones precompiladas en estaciones Linux y Windows, incrusta el editor de 6 pestañas en tu DAW vía VST3/CLAP sin asignaciones y automatiza tareas en vivo u offline mediante CLI, ABS1 o MCP.',
        audience: 'Estudios DAW, sistemas pro-audio Linux/Windows y automatización local.',
        steps: [
          { title: 'Backends RT Nativos en Linux', detail: 'PipeWire RT (SCHED_FIFO y memoria fijada), JACK RT (1..64 puertos) y Direct ALSA con negociación hardware de 5 formatos.', tag: 'LINUX RT' },
          { title: 'Backends RT Nativos en Windows', detail: 'WASAPI Shared (loopback sin retroalimentación), WASAPI Exclusive y ASIO Host limpio + «ABRAS Virtual ASIO».', tag: 'WINDOWS RT' },
          { title: 'Plugins VST3 y CLAP de Código Abierto', detail: 'Editor de 6 pestañas (IPlugView / clap_plugin_gui) sobre IPC local con hilo RT 100 % libre de asignaciones y Samples PDC exactos.', tag: 'VST3 Y CLAP' },
          { title: 'CLI, IPC ABS1/ABR1 y Servidor MCP', detail: 'Control y lotes offline f32/f64 + MKV vía abras (JSON-lines), PCM binario ABR1 y servidor MCP stdio (6 lectura por defecto, 17 escritura protegidas).', tag: 'CLI · IPC · MCP' },
        ],
        highlights: [
          { label: 'Linux', value: 'PipeWire · JACK · ALSA' },
          { label: 'Windows', value: 'WASAPI · ASIO Virtual' },
          { label: 'Hilo Audio DAW', value: '0-Alloc · Sin bloqueos' },
          { label: 'Automatización', value: 'CLI · ABS1 · 23 MCP' },
        ],
        checklistTitle: 'Garantías de tiempo real y límite local',
        checklist: [
          'Telemetría exacta de muestras por etapa alimentando la compensación PDC del DAW',
          'Notificaciones automáticas de reinicio de latencia al host cuando cambia la cadena',
          'Cero puertos de red: únicamente sockets Unix o tuberías nombradas exclusivas en Windows',
          'MCP en solo lectura por defecto con doble compuerta de autorización para escritura',
        ],
        jumpLabel: 'Ver PDC y Backends',
      },
    },
    spatialCards: {
      'virtual-rooms': {
        category: 'Salas Según Norma',
        title: '11 Salas Arquitectónicas Enriquecidas y Colocación Estándar (Opt-Out)',
        description: 'Coordenadas exactas y rejilla dinámica FDTD (preview/standard/production/ultra) con arquitectura fiel en las 11 salas: ControlRoom BS.1116 con racks despejados y nube RFZ, bafle/gradas SMPTE y 6 salas de concierto distintas (Musikverein, Boston Symphony Hall, Concertgebouw, Wigmore Hall, Carnegie Hall, Basel Stadtcasino) — con cambio opcional a esfera estática.',
        badges: ['BS.1116 RFZ + Bafle/Gradas SMPTE', '6 Salas de Concierto', 'Rejilla FDTD + Opt-Out'],
      },
      'mesh-import': {
        category: 'Escenas 3D',
        title: 'Geometría 3D Personalizada y Visor Limpio',
        description: 'Importa paredes reales, escritorios y obstáculos desde .obj, .ply, .stl, .gltf/.glb o --room-json y recórrelos con 7 cámaras.',
        badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7 Cámaras'],
      },
      'diy-cabinets': {
        category: 'Cajas Acústicas',
        title: 'Altavoces DIY Físicos y Escenificación Activa',
        description: 'Coloca monitores en coordenadas (x, y, z) exactas con ángulos de puntería y dimensiones [A × P × Al] en soporte libre, pared o mesa.',
        badges: ['Cajas [A × P × Al]', 'FreeStanding / FlushWall / DeskStand', 'Sondeo Dinámico'],
      },
      'donor-brir-xtc': {
        category: 'Donantes, BRIR y XTC',
        title: 'Selector de Donantes, BRIR Medidos, XTC y Tracking 6-DoF',
        description: 'Elige #1 PP91–#5 PP62 para localización 3D, SOTA-Human-139-Avg para estéreo neutro o importa .sofa, reproduce BRIR WAV de 44 can. y HeSuVi, XTC estéreo y tracking 6-DoF.',
        badges: ['#1 PP91–#5 PP62 y 139-Avg', 'Importar .sofa y BRIR 44 can.', 'XTC Estéreo y 6-DoF'],
      },
      'room-hptf-eq': {
        category: 'EQ de Calibración',
        title: 'Editor Unificado DIY Target y Paramétrico + Bypass HF del IR Final',
        description: 'Combina Room Correction, HpTF, Fit-to-Target (Flat, Spatial Diffuse, Harman, CSV propio), el Editor Unificado DIY Target y Paramétrico (10 bandas de octava + bandas paramétricas sobre la gráfica OLED 2×) y el Bypass de Altas Frecuencias del IR Final configurable (4–20 kHz, 9,1 kHz por defecto raised-cosine que evita picos agudos).',
        badges: ['DIY 10 Bandas + Paramétrico', 'Bypass HF IR (4–20 / 9,1 kHz)', 'OLED 2× · Sin Objetivos Restringidos'],
      },
      'offline-batch-precision': {
        category: 'Motor Offline',
        title: 'Render Offline por Lotes — Precisión f32 / f64 y CUDA GPU',
        description: 'Renderizado offline rápido con precisión seleccionable: f32 por defecto (2× velocidad y mitad de RAM/VRAM) frente a f64 para puristas matemáticos, más aceleración CUDA GPU.',
        badges: ['f32 por defecto (2× rápido)', 'f64 Purista', 'Aceleración CUDA GPU'],
      },
      'object-decoders-bridge': {
        category: 'Puente Decodificadores',
        title: 'Puente Autodescubierto de Decodificadores de Objetos',
        description: 'Descubre automáticamente decodificadores externos instalados (harletty, omniphony/orender, truehdd o ruta en Ajustes — cero enlace) y actualiza Upmixer y altavoces en vivo.',
        badges: ['harletty · orender · truehdd', 'Autodescubrimiento + Ajustes', 'Recableado Dinámico'],
      },
      'mkv-movie-pipeline': {
        category: 'Cine MKV-a-MKV',
        title: 'Pipelines de Extracción y Remux de Películas MKV-a-MKV',
        description: 'Descubre MKVToolNix (mkvextract / mkvmerge) en Linux y Windows con respaldo fluido de ffmpeg — extrae, espacializa y reempaqueta el audio limpiamente a .mkv.',
        badges: ['Autodescubrimiento MKVToolNix', 'Respaldo ffmpeg', 'Remux de Video sin Pérdida'],
      },
    },
    masteringCards: {
      'unmask-eq': {
        category: 'Balance Espectral',
        title: 'Unmask EQ',
        description: 'Desenmascaramiento dinámico con Recover/Tame (0..200 %), Bias/Brighten, asas pasa-banda y rechazo invertido, sidechain y audición Delta.',
        badges: ['Recover / Tame 0..200%', 'Pasa-banda y rechazo', 'Traza 64 pt · Sidechain y Delta'],
      },
      'detail-contrast': {
        category: 'Microdinámica',
        title: 'Detail & Contrast',
        description: 'Tres motores de detalle (Presence, Warm analytic, Linear-phase), curva Bias de 9 bandas (8 presets), AGC, saturación suave -3 dBFS y máscara 16 can.',
        badges: ['3 Motores', 'Curva 9 bandas (8 presets)', 'AGC · M/S · máscara 16 can.'],
      },
      'tp-limiter': {
        category: 'Protección True-Peak',
        title: 'Limitador True-Peak de 8 Estilos y Dither',
        description: '8 estilos (Transparent..Safe), Lookahead 0,1..20 ms, sobremuestreo Off..32x, medidores Steering/Ducking, predicción de códec y dither ISO 226.',
        badges: ['8 Estilos', 'Off..32x Sobremuestreo', 'Steering y Ducking', 'Dither ISO 226'],
      },
      'loudness-meter': {
        category: 'Sonoridad y Protección 90%',
        title: 'Normalización BS.1770-5 y Protección Activa <90% de Pico',
        description: 'Normalización BS.1770-5 (-14 / -23 / -24 LUFS) junto con Protección Activa de Transductores (32 Ω Dinámico, 32 Ω Planar, Monitor 5" + personalizado): envolvente estéreo transparente bajo umbral que mantiene excursión y calor bajo el 90 %.',
        badges: ['BS.1770-5 (-14 / -23 / -24 LUFS)', 'Protección Activa <90%', '32 Ω / Planar / Monitor 5"', 'Envolvente Estéreo'],
      },
    },
    wipCards: {
      'wip-personal-scans': {
        category: 'WIP · Personalización',
        title: 'Escaneos Personales de Cabeza y Oído (WIP / Labs)',
        description: 'Flujos experimentales de escaneo personal (abras-scan, escala ID-1 / AprilTag) mantenidos en Labs mientras la versión estable usa el Selector de Donantes evaluado.',
        badges: ['Línea WIP / Labs', 'abras-scan', 'Anclas Métricas'],
      },
      'wip-photogrammetry': {
        category: 'WIP · Captura',
        title: 'Captura Fotogramétrica Multivista (WIP / Labs)',
        description: 'Protocolos experimentales de captura en anillo con smartphone o multicámara, normalización de exposición y validación estrictamente local sin nube.',
        badges: ['Línea WIP / Labs', 'Smartphone / Multivista', 'Captura Guiada'],
      },
      'wip-mesh-solver': {
        category: 'WIP · Solucionador',
        title: 'Malla 3D de Cabeza/Pabellón y Solucionador Acústico (WIP / Labs)',
        description: 'Reconstrucción experimental de mallas 3D estancas y simulación acústica de contorno orientada a futuros perfiles .sofa personalizados.',
        badges: ['Línea WIP / Labs', 'Malla 3D Cabeza/Oído', 'Futuro .sofa'],
      },
      'wip-experimental-labs': {
        category: 'Labs · Ctrl+9 y Fuente',
        title: 'Experimental Labs (Ctrl+9) — Precisión Ozaki-2 y Compilación Opcional',
        description: 'Cajón oculto Labs con Ctrl+9 para experimentos de precisión extendida Ozaki-2, más notas opcionales para colaboradores que deseen compilar clientes públicos desde código fuente.',
        badges: ['Desbloqueo Ctrl+9', 'Precisión Ozaki-2', 'Compilación Opcional'],
      },
    },
    backends: {
      'linux-pipewire': {
        summary: 'Backend principal en Linux con sumidero virtual multicanal, prioridad SCHED_FIFO, memoria bloqueada y A/B sin cortes.',
        features: [
          'Planificación RT_PROCESS bajo SCHED_FIFO con búferes bloqueados',
          'Callback sin asignaciones y anillos lock-free de medición',
          'Monitorización multicanal del escritorio sobre sockets Unix locales',
        ],
      },
      'linux-jack': {
        summary: 'Registro directo de 1..64 puertos de entrada JACK y salida binaural calibrada para patchbays de estudio en Linux.',
        features: [
          '1..64 puertos discretos asignados a los altavoces virtuales activos',
          'Callback sin bloqueos sincronizado al reloj de transporte JACK',
          'Telemetría exacta de latencia por puerto (gui.jack_query_status)',
        ],
      },
      'linux-alsa': {
        summary: 'Salida PCM directa a hardware vía hw:, plughw: y default con escalera determinista de negociación de 5 formatos.',
        features: [
          'Enumeración directa de dispositivos (gui.alsa_list_devices)',
          'Negociación de 5 formatos sin remuestreo forzado del escritorio',
          'Retardo exacto de hardware reportado en Samples / PDC',
        ],
      },
      'win-wasapi': {
        summary: 'Audio orientado a eventos en Windows con Shared loopback (exclusión de proceso) y Exclusive DAC bajo MMCSS Pro Audio.',
        features: [
          'Captura Shared loopback sin bucles de realimentación',
          'Modo exclusivo (--mode exclusive) transparente al DAC',
          'Tuberías nombradas locales exclusivas del propietario',
        ],
      },
      'win-asio': {
        summary: 'Host ASIO limpio para interfaces de estudio más el bus multicanal virtual «ABRAS Virtual ASIO» para DAWs.',
        features: [
          'Enumera controladores ASIO, tamaños de búfer y paneles nativos',
          '«ABRAS Virtual ASIO» lleva buses multicanal directo desde tu DAW',
          'Latencia exacta del controlador integrada en asio_driver_samples y PDC',
        ],
      },
    },
    pluginTabs: {
      easy: { label: 'Easy', summary: 'Asistente de 2 pasos con Selector de Donantes, pareja auriculares/sala y síntesis instantánea.' },
      room: { label: 'Sala y Altavoces', summary: '11 salas enriquecidas (RFZ + racks BS.1116, bafle/gradas SMPTE, 6 salas de concierto, opción esfera) + 3 recintos, mallas 3D, cajas DIY y BRIR 44 can.' },
      head: { label: 'Donante y HpTF EQ', summary: 'Donantes (#1 PP91–#5 PP62, 139-Avg, .sofa), Editor Unificado DIY Target (10 octavas) y Paramétrico + Bypass HF del IR Final (4–20 kHz, 9,1 kHz).' },
      upmix: { label: 'Upmix (N → M)', summary: '68 formatos (1..64 can.), Fold-Down Lock, decodificadores autodescubiertos (harletty/orender/truehdd), LFE 3 bandas y zonas.' },
      master: { label: 'Masterización', summary: 'Unmask EQ, Detail & Contrast, limitador True-Peak de 8 estilos y Protección Activa <90% de Pico.' },
      monitor: { label: 'Monitor / ABX / PDC', summary: 'A/B igualado, ABX ciego con sal, inspector de backends y HUD en vivo de Samples / PDC.' },
    },
    pdcStages: {
      spatial: { stage: 'Sala Espacial y Binaural', note: 'Ventana activa de síntesis de sala y perfil de cabeza' },
      upmix: { stage: 'Upmix Universal (N → M)', note: 'Análisis multicanal coherente en fase y Fold-Down Lock' },
      hptf: { stage: 'Room Correction y HpTF EQ', note: 'Filtro de fase lineal para Room Correction, HpTF y Fit-to-Target' },
      unmask: { stage: 'Etapa Unmask EQ', note: 'Ventana de análisis de desenmascaramiento dinámico' },
      enhance: { stage: 'Etapa Detail & Contrast', note: 'Cuadro lineal de microdinámica en 9 bandas' },
      limiter: { stage: 'Limitador True-Peak (Lookahead)', note: '5,0 ms de anticipación + protección BS.1770-5' },
      preroll: { stage: 'Pre-Roll del Relay Local', note: 'Búfer lock-free de absorción de jitter ABR1 IPC' },
      asio: { stage: 'Compensación ASIO (Opcional)', note: 'Retardo ida/vuelta reportado por el driver ASIO' },
    },
    refCards: {
      'ref-cli': {
        title: 'Controlador CLI y Render Offline',
        summary: 'CLI local con salida JSON-lines y códigos tipados (0..7) para control en vivo, lotes offline f32/f64 + CUDA, flujos MKV-a-MKV y decodificadores autodescubiertos.',
        notes: [
          'Orden de socket: --socket → $ABRAS_DAEMON_SOCKET → directorio runtime',
          'Autodescubre mkvextract/mkvmerge (respaldo ffmpeg) y harletty/orender/truehdd',
        ],
      },
      'ref-ipc': {
        title: 'Worker JSON-RPC y PCM ABR1',
        summary: 'Sockets Unix locales y tuberías Windows exclusivas con Control v1/v2, ABS1 multiplexado y PCM binario ABR1.',
        notes: [
          '28 operaciones gui.* / cli.invoke + 6 canales de eventos sobre ABS1',
          'Cero escuchas de red — IPC estrictamente local',
        ],
      },
      'ref-mcp': {
        title: 'Servidor MCP JSON-RPC 2.0 (abras-mcp)',
        summary: 'Conecta automatización y asistentes por stdio JSON-RPC 2.0 (MCP 2025-11-25) con 6 herramientas de lectura y 17 de escritura protegidas.',
        notes: [
          '6 herramientas de diagnóstico listas desde el inicio',
          '17 herramientas de escritura requieren --enable-writes y autorización',
        ],
      },
    },
    installTabs: {
      'linux-releases': {
        label: 'Linux Precompilado',
        badge: 'LINUX x86-64-v2 / v3 / v4 · FMA Y NO-FMA',
        title: 'Linux — AppImage Precompilado, Engine Worker y VST3/CLAP',
        summary: 'Descarga paquetes Linux listos para usar desde GitHub Releases sin compilar nada: Open GUI AppImage + plugins VST3/CLAP y el archivo abras-worker correspondiente a tu CPU (x86-64-v2, v3 o v4) en sabor FMA o No-FMA.',
        steps: [
          'Cero compilación: ABRAS.AppImage, plugins VST3/CLAP y Engine Worker se publican listos en GitHub Releases.',
          'Elige x86-64-v2, x86-64-v3 (AVX2/FMA3) o x86-64-v4 (AVX-512), en sabor Fast-Math (FMA) o No-FMA purista.',
          'La monitorización en vivo conecta automáticamente a PipeWire RT, JACK RT o Direct ALSA.',
        ],
        note: 'Empareja el mismo nivel de CPU y sabor FMA/No-FMA entre Open GUI y abras-worker. Notas opcionales de compilación en WIP y Labs.',
      },
      'windows-releases': {
        label: 'Windows Precompilado',
        badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA Y NO-FMA',
        title: 'Windows x64 — Open GUI Precompilado, Engine Worker y VST3/CLAP',
        summary: 'Descarga los .zip precompilados de Windows desde GitHub Releases sin compilador: extrae Open GUI/CLI/MCP + DLL VST3/CLAP + abras-worker.exe para tu nivel de CPU en sabor FMA o No-FMA.',
        steps: [
          'Los archivos .zip incluyen bin\\abras-gui.exe, bin\\abras.exe, bin\\abras-mcp.exe, DLL VST3/CLAP y libexec\\abras\\abras-worker.exe.',
          'Disponibles en x86-64-v2, v3 y v4 tanto en Fast-Math (FMA) por defecto como en No-FMA purista.',
          'Audio en vivo mediante WASAPI Shared/Exclusive o ASIO / «ABRAS Virtual ASIO» sobre tuberías locales.',
        ],
        note: 'También permite exportar 14-can. HeSuVi WAV + Equalizer APO config.txt desde el Modo Fácil.',
      },
      'cpu-tiers-fma': {
        label: 'Niveles CPU y FMA / No-FMA',
        badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
        title: 'Matriz de Niveles CPU y Sabores Fast-Math (FMA) vs. No-FMA',
        summary: 'Cada lanzamiento de GitHub publica tanto el Engine Worker (abras-worker) como Open GUI y plugins DAW en tres niveles x86-64 y dos sabores matemáticos.',
        steps: [
          'La mayoría de equipos desde 2015 admiten x86-64-v3; usa v2 en CPUs antiguas o v4 en estaciones con AVX-512.',
          'Fast-Math (FMA) es el valor predeterminado de mayor rendimiento; No-FMA ofrece estricta paridad IEEE-754 sin FMA.',
          'Open GUI y Engine Worker se distribuyen siempre en pares coincidentes en GitHub Releases.',
        ],
        note: 'Dentro de la app, el render offline permite alternar f32 (2× velocidad/RAM) y f64 independientemente del binario.',
      },
      'object-mkv-setup': {
        label: 'Decodificadores y MKV',
        badge: 'HERRAMIENTAS EXTERNAS AUTODESCUBIERTAS · CERO ENLACE',
        title: 'Herramientas Opcionales — Decodificadores de Objetos y MKVToolNix',
        summary: 'Instala decodificadores de objetos y MKVToolNix una sola vez: ABRAS los descubre automáticamente en Linux y Windows (con respaldo de ffmpeg y rutas en Ajustes) sin enlazar bibliotecas externas.',
        steps: [
          'El puente autodescubre harletty, omniphony/orender y truehdd y reconfigura dinámicamente Upmixer y altavoces.',
          'Los flujos MKV-a-MKV descubren mkvextract y mkvmerge, con respaldo fluido mediante ffmpeg.',
          'Todas las utilidades corren fuera de proceso vía tuberías del SO con cero bibliotecas de terceros enlazadas.',
        ],
        note: 'Ambos son opcionales: estéreo, surround, Ambisonics, WAV/FLAC/MKA y monitorización RT funcionan directamente sin ellos.',
      },
    },
  },

  ja: {
    rooms: {
      anechoic: { name: '無響室 (Anechoic)', note: '壁や反射のない自由音場。' },
      'control-room': { name: 'コントロールルーム', note: '視線・直接音を妨げないアウトボードラックと天井 RFZ クラウドを備えた ITU-R BS.1116 基準室。' },
      'studio-live': { name: 'スタジオ・ライブルーム', note: '制御された初期反射を持つ録音スタジオ空間。' },
      'theater-stage': { name: 'シアターステージ', note: 'SMPTE スクリーンバッフルと段床客席を備え、明瞭なセリフ定位を実現する劇場ミキシング空間。' },
      'lecture-theatre': { name: 'レクチャーシアター', note: '段床客席により明瞭度と拡散バランスに優れた講堂空間。' },
      cinema: { name: 'シネマ (Cinema)', note: '多孔スクリーンバッフル・段床客席・天井トラスを備えた SMPTE ST 202 映画試写室。' },
      wigmore: { name: 'ウィグモア・ホール', note: '精緻な定位と温かみを持つ室内楽ホール。' },
      stadtcasino: { name: 'シュタットカジノ・バーゼル', note: '豊かな包まれ感を持つ伝統的コンサートホール。' },
      'boston-symphony': { name: 'ボストン・シンフォニーホール', note: '均質な残響を持つ名門シューボックス型ホール。' },
      carnegie: { name: 'カーネギー・ホール', note: '広いステージと豊かな低域響きを備えた大ホール。' },
      concertgebouw: { name: 'コンセルトヘボウ', note: '幅広の客席と深い残響を誇る交響楽ホール。' },
      musikverein: { name: 'ムジークフェライン', note: 'ウィーン黄金のホール — 細長い形状と豊かな側方反射。' },
    },
    presets: {
      '2.0': { fullName: '2.0 ステレオ基準', layerSummary: 'ベッド 2 (±30°)', routingNote: '基準ニアフィールド用ステレオ正三角形配置。' },
      '5.1': { fullName: '5.1 サラウンド (BS.775)', layerSummary: 'ベッド 5 · LFE 1', routingNote: '放送・映画標準の 5.1ch サラウンド配列。' },
      '7.1.4': { fullName: '7.1.4 イマーシブスタジオ', layerSummary: 'ベッド 7 · ハイト 4 · LFE 1', routingNote: 'Exact Fold-Down Lock 対応の基準 12ch スタジオ構成。' },
      '9.1.6': { fullName: '9.1.6 フラッグシップ天蓋', layerSummary: 'ベッド 9 · ハイト 6 · LFE 1', routingNote: 'ワイドフロント (Lw/Rw)＋6基のハイトスピーカー構成。' },
      '22.2': { fullName: '22.2 3層ブロードキャスト', layerSummary: 'ベッド 10 · ハイト 9 · ボトム 3 · LFE 2', routingNote: 'BS.2051 System H 準拠の完全3層ドーム配列。' },
      '7oa': { buttonLabel: '7OA Ambisonics', fullName: '7OA AmbiX 64ch 空間バス', layerSummary: '64 球面調和チャンネル（第7次）', routingNote: '連続 6-DoF 回転に対応する 64ch フル空間音場。' },
    },
    categories: {
      all: 'すべて',
      planar: '平面',
      height: 'ベッド＋ハイト',
      'three-layer': '3層 / 22.2',
      ambisonics: 'UHJ & HOA',
      custom: 'カスタムDIY',
    },
    zones: {
      Bed: 'ベッド',
      Height: 'ハイト',
      Bottom: 'ボトム',
      LFE: 'LFE',
      Center: 'センター',
      Ambient: 'アンビエント',
    },
    screenshots: {
      'sound-donor-room': {
        tabLabel: 'サウンド・ドナー・3Dルーム',
        badge: '実機ワークスペース · ドナー選択＆規格準拠ルーム',
        title: '一般集団ドナー選択、11建築空間＆規格準拠3Dスピーカー配置',
        caption:
          '3D定位の実測ヒト頭部 #1 PP91〜#5 PP62 または超中立ステレオ基準 SOTA-Human-139-Avg（既存 .sofa 読込対応）を選択し、BS.1116コントロール室ラック＋RFZクラウド・SMPTEスクリーンバッフル/段床・6大コンサートホールを含む精細化11空間（静的スフィアへ切替可）を確認できます。',
        alt: '一般集団ドナー選択、11の建築空間、規格準拠3Dスピーカー配置を表示する ABRAS 画面',
        highlights: [
          '一般集団ドナー選択（#1 PP91〜#5 PP62、SOTA-Human-139-Avg）＋ .sofa 直接読込',
          '建築精細化11空間：BS.1116コントロール室ラック＋RFZクラウド、SMPTEバッフル/段床、6大ホール（Musikverein / Boston / Concertgebouw / Wigmore / Carnegie / Basel Stadtcasino）',
          '正確な規格座標＆動的FDTDグリッド（preview/standard/production/ultra）＋静的スフィア切替',
        ],
      },
      'room-hptf-eq': {
        tabLabel: 'Room & HpTF EQ',
        badge: '校正EQ · 統合DIYターゲット＆パラメトリック · 最終IR高域バイパス',
        title: 'Room Correction、HpTF、統合DIYターゲット＆帯域エディタ＆最終IR高域バイパス',
        caption:
          '2倍高OLEDグラフ上でドナーの非平坦拡散音場特性を確認し、統合DIYターゲット＆パラメトリック帯域エディタ（10帯域オクターブ目標トリム＋任意パラメトリックEQ、Flat/Spatial Diffuse/Harman/独自CSV対応）とユーザー設定可能な最終IR高域バイパス（4–20 kHz、既定9.1 kHzの滑らかなレイズドコサイン移行でカプラ/外耳道の高域スパイクを防止）で精密校正します。',
        alt: '2倍高OLED応答グラフ、統合DIYターゲット＆パラメトリック帯域エディタ、最終IR高域バイパスを備えた ABRAS EQ 画面',
        highlights: [
          '統合DIYターゲット＆パラメトリック帯域エディタ：10帯域オクターブ目標トリム＋カスタムパラメトリックEQ（Flat / Spatial Diffuse / Harman / 独自CSV対応）',
          'ユーザー設定可能な最終IR高域バイパス（4–20 kHz、既定9.1 kHzのレイズドコサイン移行で高域スパイクを防止）',
          '非平坦ドナー拡散音場曲線を表示する2倍高OLEDグラフ上の Room Correction ＋ HpTF 校正（非公開目標曲線ゼロ）',
        ],
      },
      'offline-decoders-mkv': {
        tabLabel: 'オフライン・デコーダ・MKV',
        badge: 'バッチ処理 · f32 / f64精度、CUDA＆MKV-TO-MKV',
        title: 'オフラインバッチ処理、自動検出オブジェクトデコーダ＆MKV-to-MKV',
        caption:
          '演算精度（既定 f32：2倍高速＆RAM/VRAM半減 vs 数学的厳密派の f64）と CUDA GPU を選択してオフライン処理。外部デコーダ（harletty / omniphony・orender / truehdd）の自動検出と MKV-to-MKV 映画リマックスに対応。',
        alt: 'f32/f64精度切替、CUDA GPU、自動検出オブジェクトデコーダ、MKV-to-MKVを備えたオフライン画面',
        highlights: [
          '演算精度切替：既定 f32（2倍速＆メモリ半減）vs f64 厳密モード＋CUDA GPU 高速化',
          '導入済みの harletty / omniphony・orender / truehdd を自動検出（リンクゼロ）し配線・アップミキサーを動的更新',
          'Linux / Windows で MKVToolNix (mkvextract/mkvmerge) を自動検出し ffmpeg フォールバックとパス指定に対応',
        ],
      },
      'mastering-rack': {
        tabLabel: 'マスタリング＆保護',
        badge: '3段ラック · BS.1770-5＆アクティブ90%ピーク保護',
        title: '3段マスタリングラック、BS.1770-5＆アクティブ90%ピーク振動板保護',
        caption:
          'Unmask EQ、Detail & Contrast、8スタイル True-Peak リミッターに BS.1770-5 納品とステレオリンク型アクティブ90%ピーク振動板保護を統合。閾値以下は完全透過しつつ、過大振幅や熱負荷を滑らかに防止します。',
        alt: 'Unmask EQ、Detail & Contrast、8スタイルリミッター、BS.1770-5、アクティブ90%ピーク保護を表示するマスタリング画面',
        highlights: [
          'Unmask EQ、Detail & Contrast（3エンジン・9帯域）＆8スタイル True-Peak リミッター（Off..32x OS）',
          'アクティブ90%ピーク保護（32 Ω ダイナミック / 32 Ω 平面駆動 / 5" スタジオモニター＋任意インピーダンス/感度）',
          '閾値未満で完全透過するステレオリンク保護エンベロープ — ピーク性能の90%到達を防止',
        ],
      },
    },
    guideTiers: {
      '1': {
        tabLabel: 'Tier 1 — イージーモード',
        tabSub: '設定不要、60秒でリファレンス品質へ',
        eyebrow: 'TIER 01 · ゼロ設定リファレンス品質',
        title: '60秒ガイド導入 — 最高品質の自動音響合成',
        lead: 'abras-gui または DAW プラグインの Easy タブを開き、再生機器・一般集団ドナー・規格準拠ルームを選ぶだけ。最高品質の空間合成・Room/HpTF Fit-to-Target EQ・ラウドネス整合 A/B を自動で整えます。',
        audience: 'すぐに信頼できる空間モニターを得たいリスナー・ミキサー向け。',
        steps: [
          { title: '再生機器と規格準拠ルームを選択', detail: 'ヘッドホンまたはステレオスピーカーを選び、物理規格3D配置の11空間（ITU-R BS.775/BS.2051/BS.1116、SMPTE ST 202、コンサートホール、静的スフィアへ切替可）や3会場・無響室から選択。', tag: '空間ウィザード' },
          { title: '一般集団ドナー選択＆.sofa読込', detail: '3D定位の #1 PP91〜#5 PP62、超中立ステレオの SOTA-Human-139-Avg を選択、または既存の .sofa ファイルを直接読み込み。', tag: 'ドナー選択' },
          { title: '統合DIYターゲット＆パラメトリックEQ＋最終IR高域バイパス', detail: 'Room Correction と HpTF 校正に加え、統合DIYターゲット＆帯域エディタ（10帯域オクターブトリム＋パラメトリックEQ、Flat/Spatial Diffuse/Harman/独自CSV）と最終IR高域バイパス（4–20 kHz、既定9.1 kHzレイズドコサイン）を2倍高OLEDグラフ上で設定。', tag: 'DIY EQ + 高域バイパス' },
          { title: '整合A/B、90%ピーク保護＆出力', detail: '遅延・LUFS 整合済みの Wet(A)/Dry(B) 比較、任意のアクティブ90%ピーク振動板保護、HeSuVi + Equalizer APO 出力に対応。', tag: 'A/B + 出力' },
        ],
        highlights: [
          { label: '導入時間', value: '60秒未満' },
          { label: '規格準拠空間', value: '11室 + 3会場' },
          { label: 'ドナー基準', value: 'PP91–PP62 + 139-Avg' },
          { label: '出力形式', value: 'HeSuVi + Eq APO' },
        ],
        checklistTitle: 'イージーモードが自動構成する項目',
        checklist: [
          '動的グリッド解像度によるルーム規格3D配置（静的スフィアへオプトアウト可能）',
          '一般集団ドナー選択（#1 PP91〜#5 PP62 または SOTA-Human-139-Avg）＋ .sofa 直接読込',
          'Room Correction・HpTF・Fit-to-Target（Flat / Spatial Diffuse / Harman / 独自CSV）＆パラメトリックEQ',
          '常時使える Wet/Dry 比較、アクティブ90%ピーク保護、二重盲検 ABX 検証',
        ],
        jumpLabel: '実機画面を見る',
      },
      '2': {
        tabLabel: 'Tier 2 — アドバンスドスタジオ',
        tabSub: '規格3Dルーム、68形式アップミックス、f32/f64オフライン、MKV＆マスタリング',
        eyebrow: 'TIER 02 · フルスタジオワークスペース',
        title: '規格3Dルーム、68形式アップミックス、自動デコーダ、MKVオフライン＆マスタリング',
        lead: '全タブを解放し、規格準拠のスピーカー配置・3D形状読込・自動検出オブジェクトデコーダ・f32/f64＋CUDA＆MKV-to-MKV・アクティブ90%保護付き3段マスタリング・盲検ABXを行えます。',
        audience: 'イマーシブミキサー、マスタリングエンジニア、音響設計者・ホームシアター向け。',
        steps: [
          { title: 'ルーム規格配置（任意解除）＆3D形状読込', detail: '11室すべて物理規格と動的グリッドで配置（静的スフィアへ切替可）。.obj/.ply/.stl/.gltf/.glb/--room-json や物理DIY筐体 [W × D × H] を読込。', tag: '3Dビューポート' },
          { title: '68形式アップミキサー＆自動検出デコーダ', detail: 'Exact Fold-Down Lock 付き 1..64ch 変換に加え、外部 harletty / omniphony・orender / truehdd（リンクゼロ）を自動検出し配線とアップミキサーを動的追従。', tag: 'N → M + デコーダ' },
          { title: '3段マスタリング、校正EQ＆90%ピーク保護', detail: 'Room/HpTF Fit-to-Target EQ に Unmask EQ、Detail & Contrast、8スタイルリミッター（BS.1770-5）、ステレオリンク型90%ピーク保護を統合。', tag: '3段 + 90%保護' },
          { title: 'オフラインバッチ (f32 / f64 + CUDA)、MKV＆ABX', detail: 'f32（2倍速＆メモリ半減）または f64＋CUDA GPU で高速処理。MKVToolNix＋ffmpeg フォールバックで MKV-to-MKV リマックスし、ソルト付き ABX で検証。', tag: 'オフライン + MKV' },
        ],
        highlights: [
          { label: '空間行列', value: '68形式 · 1..64ch' },
          { label: 'オフライン精度', value: 'f32 (2×) / f64 + CUDA' },
          { label: '振動板保護', value: 'アクティブ <90%ピーク' },
          { label: '映画処理', value: 'MKVToolNix + ffmpeg' },
        ],
        checklistTitle: '上級スタジオ搭載ツール',
        checklist: [
          '7種のクリーンルーム 3D カメラ（俯瞰・上面・前面・背面・左右・リスナー視点）',
          '既定のルーム規格配置＋ワンクリックで手動距離・静的スフィアへ切替',
          'harletty / omniphony・orender / truehdd をプロセス分離で自動検出しスピーカー配線を更新',
          'ステレオ XTC、44ch WAV BRIR 再生・変換、ソルト署名付き二重盲検 ABX',
        ],
        jumpLabel: '68形式エクスプローラへ',
      },
      '3': {
        tabLabel: 'Tier 3 — RTバックエンド・DAW・自動化',
        tabSub: 'Linux/Windows RT I/O、VST3/CLAP PDC HUD、CLI＆MCP',
        eyebrow: 'TIER 03 · リアルタイム基盤＆自動化',
        title: 'ネイティブ RT バックエンド、6タブ VST3/CLAP ＆ ローカル自動化',
        lead: 'ビルド済み ABRAS を Linux / Windows の低遅延基盤とゼロアロケーション VST3/CLAP リレープラグインで統合し、ライブおよびオフライン処理を CLI・ABS1・23ツール MCP で完全ローカル自動化できます。',
        audience: 'DAW スタジオ、Linux/Windows Pro-Audio 環境、自動化開発者向け。',
        steps: [
          { title: 'Linux ネイティブ RT バックエンド', detail: 'PipeWire RT (SCHED_FIFO / メモリロック)、JACK RT (1..64 入力)、Direct ALSA (5形式ハードウェア交渉)。', tag: 'LINUX RT' },
          { title: 'Windows ネイティブ RT バックエンド', detail: 'WASAPI Shared (ループバック除外)、WASAPI Exclusive、クリーンルーム ASIO＋「ABRAS Virtual ASIO」。', tag: 'WINDOWS RT' },
          { title: 'オープンソース VST3 & CLAP プラグイン', detail: '6タブ UI (IPlugView / clap_plugin_gui) を内蔵しつつ、RT コールバックは完全 0-Alloc で正確な Samples PDC を通知。', tag: 'VST3 & CLAP' },
          { title: 'CLI、ABS1/ABR1 IPC ＆ 23ツール MCP', detail: 'ライブ制御＆f32/f64＋MKVバッチ対応 CLI (abras)、ABR1 PCM、読み取り専用既定の MCP stdio サーバー。', tag: 'CLI · IPC · MCP' },
        ],
        highlights: [
          { label: 'Linux', value: 'PipeWire · JACK · ALSA' },
          { label: 'Windows', value: 'WASAPI · ASIO Virtual' },
          { label: 'DAWスレッド', value: '0-Alloc · Lock-Free' },
          { label: '自動化API', value: 'CLI · ABS1 · 23 MCP' },
        ],
        checklistTitle: 'リアルタイム＆ローカル境界保証',
        checklist: [
          '各段の整数サンプル遅延から DAW PDC を自動算出・反映',
          '構成変更時のホスト遅延再起動通知 (restartComponent / request_restart)',
          'ネットワーク待ち受けゼロ：ローカル Unix ソケット／Windows 名前付きパイプ限定',
          'MCP 既定読み取り専用＋二重書き込み許可ゲート',
        ],
        jumpLabel: 'PDCとバックエンドを見る',
      },
    },
    spatialCards: {
      'virtual-rooms': {
        category: '規格準拠ルーム',
        title: '建築精細化11空間＆規格準拠スピーカー配置（任意解除可）',
        description: '正確な物理規格座標＆動的FDTDグリッド（preview/standard/production/ultra）に建築ディテールを統合：BS.1116コントロール室の視線クリアなアウトボードラック＋RFZクラウド、SMPTEスクリーンバッフル/段床、6大コンサートホール（Musikverein、Boston Symphony Hall、Concertgebouw、Wigmore Hall、Carnegie Hall、Basel Stadtcasino）— 静的スフィアへワンクリック切替可。',
        badges: ['BS.1116 RFZ＋SMPTE段床', '6大コンサートホール', '動的FDTDグリッド＋切替'],
      },
      'mesh-import': {
        category: '3Dルームシーン',
        title: 'カスタム3D形状読み込み＆クリーンルームビュー',
        description: '.obj / .ply / .stl / .gltf / .glb / --room-json から実際の壁やデスク・障害物を読み込み、7視点カメラで確認。',
        badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7視点カメラ'],
      },
      'diy-cabinets': {
        category: 'スピーカー筐体',
        title: '物理DIYキャビネット＆動的チャンネル配置',
        description: '正確な (x, y, z) 座標、指向角、[W × D × H] 物理寸法、設置方式を設定し、稼働チャンネルのみを自動配置。',
        badges: ['[W × D × H] 筐体', 'FreeStanding / FlushWall / DeskStand', '動的チャンネル解析'],
      },
      'donor-brir-xtc': {
        category: 'ドナー・BRIR・XTC',
        title: '一般集団ドナー選択、実測BRIR、XTC＆6-DoF追跡',
        description: '#1 PP91〜#5 PP62（3D定位）、SOTA-Human-139-Avg（中立ステレオ）、既存 .sofa 読込、44ch WAV / HeSuVi BRIR 再生、ステレオ XTC、OpenTrack / Android 6-DoF に対応。',
        badges: ['#1 PP91〜#5 PP62 & 139-Avg', '.sofa読込 & 44ch BRIR', 'ステレオXTC & 6-DoF'],
      },
      'room-hptf-eq': {
        category: '校正EQ',
        title: '統合DIYターゲット＆パラメトリック帯域エディタ＋最終IR高域バイパス',
        description: 'Room Correction、HpTF、Fit-to-Target（Flat / Spatial Diffuse / Harman / 独自CSV）、統合DIYターゲット＆パラメトリック帯域エディタ（10帯域オクターブ目標トリム＋カスタムパラメトリックEQ）とユーザー設定可能な最終IR高域バイパス（4–20 kHz、既定9.1 kHzレイズドコサイン移行でカプラ/外耳道スパイクを防止）を2倍高OLEDグラフ上に統合。',
        badges: ['DIY 10帯域＋パラメトリック', '最終IR高域バイパス (4–20 / 9.1 kHz)', '2× OLED・制限曲線ゼロ'],
      },
      'offline-batch-precision': {
        category: 'オフラインバッチ',
        title: 'オフラインバッチ処理 — f32 / f64 演算精度＆CUDA GPU',
        description: '既定 f32（2倍高速＆RAM/VRAM半減）と数学的厳密派の f64 を切替できる高スループット・オフライン処理に加え、CUDA GPU 高速化に対応。',
        badges: ['既定 f32（2倍速＆省メモリ）', 'f64 厳密モード', 'CUDA GPU 高速化'],
      },
      'object-decoders-bridge': {
        category: 'オブジェクトデコーダ',
        title: '外部オブジェクトデコーダ自動検出ブリッジ',
        description: '導入済みの harletty / omniphony・orender / truehdd（または設定パス・リンクゼロ）を自動検出し、デコード結果に合わせてアップミキサーとルーム配線を動的更新。',
        badges: ['harletty · orender · truehdd', '自動検出＋設定パス', '動的ベッド追従'],
      },
      'mkv-movie-pipeline': {
        category: 'MKV-to-MKV 映画',
        title: 'MKV-to-MKV 映画音声抽出＆リマックスパイプライン',
        description: 'Linux / Windows で MKVToolNix (mkvextract / mkvmerge) を自動検出（ffmpeg フォールバック＆パス指定対応）。映像無劣化のまま音声を空間化して .mkv へ再格納。',
        badges: ['MKVToolNix 自動検出', 'ffmpeg シームレス代替', '映像無劣化リマックス'],
      },
    },
    masteringCards: {
      'unmask-eq': {
        category: '動的スペクトル補正',
        title: 'Unmask EQ',
        description: 'Recover/Tame (0..200%)、Bias/Brighten、帯域通過・反転帯域除去ハンドル、サイドチェイン、Delta 試聴を備えた動的アンマスク EQ。',
        badges: ['Recover / Tame 0..200%', 'バンドパス＆反転リジェクト', '64点表示・サイドチェイン＆Delta'],
      },
      'detail-contrast': {
        category: 'マイクロダイナミクス',
        title: 'Detail & Contrast',
        description: '3種の詳細エンジン、9バンド Bias カーブ（8プリセット）、AGC、-3 dBFS ソフトニー、M/S トリム、16ch FX マスクを搭載。',
        badges: ['3エンジン選択', '9バンド曲線（8プリセット）', 'AGC・M/S・16chマスク'],
      },
      'tp-limiter': {
        category: 'トゥルーピーク保護',
        title: '8スタイル True-Peak リミッター＆ディザ',
        description: 'Transparent〜Safe の8スタイル、0.1..20ms 先読み、Off..32x オーバーサンプリング、Steering/Ducking メーター、ISO 226 ディザ。',
        badges: ['8スタイル', 'Off..32x OS', 'Steering & Ducking', 'ISO 226 ディザ'],
      },
      'loudness-meter': {
        category: 'ラウドネス＆90%保護',
        title: 'BS.1770-5 正規化＆アクティブ90%ピーク振動板保護',
        description: 'BS.1770-5 正規化（-14 / -23 / -24 LUFS）とアクティブ90%ピーク保護（32 Ω ダイナミック / 平面駆動 / 5" モニター＋任意設定）を統合。閾値未満は完全透過しつつ振幅・熱負荷を90%未満に制御。',
        badges: ['BS.1770-5 (-14 / -23 / -24)', 'アクティブ90%ピーク保護', '32 Ω / 平面 / 5"モニター', 'ステレオリンク制御'],
      },
    },
    wipCards: {
      'wip-personal-scans': {
        category: 'WIP · 個人最適化',
        title: '個人頭部・耳介スキャン (WIP / Labs)',
        description: 'abras-scan や ID-1/AprilTag スケールを用いた個人スキャン工程は Labs に分離し、製品版では検証済みの一般集団ドナー選択を既定としています。',
        badges: ['WIP / Labs トラック', 'abras-scan', 'メトリック基準'],
      },
      'wip-photogrammetry': {
        category: 'WIP · 撮影',
        title: '多視点フォトグラメトリ撮影 (WIP / Labs)',
        description: 'スマートフォンや複数カメラでのリング撮影プロトコルと露出正規化を検証するローカル専用の研究トラック（クラウド送信なし）。',
        badges: ['WIP / Labs トラック', 'スマホ / 多視点', 'ガイド付きリング撮影'],
      },
      'wip-mesh-solver': {
        category: 'WIP · 音響ソルバ',
        title: '3D頭部/耳介メッシュ＆音響ソルバ (WIP / Labs)',
        description: '将来のカスタム .sofa 出力を目指した水密3D表面再構成と境界音響シミュレーションの実験パイプライン。',
        badges: ['WIP / Labs トラック', '頭部/耳介メッシュ', '将来のカスタム.sofa'],
      },
      'wip-experimental-labs': {
        category: 'Labs · Ctrl+9 ＆ ソース',
        title: '実験パネル (Ctrl+9) — Ozaki-2 高精度＆任意ソースビルド',
        description: 'Ctrl+9 で開く Ozaki-2 拡張精度ラボと、公開クライアントシェルの変更を行うコントリビュータ向けの任意ソースビルド手順。',
        badges: ['Ctrl+9 ラボ解放', 'Ozaki-2 精度', '任意ソースビルド'],
      },
    },
    backends: {
      'linux-pipewire': {
        summary: 'SCHED_FIFO・メモリロック・グリッチレス A/B を備えた Linux 主力仮想マルチチャンネル RT バックエンド。',
        features: [
          'SCHED_FIFO による RT_PROCESS 制御とメモリロック',
          'ゼロアロケーションコールバックとロックフリーメータリング',
          'ローカル Unix ソケット経由のデスクトップ全チャンネル監視',
        ],
      },
      'linux-jack': {
        summary: '1..64 の空間入力ポートと校正バイノーラル出力を Linux JACK パッチベイへ直接提供。',
        features: [
          '1..64 独立入力ポートをアクティブ仮想スピーカーへ直結',
          'JACK 固定クォンタムクロック同期のロックフリー処理',
          '正確なサンプル単位ポート遅延通知 (gui.jack_query_status)',
        ],
      },
      'linux-alsa': {
        summary: 'hw: / plughw: / default への直接 PCM 出力と決定的 5形式ハードウェア交渉ラダーによるビット透過再生。',
        features: [
          '直接デバイス列挙 (gui.alsa_list_devices)',
          '強制リサンプリングを避ける 5形式ハードウェア PCM 交渉',
          'ハードウェアリング遅延を Samples / PDC へ直接反映',
        ],
      },
      'win-wasapi': {
        summary: 'イベント駆動 WASAPI Shared ループバック（帰還除外）および MMCSS Pro Audio 優先の Exclusive DAC 出力。',
        features: [
          'フィードバック除外付きイベント駆動 Shared ループバック',
          'ビット透過 DAC 向け Exclusive 出力 (--mode exclusive)',
          'リモート接続を拒否する所有者限定 Windows 名前付きパイプ',
        ],
      },
      'win-asio': {
        summary: 'スタジオ I/F 向けクリーンルーム ASIO ホストと、DAW 直結の多チャンネル仮想デバイス「ABRAS Virtual ASIO」。',
        features: [
          'ASIO ドライバ一覧・バッファ設定・ネイティブコントロールパネル起動',
          '「ABRAS Virtual ASIO」で DAW の多チャンネルバスを直接受信',
          '正確なドライバ遅延を asio_driver_samples と合計 PDC に計上',
        ],
      },
    },
    pluginTabs: {
      easy: { label: 'Easy', summary: '一般集団ドナー選択・機器/空間ペアリング・即時プロファイル合成の2ステップ導入。' },
      room: { label: 'ルーム＆配置', summary: '建築精細化11室（BS.1116 RFZ＋ラック、SMPTEバッフル/段床、6大ホール、静的スフィア切替可）＋3会場、3D読込、DIY筐体＆44ch BRIR。' },
      head: { label: 'ドナー＆HpTF EQ', summary: '一般集団ドナー（#1 PP91〜#5 PP62、139-Avg、.sofa）、統合DIYターゲット（10帯域トリム）＆パラメトリック帯域エディタ、最終IR高域バイパス（4–20 kHz / 9.1 kHz）。' },
      upmix: { label: 'アップミックス', summary: '68形式 (1..64ch)、Fold-Down Lock、自動検出デコーダ (harletty/orender/truehdd)、3帯域LFE＆ゾーンソロ。' },
      master: { label: 'マスタリング', summary: 'Unmask EQ、Detail & Contrast、8スタイル True-Peak リミッター＆アクティブ90%ピーク保護。' },
      monitor: { label: 'モニター / ABX / PDC', summary: 'ラウドネス整合 A/B、盲検 ABX、バックエンド確認、リアルタイム Samples / PDC HUD。' },
    },
    pdcStages: {
      spatial: { stage: '空間ルーム＆バイノーラル', note: 'アクティブ空間合成と頭部プロファイルフレーム窓' },
      upmix: { stage: '汎用アップミックス (N → M)', note: '位相同期マルチチャンネル解析＆Fold-Down Lock' },
      hptf: { stage: 'Room Correction & HpTF EQ', note: 'リニアフェーズ Room Correction・HpTF・Fit-to-Target フィルタ' },
      unmask: { stage: 'Unmask EQ 段', note: '動的スペクトルアンマスク解析窓' },
      enhance: { stage: 'Detail & Contrast 段', note: 'リニアフェーズ 9帯域マイクロダイナミクス処理' },
      limiter: { stage: 'True-Peak リミッター (先読み)', note: '5.0 ms ルックアヘッド＋BS.1770-5 ピーク保護' },
      preroll: { stage: 'ローカルリレー先読み', note: 'ロックフリー ABR1 IPC ジッター吸収バッファ' },
      asio: { stage: 'ASIO ドライバ補正（任意）', note: '物理／仮想 ASIO 往復遅延オフセット' },
    },
    refCards: {
      'ref-cli': {
        title: 'CLI コントローラ＆オフラインバッチ',
        summary: 'JSON-lines 出力と型付き終了コード (0..7) でライブ制御、f32/f64＋CUDA オフライン処理、MKV-to-MKV、自動検出デコーダを自動化。',
        notes: [
          'ソケット優先順: --socket → $ABRAS_DAEMON_SOCKET → runtime',
          'mkvextract/mkvmerge（ffmpeg 代替）および harletty/orender/truehdd を自動検出',
        ],
      },
      'ref-ipc': {
        title: 'Worker JSON-RPC & ABR1 PCM',
        summary: 'ローカル Unix ソケット／Windows 名前付きパイプで Control v1/v2、ABS1 多重 RPC、ABR1 バイナリ PCM を伝送。',
        notes: [
          '28種の gui.* / cli.invoke 操作＋6イベントストリーム (ABS1)',
          'ネットワーク待ち受けゼロ — 完全ローカル IPC',
        ],
      },
      'ref-mcp': {
        title: 'JSON-RPC 2.0 MCP サーバー (abras-mcp)',
        summary: 'MCP 2025-11-25 準拠 stdio サーバー。既定で読み取り専用6ツール、--enable-writes で17書き込みツールを有効化。',
        notes: [
          '6つの診断・計画ツールを初期状態で利用可能',
          '17の更新ツールは --enable-writes とサービス側許可の両方が必要',
        ],
      },
    },
    installTabs: {
      'linux-releases': {
        label: 'Linux ビルド済み',
        badge: 'LINUX x86-64-v2 / v3 / v4 · FMA & NO-FMA',
        title: 'Linux — ビルド済み AppImage・Engine Worker・VST3/CLAP',
        summary: 'GitHub Releases からビルド不要の Linux パッケージを直接取得。CPU ティア（x86-64-v2 / v3 / v4）と FMA / No-FMA に合わせた Open GUI AppImage + VST3/CLAP および abras-worker を展開するだけです。',
        steps: [
          'ビルド不要：ABRAS.AppImage、VST3/CLAP プラグイン、Engine Worker を GitHub Releases で直接配布。',
          'x86-64-v2・x86-64-v3 (AVX2/FMA3)・x86-64-v4 (AVX-512) それぞれに Fast-Math (FMA) と No-FMA を用意。',
          'ライブ監視は PipeWire RT / JACK RT / Direct ALSA へ自動接続します。',
        ],
        note: 'Open GUI と abras-worker は同じ CPU ティアおよび FMA / No-FMA を組み合わせてください。コントリビュータ向けビルド手順は WIP & Labs にあります。',
      },
      'windows-releases': {
        label: 'Windows ビルド済み',
        badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA & NO-FMA',
        title: 'Windows x64 — ビルド済み Open GUI・Engine Worker・VST3/CLAP',
        summary: 'GitHub Releases からビルド済み Windows .zip を直接ダウンロードし、Open GUI/CLI/MCP + VST3/CLAP DLL + abras-worker.exe を展開してすぐ利用できます。',
        steps: [
          '配布 .zip に bin\\abras-gui.exe、bin\\abras.exe、bin\\abras-mcp.exe、VST3/CLAP DLL、libexec\\abras\\abras-worker.exe を同梱。',
          'x86-64-v2 / v3 / v4 の各ティアで Fast-Math (FMA) 標準版と No-FMA 厳密版を提供。',
          'WASAPI Shared/Exclusive または ASIO /「ABRAS Virtual ASIO」で動作し、ローカル名前付きパイプ限定通信。',
        ],
        note: 'Easy Mode から 14ch HeSuVi WAV + Equalizer APO config.txt も直接出力可能です。',
      },
      'cpu-tiers-fma': {
        label: 'CPUティア & FMA / No-FMA',
        badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
        title: 'CPUマイクロアーキテクチャ・ティア＆FMA vs No-FMA 選択表',
        summary: '各 GitHub リリースでは Engine Worker と Open GUI / クライアント＆DAW プラグインの双方を 3つの x86-64 ティア×2つの演算フレーバーで提供します。',
        steps: [
          '2015年以降の多くのPCは x86-64-v3 対応。旧型CPUは v2、AVX-512 ワークステーションは v4 を選択。',
          '通常利用は高速な Fast-Math (FMA)、クロスプラットフォーム厳密一致には No-FMA 厳密版を選択。',
          'Open GUI と Engine Worker は GitHub Releases にて対応ペアで提供されます。',
        ],
        note: 'アプリ内のオフライン処理精度（f32 標準 2倍速 vs f64）はリリース版とは独立して切り替えられます。',
      },
      'object-mkv-setup': {
        label: 'デコーダ＆MKV環境',
        badge: '外部ツール自動検出 · リンクゼロ',
        title: '任意コンパニオンツール — オブジェクトデコーダ＆MKVToolNix',
        summary: 'システムにオブジェクトデコーダや MKVToolNix を一度導入すれば、ABRAS が Linux / Windows で自動検出（ffmpeg フォールバック＆設定パス対応）。プロセス内リンクは一切行いません。',
        steps: [
          'harletty / omniphony・orender / truehdd を自動検出し、アップミキサーとルームスピーカー配線を動的更新。',
          'MKV-to-MKV パイプラインは mkvextract / mkvmerge を自動検出し、未導入時は ffmpeg へシームレス切替。',
          'すべての外部ツールは OS パイプ越しの別プロセス実行のみで、第三者ライブラリは一切リンクしません。',
        ],
        note: '両方とも任意です。ステレオ・サラウンド・Ambisonics・WAV/FLAC/MKA・RT監視は未導入でもそのまま動作します。',
      },
    },
  },

  zh: {
    rooms: {
      anechoic: { name: '消声室 (Anechoic)', note: '无墙面反射的纯自由声场。' },
      'control-room': { name: '控制室 (Control Room)', note: '配备不遮挡监听视线的外置机架与顶部 RFZ 吸声云的 ITU-R BS.1116 参考控制室。' },
      'studio-live': { name: '录音室活声厅', note: '早期反射受控的录音棚活声空间。' },
      'theater-stage': { name: '剧院舞台', note: '配备 SMPTE 银幕障板与阶梯坐席、对白清晰的参考剧场混录空间。' },
      'lecture-theatre': { name: '阶梯报告厅', note: '采用阶梯坐席、清晰度与声场扩散均衡的报告厅。' },
      cinema: { name: '电影院 (Cinema)', note: '配备透声银幕障板、阶梯坐席与顶部桁架的 SMPTE ST 202 多声道审听影厅。' },
      wigmore: { name: '威格莫尔音乐厅', note: '声像精准、音色温暖的室内乐厅。' },
      stadtcasino: { name: '巴塞尔城市音乐厅', note: '空间包围感出色的经典音乐厅。' },
      'boston-symphony': { name: '波士顿交响乐大厅', note: '混响均匀绵长的鞋盒式交响乐厅。' },
      carnegie: { name: '卡内基音乐厅', note: '声场开阔、低频温暖的大型音乐厅。' },
      concertgebouw: { name: '阿姆斯特丹皇家音乐厅', note: '宽厅结构与深沉饱满的混响尾音。' },
      musikverein: { name: '维也纳金色大厅', note: '修长比例与丰富侧向早期反射的经典大厅。' },
    },
    presets: {
      '2.0': { fullName: '2.0 立体声监听', layerSummary: '2 平面声道 (±30°)', routingNote: '经典等边三角形近场立体声监听布局。' },
      '5.1': { fullName: '5.1 环绕声 (BS.775)', layerSummary: '5 平面 · 1 LFE', routingNote: '广播与影院标准 5.1 环绕声布局。' },
      '7.1.4': { fullName: '7.1.4 沉浸式录音室', layerSummary: '7 平面 · 4 天空 · 1 LFE', routingNote: '支持 Exact Fold-Down Lock 的标准 12 声道工作室配置。' },
      '9.1.6': { fullName: '9.1.6 旗舰全景声穹顶', layerSummary: '9 平面 · 6 天空 · 1 LFE', routingNote: '宽前置声场 (Lw/Rw) 配合 6 只顶部扬声器。' },
      '22.2': { fullName: '22.2 三层广播布局', layerSummary: '10 平面 · 9 天空 · 3 底层 · 2 LFE', routingNote: 'BS.2051 System H 全三层穹顶与顶心布局。' },
      '7oa': { buttonLabel: '7OA Ambisonics', fullName: '7OA AmbiX 64 声道总线', layerSummary: '64 球谐通道（7 阶）', routingNote: '完整 64 声道球面声场，支持平滑 6-DoF 旋转。' },
    },
    categories: {
      all: '全部格式',
      planar: '平面环绕',
      height: '平面 + 天空',
      'three-layer': '三层 / 22.2',
      ambisonics: 'UHJ 与 HOA',
      custom: '自定义 DIY',
    },
    zones: {
      Bed: '平面层',
      Height: '天空层',
      Bottom: '底层',
      LFE: 'LFE',
      Center: '中置',
      Ambient: '环境声',
    },
    screenshots: {
      'sound-donor-room': {
        tabLabel: '声场、供体与 3D 房间',
        badge: '实机工作区 · 供体选择器与规范级声学房间',
        title: '通用人群供体选择器、11 个建筑精细化房间与规范级 3D 摆位',
        caption:
          '选择实测人类头部 #1 PP91–#5 PP62 或超中性立体声参考 SOTA-Human-139-Avg（支持 .sofa 导入），在 11 个建筑精细化规范房间（BS.1116 控制室机架 + RFZ 吸声云、SMPTE 银幕障板/阶梯坐席与 6 大音乐厅）间切换，并可随时切回静态球面。',
        alt: '展示通用人群供体选择器、11 个建筑声学房间与规范级 3D 扬声器摆位的 ABRAS 桌面工作区',
        highlights: [
          '通用人群供体选择器（#1 PP91–#5 PP62、SOTA-Human-139-Avg）+ 直接导入 .sofa',
          '11 个精细化空间：BS.1116 控制室机架 + RFZ 吸声云、SMPTE 银幕障板/阶梯坐席及 6 大音乐厅（Musikverein、Boston、Concertgebouw、Wigmore、Carnegie、Basel Stadtcasino）',
          '精确规范坐标与动态 FDTD 网格档位（preview/standard/production/ultra）+ 一键切换静态球面',
        ],
      },
      'room-hptf-eq': {
        tabLabel: '房间与 HpTF 均衡',
        badge: '校准均衡 · 统一 DIY 目标/参量编辑 · 最终 IR 高频旁通',
        title: 'Room Correction、HpTF、统一 DIY 目标与参量频段编辑器及最终 IR 高频旁通',
        caption:
          '在 2× 高度 OLED 频响图上查看非平坦供体扩散场曲线，在统一的 DIY 目标与参量频段编辑器中同时调节 10 段倍频程目标微调与自定义参量 EQ 频段（兼容 Flat、Spatial Diffuse、Harman 与用户 CSV），并配置最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz 平滑升余弦过渡，防止耦合器/耳道高频尖峰）。',
        alt: '带有 2 倍高 OLED 曲线图、统一 DIY 目标与参量频段编辑器及最终 IR 高频旁通的 ABRAS 均衡界面',
        highlights: [
          '统一 DIY 目标与参量频段编辑器：10 段倍频程目标微调 + 自定义参量 EQ 频段，并支持 Flat / Spatial Diffuse / Harman / 自定义 CSV',
          '用户可调最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz 平滑升余弦过渡，有效避免高频尖峰）',
          'Room Correction + HpTF 校准叠加于展示真实供体扩散场曲线的 2× 高度 OLED 频响图（零内置受限目标）',
        ],
      },
      'offline-decoders-mkv': {
        tabLabel: '离线渲染、解码与 MKV',
        badge: '批处理管线 · f32 / f64 精度、CUDA 与 MKV-TO-MKV',
        title: '离线批量渲染器、自动发现对象解码器与 MKV-to-MKV 影视管线',
        caption:
          '支持可选引擎精度（默认 f32 — 2× 速度与减半 RAM/VRAM 占用，对比面向数学纯粹派的 f64）与 CUDA GPU 加速，自动发现外部对象解码器（harletty、omniphony/orender、truehdd），并无损封装 MKV-to-MKV 电影音轨。',
        alt: '展示 f32/f64 精度切换、CUDA GPU、自动发现对象解码器与 MKV-to-MKV 管线的 ABRAS 离线界面',
        highlights: [
          '引擎精度可选：默认 f32（2× 吞吐与减半内存/显存）或 f64 纯粹模式 + CUDA GPU 加速',
          '自动发现系统安装的 harletty、omniphony/orender 与 truehdd（零链接）并动态更新上混器与音箱连线',
          '在 Linux 与 Windows 自动发现 MKVToolNix (mkvextract/mkvmerge)，无缝回退 ffmpeg 且支持设置路径覆盖',
        ],
      },
      'mastering-rack': {
        tabLabel: '母带与换能器保护',
        badge: '3 级机架 · BS.1770-5 与主动 90% 峰值保护',
        title: '3 级母带机架、BS.1770-5 交付与主动 90% 峰值换能器保护',
        caption:
          '将 Unmask EQ、Detail & Contrast、8 风格真峰值限制器与 ITU-R BS.1770-5 响度交付及立体声联动的主动 90% 峰值换能器保护融为一体：阈值以下完全透明，平滑避免振膜过冲与热过载。',
        alt: '展示 Unmask EQ、Detail & Contrast、8 风格限制器、BS.1770-5 与主动 90% 峰值保护的 ABRAS 母带界面',
        highlights: [
          'Unmask EQ、Detail & Contrast（3 引擎、9 段曲线）与 8 风格真峰值限制器（Off..32x OS）',
          '主动 90% 峰值换能器保护（32 Ω 动圈、32 Ω 平板、5" 监听音箱 + 自定义阻抗/灵敏度）',
          '立体声联动保护包络在阈值以下完全透明，确保绝不触及换能器 90% 峰值极限',
        ],
      },
    },
    guideTiers: {
      '1': {
        tabLabel: '一级 — 简易模式 (Easy Mode)',
        tabSub: '60 秒零门槛获得参考级声学品质',
        eyebrow: '一级 · 零配置参考级声学品质',
        title: '60 秒引导配置 — 自动启用最高质量声学合成',
        lead: '打开 abras-gui 或 DAW 插件的 Easy 标签，选择播放设备、通用人群供体与规范级声学房间即可。ABRAS 自动开启最高质量空间合成、Room/HpTF Fit-to-Target 校准与等响度 A/B 对比。',
        audience: '希望立即获得可靠监听转换的听众、混音师与耳机制作人。',
        steps: [
          { title: '选择播放设备与规范级声学空间', detail: '选择耳机或桌面立体声监听，并从 11 个采用物理标准 3D 摆位的校准房间（ITU-R BS.775/BS.2051/BS.1116、SMPTE ST 202、音乐厅，可切回静态球面）、3 个设计厅堂或消声模式中任选。', tag: '房间向导' },
          { title: '通用人群供体选择器与 .sofa 导入', detail: '选择 #1 PP91–#5 PP62 实测人类头部以获得精准 3D 定位，或选择 SOTA-Human-139-Avg 作为超中性立体声参考，也可直接导入 .sofa 文件。', tag: '供体选择' },
          { title: '统一 DIY 目标/参量频段编辑器与最终 IR 高频旁通', detail: '叠加 Room Correction 与 HpTF 校准，兼容 Flat/Spatial Diffuse/Harman/自定义 CSV，在 2× OLED 曲线图上使用统一 DIY 目标（10 段倍频程微调）+ 参量编辑器，并设置最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz 平滑升余弦过渡）。', tag: 'DIY 均衡 + 高频旁通' },
          { title: '等响度 A/B、90% 峰值保护与便携导出', detail: '在 Wet(A) 与延迟/LUFS 对齐的 Dry(B) 间无爆音切换，按需开启主动 90% 峰值换能器保护，并导出 14 声道 HeSuVi + Equalizer APO。', tag: 'A/B + 导出' },
        ],
        highlights: [
          { label: '配置耗时', value: '< 60 秒' },
          { label: '规范级空间', value: '11 房间 + 3 厅堂' },
          { label: '供体档案', value: 'PP91–PP62 + 139-Avg' },
          { label: '便携导出', value: 'HeSuVi + Eq APO' },
        ],
        checklistTitle: '简易模式自动完成的配置',
        checklist: [
          '基于动态网格分辨率的房间标准 3D 摆位（支持一键切回静态球面）',
          '通用人群供体选择器（#1 PP91–#5 PP62 或 SOTA-Human-139-Avg）+ 直接导入 .sofa',
          'Room Correction、HpTF、Fit-to-Target（Flat、Spatial Diffuse、Harman、自定义 CSV）与参量编辑器',
          '随时进行等响度 Wet/Dry 对比、主动 90% 峰值换能器保护与双盲 ABX 验证',
        ],
        jumpLabel: '查看实机截图',
      },
      '2': {
        tabLabel: '二级 — 高级工作室控制',
        tabSub: '规范 3D 房间、68 格式上混、离线 f32/f64、MKV 与母带',
        eyebrow: '二级 · 全功能桌面工作室',
        title: '规范 3D 房间、68 格式上混、自动解码器、离线 MKV 与母带',
        lead: '切换至完整工作室标签页，使用规范级摆位与自定义 3D 几何、自动发现对象解码器、离线 f32/f64 + CUDA 与 MKV-to-MKV 影视管线、含主动 90% 峰值保护的 3 级母带及双盲 ABX。',
        audience: '全景声混音师、母带工程师、声学工程师与家庭影院音频设计师。',
        steps: [
          { title: '规范级房间摆位（可选退出）与 3D 建模', detail: '11 个声学房间默认采用物理标准 3D 坐标与动态网格（可切回手动距离与静态球面）；支持导入 .obj/.ply/.stl/.gltf/.glb/--room-json 与 DIY 箱体 [宽 × 深 × 高]。', tag: '3D 视口' },
          { title: '68 格式 N → M 上混与自动发现解码器', detail: '1..64 声道路由配合 Exact Fold-Down Lock，自动发现系统中的 harletty、omniphony/orender、truehdd（零链接）并动态更新上混器与房间音箱布局。', tag: 'N → M + 解码器' },
          { title: '3 级母带机架、校准 EQ 与 90% 峰值保护', detail: '结合 Room/HpTF Fit-to-Target EQ、Unmask EQ、Detail & Contrast、8 风格限制器 (BS.1770-5) 及立体声联动主动 90% 峰值保护（32 Ω 动圈/平板、5" 监听 + 自定义）。', tag: '3 级 + 90% 保护' },
          { title: '离线批量 (f32 / f64 + CUDA)、MKV-to-MKV 与 ABX', detail: '可选 f32（2× 速度与减半内存）或 f64 + CUDA GPU；自动发现 MKVToolNix 并支持 ffmpeg 无缝回退完成 MKV-to-MKV 封装；加盐盲测 ABX 严谨校验。', tag: '离线 + MKV' },
        ],
        highlights: [
          { label: '空间矩阵', value: '68 格式 · 1..64 声道' },
          { label: '离线精度', value: 'f32 (2×) / f64 + CUDA' },
          { label: '换能器保护', value: '主动 <90% 峰值' },
          { label: '影视管线', value: 'MKVToolNix + ffmpeg' },
        ],
        checklistTitle: '包含的高级工作室工具',
        checklist: [
          '7 种 3D 净室视角：总览、顶视、前视、后视、左视、右视与听众主视角',
          '默认规范级物理摆位 + 一键切回手动距离与静态球面',
          '外部隔离运行自动发现的 harletty、omniphony/orender、truehdd，进程内零第三方库',
          '立体声串扰消除 (XTC)、44 声道 WAV BRIR 播放与加盐双盲 ABX',
        ],
        jumpLabel: '打开 68 格式浏览器',
      },
      '3': {
        tabLabel: '三级 — 实时后端、DAW 插件与自动化',
        tabSub: 'Linux/Windows 实时 I/O、VST3/CLAP PDC 面板、CLI 与 MCP',
        eyebrow: '三级 · 实时基础设施与自动化',
        title: '原生 Linux/Windows 实时后端、6 标签 VST3/CLAP 插件与本地自动化',
        lead: '将预编译 ABRAS 接入低延迟音频工作站，通过零内存分配的 VST3/CLAP 中继插件在 DAW 内打开完整 6 标签界面，并用 CLI、ABS1 与 23 工具 MCP 自动化实时与离线任务。',
        audience: 'DAW 混音棚、Linux/Windows 专业音频环境与脚本流水线工程师。',
        steps: [
          { title: 'Linux 原生实时后端', detail: 'PipeWire RT (SCHED_FIFO 与内存锁定)、JACK RT (1..64 端口) 及 Direct ALSA 五格式硬件协商阶梯。', tag: 'LINUX 实时' },
          { title: 'Windows 原生实时后端', detail: '事件驱动 WASAPI 共享回环、WASAPI 独占直出及净室 ASIO 主机与 “ABRAS Virtual ASIO”。', tag: 'WINDOWS 实时' },
          { title: '开源 6 标签 VST3 与 CLAP 中继插件', detail: '通过 IPlugView / clap_plugin_gui 嵌入工作区，实时音频回调 100% 零分配并精确报告 Samples PDC。', tag: 'VST3 与 CLAP' },
          { title: 'CLI、ABS1/ABR1 IPC 与 23 工具 MCP', detail: '支持实时控制与离线 f32/f64 + MKV 批处理的 abras CLI、ABR1 二进制 PCM 与默认只读的本地 MCP stdio 服务器。', tag: 'CLI · IPC · MCP' },
        ],
        highlights: [
          { label: 'Linux 后端', value: 'PipeWire · JACK · ALSA' },
          { label: 'Windows 后端', value: 'WASAPI · ASIO Virtual' },
          { label: 'DAW 音频线程', value: '零分配 · 无锁' },
          { label: '自动化接口', value: 'CLI · ABS1 · 23 MCP' },
        ],
        checklistTitle: '实时性与本地边界保障',
        checklist: [
          '各级精确整数采样延迟直接驱动 DAW 延迟补偿 (PDC)',
          '处理链延迟变化时自动触发宿主重算 (restartComponent / request_restart)',
          '公开客户端零网络监听：仅限本地 Unix 套接字或所有者专属 Windows 命名管道',
          'MCP 默认只读，写入工具需 --enable-writes 与服务端双重授权',
        ],
        jumpLabel: '查看 PDC 与后端',
      },
    },
    spatialCards: {
      'virtual-rooms': {
        category: '规范级房间',
        title: '11 个建筑精细化声学空间与规范级音箱摆位（可选退出）',
        description: '精确规范坐标与动态 FDTD 网格档位（preview/standard/production/ultra）结合建筑细节：BS.1116 控制室无遮挡机架 + RFZ 吸声云、SMPTE 银幕障板/阶梯坐席以及 6 座独立建模音乐厅（Musikverein、Boston Symphony Hall、Concertgebouw、Wigmore Hall、Carnegie Hall、Basel Stadtcasino），可一键切换静态球面。',
        badges: ['BS.1116 RFZ + SMPTE 障板/阶梯', '6 座独立音乐厅', '动态 FDTD 网格 + 球面'],
      },
      'mesh-import': {
        category: '3D 房间场景',
        title: '自定义 3D 房间几何与净室视口',
        description: '直接导入 .obj / .ply / .stl / .gltf / .glb 或 --room-json 真实房间与家具模型，支持 7 视角交互查看。',
        badges: ['.obj · .ply · .stl', '.gltf / .glb · JSON', '7 视角相机'],
      },
      'diy-cabinets': {
        category: '物理音箱箱体',
        title: 'DIY 物理音箱箱体与动态声道部署',
        description: '精确设置 (x, y, z) 坐标、指向角与 [宽 × 深 × 高] 箱体尺寸及安装方式，自动探测并仅部署活跃节目声道。',
        badges: ['[宽 × 深 × 高] 箱体', 'FreeStanding / FlushWall / DeskStand', '动态声道探测'],
      },
      'donor-brir-xtc': {
        category: '供体、BRIR 与 XTC',
        title: '通用人群供体选择器、实测 BRIR、XTC 与 6-DoF 追踪',
        description: '选择 #1 PP91–#5 PP62（精准 3D 定位）、SOTA-Human-139-Avg（超中性立体声）或导入 .sofa 文件，支持 44 声道 WAV / HeSuVi BRIR、立体声 XTC 与 OpenTrack / Android 6-DoF 追踪。',
        badges: ['#1 PP91–#5 PP62 与 139-Avg', '导入 .sofa 与 44 声道 BRIR', '立体声 XTC 与 6-DoF'],
      },
      'room-hptf-eq': {
        category: '校准均衡',
        title: '统一 DIY 目标与参量频段编辑器 + 最终 IR 高频旁通',
        description: '整合 Room Correction、HpTF、Fit-to-Target（Flat / Spatial Diffuse / Harman / 自定义 CSV）、统一 DIY 目标与参量频段编辑器（10 段倍频程微调 + 自定义参量 EQ 频段，2× OLED 图）以及用户可调最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz 平滑升余弦过渡，防止高频尖峰）。',
        badges: ['DIY 10 段 + 参量编辑', '最终 IR 高频旁通 (4–20 / 9.1 kHz)', '2× OLED · 零受限目标'],
      },
      'offline-batch-precision': {
        category: '离线批处理引擎',
        title: '离线批量渲染器 — f32 / f64 引擎精度与 CUDA GPU',
        description: '高吞吐离线文件与批量渲染，可选引擎精度：默认 f32（2× 速度与减半 RAM/VRAM）对比面向数学纯粹派的 f64，并支持 CUDA GPU 加速。',
        badges: ['默认 f32（2× 速度与内存）', 'f64 数学纯粹模式', 'CUDA GPU 加速'],
      },
      'object-decoders-bridge': {
        category: '对象解码桥接',
        title: '自动发现外部进程对象音频解码器桥接',
        description: '自动发现系统安装的外部对象解码器（harletty、omniphony/orender、truehdd 或设置路径 — 零链接），并动态更新上混器与 3D 房间音箱连线以跟随解码声床。',
        badges: ['harletty · orender · truehdd', '自动发现 + 设置路径', '动态声床连线'],
      },
      'mkv-movie-pipeline': {
        category: 'MKV-to-MKV 影视',
        title: 'MKV-to-MKV 电影音轨提取与无损封装管线',
        description: '在 Linux 与 Windows 自动发现 MKVToolNix (mkvextract / mkvmerge) 并提供 ffmpeg 无缝回退，视频与字幕零重编码直接输出空间化 .mkv。',
        badges: ['MKVToolNix 自动发现', 'ffmpeg 无缝回退', '视频无损封装'],
      },
    },
    masteringCards: {
      'unmask-eq': {
        category: '动态频谱平衡',
        title: 'Unmask EQ',
        description: '动态去掩蔽均衡：Recover/Tame (0..200%)、Bias/Brighten、带通与反向带阻手柄、侧链输入、等响度旁通及 Delta 差值试听。',
        badges: ['Recover / Tame 0..200%', '带通与反向带阻', '64 点轨迹 · 侧链与 Delta'],
      },
      'detail-contrast': {
        category: '微动态清晰度',
        title: 'Detail & Contrast',
        description: '3 种可选细节引擎、9 段 Bias 曲线（8 预设）、自动增益补偿 (AGC)、-3 dBFS 软拐点饱和、M/S 微调及 16 声道 FX 掩码。',
        badges: ['3 种引擎', '9 段曲线（8 预设）', 'AGC · M/S · 16 声道掩码'],
      },
      'tp-limiter': {
        category: '真峰值保护',
        title: '8 风格真峰值限制器与塑形抖动',
        description: 'Transparent 至 Safe 共 8 种风格、0.1..20 ms 前瞻、Off..32x 过采样、Steering 与 Ducking 指示表、编码削波预测及 ISO 226 抖动。',
        badges: ['8 种限制风格', 'Off..32x 过采样', 'Steering 与 Ducking', 'ISO 226 抖动'],
      },
      'loudness-meter': {
        category: '响度与 90% 保护',
        title: 'BS.1770-5 响度归一化与主动 90% 峰值换能器保护',
        description: '集成 BS.1770-5 响度归一化（-14 / -23 / -24 LUFS）与主动 90% 峰值换能器保护（32 Ω 动圈、32 Ω 平板、5" 监听音箱 + 自定义阻抗/灵敏度），立体声联动包络在阈值下完全透明，防止过冲与热过载。',
        badges: ['BS.1770-5 (-14 / -23 / -24)', '主动 90% 峰值保护', '32 Ω / 平板 / 5" 监听', '立体声联动包络'],
      },
    },
    wipCards: {
      'wip-personal-scans': {
        category: 'WIP · 个性化研发',
        title: '个人头耳扫描 (WIP / Labs)',
        description: '研发中的个人头耳扫描管线（abras-scan、ID-1 卡 / AprilTag 尺度标定与耳部拼接）保留在 Labs 中，而正式版默认采用经基准评测验证的通用人群供体选择器。',
        badges: ['WIP / Labs 分支', 'abras-scan', '物理尺度标定'],
      },
      'wip-photogrammetry': {
        category: 'WIP · 影像采集',
        title: '多视角摄影测量采集 (WIP / Labs)',
        description: '探索手机与多相机环形拍摄引导、曝光归一化及稀疏-稠密对应校验，完全在桌面本地运行，不向云端上传生物影像。',
        badges: ['WIP / Labs 分支', '手机 / 多视角', '环形拍摄引导'],
      },
      'wip-mesh-solver': {
        category: 'WIP · 声学求解',
        title: '3D 头耳网格与声学求解管线 (WIP / Labs)',
        description: '实验性水密头耳表面网格重建与边界声学求解管线，目标面向未来自定义 .sofa 档案生成。',
        badges: ['WIP / Labs 分支', '头耳 3D 网格', '未来自定义 .sofa'],
      },
      'wip-experimental-labs': {
        category: 'Labs · Ctrl+9 与源码',
        title: '实验性实验室 (Ctrl+9) — Ozaki-2 精度与可选源码编译',
        description: '在应用内按 Ctrl+9 解锁含 Ozaki-2 扩展精度测试的实验面板，并附带面向贡献者的开源客户端可选源码编译说明。',
        badges: ['Ctrl+9 解锁', 'Ozaki-2 扩展精度', '贡献者可选源码构建'],
      },
    },
    backends: {
      'linux-pipewire': {
        summary: 'Linux 主力实时后端：提供虚拟多声道接收器、SCHED_FIFO 实时调度、内存锁定与无爆音 A/B 切换。',
        features: [
          'SCHED_FIFO 实时调度与锁定音频内存缓冲区',
          '零内存分配音频回调配合无锁电平遥测环形缓冲',
          '基于本地 Unix 套接字的桌面多声道监听控制',
        ],
      },
      'linux-jack': {
        summary: '直接注册 1..64 个 JACK 空间输入端口与校准双耳立体声输出，融入专业 Linux 跳线盘。',
        features: [
          '1..64 个独立输入端口直接映射至虚拟房间扬声器',
          '与工作室 JACK 主时钟同步的无锁固定周期回调',
          '精确到采样的端口延迟遥测 (gui.jack_query_status)',
        ],
      },
      'linux-alsa': {
        summary: '通过 hw:、plughw: 与 default 直连硬件 DAC，并采用确定性 5 格式 PCM 协商阶梯避免桌面强制重采样。',
        features: [
          '直接枚举硬件端点 (gui.alsa_list_devices)',
          '确定性 5 格式硬件 PCM 协商实现位透明回放',
          '精确硬件缓冲延迟直接汇总至 Samples / PDC',
        ],
      },
      'win-wasapi': {
        summary: 'Windows 事件驱动后端：兼顾进程排除式共享回环监听与 MMCSS Pro Audio 独占 DAC 低延迟输出。',
        features: [
          '带自排除防回授的事件驱动共享模式回环采集',
          '独占模式 (--mode exclusive) 实现低延迟位透明输出',
          '仅限当前用户的本地 Windows 命名管道，拒绝远程连接',
        ],
      },
      'win-asio': {
        summary: '净室实现的 Windows ASIO 主机与面向 ASIO DAW 的 “ABRAS Virtual ASIO” 多声道虚拟驱动。',
        features: [
          '枚举已安装 ASIO 驱动、缓冲大小并打开原生控制面板',
          '“ABRAS Virtual ASIO” 将多声道 DAW 总线直接送入监听',
          '驱动往返采样延迟准确计入 asio_driver_samples 与总 PDC',
        ],
      },
    },
    pluginTabs: {
      easy: { label: '简易模式', summary: '两步引导向导，集成通用人群供体选择、耳机/房间配对与即时档案合成。' },
      room: { label: '房间与音箱', summary: '11 个建筑精细化空间（BS.1116 RFZ + 机架、SMPTE 障板/阶梯、6 大音乐厅，可切球面）+ 3 厅堂、3D 导入、DIY 箱体与 44 声道 BRIR。' },
      head: { label: '供体与 HpTF EQ', summary: '通用人群供体（#1 PP91–#5 PP62、139-Avg、.sofa）、统一 DIY 目标（10 段倍频程）与参量编辑器及最终 IR 高频旁通（4–20 kHz，默认 9.1 kHz）。' },
      upmix: { label: '上混 (N → M)', summary: '68 格式 (1..64 声道)、Fold-Down Lock、自动发现解码器 (harletty/orender/truehdd)、三段 LFE 与分区独奏。' },
      master: { label: '母带机架', summary: 'Unmask EQ、Detail & Contrast、8 风格真峰值限制器与主动 90% 峰值换能器保护。' },
      monitor: { label: '监听 / ABX / PDC', summary: '等响度 A/B、加盐盲测 ABX、后端检查与实时 Samples / PDC 监视器。' },
    },
    pdcStages: {
      spatial: { stage: '空间房间与双耳渲染', note: '实时房间合成与头部档案帧窗口' },
      upmix: { stage: '通用空间上混 (N → M)', note: '相位一致多声道分析与 Fold-Down Lock' },
      hptf: { stage: 'Room Correction 与 HpTF EQ', note: '线性相位房间校正、HpTF 与 Fit-to-Target 滤波器' },
      unmask: { stage: 'Unmask EQ 处理级', note: '动态频谱去掩蔽分析窗口' },
      enhance: { stage: 'Detail & Contrast 处理级', note: '线性相位 9 段微动态处理帧' },
      limiter: { stage: '真峰值限制器 (前瞻)', note: '5.0 ms 前瞻 + BS.1770-5 过采样峰值保护' },
      preroll: { stage: '本地中继预缓冲', note: '无锁 ABR1 本地 IPC 抖动吸收缓冲' },
      asio: { stage: 'ASIO 驱动偏移（可选）', note: '硬件或虚拟 ASIO 驱动上报的往返延迟' },
    },
    refCards: {
      'ref-cli': {
        title: '命令行控制器与离线批处理',
        summary: '每行输出紧凑 JSON 对象与类型化退出码 (0..7)，覆盖实时控制、离线 f32/f64 + CUDA 渲染、MKV-to-MKV 与自动发现解码器。',
        notes: [
          '套接字优先级：--socket → $ABRAS_DAEMON_SOCKET → 运行时目录',
          '自动发现 mkvextract/mkvmerge（ffmpeg 回退）与 harletty/orender/truehdd',
        ],
      },
      'ref-ipc': {
        title: '本地 Worker JSON-RPC 与 ABR1 PCM',
        summary: '仅限本地 Unix 套接字与 Windows 命名管道，承载 Control v1/v2、ABS1 多路 RPC 与 28 字节头 ABR1 二进制 PCM。',
        notes: [
          '28 个类型化 gui.* / cli.invoke 操作 + 6 个 ABS1 事件流',
          '零网络监听 — 严格限定本机 IPC',
        ],
      },
      'ref-mcp': {
        title: 'JSON-RPC 2.0 MCP 服务器 (abras-mcp)',
        summary: '通过标准 stdio JSON-RPC 2.0 (MCP 2025-11-25) 接入本地自动化与 AI 助手，默认 6 个只读工具，17 个写入工具受控开启。',
        notes: [
          '开箱即用 6 个只读诊断与规划工具',
          '17 个变更工具需同时启用 --enable-writes 与服务端写权限',
        ],
      },
    },
    installTabs: {
      'linux-releases': {
        label: 'Linux 预编译版',
        badge: 'LINUX x86-64-v2 / v3 / v4 · FMA 与 NO-FMA',
        title: 'Linux — 预编译 AppImage、Engine Worker 与 VST3/CLAP',
        summary: '直接从 GitHub Releases 下载开箱即用的 Linux 安装包，无需编译源码：按 CPU 层级（x86-64-v2 / v3 / v4）与 FMA / No-FMA 获取 Open GUI AppImage + VST3/CLAP 与配对 abras-worker。',
        steps: [
          '零编译：ABRAS.AppImage、VST3/CLAP 插件与 Engine Worker 直接在 GitHub Releases 发布。',
          '提供 x86-64-v2、x86-64-v3 (AVX2/FMA3) 与 x86-64-v4 (AVX-512)，各含 Fast-Math (FMA) 与 No-FMA 版本。',
          '实时监听自动连接 PipeWire RT、JACK RT 或 Direct ALSA。',
        ],
        note: '请为 Open GUI 与 abras-worker 选择相同的 CPU 层级与 FMA / No-FMA 风味。贡献者源码编译说明位于页面底部 WIP 与实验室。',
      },
      'windows-releases': {
        label: 'Windows 预编译版',
        badge: 'WINDOWS x86-64-v2 / v3 / v4 · FMA 与 NO-FMA',
        title: 'Windows x64 — 预编译 Open GUI、Engine Worker 与 VST3/CLAP',
        summary: '直接从 GitHub Releases 下载 Windows 预编译 .zip 包，无需任何编译环境：解压对应 CPU 层级与 FMA / No-FMA 的 Open GUI/CLI/MCP + VST3/CLAP DLL + abras-worker.exe 即可使用。',
        steps: [
          '预编译 .zip 包含 bin\\abras-gui.exe、bin\\abras.exe、bin\\abras-mcp.exe、VST3/CLAP DLL 及 libexec\\abras\\abras-worker.exe。',
          '覆盖 x86-64-v2、v3、v4 三个层级，均提供默认 Fast-Math (FMA) 与纯净 No-FMA 风味。',
          '支持 WASAPI 共享/独占或 ASIO / “ABRAS Virtual ASIO”，通过所有者专属本地命名管道通信。',
        ],
        note: '简易模式亦可直接导出 14 声道 HeSuVi WAV + Equalizer APO config.txt，无需系统音频挂钩。',
      },
      'cpu-tiers-fma': {
        label: 'CPU 层级与 FMA / No-FMA',
        badge: 'x86-64-v2 / v3 / v4 · ENGINE WORKER + OPEN GUI',
        title: 'CPU 微架构层级与 Fast-Math (FMA) 对比 No-FMA 选择矩阵',
        summary: '每次 GitHub Release 均同时发布 Engine Worker (abras-worker) 与 Open GUI / 客户端及 DAW 插件，完整覆盖三个 x86-64 层级与两种浮点风味。',
        steps: [
          '2015 年后的主流电脑均支持 x86-64-v3；旧款 CPU 选 v2，支持 AVX-512 的工作站选 v4。',
          '日常推荐默认 Fast-Math (FMA) 以获取最高吞吐；No-FMA 禁用融合乘加收缩以确保跨平台严格 IEEE-754 一致性。',
          'Open GUI 与配对 Engine Worker 始终按相同层级 + 风味成对发布于 GitHub Releases。',
        ],
        note: '应用内离线批处理亦可独立切换 f32（默认 2× 速度与减半内存）与 f64 精度。',
      },
      'object-mkv-setup': {
        label: '对象解码器与 MKV',
        badge: '自动发现外部工具 · 零进程内链接',
        title: '可选伴随工具 — 对象音频解码器与 MKVToolNix',
        summary: '一次安装系统级对象解码器与 MKVToolNix，ABRAS 在 Linux 与 Windows 上自动发现（附带 ffmpeg 无缝回退与设置路径覆盖），绝不在进程内链接第三方解码库。',
        steps: [
          '对象解码桥接自动发现 harletty、omniphony/orender 与 truehdd，并动态更新上混器与房间音箱布局。',
          'MKV-to-MKV 影视管线自动发现 mkvextract 与 mkvmerge，缺失时无缝回退至 ffmpeg。',
          '所有外部工具均通过系统管道隔离运行，ABRAS 进程内零第三方解码库链接。',
        ],
        note: '两者均为可选工具 — 立体声、环绕声、Ambisonics、WAV/FLAC/MKA 渲染与实时监听无需它们即可开箱运行。',
      },
    },
  },
};

export function localizeRoom(
  locale: Locale,
  id: HeroRoomId,
  fallbackName: string,
  fallbackNote: string,
): RoomText {
  if (locale === 'en') return { name: fallbackName, note: fallbackNote };
  return CATALOG_PACKS[locale].rooms[id] ?? { name: fallbackName, note: fallbackNote };
}

export function localizePreset(
  locale: Locale,
  id: HeroPresetId,
  fallback: { buttonLabel: string; fullName: string; layerSummary: string; routingNote: string },
): { buttonLabel: string; fullName: string; layerSummary: string; routingNote: string } {
  if (locale === 'en') return fallback;
  const ov = CATALOG_PACKS[locale].presets[id];
  if (!ov) return fallback;
  return {
    buttonLabel: ov.buttonLabel ?? fallback.buttonLabel,
    fullName: ov.fullName,
    layerSummary: ov.layerSummary,
    routingNote: ov.routingNote,
  };
}

export function localizeCategory(locale: Locale, id: 'all' | FormatCategoryId, fallback: string): string {
  if (locale === 'en') return fallback;
  return CATALOG_PACKS[locale].categories[id] ?? fallback;
}

export function localizeZone(locale: Locale, zone: SpatialZone): string {
  if (locale === 'en') return zone;
  return CATALOG_PACKS[locale].zones[zone] ?? zone;
}

export function localizeScreenshot(locale: Locale, item: AppScreenshotItem): AppScreenshotItem {
  if (locale === 'en') return item;
  const ov = CATALOG_PACKS[locale].screenshots[item.id];
  if (!ov) return item;
  return {
    ...item,
    tabLabel: ov.tabLabel,
    badge: ov.badge,
    title: ov.title,
    caption: ov.caption,
    alt: ov.alt,
    highlights: ov.highlights,
  };
}

export function localizeGuideTier(locale: Locale, tier: GuideTierSpec): GuideTierSpec {
  if (locale === 'en') return tier;
  const ov = CATALOG_PACKS[locale].guideTiers[tier.id];
  if (!ov) return tier;
  return {
    ...tier,
    tabLabel: ov.tabLabel,
    tabSub: ov.tabSub,
    eyebrow: ov.eyebrow,
    title: ov.title,
    lead: ov.lead,
    audience: ov.audience,
    steps: tier.steps.map((s, idx) => ({
      ...s,
      title: ov.steps[idx]?.title ?? s.title,
      detail: ov.steps[idx]?.detail ?? s.detail,
      tag: ov.steps[idx]?.tag ?? s.tag,
    })),
    highlights: tier.highlights.map((h, idx) => ({
      ...h,
      label: ov.highlights[idx]?.label ?? h.label,
      value: ov.highlights[idx]?.value ?? h.value,
    })),
    checklistTitle: ov.checklistTitle,
    checklist: ov.checklist,
    jumpLabel: ov.jumpLabel,
  };
}

export function localizeStudioCard(
  locale: Locale,
  group: 'spatial' | 'mastering' | 'wip',
  item: StudioCardItem,
): StudioCardItem {
  if (locale === 'en') return item;
  const pack = CATALOG_PACKS[locale];
  const ov =
    group === 'spatial'
      ? pack.spatialCards[item.id]
      : group === 'mastering'
        ? pack.masteringCards[item.id]
        : pack.wipCards[item.id];
  if (!ov) return item;
  return {
    ...item,
    category: ov.category,
    title: ov.title,
    description: ov.description,
    badges: ov.badges ?? item.badges,
    spec: {
      ...item.spec,
      title: ov.title,
      summary: ov.description,
    },
  };
}

export function localizeBackend(locale: Locale, item: BackendSpec): BackendSpec {
  if (locale === 'en') return item;
  const ov = CATALOG_PACKS[locale].backends[item.id];
  if (!ov) return item;
  return {
    ...item,
    name: ov.name ?? item.name,
    summary: ov.summary,
    features: ov.features,
    spec: {
      ...item.spec,
      summary: ov.summary,
      highlights: ov.features,
    },
  };
}

export function localizePluginTab(
  locale: Locale,
  tab: { id: string; label: string; summary: string },
): { id: string; label: string; summary: string } {
  if (locale === 'en') return tab;
  const ov = CATALOG_PACKS[locale].pluginTabs[tab.id];
  return ov ? { id: tab.id, label: ov.label, summary: ov.summary } : tab;
}

export function localizePdcStage(locale: Locale, row: PdcStageRow): PdcStageRow {
  if (locale === 'en') return row;
  const ov = CATALOG_PACKS[locale].pdcStages[row.id];
  return ov ? { ...row, stage: ov.stage, note: ov.note } : row;
}

export function localizeRefCard(locale: Locale, card: ReferenceCard): ReferenceCard {
  if (locale === 'en') return card;
  const ov = CATALOG_PACKS[locale].refCards[card.id];
  if (!ov) return card;
  return {
    ...card,
    title: ov.title,
    summary: ov.summary,
    notes: ov.notes,
    spec: {
      ...card.spec,
      title: ov.title,
      summary: ov.summary,
    },
  };
}

export function localizeInstallTab(locale: Locale, tab: InstallTabSpec): InstallTabSpec {
  if (locale === 'en') return tab;
  const ov = CATALOG_PACKS[locale].installTabs[tab.id];
  if (!ov) return tab;
  return {
    ...tab,
    label: ov.label,
    badge: ov.badge,
    title: ov.title,
    summary: ov.summary,
    steps: ov.steps,
    note: ov.note,
  };
}
