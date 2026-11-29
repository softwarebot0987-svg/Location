// Change V whenever you update any file.
const V='terrafog-v2';
const LIB=['https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'];
const APP=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',...LIB];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('terrafog-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Network first so updates arrive; cache when offline. Map tiles are not stored.
self.addEventListener('fetch',e=>{const u=e.request.url;
if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||LIB.includes(u)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
