// Pages come from the network first, so edits show at once; the saved copy is used offline.
const CACHE = 'rajasekharan-v1';
const FILES = ['./', 'manifest.webmanifest', 'icons/192.png', 'icons/180.png',
  'fonts/anek-malayalam-malayalam-wght-normal.woff2', 'fonts/anek-malayalam-latin-wght-normal.woff2',
  'fonts/noto-serif-malayalam-malayalam-wght-normal.woff2', 'fonts/noto-serif-malayalam-latin-wght-normal.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('rajasekharan-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); }
      return res;
    }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
