/* Méridiens, application : garde le site sur l'appareil pour qu'il s'ouvre sans connexion.
   Enregistré seulement par l'application installée (app.js). VERSION et FICHIERS sont écrits par pages-src/build.py. */
const VERSION='543197a02c93',FICHIERS=["index.html", "app.html", "atelier.html", "manifest.webmanifest", "app/icone-180.png", "app/icone-192.png", "app.js", "ep1.js", "exos-data.js", "exos.js", "fiches-qrc.js", "fiches.js", "jeux-geo.js", "jeux-lieux.js", "jeux.js", "lyrics.js", "plus.js", "pod.js", "qcm-data.js", "qcm.js", "schemas.js", "transfert.js", "videos.js"];
const SITE='mer-site-'+VERSION,IMG='mer-images',FONTS='mer-polices';
const CSS='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Kalam:wght@400;700&family=Inter:wght@400;600&display=swap';
const racine=new URL('./',self.location).pathname;
async function polices(){try{const c=await caches.open(FONTS);if(await c.match(CSS))return;const r=await fetch(CSS,{mode:'cors',credentials:'omit'});if(!r.ok)return;const t=await r.clone().text();
 /* seulement les caractères latins : le reste ne sert pas en français */
 const U=[...t.matchAll(/\/\* (latin|latin-ext) \*\/[^}]*?url\((https:[^)]+)\)/g)].map(m=>m[2]);
 await Promise.all([...new Set(U)].map(async u=>{const f=await fetch(u,{mode:'cors',credentials:'omit'});if(f.ok)await c.put(u,f)}));await c.put(CSS,r)}catch(e){}}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(SITE);await c.addAll(FICHIERS.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mer-site-')&&k!==SITE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{const m=e.data||{};
 if(m.t==='version'&&e.source)e.source.postMessage({t:'version',v:VERSION});
 if(m.t==='images')e.waitUntil((async()=>{await polices();const c=await caches.open(IMG);
  for(const u of m.l){if(await c.match(u))continue;try{const r=await fetch(u,{mode:'no-cors',credentials:'omit'});if(r.ok||r.type==='opaque')await c.put(u,r)}catch(x){break}await new Promise(r=>setTimeout(r,250))}
  if(e.source)e.source.postMessage({t:'pret'})})())});
const garde=async(nom,q)=>{const c=await caches.open(nom),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q.url,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||q.headers.has('range'))return;
 if(u.origin===self.location.origin){if(!u.pathname.startsWith(racine))return;const f=u.pathname.slice(racine.length)||'index.html';
  if(/^(audio|tv)(\/|$)|\.apk$/.test(f))return;
  if(FICHIERS.includes(f)){e.respondWith(caches.open(SITE).then(c=>c.match(f)).then(m=>m||fetch(q)));return}
  if(/^lyrics\//.test(f))e.respondWith(garde('mer-textes',q));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(garde(FONTS,q));return}
 if(q.destination==='image'&&/(^|\.)(wikimedia\.org|ytimg\.com|api-cdn\.arte\.tv)$/.test(u.hostname))e.respondWith(garde(IMG,q))});
