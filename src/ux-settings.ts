/**
 * ABRAS Studio UX & Appearance controller:
 *  - Exact 5 ABRAS desktop app palettes (OLED default, Dark, System, Warm light, Light)
 *  - Color tone selector (Muted default, Balanced, Vivid)
 *  - Fluid Smoke On/Off + Intensity slider (15..100%, default 50%)
 *  - Constellations On/Off + Brightness slider (15..100%, default 72%)
 *  - Text Block Backdrop opacity slider (50..95%, default 80%)
 *  - Card Tilt & Motion On/Off toggle
 *  - Reset Defaults + localStorage persistence + live `abras:ux-change` broadcast
 */
import { getSiteStorageKey } from './chrome';

export type ThemeChoice = 'oled' | 'dark' | 'system' | 'warm-light' | 'light';
export type ResolvedTheme = 'oled' | 'dark' | 'warm-light' | 'light';
export type ColorTone = 'muted' | 'balanced' | 'vivid';
export type AmbientGlowMode = 'off' | 'subtle' | 'vivid';

export interface UxSettings {
  theme: ThemeChoice;
  tone: ColorTone;
  heroGradient: boolean;
  ambientGlow: AmbientGlowMode;
  smokeEnabled: boolean;
  smokeIntensity: number;
  constellationEnabled: boolean;
  constellationBrightness: number;
  plateOpacity: number;
  motionEnabled: boolean;
}

export interface UxStateSnapshot extends UxSettings {
  resolvedTheme: ResolvedTheme;
  isLight: boolean;
}

export const DEFAULT_UX_SETTINGS: Readonly<UxSettings> = {
  theme: 'oled',
  tone: 'muted',
  heroGradient: false,
  ambientGlow: 'subtle',
  smokeEnabled: true,
  smokeIntensity: 50,
  constellationEnabled: true,
  constellationBrightness: 72,
  plateOpacity: 80,
  motionEnabled: true,
};

const THEME_META_COLORS: Record<ResolvedTheme, string> = {
  oled: '#020306',
  dark: '#0d131c',
  'warm-light': '#eee8da',
  light: '#f6f9fb',
};

const STORAGE_FIELD = 'ux_settings_v2';
const LEGACY_STORAGE_FIELD = 'ux_settings_v1';
const LEGACY_DEFAULT_SMOKE_INTENSITY = 86;
const lightSchemeMql = window.matchMedia('(prefers-color-scheme: light)');

let currentSettings: UxSettings = { ...DEFAULT_UX_SETTINGS };
const listeners = new Set<(snap: UxStateSnapshot) => void>();

function clampInt(val: unknown, min: number, max: number, fallback: number): number {
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function isThemeChoice(val: unknown): val is ThemeChoice {
  return (
    val === 'oled' ||
    val === 'dark' ||
    val === 'system' ||
    val === 'warm-light' ||
    val === 'light'
  );
}

function isColorTone(val: unknown): val is ColorTone {
  return val === 'muted' || val === 'balanced' || val === 'vivid';
}

function isAmbientGlowMode(val: unknown): val is AmbientGlowMode {
  return val === 'off' || val === 'subtle' || val === 'vivid';
}

export function resolveTheme(choice: ThemeChoice): ResolvedTheme {
  if (choice === 'system') {
    return lightSchemeMql.matches ? 'warm-light' : 'oled';
  }
  return choice;
}

export function getUxSnapshot(): UxStateSnapshot {
  const resolvedTheme = resolveTheme(currentSettings.theme);
  return {
    ...currentSettings,
    resolvedTheme,
    isLight: resolvedTheme === 'warm-light' || resolvedTheme === 'light',
  };
}

function parseStoredObject(raw: string | null): Partial<UxSettings> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<UxSettings> | null;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function hydrateSettings(
  parsed: Partial<UxSettings>,
  migrateLegacySmokeDefault: boolean,
): UxSettings {
  const storedSmokeIntensity = clampInt(
    parsed.smokeIntensity,
    15,
    100,
    DEFAULT_UX_SETTINGS.smokeIntensity,
  );
  const smokeIntensity =
    migrateLegacySmokeDefault && storedSmokeIntensity === LEGACY_DEFAULT_SMOKE_INTENSITY
      ? DEFAULT_UX_SETTINGS.smokeIntensity
      : storedSmokeIntensity;

  return {
    theme: isThemeChoice(parsed.theme) ? parsed.theme : DEFAULT_UX_SETTINGS.theme,
    tone: isColorTone(parsed.tone) ? parsed.tone : DEFAULT_UX_SETTINGS.tone,
    heroGradient:
      typeof parsed.heroGradient === 'boolean'
        ? parsed.heroGradient
        : DEFAULT_UX_SETTINGS.heroGradient,
    ambientGlow: isAmbientGlowMode(parsed.ambientGlow)
      ? parsed.ambientGlow
      : DEFAULT_UX_SETTINGS.ambientGlow,
    smokeEnabled:
      typeof parsed.smokeEnabled === 'boolean'
        ? parsed.smokeEnabled
        : DEFAULT_UX_SETTINGS.smokeEnabled,
    smokeIntensity,
    constellationEnabled:
      typeof parsed.constellationEnabled === 'boolean'
        ? parsed.constellationEnabled
        : DEFAULT_UX_SETTINGS.constellationEnabled,
    constellationBrightness: clampInt(
      parsed.constellationBrightness,
      15,
      100,
      DEFAULT_UX_SETTINGS.constellationBrightness,
    ),
    plateOpacity: clampInt(
      parsed.plateOpacity,
      50,
      95,
      DEFAULT_UX_SETTINGS.plateOpacity,
    ),
    motionEnabled:
      typeof parsed.motionEnabled === 'boolean'
        ? parsed.motionEnabled
        : DEFAULT_UX_SETTINGS.motionEnabled,
  };
}

function readStoredSettings(): UxSettings {
  try {
    const v2Raw = localStorage.getItem(getSiteStorageKey(STORAGE_FIELD));
    if (v2Raw !== null) {
      const parsedV2 = parseStoredObject(v2Raw);
      return parsedV2 ? hydrateSettings(parsedV2, false) : { ...DEFAULT_UX_SETTINGS };
    }
    const v1Raw = localStorage.getItem(getSiteStorageKey(LEGACY_STORAGE_FIELD));
    const parsedV1 = parseStoredObject(v1Raw);
    if (parsedV1) {
      const migrated = hydrateSettings(parsedV1, true);
      persistSettings(migrated);
      return migrated;
    }
    return { ...DEFAULT_UX_SETTINGS };
  } catch {
    return { ...DEFAULT_UX_SETTINGS };
  }
}

function persistSettings(settings: UxSettings): void {
  try {
    localStorage.setItem(getSiteStorageKey(STORAGE_FIELD), JSON.stringify(settings));
  } catch {
    /* private/blocked storage: in-memory state still works */
  }
}

function applyToDom(snap: UxStateSnapshot): void {
  const root = document.documentElement;
  root.dataset.theme = snap.theme;
  root.dataset.resolvedTheme = snap.resolvedTheme;
  root.dataset.tone = snap.tone;
  root.dataset.glow = snap.ambientGlow;
  root.style.setProperty('--smoke-opacity', (snap.smokeIntensity / 100).toFixed(2));
  root.style.setProperty(
    '--constellation-opacity',
    (snap.constellationBrightness / 100).toFixed(2),
  );
  root.style.setProperty('--plate-alpha', (snap.plateOpacity / 100).toFixed(2));

  document.body.classList.toggle('hero-gradient-on', snap.heroGradient);
  document.body.classList.toggle('smoke-disabled', !snap.smokeEnabled);
  document.body.classList.toggle('constellation-disabled', !snap.constellationEnabled);
  document.body.classList.toggle('motion-disabled', !snap.motionEnabled);

  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.content = THEME_META_COLORS[snap.resolvedTheme];
  }
}

function broadcast(snap: UxStateSnapshot): void {
  for (const cb of listeners) {
    cb(snap);
  }
  window.dispatchEvent(new CustomEvent<UxStateSnapshot>('abras:ux-change', { detail: snap }));
}

export function onUxChange(cb: (snap: UxStateSnapshot) => void): () => void {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function updateUxSettings(patch: Partial<UxSettings>, triggerSmokePreview = false): UxStateSnapshot {
  currentSettings = {
    ...currentSettings,
    ...patch,
    smokeIntensity: clampInt(
      patch.smokeIntensity ?? currentSettings.smokeIntensity,
      15,
      100,
      DEFAULT_UX_SETTINGS.smokeIntensity,
    ),
    constellationBrightness: clampInt(
      patch.constellationBrightness ?? currentSettings.constellationBrightness,
      15,
      100,
      DEFAULT_UX_SETTINGS.constellationBrightness,
    ),
    plateOpacity: clampInt(
      patch.plateOpacity ?? currentSettings.plateOpacity,
      50,
      95,
      DEFAULT_UX_SETTINGS.plateOpacity,
    ),
  };
  persistSettings(currentSettings);
  const snap = getUxSnapshot();
  applyToDom(snap);
  broadcast(snap);
  if (triggerSmokePreview && snap.smokeEnabled) {
    window.dispatchEvent(new CustomEvent('abras:smoke-preview'));
  }
  return snap;
}

export function resetUxSettings(): UxStateSnapshot {
  return updateUxSettings({ ...DEFAULT_UX_SETTINGS }, true);
}

let uxPopoverCloseFn: ((restoreFocus?: boolean) => boolean) | null = null;

export function closeUxPopover(restoreFocus = true): boolean {
  return uxPopoverCloseFn ? uxPopoverCloseFn(restoreFocus) : false;
}

export interface UxUiHooks {
  onResetToast?: () => void;
}

export function setupUxSettings(hooks: UxUiHooks = {}): void {
  currentSettings = readStoredSettings();
  const initialSnap = getUxSnapshot();
  applyToDom(initialSnap);

  lightSchemeMql.addEventListener('change', () => {
    if (currentSettings.theme !== 'system') return;
    const snap = getUxSnapshot();
    applyToDom(snap);
    broadcast(snap);
  });

  const triggerBtn = document.getElementById('ux-settings-btn');
  const flyoutUxBtn = document.getElementById('flyout-ux-btn');
  const popover = document.getElementById('ux-popover');
  const closeBtn = document.getElementById('ux-popover-close');

  const smokeToggle = document.getElementById('ux-smoke-toggle');
  const smokeRange = document.getElementById('ux-smoke-range');
  const smokeOut = document.getElementById('ux-smoke-out');

  const constToggle = document.getElementById('ux-constellation-toggle');
  const constRange = document.getElementById('ux-constellation-range');
  const constOut = document.getElementById('ux-constellation-out');

  const plateRange = document.getElementById('ux-plate-range');
  const plateOut = document.getElementById('ux-plate-out');

  const heroGradToggle = document.getElementById('ux-hero-gradient-toggle');
  const motionToggle = document.getElementById('ux-motion-toggle');
  const resetBtn = document.getElementById('ux-reset-btn');

  const themeBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-ux-theme]'),
  );
  const toneBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-ux-tone]'),
  );
  const glowBtns = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-ux-glow]'),
  );

  const syncControls = (snap: UxStateSnapshot): void => {
    for (const btn of themeBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.uxTheme === snap.theme));
    }
    for (const btn of toneBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.uxTone === snap.tone));
    }
    for (const btn of glowBtns) {
      btn.setAttribute('aria-pressed', String(btn.dataset.uxGlow === snap.ambientGlow));
    }
    if (heroGradToggle instanceof HTMLButtonElement) {
      heroGradToggle.setAttribute('aria-pressed', String(snap.heroGradient));
    }
    if (smokeToggle instanceof HTMLButtonElement) {
      smokeToggle.setAttribute('aria-pressed', String(snap.smokeEnabled));
    }
    if (smokeRange instanceof HTMLInputElement) {
      smokeRange.value = String(snap.smokeIntensity);
      smokeRange.disabled = !snap.smokeEnabled;
    }
    if (smokeOut) smokeOut.textContent = `${snap.smokeIntensity}%`;

    if (constToggle instanceof HTMLButtonElement) {
      constToggle.setAttribute('aria-pressed', String(snap.constellationEnabled));
    }
    if (constRange instanceof HTMLInputElement) {
      constRange.value = String(snap.constellationBrightness);
      constRange.disabled = !snap.constellationEnabled;
    }
    if (constOut) constOut.textContent = `${snap.constellationBrightness}%`;

    if (plateRange instanceof HTMLInputElement) {
      plateRange.value = String(snap.plateOpacity);
    }
    if (plateOut) plateOut.textContent = `${snap.plateOpacity}%`;

    if (motionToggle instanceof HTMLButtonElement) {
      motionToggle.setAttribute('aria-pressed', String(snap.motionEnabled));
    }
  };

  syncControls(initialSnap);
  onUxChange(syncControls);

  for (const btn of themeBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.uxTheme;
      if (isThemeChoice(next)) {
        updateUxSettings({ theme: next }, true);
      }
    });
  }

  for (const btn of toneBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.uxTone;
      if (isColorTone(next)) {
        updateUxSettings({ tone: next }, true);
      }
    });
  }

  for (const btn of glowBtns) {
    btn.addEventListener('click', () => {
      const next = btn.dataset.uxGlow;
      if (isAmbientGlowMode(next)) {
        updateUxSettings({ ambientGlow: next });
      }
    });
  }

  if (heroGradToggle instanceof HTMLButtonElement) {
    heroGradToggle.addEventListener('click', () => {
      updateUxSettings({ heroGradient: !currentSettings.heroGradient });
    });
  }

  if (smokeToggle instanceof HTMLButtonElement) {
    smokeToggle.addEventListener('click', () => {
      const next = !currentSettings.smokeEnabled;
      updateUxSettings({ smokeEnabled: next }, next);
    });
  }

  if (smokeRange instanceof HTMLInputElement) {
    smokeRange.addEventListener('input', () => {
      updateUxSettings({ smokeIntensity: Number(smokeRange.value) }, true);
    });
  }

  if (constToggle instanceof HTMLButtonElement) {
    constToggle.addEventListener('click', () => {
      updateUxSettings({ constellationEnabled: !currentSettings.constellationEnabled });
    });
  }

  if (constRange instanceof HTMLInputElement) {
    constRange.addEventListener('input', () => {
      updateUxSettings({ constellationBrightness: Number(constRange.value) });
    });
  }

  if (plateRange instanceof HTMLInputElement) {
    plateRange.addEventListener('input', () => {
      updateUxSettings({ plateOpacity: Number(plateRange.value) });
    });
  }

  if (motionToggle instanceof HTMLButtonElement) {
    motionToggle.addEventListener('click', () => {
      updateUxSettings({ motionEnabled: !currentSettings.motionEnabled });
    });
  }

  if (resetBtn instanceof HTMLButtonElement) {
    resetBtn.addEventListener('click', () => {
      resetUxSettings();
      hooks.onResetToast?.();
    });
  }

  if (popover instanceof HTMLElement && triggerBtn instanceof HTMLButtonElement) {
    const setOpen = (open: boolean, restoreFocus = false): boolean => {
      const wasOpen = !popover.hidden;
      if (wasOpen === open) return false;
      popover.hidden = !open;
      popover.classList.toggle('open', open);
      triggerBtn.setAttribute('aria-expanded', String(open));
      if (open) {
        const firstFocus = popover.querySelector<HTMLElement>(
          'button:not([disabled]), input:not([disabled])',
        );
        firstFocus?.focus({ preventScroll: true });
      } else if (restoreFocus) {
        triggerBtn.focus({ preventScroll: true });
      }
      return true;
    };

    uxPopoverCloseFn = (restoreFocus = true) => setOpen(false, restoreFocus);

    triggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(popover.hidden, false);
    });

    flyoutUxBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(true, false);
    });

    closeBtn?.addEventListener('click', () => setOpen(false, true));

    document.addEventListener('click', (e) => {
      if (popover.hidden) return;
      if (
        e.target instanceof Node &&
        (popover.contains(e.target) || triggerBtn.contains(e.target))
      ) {
        return;
      }
      setOpen(false, false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popover.hidden) {
        e.preventDefault();
        e.stopPropagation();
        setOpen(false, true);
      }
    });
  }

  broadcast(initialSnap);
}
