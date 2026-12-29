// Lagrer hele spillet på enheten så det virker uten nett. Versjonen settes av build.py.
const V='blackbook-08fb0acf7baf',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('blackbook-')&&k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(new URL(e.request.url).pathname.includes('/login-test/'))return; // egen testside, ikke del av spillet
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
