/* GénéraFleur — fonctionnement hors ligne (appli installée).
   - Fichiers de l'appli : le réseau d'abord (toujours la dernière version), la copie gardée si pas d'Internet.
   - Bibliothèques et polices des CDN : la copie gardée d'abord (elles ne changent pas).
   - Le reste (statistiques, pictogrammes ARASAAC, vitrine) : jamais intercepté. */
const CACHE = "generafleur-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "fonts/Marelle-Regular.ttf", "fonts/MarelleBaton-Regular.ttf", "icons/icon-192.png", "icons/icon-512.png"];
const CDN = /^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;

self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k !== CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", e=>{
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  if(url.origin === self.location.origin){
    e.respondWith(fetch(req).then(res=>{
      if(res.ok){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put(req, copy)); }
      return res;
    }).catch(()=>caches.match(req, {ignoreSearch:true}).then(r=>r || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
  } else if(CDN.test(req.url)){
    e.respondWith(caches.match(req).then(hit=>hit || fetch(req).then(res=>{
      if(res.ok || res.type === "opaque"){ const copy = res.clone(); caches.open(CACHE).then(c=>c.put(req, copy)); }
      return res;
    })));
  }
});
