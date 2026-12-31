/* Haalt altijd eerst de nieuwste versie op en valt zonder internet terug op de laatste kopie.
   Op dit webadres draaien meer apps: ruim daarom alleen eigen kopieën op. */
const CACHE="cadence-nieuw-2";
const FILES=["./","index.html","style.css","app.css","charts.js","fonts/ProximaNova-Semibold.ttf","fonts/ProximaNova-Bold.ttf","fonts/DINPro-Bold.otf","manifest.json","icon-192.png","icon-512.png","icon-180.png","logo.png"];
/* elk bestand apart: ontbreekt er een font, dan werkt de rest toch zonder internet */
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("cadence-nieuw-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(
    fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(ch=>ch.put(e.request,c)))}return r})
      .catch(async()=>{const c=await caches.open(CACHE);return await c.match(e.request)||(e.request.mode==="navigate"?await c.match("index.html"):undefined)||Response.error()})
  );
});
