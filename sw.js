// Opens without internet after the first visit. 49fb01e3fb is filled in by build.sh.
const C='salah-49fb01e3fb',FILES=['./','quran.js','quran-en.js','tafsir.js','names.js','sira.js','cities.js','mushaf.js','motion.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// After an update, pages still showing the old version reload once, so the new one shows on the first visit.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('salah-')&&x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
  if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);
  if(e.request.method!=='GET'||!own&&!font)return; // the recitation goes straight to the network
  e.respondWith(caches.match(e.request.mode==='navigate'&&!u.pathname.endsWith('privacy.html')?'./':e.request,{ignoreSearch:own}).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const k=n.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return n})));
});
