const CACHE_NAME = 'hannover-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/audio/hauptbahnhof.mp3',
  '/audio/kroepcke.mp3',
  '/audio/opernhaus.mp3',
  '/audio/rathaus.mp3',
  '/audio/maschsee.mp3',
  '/audio/eilenriede.mp3',
  '/audio/zoo.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
