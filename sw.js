const CACHE = 'bartenders-lab-v4-iconfix-2026-12-03-4';
const ASSETS = [
  './', './index.html', './manifest.webmanifest', './favicon-20261203.ico',
  './icons/app-icon-192-20261203.png', './icons/app-icon-512-20261203.png',
  './icons/app-icon-maskable-512-20261203.png', './icons/favicon-32-20261203.png',
  './icons/apple-touch-icon-180-20261203.png', './logo-bartenders-lab.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key.startsWith('bartenders-lab-') && key !== CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (response && response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match('./index.html'));
  }));
});
