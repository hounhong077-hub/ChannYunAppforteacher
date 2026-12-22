/* CYIS GitHub Pages Service Worker — v12
   Network-first for the portal document so GitHub updates are not hidden by stale cache.
   Cache-first for static PNG/PWA assets for fast repeat visits. */
const CACHE_NAME = 'cyis-github-pages-v12';
const BASE_URL = new URL('./', self.registration.scope);
const SHELL_FILES = [
  './', './index.html', './manifest.json', './favicon.png',
  './apple-touch-icon.png', './apple-touch-icon-167.png',
  './apple-touch-icon-152.png', './cyis-logo.png',
  './cyis-icon-192.png', './cyis-icon-512.png',
  './favicon-16.png', './favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(SHELL_FILES.map(path => new URL(path, BASE_URL).toString()));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('cyis-github-pages-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation = request.mode === 'navigate' ||
    url.pathname === BASE_URL.pathname || url.pathname.endsWith('/index.html');

  if (isNavigation) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, {cache: 'no-cache'});
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(new URL('./index.html', BASE_URL).toString(), fresh.clone());
        }
        return fresh;
      } catch (error) {
        return (await caches.match(request)) ||
          (await caches.match(new URL('./index.html', BASE_URL).toString())) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && url.pathname.startsWith(BASE_URL.pathname)) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return cached || Response.error();
    }
  })());
});
