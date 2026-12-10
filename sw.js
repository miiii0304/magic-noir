const CACHE='magic-noir-shell-v7';
const ROOT=new URL('./',self.location.href).href;
const INDEX=new URL('index.html',ROOT).href;
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('magic-noir-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;const root=new URL(ROOT);if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL(INDEX).pathname)){e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){const c=await caches.open(CACHE);await c.put(INDEX,r.clone());return r;}throw Error('HTTP '+r.status);}catch(err){return (await caches.match(INDEX))||Response.error();}})());return;}if(FILES.includes(u.href))e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request)));});
