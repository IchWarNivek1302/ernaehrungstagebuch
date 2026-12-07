// Hält die App-Oberfläche auf dem Handy bereit, damit sie sofort startet.
// Bei jeder neuen Version ändert sich VERSION; die App zeigt dann "Neue Version da".
const VERSION = 'tagebuch-1.29.1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', e => {
  // ?v=… umgeht auch den Zwischenspeicher von GitHub, damit wirklich die neue index.html ankommt
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => fetch(new Request(f + (f.includes('?') ? '&' : '?') + 'v=' + encodeURIComponent(VERSION), { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(f); return c.put(f, r); })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Daten, Schriften, Produktdatenbank nie aus dem Cache
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))));
});
