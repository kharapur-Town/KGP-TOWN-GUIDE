const CACHE_NAME = 'kgp-town-guide-v2';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './festival.jpg', './founder.jpg', './temple.jpg', './garden.jpg', './playground.jpg', './restaurant.jpg', './iit.jpg', './station-sunset.jpg', './redstation.jpg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});


