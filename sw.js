/* ETOS placement test: always try the newest page first, use the saved copy only when the internet fails.
   Audio is not handled here on purpose: iPhones need the browser itself to serve it. */
const C='etos-page-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||e.request.mode!=='navigate'||u.origin!==location.origin||(u.pathname!=='/'&&u.pathname!=='/index.html')) return;
  e.respondWith((async()=>{
    const c=await caches.open(C);
    try{ const r=await fetch('/',{cache:'no-cache'}); if(r.ok) await c.put('/',r.clone()); return r; }
    catch(err){ const old=await c.match('/'); if(old) return old; throw err; }
  })());
});
