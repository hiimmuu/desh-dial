// Offline copy. Pages, code and numbers: newest first; the saved copy when offline or when the network takes over 4 seconds.
// Images and fonts: saved copy first. Change V when you change an image or font.
const V='desh-dial-8',CORE=['./','style.css','app.js','content.js','hospitals.js','districts.js','upazilas.js','unions.js','shapes.js','basemap.js','landmarks.js','icons.js','live.js','manifest.webmanifest','icon-192.png','fonts/anek-bangla-bengali-wght-normal.woff2','fonts/anek-bangla-latin-wght-normal.woff2','fonts/noto-sans-bengali-bengali-wght-normal.woff2','fonts/noto-sans-bengali-latin-wght-normal.woff2'],
PICS=['img/day.webp','img/near.webp','img/wide.webp','img/world.jpg','img/puff0.webp','img/puff1.webp','img/puff2.webp']; // night pictures are saved the first time they are shown
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE).then(()=>Promise.allSettled(PICS.map(p=>c.add(p))))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const old=r=>caches.match(r,{ignoreSearch:true}).then(a=>a||(r.mode=='navigate'?caches.match('./'):undefined));
const net=(r,e)=>fetch(r).then(a=>{if(a.ok&&a.status==200){const b=a.clone();e.waitUntil(caches.open(V).then(c=>c.put(r.url.split('?')[0],b)))}return a});
const fresh=async(r,e)=>{const n=net(r,e);n.catch(()=>{});const late=new Promise(z=>setTimeout(z,4000)).then(()=>old(r)).then(a=>a||n);try{return await Promise.race([n,late])}catch{return await old(r)||Response.error()}};
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(/\.(webp|jpg|png|woff2)$/.test(u.pathname)?caches.match(e.request,{ignoreSearch:true}).then(a=>a||net(e.request,e)):fresh(e.request,e))});
