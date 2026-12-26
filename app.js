/* Méridiens · app.js : application installée sur l'iPhone (écran d'accueil). Chargé seulement sur la version GitHub Pages.
   window.MER_APP est posé dans <head> quand le site tourne en application. */
(function(){
const APP=!!window.MER_APP,X=window.EXO,H=X&&X.H;if(!X||!H)return;
const $=id=>document.getElementById(id),DEJA='mer-app-debut';
const ICO={fil:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M12 8v8M9 13l3 3 3-3"/>',eclair:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',cartes:'<rect x="4" y="7" width="13" height="13" rx="2"/><path d="M8 4h10a2 2 0 0 1 2 2v10"/>',pod:'<path d="M5 14v-2a7 7 0 0 1 14 0v2"/><rect x="3.500" y="13" width="4" height="7" rx="1.500"/><rect x="16.500" y="13" width="4" height="7" rx="1.500"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',tel:'<rect x="7" y="3" width="10" height="18" rx="2.500"/><path d="M11 18h2"/>'};
const svg=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* ---------- site ordinaire : une entrée de menu, et une ligne à l'accueil sur iPhone ---------- */
if(!APP){
 const menu=()=>{const n=$('nv-historique');if(n){const a=document.createElement('a');a.className='navl';a.href='app.html';a.style.setProperty('--g','#22c55e');a.innerHTML=svg('tel').replace(/2[2]"/g,'18"')+'Mettre sur mon iPhone';n.insertAdjacentElement('afterend',a)}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',menu);else menu();
 const s=document.querySelector('#home .hero');
 if(s&&/iPhone|iPod/.test(navigator.userAgent)){const p=document.createElement('p');p.className='vd-tip';p.style.margin='18px auto';p.innerHTML='<b>Méridiens peut devenir une application.</b> <a href="app.html">L\'installer sur cet iPhone</a>';s.insertAdjacentElement('afterend',p)}
 return}

/* ---------- habillage ---------- */
const st=document.createElement('style');st.textContent=`
html.app{--haut:env(safe-area-inset-top,0px);--bas:env(safe-area-inset-bottom,0px);min-height:calc(100% + var(--haut));-webkit-tap-highlight-color:transparent;overscroll-behavior-y:none}
.app body{padding-top:var(--haut)}
.app body::before{content:"";position:fixed;left:0;right:0;top:0;height:var(--haut);background:var(--sea);z-index:46}
.app .side{padding-top:calc(18px + var(--haut));z-index:62}.app .scrim{z-index:61}
.app .vd-stick{top:var(--haut)}.app .fz-c{top:calc(10px + var(--haut))}
.app .p-ov{padding-top:calc(8vh + var(--haut))}
.app .fil{z-index:35;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
@media(max-width:999px){
 .app .fil{bottom:calc(60px + var(--bas))}
 .app body:has(.mini.show) .fil{bottom:calc(124px + var(--bas))}
 .app .mini{padding-bottom:8px;height:64px;box-sizing:border-box}
 .app .fil .fil-i{bottom:22px}.app .fil .fil-r{bottom:24px}.app .fil .fil-h{bottom:auto;top:calc(66px + var(--haut))}
 .app .fil .fil-c.du .fil-r{bottom:auto}
 .app body:has(.fil) .tabbar{background:#050d13;border-top-color:rgba(255,255,255,.12);box-shadow:none}
 .app body:has(.fil) .tabbar a,.app body:has(.fil) .tabbar button{color:rgba(255,255,255,.7)}
 .app body:has(.fil) .tabbar [aria-current=page]{color:#fff}
 .app body:has(.fil) .mini{background:#0d1c27;color:#fff;border-top-color:rgba(255,255,255,.12)}
}
.app:has(.fil),.app:has(.fil) body{background:#050d13}
.app body:has(.fil)::before{background:transparent}
.ap-t{position:fixed;left:16px;right:16px;bottom:calc(76px + var(--bas));z-index:70;max-width:460px;margin:0 auto;background:#fff;color:#122230;border-radius:18px;padding:14px 16px;font:500 15px/1.4 Inter,system-ui,sans-serif;box-shadow:0 14px 44px rgba(0,0,0,.4);animation:apt .35s cubic-bezier(.2,.9,.3,1.1)}
@keyframes apt{from{transform:translateY(30px);opacity:0}}
.ap-f{position:fixed;inset:0;z-index:80;background:rgba(3,10,16,.6);display:flex;align-items:flex-end}
.ap-s{background:var(--bg);color:var(--ink);width:100%;max-width:560px;margin:0 auto;border-radius:26px 26px 0 0;padding:26px 22px calc(22px + var(--bas));animation:apt .35s cubic-bezier(.2,.9,.3,1)}
.ap-s h2{font:800 25px/1.15 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 8px}.ap-s p{margin:0 0 18px;line-height:1.5}
.ap-s a,.ap-s button{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;border-radius:999px;font:700 16px Inter,sans-serif;text-decoration:none;border:0;cursor:pointer;box-sizing:border-box}
.ap-s button{background:var(--c1);color:#2a0d04}.ap-s a{color:var(--ink);background:var(--soft);margin-top:10px}
@media(prefers-reduced-motion:reduce){.ap-t,.ap-s{animation:none}}
`;document.head.appendChild(st);

/* ---------- barre du bas ---------- */
function barre(){const t=document.querySelector('.tabbar');if(!t)return;const n=($('tb-bd')||{}).textContent||'';
 t.innerHTML=[['#fil','fil','Fil'],['#eclair','eclair','Éclair'],['#cartes','cartes','Cartes'],['#podcasts','pod','Podcasts']].map(o=>`<a href="${o[0]}" data-r="${o[0]}" data-k="${o[1]}">${svg(o[1])}${o[2]}${o[1]==='cartes'?`<span class="bd" id="tb-bd"${n?'':' hidden'}>${n}</span>`:''}</a>`).join('')+`<button type="button">${svg('menu')}Menu</button>`;
 t.querySelector('button').onclick=()=>$('menubtn').click();
 /* dans le fil, toucher « Fil » passe à la carte suivante */
 t.querySelector('a').addEventListener('click',e=>{if(location.hash==='#fil'){e.preventDefault();const s=document.querySelector('.fil-s');if(s)s.scrollBy({top:s.clientHeight,behavior:'smooth'})}});
 const marque=()=>t.querySelectorAll('a').forEach(a=>{const r=a.dataset.r;if(location.hash===r||location.hash.startsWith(r+'-')||(r==='#podcasts'&&/^#(podcast|episode|hors)/.test(location.hash)))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 addEventListener('hashchange',marque);marque()}

let tt;function mot(h,ms=5200){const o=document.querySelector('.ap-t');if(o)o.remove();const d=document.createElement('div');d.className='ap-t';d.setAttribute('role','status');d.innerHTML=h;document.body.appendChild(d);clearTimeout(tt);tt=setTimeout(()=>d.remove(),ms);d.onclick=()=>d.remove()}

/* ---------- progression : ce que la page d'installation a laissé dans Safari ----------
   iOS copie les cookies au moment de l'ajout à l'écran d'accueil ; le cache est parfois partagé, on regarde les deux. */
const decode=async b=>{const s=atob(b.replace(/-/g,'+').replace(/_/g,'/')),u=Uint8Array.from(s,c=>c.charCodeAt(0));return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text()};
async function pont(){let n=0;const T=[];
 try{const m=document.cookie.match(/(?:^|; )merpont=([^;]+)/);if(m)T.push(await decode(m[1]))}catch(_){}
 try{const r=await caches.match('pont.json',{cacheName:'mer-pont'});if(r)T.push(await r.text())}catch(_){}
 for(const t of T)try{const o=JSON.parse(t);if(o.app==='meridiens'&&o.data)n=Math.max(n,H.fusion(o))}catch(_){}
 document.cookie='merpont=;path='+location.pathname.replace(/[^/]*$/,'')+';max-age=0';try{await caches.delete('mer-pont')}catch(_){}
 return n}
function bienvenue(){const d=document.createElement('div');d.className='ap-f';d.innerHTML=`<div class="ap-s" role="dialog" aria-label="Bienvenue"><h2>Glisse, réponds, retiens</h2><p>Glisse vers le haut pour changer de carte. Touche deux fois l'image pour la garder. Les questions ratées reviennent un peu plus loin.</p><button type="button">C'est parti</button><a href="#transfert">Récupérer ma progression</a></div>`;
 document.body.appendChild(d);const f=()=>d.remove();d.querySelector('button').onclick=f;d.querySelector('a').onclick=f;d.onclick=e=>{if(e.target===d)f()}}
async function debut(){let s=null;try{s=sessionStorage.getItem('mer-suivi');sessionStorage.removeItem('mer-suivi')}catch(_){}
 if(s)mot('<b>Ta progression a suivi.</b> Tu reprends là où tu en étais.');
 if(localStorage.getItem(DEJA))return;localStorage.setItem(DEJA,Date.now());
 const n=await pont();if(n){try{sessionStorage.setItem('mer-suivi',n)}catch(_){}location.reload();return}
 bienvenue()}

/* ---------- hors connexion ---------- */
function images(){const P=Object.values(window.POD_IMG||{}).map(i=>i[0].replace(/\/330px-/,'/500px-')),V=(window.VIDEOS||[]).map(v=>v.img?v.img.replace('__SIZE__','620x350'):'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg');return P.concat(V)}
let bouge=false,vue=Date.now(),neuf=false;
addEventListener('pointerdown',()=>{bouge=true},{capture:true,once:true});
const joue=()=>[...document.querySelectorAll('audio,video')].some(a=>!a.paused)||[...document.querySelectorAll('iframe')].some(f=>f.offsetParent);
const recharge=()=>{if(neuf&&!joue()&&![...document.querySelectorAll('textarea')].some(t=>t.value.trim()&&t.offsetParent)){neuf=false;location.reload()}};
if('serviceWorker' in navigator){const W=navigator.serviceWorker,avait=!!W.controller;
 W.addEventListener('controllerchange',()=>{if(!avait)return;neuf=true;if(!bouge)recharge()});
 W.addEventListener('message',e=>{const m=e.data||{};if(m.t==='pret'&&!localStorage.getItem('mer-app-pret')){localStorage.setItem('mer-app-pret','1');mot('Les cartes sont enregistrées : le fil marche aussi sans connexion.')}});
 W.register('sw.js').then(r=>{document.addEventListener('visibilitychange',()=>{if(document.hidden){vue=Date.now();return}if(Date.now()-vue>6e5){if(neuf)recharge();else r.update().catch(()=>{})}});return W.ready}).then(r=>{if(navigator.onLine)setTimeout(()=>r.active.postMessage({t:'images',l:images()}),4000)}).catch(()=>{});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
addEventListener('offline',()=>mot('<b>Pas de connexion.</b> Le fil, les cartes et les jeux marchent. Podcasts et vidéos attendront le réseau.'));

const go=()=>{barre();debut()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
