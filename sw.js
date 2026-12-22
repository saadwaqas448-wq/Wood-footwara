const C = 'saad-v7', FONTS = 'saad-fonts';
const FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== C && k !== FONTS).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const isFont = /fonts\.(googleapis|gstatic)\.com/.test(e.request.url);
  e.respondWith(
    caches.match(e.request, { ignoreSearch: !isFont }).then(cached => {
      if (cached) return cached;
      return fetch(e.request).then(net => {
        if (net && net.ok && isFont) {
          const copy = net.clone();
          caches.open(FONTS).then(c => c.put(e.request, copy)).catch(() => {});
        }
        return net;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
