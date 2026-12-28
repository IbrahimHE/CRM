// Newest version when online, last saved copy when offline. Visit data is not in here; it lives in localStorage.
// When a file is added to the app, add it to FILES. The Android app also downloads what is listed here.
const C='rep-v5',FILES=['./','css/style.css','js/android.js','js/planner.js','js/share.js','js/app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'no-cache'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rep-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// always ask the server for our own files, so the page never runs with an older script or style
const get=r=>r.mode=='navigate'?fetch(r.url,{cache:'no-cache'}):new URL(r.url).origin==location.origin?fetch(r,{cache:'no-cache'}):fetch(r);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
  e.respondWith(get(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a})
    .catch(async()=>await caches.match(r)||(r.mode=='navigate'&&await caches.match('./'))||Response.error()))});
