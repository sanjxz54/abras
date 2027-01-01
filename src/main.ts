import './styles.css';
import { setupUxSettings } from './ux-settings';
import { setupI18n, t } from './i18n';
import {
  selectGuideTier,
  setupHeroSceneControls,
  setupSections,
  updateHeroSceneReadout,
} from './sections';
import { setupModals, showModal } from './modals';
import { setupChrome, showToast } from './chrome';
import { setupPwa } from './pwa';
import { startSmoke } from './smoke';
import { startHeroDome } from './hero-dome';
import { startConstellation } from './constellation';
import { setupReveal, setupCardTilt, setupRipple } from './reveal';
import { logError } from './logger';

function safely(label: string, setup: () => void): void {
  try {
    setup();
  } catch (err) {
    logError('Main', '%s setup failed', label, err);
  }
}

function init(): void {
  const disposers: Array<() => void> = [];

  // 1. Apply appearance palette, backdrop opacity, tone & locale before rendering widgets
  safely('ux-settings', () => {
    setupUxSettings({
      onResetToast: () => showToast(t('ux.resetToast'), 'info'),
    });
  });
  safely('i18n', setupI18n);

  // 2. Wire interactive studio sections, modals, chrome & PWA
  safely('sections', setupSections);
  safely('modals', setupModals);
  safely('chrome', () => {
    setupChrome({
      onOpenShortcutsModal: (origin) => {
        const modal = document.getElementById('shortcuts-modal');
        if (modal instanceof HTMLElement) showModal(modal, origin);
      },
      onOpenLicenseModal: (origin) => {
        const modal = document.getElementById('license-modal');
        if (modal instanceof HTMLElement) showModal(modal, origin);
      },
      onSelectGuideTier: (tier) => selectGuideTier(tier, true),
    });
  });
  safely('pwa', setupPwa);

  safely('reveal', setupReveal);
  safely('tilt', setupCardTilt);
  safely('ripple', setupRipple);

  // 3. Interactive Hero 3D Spatial Constellation (14 Blender rooms + 6 speaker arrays)
  const heroCanvas = document.getElementById('hero-constellation-canvas');
  if (heroCanvas instanceof HTMLCanvasElement) {
    safely('hero-dome', () => {
      const dome = startHeroDome(heroCanvas, (state) => {
        updateHeroSceneReadout(state);
      });
      setupHeroSceneControls(dome);
      disposers.push(() => dome.dispose());
    });
  }

  // 4. Full 2D Eulerian Navier-Stokes fluid smoke engine (lazy desktop chunk)
  const smokeCanvas = document.getElementById('smoke-canvas');
  if (smokeCanvas instanceof HTMLCanvasElement) {
    safely('smoke', () => {
      disposers.push(startSmoke(smokeCanvas));
    });
  }

  // 5. Defer ambient background acoustic constellation until after first paint
  const arrayCanvas = document.getElementById('acoustic-constellation');
  if (arrayCanvas instanceof HTMLCanvasElement) {
    let disposed = false;
    let cancelDeferred: (() => void) | null = null;
    let stopConstellation: (() => void) | null = null;

    const mountConstellation = (): void => {
      cancelDeferred = null;
      if (disposed) return;
      safely('constellation', () => {
        stopConstellation = startConstellation(arrayCanvas);
      });
    };

    const rafId = requestAnimationFrame(() => {
      const timerId = window.setTimeout(mountConstellation, 0);
      cancelDeferred = () => window.clearTimeout(timerId);
    });
    cancelDeferred = () => cancelAnimationFrame(rafId);

    disposers.push(() => {
      disposed = true;
      cancelDeferred?.();
      cancelDeferred = null;
      stopConstellation?.();
      stopConstellation = null;
    });
  }

  // Dispose GPU/timer resources on unload while keeping bfcache intact
  window.addEventListener('pagehide', (e) => {
    if (e.persisted) return;
    while (disposers.length > 0) {
      const dispose = disposers.pop();
      if (dispose) safely('dispose', dispose);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
