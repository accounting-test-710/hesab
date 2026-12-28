const C='hesab-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./')))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(!r.ok)throw new Error('offline copy');
    const k=r.clone();
    e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)));
    return r;
  }).catch(async()=>(await caches.match(e.request))||caches.match('./')));
});
