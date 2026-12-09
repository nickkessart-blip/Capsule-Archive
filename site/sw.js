const CACHE_NAME="capsule-archive-static-v05";
const CORE_FILES=["./","./index.html","./styles.css","./app.js","./js/game-data.js","./js/creature-data.js","./js/collection-core.js","./js/game-core.js","./js/arena-core.js","./js/save-service.js","./js/battle-core.js","./js/incremental-core.js","./manifest.webmanifest","./assets/icon.svg","./assets/emberhorn-concept.webp","./assets/creature-atlas.webp"];
self.addEventListener("install",(e)=>e.waitUntil(caches.open(CACHE_NAME).then((c)=>c.addAll(CORE_FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",(e)=>e.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((k)=>k!==CACHE_NAME).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",(e)=>{
 if(e.request.method!=="GET")return;const url=new URL(e.request.url);if(url.origin!==self.location.origin)return;
 if(e.request.mode==="navigate"){
  e.respondWith(fetch(e.request).then((r)=>{const copy=r.clone();caches.open(CACHE_NAME).then((c)=>c.put("./index.html",copy));return r;}).catch(async()=>(await caches.match("./index.html"))||(await caches.match("./"))));return;
 }
 e.respondWith(caches.match(e.request).then((cached)=>cached||fetch(e.request).then((r)=>{if(r.ok){const copy=r.clone();caches.open(CACHE_NAME).then((c)=>c.put(e.request,copy));}return r;})));
});
