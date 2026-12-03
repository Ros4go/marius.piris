// Atelier TAPE DECK : garde la page et le moteur audio dans le téléphone pour l'ouvrir sans réseau.
// Toujours la version en cache d'abord (ouverture instantanée), mise à jour discrète en arrière-plan.
const CACHE = 'tapedeck-c2b1d1537f';
const FILES = ['./', 'index.html', 'font.woff2', 'icon-192.png', 'manifest.json', 'worklet.js', 'engine.wasm',
  'loops/loops.json', 'loops/extrait1.mp3', 'loops/extrait2.mp3', 'loops/extrait3.mp3'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, {ignoreSearch: true});
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
