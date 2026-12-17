const CACHE='animebase-cinema-v12';
const SHELL=[
  './','./index.html','./base.css','./styles.css','./demo-data.js','./manifest.webmanifest',
  './assets/favicon.svg','./assets/icon-192.png','./assets/icon-512.png',
  './assets/covers/19.jpg','./assets/covers/199.jpg','./assets/covers/32182.jpg','./assets/covers/33352.jpg',
  './assets/covers/37521.jpg','./assets/covers/5114.jpg','./assets/covers/52991.jpg','./assets/covers/9253.jpg'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}
    return response;
  })));
});
