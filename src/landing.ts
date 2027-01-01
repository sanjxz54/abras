import '@fontsource-variable/manrope';
import './landing.css';
import { HERO_PRESETS, HERO_ROOMS, startHeroDome, type HeroPresetId, type HeroRoomId } from './hero-dome';
import { getLocale, LOCALES, onLocaleChange, setLocale, setupI18n, type Locale } from './i18n';
import { copy } from './landing-copy';
import { setupPwa } from './pwa';

// Keep links in older forum posts pointing at the corresponding reference material.
const guideSections = ['guides', 'screenshots', 'spatial', 'hrtf-benchmark', 'mastering', 'backends', 'install', 'wip-labs'];
function followGuideLink() {
  if (!guideSections.includes(location.hash.slice(1))) return false;
  location.replace('./guide.html' + location.search + location.hash);
  return true;
}

const scenes = {
  movies: { room: 'cinema', layout: '7.1.4' },
  games: { room: 'control-room', layout: '5.1' },
  music: { room: 'studio-live', layout: '2.0' },
} as const;
const rooms = HERO_ROOMS.filter(room => !room.freeField);
const screens = ['sound-donor-room', 'room-hptf-eq', 'offline-decoders-mkv', 'mastering-rack'];

function setupLanding() {
  setupI18n();
  const language = document.querySelector<HTMLSelectElement>('#language')!;
  for (const locale of LOCALES) language.add(new Option(locale.nativeName, locale.code));
  language.onchange = () => setLocale(language.value as Locale);

  const room = document.querySelector<HTMLSelectElement>('#hero-room-select')!;
  const layout = document.querySelector<HTMLSelectElement>('#layout')!;
  const canvas = document.querySelector<HTMLCanvasElement>('#hero-constellation-canvas')!;
  const sceneButtons = document.querySelectorAll<HTMLButtonElement>('[data-scene]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const spin = document.querySelector<HTMLButtonElement>('#spin')!;
  const dome = startHeroDome(canvas, undefined, { room: scenes.movies.room, labels: false });
  let autoRotate = !motion.matches;
  for (const item of rooms) room.add(new Option(item.name, item.id));
  for (const preset of HERO_PRESETS) layout.add(new Option(preset.buttonLabel, preset.id));
  room.value = scenes.movies.room;
  layout.value = scenes.movies.layout;

  function setRotation(enabled: boolean) {
    autoRotate = enabled;
    dome.setAutoRotate(enabled);
    const strings = copy[getLocale()];
    spin.ariaLabel = enabled ? strings.pause : strings.resume;
    spin.title = spin.ariaLabel;
    spin.querySelector('use')!.setAttribute('href', enabled ? '#pause' : '#resume');
  }
  spin.onclick = () => setRotation(!autoRotate);
  spin.onkeydown = event => {
    const dx = event.key === 'ArrowLeft' ? -32 : event.key === 'ArrowRight' ? 32 : 0;
    const dy = event.key === 'ArrowUp' ? -18 : event.key === 'ArrowDown' ? 18 : 0;
    if (!dx && !dy) return;
    event.preventDefault();
    setRotation(false);
    dome.orbit(dx, dy);
  };
  motion.onchange = () => setRotation(!motion.matches);

  function refreshScene() {
    const name = room.selectedOptions[0].text;
    document.querySelector('#room-name')!.textContent = name;
    document.querySelector('#layout-name')!.textContent = layout.value === '7oa' ? 'HOA 7' : layout.value;
    const label = name + ' · ' + layout.selectedOptions[0].text;
    canvas.ariaLabel = label;
    document.querySelector('#scene-description')!.textContent = label;
    let active: keyof typeof scenes | 'custom' = 'custom';
    for (const button of sceneButtons) {
      const key = button.dataset.scene as keyof typeof scenes;
      const scene = scenes[key];
      const selected = scene.room === room.value && scene.layout === layout.value;
      button.setAttribute('aria-pressed', String(selected));
      if (selected) active = key;
    }
    document.querySelector('.summary')!.textContent = copy[getLocale()].captions[active];
  }

  function applySelection() {
    dome.setRoom(room.value as HeroRoomId);
    dome.setPreset(layout.value as HeroPresetId);
    refreshScene();
  }
  room.onchange = layout.onchange = applySelection;
  for (const button of sceneButtons) {
    button.onclick = () => {
      const choice = scenes[button.dataset.scene as keyof typeof scenes];
      room.value = choice.room;
      layout.value = choice.layout;
      applySelection();
    };
  }
  function stepRoom(direction: number) {
    room.selectedIndex = (room.selectedIndex + direction + rooms.length) % rooms.length;
    applySelection();
  }
  document.querySelector<HTMLButtonElement>('#prev')!.onclick = () => stepRoom(-1);
  document.querySelector<HTMLButtonElement>('#next')!.onclick = () => stepRoom(1);

  const gallery = document.querySelector<HTMLDialogElement>('#gallery')!;
  const explanation = document.querySelector<HTMLDialogElement>('#explanation')!;
  const link = gallery.querySelector<HTMLAnchorElement>('.screen')!;
  const image = link.querySelector('img')!;
  let slide = 0;
  function showSlide(direction: number) {
    slide = (slide + direction + screens.length) % screens.length;
    image.alt = 'ABRAS · ' + copy[getLocale()].screens[slide];
    link.href = image.src = import.meta.env.BASE_URL + 'screenshots/app-' + screens[slide] + '.webp';
    gallery.querySelector('h2')!.textContent = image.alt;
    gallery.querySelector('.pager span')!.textContent = (slide + 1) + ' / ' + screens.length;
  }
  gallery.querySelector<HTMLButtonElement>('.prev')!.onclick = () => showSlide(-1);
  gallery.querySelector<HTMLButtonElement>('.next')!.onclick = () => showSlide(1);
  gallery.onkeydown = event => {
    if (event.key === 'ArrowLeft') showSlide(-1);
    if (event.key === 'ArrowRight') showSlide(1);
  };
  for (const dialog of [gallery, explanation]) {
    dialog.querySelector<HTMLButtonElement>('.close')!.onclick = () => dialog.close();
    dialog.onclick = event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    };
    dialog.onclose = () => document.body.classList.remove('overlay-open');
  }
  document.querySelector<HTMLButtonElement>('#preview')!.onclick = () => {
    showSlide(0);
    gallery.showModal();
    document.body.classList.add('overlay-open');
  };
  document.querySelector<HTMLButtonElement>('#how')!.onclick = () => {
    explanation.showModal();
    document.body.classList.add('overlay-open');
  };

  function translate() {
    const locale = getLocale();
    const strings = copy[locale];
    language.value = locale;
    document.title = 'ABRAS — ' + strings.headline + ' ' + strings.accent;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content =
      strings.captions.custom + ' ' + strings.release + '.';
    for (const node of document.querySelectorAll<HTMLElement>('[data-copy],[data-label]')) {
      const key = node.dataset.copy ?? node.dataset.label;
      const value = strings[key as keyof typeof strings];
      if (typeof value !== 'string') throw Error('Missing translation: ' + key);
      if (node.dataset.copy) node.textContent = value;
      else node.ariaLabel = value;
    }
    explanation.querySelector('ol')!.replaceChildren(...strings.steps.map(step => {
      const li = document.createElement('li');
      li.textContent = step;
      return li;
    }));
    rooms.forEach((item, index) => {
      room.options[index].text = strings.names[item.id] ?? item.name;
    });
    refreshScene();
    setRotation(autoRotate);
  }
  onLocaleChange(translate);
  translate();
  setupPwa();
  window.addEventListener('hashchange', followGuideLink);
  window.addEventListener('pagehide', event => {
    if (!event.persisted) dome.dispose();
  });
}

if (!followGuideLink()) setupLanding();
