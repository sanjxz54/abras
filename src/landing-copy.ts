import type { Locale } from './i18n';
import type { HeroRoomId } from './hero-dome';

interface LandingCopy {
  guide: string; eyebrow: string; headline: string; accent: string;
  presets: string; movies: string; games: string; music: string;
  preview: string; how: string; release: string; private: string;
  drag: string; room: string; layout: string; prev: string; next: string;
  pause: string; resume: string; close: string; back: string; forward: string;
  captions: Record<'movies' | 'games' | 'music' | 'custom', string>;
  steps: [string, string, string];
  screens: [string, string, string, string];
  names: Partial<Record<HeroRoomId, string>>;
}

export const copy: Record<Locale, LandingCopy> = {
  en: {
    guide: 'Technical guide', eyebrow: 'Spatial audio for PC', headline: 'Surround sound.', accent: 'Any headphones.',
    presets: 'Example setups', movies: 'Movies', games: 'Games', music: 'Music',
    preview: 'See the app', how: 'How it works', release: 'Coming soon for Windows and Linux', private: 'App repositories are currently private',
    drag: 'Drag to rotate', room: 'Room', layout: 'Speaker layout', prev: 'Previous room', next: 'Next room',
    pause: 'Pause rotation', resume: 'Resume rotation', close: 'Close', back: 'Previous screenshot', forward: 'Next screenshot',
    captions: {
      movies: 'ABRAS simulates a 7.1.4 cinema with dialogue up front and effects overhead.',
      games: 'Track footsteps as they move past your left shoulder and behind you.',
      music: 'Move the band out of your head and onto a stage in front of you.',
      custom: 'Pick a room and a speaker layout. ABRAS recreates both in stereo for your headphones.',
    },
    steps: [
      'Start with sound from your PC or open an audio or video file.',
      'Choose from 14 rooms and six layouts. The dots show where each virtual speaker sits.',
      'ABRAS models how sound reaches each ear, including reflections off the walls. Your headphones receive ordinary stereo.',
    ],
    screens: ['Spatial sound', 'Headphone EQ', 'File output', 'Mastering'], names: {},
  },
  ru: {
    guide: 'Руководство', eyebrow: 'Пространственный звук на ПК', headline: 'Объёмный звук.', accent: 'Любые наушники.',
    presets: 'Примеры настроек', movies: 'Кино', games: 'Игры', music: 'Музыка',
    preview: 'Интерфейс', how: 'Как это работает', release: 'Скоро на Windows и Linux', private: 'Репозитории приложения пока закрыты',
    drag: 'Потяните, чтобы повернуть', room: 'Зал', layout: 'Расположение колонок', prev: 'Предыдущий зал', next: 'Следующий зал',
    pause: 'Остановить вращение', resume: 'Включить вращение', close: 'Закрыть', back: 'Предыдущий снимок', forward: 'Следующий снимок',
    captions: {
      movies: 'Диалоги звучат перед вами, а эффекты окружают со всех сторон, даже сверху.',
      games: 'По звуку шагов слышно, как противник обходит вас слева и заходит за спину.',
      music: 'Инструменты звучат на сцене перед вами, а не внутри головы.',
      custom: 'Выберите один из 14 залов и одну из шести схем расстановки колонок. ABRAS передаст их звучание в стереонаушники.',
    },
    steps: [
      'Включите звук с компьютера или откройте аудио- или видеофайл.',
      'Выберите один из 14 залов и одну из шести схем расстановки колонок. Точки показывают, где стоят виртуальные колонки.',
      'ABRAS рассчитывает, как звук доходит до каждого уха, включая отражения от стен. На наушники поступает обычный стереосигнал.',
    ],
    screens: ['Пространственный звук', 'Эквалайзер наушников', 'Вывод в файл', 'Мастеринг'],
    names: { cinema: 'Кинозал', 'studio-live': 'Тон-зал студии', 'control-room': 'Аппаратная', 'theater-stage': 'Зал сведения', 'lecture-theatre': 'Аудитория', 'stone-church': 'Каменная церковь', 'scoring-stage': 'Оркестровая студия', 'chamber-hall': 'Камерный зал' },
  },
  de: {
    guide: 'Handbuch', eyebrow: 'Raumklang am PC', headline: 'Surround-Sound.', accent: 'Jeder Kopfhörer.',
    presets: 'Beispiele', movies: 'Filme', games: 'Spiele', music: 'Musik',
    preview: 'App ansehen', how: 'So geht’s', release: 'Bald für Windows und Linux', private: 'Die App-Repositories sind derzeit privat',
    drag: 'Zum Drehen ziehen', room: 'Raum', layout: 'Lautsprecheraufstellung', prev: 'Voriger Raum', next: 'Nächster Raum',
    pause: 'Drehung anhalten', resume: 'Weiterdrehen', close: 'Schließen', back: 'Voriges Bild', forward: 'Nächstes Bild',
    captions: {
      movies: 'Dialoge hörst du von vorne, Effekte von allen Seiten und sogar von oben.',
      games: 'Hör an den Schritten, wie jemand links an dir vorbeiläuft und sich von hinten nähert.',
      music: 'Die Band spielt auf einer Bühne vor dir statt mitten in deinem Kopf.',
      custom: 'Wähle Raum und Lautsprecher. ABRAS simuliert beides in Stereo für deine Kopfhörer.',
    },
    steps: [
      'Nutze den Ton deines PCs oder öffne eine Audio- oder Videodatei.',
      'Wähle aus 14 Räumen und sechs Aufstellungen. Die Punkte zeigen die virtuellen Lautsprecher.',
      'ABRAS berechnet, wie der Schall jedes Ohr erreicht, einschließlich der Reflexionen an den Wänden. Deine Kopfhörer erhalten ein normales Stereosignal.',
    ],
    screens: ['Raumklang', 'Kopfhörer-EQ', 'Dateiausgabe', 'Mastering'],
    names: { cinema: 'Kino', 'studio-live': 'Aufnahmeraum', 'control-room': 'Regieraum', 'theater-stage': 'Mischkino', 'lecture-theatre': 'Hörsaal', 'stone-church': 'Steinkirche', 'scoring-stage': 'Orchesterstudio', 'chamber-hall': 'Kammermusiksaal' },
  },
  es: {
    guide: 'Guía técnica', eyebrow: 'Audio espacial para PC', headline: 'Sonido envolvente.', accent: 'Tus auriculares.',
    presets: 'Ejemplos', movies: 'Cine', games: 'Juegos', music: 'Música',
    preview: 'Ver la app', how: 'Cómo funciona', release: 'Próximamente en Windows y Linux', private: 'Los repositorios de la app siguen siendo privados',
    drag: 'Arrastra para girar', room: 'Sala', layout: 'Disposición de altavoces', prev: 'Sala anterior', next: 'Sala siguiente',
    pause: 'Pausar el giro', resume: 'Reanudar el giro', close: 'Cerrar', back: 'Captura anterior', forward: 'Captura siguiente',
    captions: {
      movies: 'Escucha los diálogos de frente y los efectos a tu alrededor, incluso desde arriba.',
      games: 'Sigue los pasos de un rival que pasa por tu izquierda y se coloca detrás de ti.',
      music: 'Escucha a la banda en un escenario frente a ti, fuera de tu cabeza.',
      custom: 'Elige una sala y sus altavoces. ABRAS los recrea en estéreo para tus auriculares.',
    },
    steps: [
      'Usa el sonido de tu PC o abre un archivo de audio o vídeo.',
      'Elige entre 14 salas y seis distribuciones de altavoces virtuales. Cada punto representa uno.',
      'ABRAS simula cómo llega el sonido a cada oído, incluidos los reflejos en las paredes. Tus auriculares reciben una señal estéreo normal.',
    ],
    screens: ['Audio espacial', 'Ecualización', 'Exportación', 'Masterización'],
    names: { cinema: 'Cine', 'studio-live': 'Estudio', 'control-room': 'Sala de control', 'theater-stage': 'Sala de mezclas', 'lecture-theatre': 'Aula', 'stone-church': 'Iglesia de piedra', 'scoring-stage': 'Estudio orquestal', 'chamber-hall': 'Sala de cámara' },
  },
  ja: {
    guide: '技術ガイド', eyebrow: 'PC向け空間オーディオ', headline: 'いつものヘッドホンで', accent: 'サラウンドを。',
    presets: '設定例', movies: '映画', games: 'ゲーム', music: '音楽',
    preview: 'アプリを見る', how: '仕組み', release: 'Windows・Linux 版を近日公開', private: 'アプリのリポジトリは現在非公開です',
    drag: 'ドラッグで回転', room: '部屋', layout: 'スピーカー配置', prev: '前の部屋', next: '次の部屋',
    pause: '回転を停止', resume: '回転を再開', close: '閉じる', back: '前の画像', forward: '次の画像',
    captions: {
      movies: 'セリフは正面から、効果音は周囲や頭上から聞こえます。',
      games: '左から背後に回り込む相手の動きを、足音で追えます。',
      music: '目の前のステージでバンドが演奏しているような広がりを楽しめます。',
      custom: '部屋とスピーカーの配置を選ぶと、ABRAS がヘッドホンでその響きを再現します。',
    },
    steps: [
      'PC の音声を使うか、音声・動画ファイルを開きます。',
      '14の部屋と6つのスピーカー配置から選びます。点は仮想スピーカーの位置を示します。',
      'ABRAS が壁の反射を含めて左右の耳に届く音を計算し、通常のステレオ音声としてヘッドホンに送ります。',
    ],
    screens: ['空間オーディオ', 'ヘッドホンEQ', 'ファイル出力', 'マスタリング'],
    names: { cinema: '映画館', 'studio-live': '録音スタジオ', 'control-room': '調整室', 'theater-stage': 'ミキシングルーム', 'lecture-theatre': '講堂', 'stone-church': '石造りの教会', 'scoring-stage': '管弦楽スタジオ', 'chamber-hall': '室内楽ホール' },
  },
  zh: {
    guide: '技术指南', eyebrow: '电脑空间音频', headline: '普通耳机，', accent: '环绕立体声。',
    presets: '示例配置', movies: '电影', games: '游戏', music: '音乐',
    preview: '查看界面', how: '工作原理', release: 'Windows 和 Linux 版即将发布', private: '应用代码仓库目前为私有仓库',
    drag: '拖动旋转', room: '房间', layout: '扬声器布局', prev: '上一个房间', next: '下一个房间',
    pause: '暂停旋转', resume: '继续旋转', close: '关闭', back: '上一张', forward: '下一张',
    captions: {
      movies: '对白从正前方传来，音效从四面八方甚至头顶掠过。',
      games: '听脚步声，判断对手如何从左侧绕到你身后。',
      music: '让乐队走出脑海，登上你面前的舞台。',
      custom: '选择房间和扬声器布局，ABRAS 通过立体声耳机重现空间听感。',
    },
    steps: [
      '使用电脑的系统音频，或打开音频或视频文件。',
      '从 14 个房间和 6 种扬声器布局中选择。每个圆点代表一个虚拟扬声器。',
      'ABRAS 模拟声音到达双耳的过程，包括墙面反射。耳机接收的是普通立体声信号。',
    ],
    screens: ['空间音频', '耳机均衡', '文件输出', '母带处理'],
    names: { cinema: '电影院', 'studio-live': '录音棚', 'control-room': '控制室', 'theater-stage': '混音棚', 'lecture-theatre': '阶梯教室', 'stone-church': '石砌教堂', 'scoring-stage': '管弦乐录音棚', 'chamber-hall': '室内乐厅' },
  },
};
