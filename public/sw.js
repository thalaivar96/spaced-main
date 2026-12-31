const CACHE_NAME = 'spaced-hub-v1';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

const HUB_EXACT_FILES = new Set([
  '',
  'index.html',
  'manifest.json',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
  'apple-touch-icon.png',
]);

function isHubPath(url) {
  if (url.origin !== self.location.origin) return false;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return false;

  const relPath = url.pathname.slice(scopePath.length);
  if (HUB_EXACT_FILES.has(relPath)) return true;

  // Allowlist only the hub's own built assets; never intercept sibling apps
  // such as /spaced-calculator/ or /spaced-tasks/ under the same domain.
  if (relPath.startsWith('assets/')) return true;

  return false;
}

async function precacheHub() {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(APP_SHELL).catch(() => {});

  try {
    const res = await fetch('./index.html', { cache: 'no-cache' });
    if (!res.ok) return;
    await cache.put('./index.html', res.clone());
    const html = await res.text();
    const assetMatches = html.match(/(?:\.\/|\/)assets\/[A-Za-z0-9._-]+/g) || [];
    const uniqueAssets = [...new Set(assetMatches)].map((p) =>
      p.startsWith('/') ? `.${p}` : p
    );
    if (uniqueAssets.length > 0) {
      await cache.addAll(uniqueAssets).catch(() => {});
    }
  } catch {
    // Ignore offline precache errors cleanly.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheHub());
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME && key.startsWith('spaced-hub-'))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept or cache Firestore / Firebase endpoints.
  if (
    url.hostname === 'firestore.googleapis.com' ||
    url.hostname.includes('firebasedatabase.app')
  ) {
    return;
  }

  // Cache Google Fonts (Inter + Space Mono) cache-first for offline typography.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
      })
    );
    return;
  }

  // Strict scope guard: do NOT intercept or cache sibling apps under the same origin.
  if (!isHubPath(url)) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
