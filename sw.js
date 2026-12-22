/* CYIS GitHub Pages service worker v14
   Do not cache the Apps Script iframe. Refresh the GitHub shell network-first. */
'use strict';
const CACHE_NAME = 'cyis-github-pages-v14';
const ASSETS = [
  './', './index.html', './manifest.json', './cyis-logo.png',
  './favicon.png', './favicon-16.png', './favicon-32.png',
  './apple-touch-icon.png', './apple-touch-icon-152.png', './apple-touch-icon-167.png',
  './cyis-icon-192.png', './cyis-icon-512.png'
];
const scopeUrl = new URL(self.registration.scope);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(ASSETS.map(async path => {
      try {
        const url = new URL(path, scopeUrl);
        const response = await fetch(url, { cache:'reload' });
        if (response.ok) await cache.put(url, response);
      } catch (error) {
        // One optional icon failing must not prevent the worker from installing.
        console.warn('CYIS asset cache skipped:', path, error);
      }
    }));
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
  if (url.origin !== self.location.origin) return; // Apps Script is never cached here.

  const isShell = request.mode === 'navigate' ||
    url.pathname === scopeUrl.pathname ||
    url.pathname.endsWith('/index.html');

  if (isShell) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, { cache:'no-store' });
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(new URL('./index.html', scopeUrl), fresh.clone());
        }
        return fresh;
      } catch (error) {
        return (await caches.match(request)) ||
          (await caches.match(new URL('./index.html', scopeUrl))) || Response.error();
      }
    })());
    return;
  }

  // Cache immutable local images/icons; fetch other same-origin files normally.
  if (/\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    })());
  }
});
