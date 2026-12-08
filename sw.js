const CACHE = 'zzr-v37';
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
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      if (hit) {
        // refresh in the background so a new version shows up on the next launch
        fetch(e.request).then(r => { if (r && r.ok) caches.open(CACHE).then(c => c.put(e.request, r)); }).catch(() => {});
        return hit;
      }
      return fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; });
    })
  );
});
