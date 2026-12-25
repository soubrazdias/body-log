const C='bodylog-29083fe1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bodylog-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const keep=x=>{if(x.ok||x.type==='opaque'){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
 if(r.mode==='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)))});
