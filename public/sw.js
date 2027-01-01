/* Hybrid caching service worker for the ABRAS GitHub Pages site.
   - Navigations: network-first with a 1.2 s race against the cached shell.
     Every navigation fetches a unique `?_b=<timestamp>` URL with
     cache:'no-store' and redirect:'manual' so GitHub Pages' 600 s Fastly
     cache cannot serve stale HTML and captive portals pass through safely.
   - Hashed bundles (/assets/) and static icons/fonts: cache-first.
   - Every other same-origin GET: network-first with cache fallback on error
     or HTTP >= 500. version.json is never intercepted.
   - Cache Storage names are scoped per registration ("abras-site:<slug>:<build>")
     so sibling GitHub Pages sites sharing an origin never collide. */

const SCOPE = new URL(self.registration.scope).pathname;
const SLUG =
  SCOPE === '/'
    ? 'root'
    : SCOPE.replace(/^\/|\/$/g, '').replace(/\//g, '-');
const PREFIX = `abras-site:${SLUG}:`;
const VERSION = '__BUILD_ID__';
const CACHE = `${PREFIX}${VERSION}`;
const OFFLINE = new URL('offline.html', self.registration.scope).href;
const NAV_TIMEOUT = 1200;

const CACHE_FIRST = /\/(?:assets|icons|fonts)\//;
const HASHED_ASSET = /\/assets\//;

const ROOT_OWNED =
  /^\/(?:$|(?:index|guide)\.html$|rooms\/|screenshots\/|assets\/|icons\/|fonts\/|manifest\.webmanifest$|offline\.html$|404\.html$|robots\.txt$|sitemap\.xml$|preview\.(?:png|svg)$)/;

function owns(pathname) {
  return SCOPE === '/' ? ROOT_OWNED.test(pathname) : pathname.startsWith(SCOPE);
}

function stripSearch(href) {
  const url = new URL(href);
  url.search = '';
  if (url.pathname === `${SCOPE}index.html`) {
    url.pathname = SCOPE;
  }
  return url.href;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.add(new Request(OFFLINE, { cache: 'reload' })))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(PREFIX) && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      try {
        await self.registration.navigationPreload?.disable();
      } catch {
        /* navigation preload is optional */
      }
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const windowClients = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });
      for (const client of windowClients) {
        const clientUrl = new URL(client.url);
        if (
          clientUrl.origin === self.location.origin &&
          owns(clientUrl.pathname) &&
          'focus' in client
        ) {
          await client.focus();
          return;
        }
      }
      await self.clients.openWindow(self.registration.scope);
    })(),
  );
});

function freshNavigationFetch(request) {
  const url = new URL(request.url);
  url.searchParams.set('_b', Date.now().toString(36));
  return fetch(url.href, {
    cache: 'no-store',
    credentials: 'same-origin',
    redirect: 'manual',
  });
}

async function networkNavigation(event, bgWrites) {
  const request = event.request;
  const response = await freshNavigationFetch(request);
  if (response.type === 'opaqueredirect') return response;
  if (response.status >= 500) {
    throw new Error(`HTTP ${response.status}`);
  }
  if (response.ok && new URL(response.url).origin === self.location.origin) {
    const writing = caches
      .open(CACHE)
      .then((cache) => cache.put(stripSearch(request.url), response.clone()))
      .catch(() => {});
    bgWrites.push(writing);
    try {
      event.waitUntil(writing);
    } catch {
      /* event lifetime already settled */
    }
  }
  return response;
}

async function handleNavigation(event) {
  const bgWrites = [];
  const network = networkNavigation(event, bgWrites);
  let timerId;
  const timeout = new Promise((resolve) => {
    timerId = setTimeout(() => resolve(undefined), NAV_TIMEOUT);
  });

  const winner = await Promise.race([
    network.catch(() => undefined),
    timeout,
  ]);
  clearTimeout(timerId);
  if (winner) return winner;

  const cache = await caches.open(CACHE);
  const cached = await cache.match(stripSearch(event.request.url));
  if (cached) {
    event.waitUntil(
      network.catch(() => undefined).then(() => Promise.all(bgWrites)),
    );
    return cached;
  }
  try {
    return await network;
  } catch {
    return (await cache.match(OFFLINE)) || Response.error();
  }
}

async function handleCacheFirst(event) {
  const request = event.request;
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const pathname = new URL(request.url).pathname;
    const response = HASHED_ASSET.test(pathname)
      ? await fetch(request)
      : await fetch(request, { cache: 'reload' });
    if (response.ok) {
      const writing = cache.put(request, response.clone()).catch(() => {});
      try {
        event.waitUntil(writing);
      } catch {
        /* event lifetime already settled */
      }
    }
    return response;
  } catch {
    return (await cache.match(request)) || Response.error();
  }
}

async function handleNetworkFirst(event) {
  const request = event.request;
  const cache = await caches.open(CACHE);
  try {
    const response = await fetch(request, { cache: 'no-store' });
    if (response.status >= 500) {
      const cached = await cache.match(request);
      if (cached) return cached;
      return response;
    }
    if (response.ok) {
      const writing = cache.put(request, response.clone()).catch(() => {});
      try {
        event.waitUntil(writing);
      } catch {
        /* event lifetime already settled */
      }
    }
    return response;
  } catch {
    return (await cache.match(request)) || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/version.json')) return;
  if (!owns(url.pathname)) return;

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigation(event));
  } else if (CACHE_FIRST.test(url.pathname)) {
    event.respondWith(handleCacheFirst(event));
  } else {
    event.respondWith(handleNetworkFirst(event));
  }
});
