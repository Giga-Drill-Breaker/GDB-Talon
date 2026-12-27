/* GDB talón: service worker mínimo para poder instalar la app. Red primero (siempre la versión nueva si hay internet), copia guardada si no hay. */
const C = 'gdbt-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './manifest.webmanifest', './icono-192.png', './icono-512.png'])).catch(() => { })); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)).catch(() => { }); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./'))));
});
