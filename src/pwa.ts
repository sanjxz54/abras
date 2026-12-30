/**
 * Progressive Web App lifecycle:
 *  - Registers public/sw.js with updateViaCache: 'none'
 *  - Surfaces a non-blocking PWA Update Banner when a newer build is ready
 *  - Handles install prompt (`beforeinstallprompt`) cleanly without intrusive popups
 */
import { dismissPromptEl, isPromptDismissed, showToast } from './chrome';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

const BASE_URL = import.meta.env.BASE_URL;
const SW_UPDATE_THROTTLE_MS = 60_000;

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let pwaInitialized = false;
let pendingBuildId: string | null = null;
let waitingWorker: ServiceWorker | null = null;
let updateBannerShown = false;

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as NavigatorWithStandalone).standalone === true
  );
}

function getCurrentBuildId(): string | null {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="x-build"]');
  const content = meta?.content?.trim() ?? '';
  if (!content || content.startsWith('__')) return null;
  return content;
}

async function fetchLatestBuildId(): Promise<string | null> {
  if (navigator.onLine === false) return null;
  try {
    const versionUrl = new URL(`${BASE_URL}version.json`, window.location.href);
    if (versionUrl.origin !== window.location.origin) return null;
    versionUrl.searchParams.set('_', Date.now().toString(36));
    const response = await fetch(
      new Request(`${versionUrl.pathname}${versionUrl.search}`, {
        cache: 'no-store',
        credentials: 'same-origin',
      }),
    );
    if (!response.ok) return null;
    const data = (await response.json()) as { build?: unknown };
    return typeof data.build === 'string' && data.build.length > 0 ? data.build : null;
  } catch {
    return null;
  }
}

function showUpdateBanner(nextBuild: string | null): void {
  if (updateBannerShown) return;
  const banner = document.getElementById('pwa-update-banner');
  const textEl = document.getElementById('pwa-update-text');
  if (!(banner instanceof HTMLElement)) return;

  pendingBuildId = nextBuild;
  updateBannerShown = true;
  if (textEl) {
    textEl.textContent = nextBuild
      ? `ABRAS build ${nextBuild.slice(0, 7)} is ready.`
      : 'A newer version of ABRAS Docs is available.';
  }
  banner.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      banner.classList.add('visible');
    });
  });
}

function reloadForUpdate(): void {
  if (waitingWorker) {
    try {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } catch {
      /* ignore messaging error */
    }
  }
  try {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set('v', pendingBuildId ?? Date.now().toString(36));
    window.location.replace(nextUrl.href);
  } catch {
    window.location.reload();
  }
}

function installButton(): HTMLButtonElement | null {
  const el = document.getElementById('install-pwa');
  return el instanceof HTMLButtonElement ? el : null;
}

function showInstallPromptCard(): void {
  if (isStandalone() || !deferredPrompt || isPromptDismissed('install-prompt')) return;
  const card = document.getElementById('install-prompt');
  if (!(card instanceof HTMLElement) || card.dataset.dismissing === '1') return;
  card.hidden = false;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (card.isConnected && card.dataset.dismissing !== '1') {
        card.classList.add('show');
      }
    });
  });
}

function triggerInstall(): void {
  const prompt = deferredPrompt;
  if (!prompt) {
    showToast('Use your browser menu to install ABRAS Docs for offline access.', 'info');
    return;
  }
  deferredPrompt = null;
  const btn = installButton();
  if (btn) btn.hidden = true;
  void prompt.prompt().catch(() => {});
  void prompt.userChoice.catch(() => {});
}

function isOwnServiceWorker(ownSwPath: string): boolean {
  const controller = navigator.serviceWorker.controller;
  if (!controller) return false;
  try {
    return new URL(controller.scriptURL, window.location.href).pathname === ownSwPath;
  } catch {
    return false;
  }
}

function registerServiceWorker(): void {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;

  const ownSwPath = new URL(`${BASE_URL}sw.js`, window.location.href).pathname;
  let hasOwnController = isOwnServiceWorker(ownSwPath);
  let lastCheck = 0;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    const nowOwn = isOwnServiceWorker(ownSwPath);
    if (!hasOwnController) {
      hasOwnController = nowOwn;
      return;
    }
    hasOwnController = nowOwn;
    if (!nowOwn) return;
    const currentBuild = getCurrentBuildId();
    void fetchLatestBuildId().then((latestBuild) => {
      if (latestBuild && currentBuild && latestBuild !== currentBuild) {
        showUpdateBanner(latestBuild);
      }
    });
  });

  navigator.serviceWorker
    .register(`${BASE_URL}sw.js`, { updateViaCache: 'none' })
    .then((registration) => {
      const checkUpdate = (): void => {
        const now = Date.now();
        if (now - lastCheck < SW_UPDATE_THROTTLE_MS) return;
        lastCheck = now;
        void registration.update().catch(() => {});
        const currentBuild = getCurrentBuildId();
        if (currentBuild) {
          void fetchLatestBuildId().then((latest) => {
            if (latest && latest !== currentBuild) showUpdateBanner(latest);
          });
        }
      };

      if (registration.waiting) {
        waitingWorker = registration.waiting;
        showUpdateBanner(null);
      }

      registration.addEventListener('updatefound', () => {
        const installing = registration.installing;
        if (!installing) return;
        installing.addEventListener('statechange', () => {
          if (installing.state === 'installed' && navigator.serviceWorker.controller) {
            waitingWorker = installing;
            showUpdateBanner(null);
          }
        });
      });

      if (document.readyState === 'complete') checkUpdate();
      else window.addEventListener('load', checkUpdate, { once: true });

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkUpdate();
      });

      window.setInterval(() => {
        if (document.visibilityState === 'visible') checkUpdate();
      }, 1_800_000);
    })
    .catch(() => {});
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  if (isStandalone()) return;
  deferredPrompt = e as BeforeInstallPromptEvent;
  if (pwaInitialized) {
    const btn = installButton();
    if (btn) btn.hidden = false;
    window.setTimeout(showInstallPromptCard, 5000);
  }
});

export function setupPwa(): void {
  pwaInitialized = true;
  const installBtn = installButton();

  if (isStandalone()) {
    if (installBtn) installBtn.hidden = true;
  } else if (deferredPrompt) {
    if (installBtn) installBtn.hidden = false;
    window.setTimeout(showInstallPromptCard, 5000);
  }

  installBtn?.addEventListener('click', triggerInstall);

  const installCard = document.getElementById('install-prompt');
  installCard?.querySelectorAll<HTMLButtonElement>('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.action === 'install-pwa') triggerInstall();
      if (installCard instanceof HTMLElement) dismissPromptEl(installCard);
    });
  });

  const reloadBtn = document.getElementById('pwa-update-reload');
  const dismissBtn = document.getElementById('pwa-update-dismiss');
  const banner = document.getElementById('pwa-update-banner');
  reloadBtn?.addEventListener('click', reloadForUpdate);
  dismissBtn?.addEventListener('click', () => {
    if (!(banner instanceof HTMLElement)) return;
    banner.classList.remove('visible');
    window.setTimeout(() => {
      banner.hidden = true;
    }, 240);
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (installBtn) installBtn.hidden = true;
    if (installCard instanceof HTMLElement && installCard.isConnected) {
      dismissPromptEl(installCard);
    }
  });

  registerServiceWorker();
}
