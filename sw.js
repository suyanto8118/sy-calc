const CACHE_NAME = 'tonase-painting-v1';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './database.js',
  './app.js',
  './export.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
