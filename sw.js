/* Opent altijd meteen vanaf het toestel en kijkt op de achtergrond of er iets nieuws is. iOS gooit web-apps vaak uit het
   geheugen; zo hoef je tussen twee sets niet op internet te wachten. Op dit webadres draaien meer apps: ruim alleen eigen kopieën op. */
const CACHE="cadence-nieuw-5";
const CODE=["index.html","style.css","app.css","charts.js","manifest.json","logo.png"];
/* de lijst met oefeningen staat klaar voor gebruik zonder internet; de 3D-speler en 3D-bestanden komen nooit in deze kopie */
const FILES=["./",...CODE,"fonts/ProximaNova-Semibold.ttf","fonts/ProximaNova-Bold.ttf","fonts/DINPro-Bold.otf","icon-192.png","icon-512.png","icon-180.png","oefeningen.json?v=1"];
const MAP=new URL("./",self.location).pathname;
/* elk bestand apart: ontbreekt er een font, dan werkt de rest toch zonder internet */
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("cadence-nieuw-")&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* alles of niets: pas als elk codebestand binnen is, wordt de kopie vervangen. Zo passen de bestanden altijd bij elkaar */
let bezig=null;
const werkBij=()=>bezig||(bezig=(async()=>{
  const c=await caches.open(CACHE),nieuw=await Promise.all(CODE.map(f=>fetch(f,{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error(f);return r})));
  let anders=false;
  for(let i=0;i<CODE.length;i++){
    const oud=await c.match(CODE[i]),a=await nieuw[i].clone().text(),b=oud?await oud.text():"";
    if(a!==b){anders=true;await c.put(CODE[i],nieuw[i].clone());if(!i)await c.put("./",nieuw[i].clone())}
  }
  if(anders)(await self.clients.matchAll()).forEach(k=>k.postMessage("nieuw"));
})().catch(()=>{}).finally(()=>{bezig=null}));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  const pad=new URL(e.request.url).pathname;if(!pad.startsWith(MAP)||pad.startsWith(MAP+"speler/"))return;
  const open=e.request.mode==="navigate";
  if(open)e.waitUntil(new Promise(r=>setTimeout(r,1500)).then(werkBij));
  e.respondWith((async()=>{
    const c=await caches.open(CACHE),h=await c.match(open?"index.html":e.request);if(h)return h;
    const r=await fetch(e.request);if(r.ok&&!open)e.waitUntil(c.put(e.request,r.clone()));return r;
  })().catch(()=>Response.error()));
});
