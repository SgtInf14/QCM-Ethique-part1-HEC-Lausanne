// Page d'accueil seulement : ne touche jamais aux trois apps (ethique/, info/, stats/), qui ont chacune leur propre fichier sw.js
// (qcm-ethique-… = ancien cache de cette même adresse, avant le déménagement de l'éthique)
const C='accueil-1',U=['./','index.html'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(U.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(accueil|qcm-ethique)-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url.split(/[?#]/)[0];if(e.request.method!=='GET'||!U.includes(u))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(u,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(u))))});
