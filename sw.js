const V='partes-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js','html2canvas.min.js','autorizados.txt'];
const key=r=>{const u=new URL(r.url);return u.origin+u.pathname};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Primero red (así siempre carga la versión nueva); sin conexión, usa la copia guardada.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(n=>{
    if(n.ok){const c=n.clone();caches.open(V).then(ch=>ch.put(key(e.request),c))}
    return n;
  }).catch(()=>caches.match(key(e.request)).then(r=>r||caches.match('index.html'))));
});
