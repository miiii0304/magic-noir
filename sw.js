const CACHE='magic-noir-shell-v1';
const ROOT=new URL('./',self.location.href).href;
const FILES=['index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('magic-noir-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin)return;if(e.request.mode==='navigate'&&(u.href===ROOT||u.href===ROOT+'index.html')){e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(ROOT+'index.html',r.clone());}return r;}).catch(()=>caches.match(ROOT+'index.html')));return;}if(FILES.includes(u.href))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));});
