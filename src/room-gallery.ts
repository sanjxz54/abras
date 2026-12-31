import { onLocaleChange, t } from './i18n';

// Design dimensions and decay targets from the room collection in assets/rooms/models.json.
const rooms = [
  { id: 'control-room', name: 'Control Room', size: '6 × 5 × 3', rt60: 0.25 },
  { id: 'studio', name: 'Studio Live Room', size: '8 × 6 × 4', rt60: 0.45 },
  { id: 'theater', name: 'Theater Stage', size: '12 × 9.5 × 5.2', rt60: 0.42 },
  { id: 'lecture', name: 'Lecture Theatre', size: '15 × 10 × 6', rt60: 0.8 },
  { id: 'cinema', name: 'Cinema Dubbing Stage', size: '20 × 12 × 8', rt60: 0.5 },
  { id: 'musikverein', name: 'Musikverein', size: '48.8 × 19.1 × 17.75', rt60: 2.0 },
  { id: 'boston', name: 'Boston Symphony Hall', size: '38.1 × 22.9 × 18.6', rt60: 1.9 },
  { id: 'concertgebouw', name: 'Concertgebouw', size: '44 × 28 × 17', rt60: 2.0 },
  { id: 'wigmore', name: 'Wigmore Hall', size: '22.9 × 12.3 × 10.2', rt60: 1.5 },
  { id: 'carnegie', name: 'Carnegie Hall', size: '39.9 × 26 × 23.4', rt60: 1.8 },
  { id: 'basel', name: 'Stadtcasino Basel', size: '34 × 21 × 14.7', rt60: 1.8 },
  { id: 'stone-church', name: 'Stone Church', size: '30 × 15 × 12', rt60: 4.0 },
  { id: 'scoring-stage', name: 'Scoring Stage', size: '30 × 18 × 12', rt60: 1.2 },
  { id: 'chamber-hall', name: 'Chamber Hall', size: '20 × 12 × 9', rt60: 1.6 },
];

const views = ['rooms.overview', 'rooms.listener', 'rooms.reverse', 'rooms.detail', 'rooms.cutaway', 'rooms.map'] as const;

export function setupRoomGallery(): void {
  const select = document.querySelector<HTMLSelectElement>('#room-gallery-select');
  const controls = document.getElementById('room-gallery-views');
  const image = document.querySelector<HTMLImageElement>('#room-gallery-image');
  const link = document.querySelector<HTMLAnchorElement>('#room-gallery-open');
  const metrics = document.getElementById('room-gallery-metrics');
  if (!select || !controls || !image || !link || !metrics) return;

  for (const room of rooms) select.add(new Option(room.name, room.id));
  let view = 0;
  const buttons = views.map((_, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.addEventListener('click', () => {
      view = index;
      render();
    });
    controls.append(button);
    return button;
  });
  const render = (): void => {
    const room = rooms[select.selectedIndex];
    const url = import.meta.env.BASE_URL + 'rooms/' + room.id + '/' + (view + 1) + '.webp';
    image.alt = room.name + ' · ' + t(views[view]);
    link.href = url;
    image.src = url;
    metrics.textContent = room.size + ' m · ' + t('rooms.decay') + ' ' + room.rt60.toFixed(2) + ' s';
    buttons.forEach((button, index) => {
      button.textContent = t(views[index]);
      button.setAttribute('aria-pressed', String(index === view));
    });
  };
  select.addEventListener('change', render);
  onLocaleChange(render);
  render();
}
