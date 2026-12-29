// Network first for the page and data, so updates show at once; cache as offline fallback.
const C="htm-20261229065124";const CORE=["./","index.html","d3.min.js","pptxgen.bundle.js","jszip.min.js","manifest.webmanifest","icon-192.png","icon-512.png","fonts/fonts.css","count.js","front/data.json","front/sym.json","front/ctry.json","front/equip.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(x=>new Request(x,{cache:"no-cache"})))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const key=u.pathname.endsWith("data.json")?new Request(u.origin+u.pathname):e.request;
const nc=e.request.mode==="navigate"||u.pathname.endsWith("/")||/\.(html|json|webmanifest)$/.test(u.pathname);
e.respondWith(fetch(nc?new Request(u.href,{cache:"no-cache"}):e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp));}return r;}).catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));});
