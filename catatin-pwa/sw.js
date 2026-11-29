const C="catatin-v1";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
const XLSX_URL="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
self.addEventListener("install",e=>{
  e.waitUntil((async()=>{
    const c=await caches.open(C);
    await c.addAll(FILES);
    try{await c.add(new Request(XLSX_URL,{mode:"no-cors"}))}catch(err){}
  })());
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{});return res;
  }).catch(()=>caches.match("./index.html"))));
});
