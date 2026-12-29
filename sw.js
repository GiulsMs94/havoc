// Fa funzionare Havoc anche senza rete: prova online, altrimenti usa la copia salvata.
// Makes Havoc work offline: tries the network first, otherwise uses the saved copy.
// Qui ci sono solo i file dell'app, mai i dati di chi la usa. / Only app files are cached, never user data.
const CACHE = 'ghisa-files';
const CORE = ['./', 'index.html', 'icon.png'];
const EXTRA = ['manifest.webmanifest', 'icon-192.png', 'icon-maskable.png', 'licenses/OFL-Archivo.txt'];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.allSettled(EXTRA.map(f => c.add(f)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const online = fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  e.waitUntil(online.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(e.request, { ignoreSearch: true });
    if (!saved) return online;
    // Con rete lenta (palestra) dopo 2 secondi si apre la copia salvata.
    const wait = new Promise(r => setTimeout(() => r(saved), 2000));
    return Promise.race([online.catch(() => saved), wait]);
  })());
});
