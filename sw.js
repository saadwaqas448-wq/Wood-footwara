const C='saad-v10',FONTS='saad-fonts';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:!e.request.url.includes('fonts.')}).then(r=>r||fetch(e.request).then(n=>{
 if(n.ok&&/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const copy=n.clone();caches.open(FONTS).then(c=>c.put(e.request,copy))}
 return n}))));
