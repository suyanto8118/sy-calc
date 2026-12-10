const CACHE_NAME = 'tonase-painting-v1.3.0';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './database.js',
  './database_baja.js',
  './app.js',
  './manpower.js',
  './excel_export.js',
  './export.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
