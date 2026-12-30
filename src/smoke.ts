/**
 * Desktop-only lazy facade for the Navier-Stokes pointer fluid smoke engine.
 *
 * Mobile / coarse-pointer devices hide the canvas and return immediately, so
 * smoke-engine-*.js is never fetched, parsed, or cached on phones. On desktop,
 * the engine boots on the first non-touch pointermove OR after a gentle first-
 * paint ambient swirl (when smoke is enabled and reduced-motion is off), while
 * buffering in-flight coalesced pointer coordinates so the opening mouse sweep
 * renders cleanly. Respects live pointer/motion/contrast/forced-colors queries,
 * user Studio UX preferences (`body.smoke-disabled`), and retries transient
 * offline chunk load failures.
 */
export interface PointerSample {
  x: number;
  y: number;
}

type LoaderState = 'idle' | 'loading' | 'loaded' | 'disposed';

const MAX_PENDING_POINTS = 16;
const MAX_LOAD_RETRIES = 3;
const MIN_SAMPLE_DIST_SQ = 0.25;
const AMBIENT_BOOT_DELAY_MS = 280;

interface DesktopMediaGuards {
  fine: MediaQueryList;
  reduced: MediaQueryList;
  forced: MediaQueryList;
  contrast: MediaQueryList;
}

function isSmokeEnabled(mqls: DesktopMediaGuards): boolean {
  return (
    mqls.fine.matches &&
    !mqls.reduced.matches &&
    !mqls.forced.matches &&
    !mqls.contrast.matches &&
    !document.body.classList.contains('smoke-disabled')
  );
}

function canAcceptMove(e: PointerEvent, mqls: DesktopMediaGuards): boolean {
  return (
    e.pointerType !== 'touch' &&
    isSmokeEnabled(mqls) &&
    !document.body.classList.contains('overlay-open')
  );
}

function createMediaGuards(fine: MediaQueryList): DesktopMediaGuards {
  return {
    fine,
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)'),
    forced: window.matchMedia('(forced-colors: active)'),
    contrast: window.matchMedia('(prefers-contrast: more)'),
  };
}

function setMediaSyncListeners(
  mqls: DesktopMediaGuards,
  handler: () => void,
  attach: boolean,
): void {
  const list = [mqls.fine, mqls.reduced, mqls.forced, mqls.contrast];
  for (const mql of list) {
    if (attach) {
      mql.addEventListener('change', handler);
    } else {
      mql.removeEventListener('change', handler);
    }
  }
}

function pushEventSamples(target: PointerSample[], e: PointerEvent): void {
  const coalesced = e.getCoalescedEvents?.() ?? null;
  const events = coalesced && coalesced.length > 0 ? coalesced : [e];
  for (const pt of events) {
    const prev = target.length > 0 ? target[target.length - 1] : undefined;
    if (prev) {
      const dx = pt.clientX - prev.x;
      const dy = pt.clientY - prev.y;
      if (dx * dx + dy * dy < MIN_SAMPLE_DIST_SQ) continue;
    }
    target.push({ x: pt.clientX, y: pt.clientY });
    if (target.length > MAX_PENDING_POINTS) {
      target.shift();
    }
  }
}

function buildAmbientSwirlSamples(): PointerSample[] {
  const w = Math.max(320, window.innerWidth);
  const h = Math.max(240, window.innerHeight);
  const pts: PointerSample[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const x = w * (0.14 + 0.72 * u);
    const y = h * (0.30 + 0.16 * Math.sin(u * Math.PI * 1.65) - 0.06 * u);
    pts.push({ x, y });
  }
  return pts;
}

export function startSmoke(canvas: HTMLCanvasElement): () => void {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!fine.matches) {
    canvas.hidden = true;
    return () => {};
  }

  const mqls = createMediaGuards(fine);

  let state: LoaderState = 'idle';
  let retries = 0;
  let stopEngine: (() => void) | null = null;
  let pendingPoints: PointerSample[] = [];
  let ambientRaf = 0;
  let ambientTimer = 0;

  canvas.style.visibility = 'hidden';

  const clearAmbientBoot = (): void => {
    if (ambientRaf) {
      cancelAnimationFrame(ambientRaf);
      ambientRaf = 0;
    }
    if (ambientTimer) {
      window.clearTimeout(ambientTimer);
      ambientTimer = 0;
    }
  };

  const bodyObserver = new MutationObserver(() => {
    if (state === 'idle') sync();
  });
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  const detachLoaderListeners = (): void => {
    clearAmbientBoot();
    bodyObserver.disconnect();
    document.removeEventListener('pointermove', boot);
    document.removeEventListener('pointermove', collect);
    window.removeEventListener('online', onOnline);
    window.removeEventListener('abras:smoke-preview', onPreviewRequest);
    setMediaSyncListeners(mqls, sync, false);
  };

  const collect = (e: PointerEvent): void => {
    if (state !== 'loading' || !canAcceptMove(e, mqls)) return;
    pushEventSamples(pendingPoints, e);
  };

  const onOnline = (): void => {
    if (state !== 'idle') return;
    sync();
  };

  const loadEngine = (): void => {
    void import('./smoke-engine')
      .then(({ startSmokeEngine }) => {
        const batch = pendingPoints;
        pendingPoints = [];
        detachLoaderListeners();
        if (state === 'disposed') return;
        state = 'loaded';
        stopEngine = startSmokeEngine(canvas, batch);
      })
      .catch(() => {
        document.removeEventListener('pointermove', collect);
        pendingPoints = [];
        if (state === 'disposed') return;
        retries += 1;
        state = 'idle';
        canvas.hidden = true;
        canvas.style.visibility = 'hidden';
        if (retries < MAX_LOAD_RETRIES) {
          if (navigator.onLine) {
            sync();
          } else {
            window.addEventListener('online', onOnline, { once: true });
          }
        }
      });
  };

  const bootWithSamples = (samples: PointerSample[]): void => {
    if (state !== 'idle') return;
    clearAmbientBoot();
    state = 'loading';
    document.removeEventListener('pointermove', boot);
    pendingPoints = samples.slice(-MAX_PENDING_POINTS);
    document.addEventListener('pointermove', collect, { passive: true });
    loadEngine();
  };

  const boot = (e: PointerEvent): void => {
    if (state !== 'idle' || !canAcceptMove(e, mqls)) return;
    const pts: PointerSample[] = [];
    pushEventSamples(pts, e);
    bootWithSamples(pts);
  };

  const onPreviewRequest = (): void => {
    if (state !== 'idle') return;
    if (!isSmokeEnabled(mqls) || document.hidden || document.body.classList.contains('overlay-open')) {
      return;
    }
    bootWithSamples(buildAmbientSwirlSamples());
  };

  const scheduleAmbientBoot = (): void => {
    clearAmbientBoot();
    if (state !== 'idle' || !isSmokeEnabled(mqls) || document.hidden) return;
    ambientRaf = requestAnimationFrame(() => {
      ambientRaf = 0;
      ambientTimer = window.setTimeout(() => {
        ambientTimer = 0;
        if (
          state !== 'idle' ||
          !isSmokeEnabled(mqls) ||
          document.hidden ||
          document.body.classList.contains('overlay-open')
        ) {
          return;
        }
        bootWithSamples(buildAmbientSwirlSamples());
      }, AMBIENT_BOOT_DELAY_MS);
    });
  };

  const sync = (): void => {
    if (state !== 'idle') return;
    const enabled = isSmokeEnabled(mqls);
    canvas.hidden = !enabled;
    canvas.style.visibility = 'hidden';
    if (enabled) {
      document.addEventListener('pointermove', boot, { passive: true });
    } else {
      clearAmbientBoot();
      document.removeEventListener('pointermove', boot);
    }
  };

  setMediaSyncListeners(mqls, sync, true);
  window.addEventListener('abras:smoke-preview', onPreviewRequest);
  sync();
  scheduleAmbientBoot();

  return () => {
    state = 'disposed';
    pendingPoints = [];
    detachLoaderListeners();
    stopEngine?.();
    stopEngine = null;
  };
}
