// Network first for the page and data, so updates show at once; cache as offline fallback.
const C="htm-20261219115233";const CORE=["./","index.html","d3.min.js","pptxgen.bundle.js","jszip.min.js","manifest.webmanifest","icon-192.png","icon-512.png","fonts/fonts.css","count.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const key=u.pathname.endsWith("data.json")?new Request(u.origin+u.pathname):e.request;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp));}return r;}).catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));});
