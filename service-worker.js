/* Cache-first with update-on-reload */
const CACHE = 'tapflow-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './images/homepage.png',
  './images/2ndpage.png',
  './images/3rdpage.png',
  './images/4thholddown.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      const fetchPromise = fetch(event.request).then(networkResponse => {
        // update cache
        const clone = networkResponse.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, clone));
        return networkResponse;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
