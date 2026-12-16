/*
 * Service worker de TourPlay: precache del app shell y modo offline.
 *
 * Una versión nueva se instala y espera: no se activa sola, porque borraría la caché que aún usa
 * la página abierta. La app avisa y, al pulsar «Actualizar», le pide que se active y recarga.
 */
const VERSION = '__VERSION__';
const CACHE = 'tourplay-' + VERSION;
const PRECACHE = __PRECACHE__;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
  // La página pregunta qué versión trae, para no anunciar como nueva la que ya tiene.
  if (event.data === 'version') event.ports[0]?.postMessage(VERSION);
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  // Navegación: red primero (para recibir versiones nuevas), caché si no hay conexión.
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.match('index.html')));
    return;
  }

  // Recursos: caché primero, y lo nuevo se guarda para la próxima vez.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((res) => {
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return res;
        }),
    ),
  );
});
