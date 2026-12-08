const CACHE = 'zzr-v45';
const FILES = [
  './', 'index.html', 'icon-180.png',
  'trainer/', 'trainer/index.html', 'trainer/manifest.webmanifest', 'trainer/icon-180.png', 'trainer/icon-192.png', 'trainer/icon-512.png', 'trainer/icon-maskable-512.png',
  'finder/', 'finder/index.html', 'finder/manifest.webmanifest', 'finder/icon-180.png', 'finder/icon-192.png', 'finder/icon-512.png', 'finder/icon-maskable-512.png',
  'fonts/fonts.css',
  'fonts/geologica-cyrillic-500-normal.woff2', 'fonts/geologica-cyrillic-700-normal.woff2',
  'fonts/geologica-latin-500-normal.woff2', 'fonts/geologica-latin-700-normal.woff2',
  'fonts/onest-cyrillic-400-normal.woff2', 'fonts/onest-cyrillic-500-normal.woff2', 'fonts/onest-cyrillic-600-normal.woff2',
  'fonts/onest-latin-400-normal.woff2', 'fonts/onest-latin-500-normal.woff2', 'fonts/onest-latin-600-normal.woff2'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => {
    const url = new URL(u, self.registration.scope).href;
    return fetch(new Request(url, { cache: 'reload' })).then(r => { if (r && r.ok) return c.put(url, r); }).catch(() => {});
  }))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isDoc = e.request.mode === 'navigate' || e.request.destination === 'document';
  if (isDoc) {
    // сторінки: спершу мережа (завжди свіжа версія), без мережі беремо з кешу
    e.respondWith(
      fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(r => {
        if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request.url, cp)); }
        return r;
      }).catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      if (hit) {
        fetch(e.request).then(r => { if (r && r.ok) caches.open(CACHE).then(c => c.put(e.request, r)); }).catch(() => {});
        return hit;
      }
      return fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; });
    })
  );
});
