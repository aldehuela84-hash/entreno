const CACHE='entreno-v2';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
// Red primero (siempre la última versión si hay internet); si no hay o tarda más de 4 s, la guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const guardada=()=>caches.match(e.request,{ignoreSearch:true});
  const red=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
  e.respondWith(Promise.race([red,new Promise((_,n)=>setTimeout(n,4000))]).catch(()=>guardada().then(r=>r||red)))});
