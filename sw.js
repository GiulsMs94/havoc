// Fa funzionare Havoc anche senza rete: prova online, altrimenti usa la copia salvata.
const CACHE = 'ghisa-files';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'icon.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(e.request, { ignoreSearch: true });
    const online = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    if (!saved) return online;
    // Con rete lenta (palestra) dopo 2 secondi si apre la copia salvata.
    const wait = new Promise(r => setTimeout(() => r(saved), 2000));
    return Promise.race([online.catch(() => saved), wait]);
  })());
});
