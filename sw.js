/* ==========================================================================
   Antifaz · Service worker
   --------------------------------------------------------------------------
   Sólo guarda los ARCHIVOS de la app (HTML, CSS, JS, íconos y fuentes) para
   que se pueda instalar, abra rápido y funcione sin internet. No guarda
   jugadores, puntajes ni nada de la partida: eso sigue viviendo en memoria.

   Estrategia: responde con lo guardado y, en segundo plano, descarga la
   versión más reciente para la siguiente vez que se abra la app.
   Al publicar cambios grandes, sube VERSION para limpiar lo anterior.
   ========================================================================== */
const VERSION = 'antifaz-v3';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/data.js',
  './js/sound.js',
  './js/dinos.js',
  './js/app.js',
  './assets/icon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
];

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const INDEX = new URL('./index.html', self.location).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !FONT_HOSTS.includes(url.hostname)) return;

  if (req.mode === 'navigate') {
    // Cualquier apertura de la app sirve index.html (con o sin parámetros).
    event.respondWith(fromCache(event, INDEX, () => fetch(url.href, { cache: 'no-cache' })));
  } else if (sameOrigin) {
    event.respondWith(fromCache(event, url.href, () => fetch(url.href, { cache: 'no-cache' })));
  } else {
    event.respondWith(fromCache(event, req, () => fetch(req)));
  }
});

async function fromCache(event, key, download) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(key, { ignoreSearch: typeof key === 'string' });
  const fresh = download()
    .then((res) => {
      if (res && (res.ok || res.type === 'opaque')) return cache.put(key, res.clone()).then(() => res);
      return res;
    })
    .catch(() => null);
  if (cached) {
    event.waitUntil(fresh);
    return cached;
  }
  const res = await fresh;
  return res || Response.error();
}
