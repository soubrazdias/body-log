/* Body Log: o app abre sempre pela cópia guardada no aparelho, sem esperar a internet.
   Uma versão nova é baixada em segundo plano e aparece na abertura seguinte. */
const C='bodylog-545d2da3';
const F=['index.html','manifest.webmanifest','figtree.woff2','familjen.woff2','icon-180.png','icon-192.png','icon-512.png'].map(f=>new URL(f,self.registration.scope).href);
const baixa=async(c,u)=>{const r=await fetch(u,{cache:'reload'});if(!r.ok)throw Error(u);await c.put(u,r)};
/* só troca de versão depois que todos os arquivos chegaram; se a rede cair no meio, a antiga continua valendo */
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>baixa(c,u)))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bodylog-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 const alvo=r.mode==='navigate'?F[0]:u.origin+u.pathname;if(!F.includes(alvo))return;
 e.respondWith(caches.open(C).then(c=>c.match(alvo)).then(m=>m||fetch(r)))});
/* confere a cópia e repõe o que faltar */
self.addEventListener('message',e=>{if(e.data!=='conferir')return;e.waitUntil((async()=>{const c=await caches.open(C);let ok=true;
 for(const u of F)if(!await c.match(u))try{await baixa(c,u)}catch{ok=false}
 e.source?.postMessage({offline:ok})})())});
