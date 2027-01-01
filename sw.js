/* Méridiens, application : garde le site sur l'appareil pour qu'il s'ouvre sans connexion.
   Enregistré seulement par l'application installée (app.js). VERSION et FICHIERS sont écrits par pages-src/build.py. */
const VERSION='92c481ba904e',FICHIERS=["index.html", "app.html", "atelier.html", "manifest.webmanifest", "app/icone-180.png", "app/icone-192.png", "app.js", "courts.js", "ep1.js", "ep2-data.js", "ep2.js", "exos-data.js", "exos.js", "extraits.js", "fiches-qrc.js", "fiches.js", "fil-cartes.js", "jeux-geo.js", "jeux-lieux.js", "jeux.js", "lyrics.js", "plus.js", "pod.js", "qcm-data.js", "qcm.js", "schemas.js", "siecle-data.js", "siecle-geo.js", "siecle-scenes.js", "siecle.js", "transfert.js", "videos.js", "voyage-decors.js", "voyage.js"];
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
/* Épisodes téléchargés (cache mer-audio, rempli par app.js). iOS lit le son par morceaux : il faut répondre 206 au bon intervalle. */
async function son(q,u){const net=u.origin+u.pathname,m=await caches.open('mer-audio').then(c=>c.match(net));if(!m)return fetch(net,{headers:q.headers.has('range')?{range:q.headers.get('range')}:{}});
 const b=await m.blob(),t=b.size,H={'content-type':'audio/mpeg','accept-ranges':'bytes'},r=/^bytes=(\d*)-(\d*)$/.exec(q.headers.get('range')||'');
 if(!r||(!r[1]&&!r[2]))return new Response(b,{status:200,headers:{...H,'content-length':t}});
 const a=r[1]?+r[1]:Math.max(0,t-r[2]),z=r[1]&&r[2]?Math.min(+r[2],t-1):t-1;
 if(a>z)return new Response(null,{status:416,headers:{'content-range':'bytes */'+t}});
 return new Response(b.slice(a,z+1,'audio/mpeg'),{status:206,headers:{...H,'content-length':z-a+1,'content-range':`bytes ${a}-${z}/${t}`}})}
const garde=async(nom,q)=>{const c=await caches.open(nom),m=await c.match(q.url);if(m)return m;const r=await fetch(q);if(r.ok||r.type==='opaque')c.put(q.url,r.clone()).catch(()=>{});return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.origin===self.location.origin&&u.pathname.startsWith(racine+'audio/')&&u.searchParams.has('local')){e.respondWith(son(q,u));return}
 if(q.headers.has('range'))return;
 if(u.origin===self.location.origin){if(!u.pathname.startsWith(racine))return;const f=u.pathname.slice(racine.length)||'index.html';
  if(/^(audio|tv)(\/|$)|\.apk$/.test(f))return;
  if(FICHIERS.includes(f)){e.respondWith(caches.open(SITE).then(c=>c.match(f)).then(m=>m||fetch(q)));return}
  if(/^musique\//.test(f)){e.respondWith(garde('mer-musique',q));return}/* ambiances du jeu « Deux siècles », gardées après la première écoute */
  if(/^lyrics\//.test(f))e.respondWith(caches.open('mer-textes').then(async c=>{const m=await c.match(q.url),n=fetch(q.url,{cache:'no-cache'}).then(r=>{if(r.ok)return c.put(q.url,r.clone()).then(()=>r);return r});if(!m)return n;e.waitUntil(n.catch(()=>{}));return m}));return}/* sous-titres : ceux de l'appareil tout de suite, la version corrigée la fois suivante */
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(garde(FONTS,q));return}
 if(q.destination==='image'&&/(^|\.)(wikimedia\.org|ytimg\.com)$/.test(u.hostname))e.respondWith(garde(IMG,q))});
