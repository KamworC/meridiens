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
.app .side{padding-top:calc(18px + var(--haut));z-index:62;-webkit-overflow-scrolling:touch}@media(max-width:999px) and (orientation:portrait){.app .side{bottom:auto;height:min(100%,${Math.max(screen.width,screen.height)}px)}}.app .scrim{z-index:61}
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
.ap-t a{color:#c2371a;font-weight:700}
.dl{background:var(--soft);border-radius:20px;padding:18px;margin:0 0 20px;display:flex;flex-direction:column;gap:6px}.dl>b{font:700 18px/1.25 Plus Jakarta Sans,system-ui,sans-serif}.dl>span{font-size:15px;line-height:1.4;color:var(--muted)}
.dl-b{height:8px;border-radius:9px;background:var(--line);overflow:hidden;margin:6px 0 2px}.dl-b i{display:block;height:100%;background:#e8543a;border-radius:9px;transition:width .3s linear}
.dl-r{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:8px}.dl-r .x-btn{display:inline-flex;align-items:center;gap:8px}.dl-r a{color:var(--ink);font-weight:600;padding:10px 0}
.dl-t{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:26px 0 4px}.dl-t h2{font-size:19px;line-height:1.25;margin:0}.dl-t button{flex:none;border:0;background:var(--soft);color:var(--ink);font:600 14px Inter,sans-serif;border-radius:999px;min-height:40px;padding:0 14px}
.dl-l{list-style:none;margin:0;padding:0}.dl-l li{display:flex;align-items:center;gap:12px;border-bottom:1px solid var(--line)}.dl-l a{flex:1;min-width:0;padding:12px 0;color:var(--ink);text-decoration:none}.dl-l a b{display:block;font:600 16px/1.3 Inter,sans-serif}.dl-l a span{font-size:14px;color:var(--muted)}
.dl-l button{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:var(--soft);color:var(--ink);display:grid;place-items:center;font:700 13px Inter,sans-serif}.dl-l button.ok{background:#1a7f37;color:#fff;font-size:18px}
.dl-m{display:block;margin-top:6px;font:600 13px Inter,sans-serif;color:light-dark(#1a7f37,#4ac26b)}
@media(prefers-reduced-motion:reduce){.ap-t,.ap-s{animation:none}}
`;document.head.appendChild(st);

/* ---------- barre du bas ---------- */
function barre(){const t=document.querySelector('.tabbar');if(!t)return;const n=($('tb-bd')||{}).textContent||'';
 t.innerHTML=[['#fil','fil','Fil'],['#eclair','eclair','Éclair'],['#cartes','cartes','Cartes'],['#podcasts','pod','Podcasts']].map(o=>`<a href="${o[0]}" data-r="${o[0]}" data-k="${o[1]}">${svg(o[1])}${o[2]}${o[1]==='cartes'?`<span class="bd" id="tb-bd"${n?'':' hidden'}>${n}</span>`:''}</a>`).join('')+`<button type="button">${svg('menu')}Menu</button>`;
 t.querySelector('button').onclick=()=>$('menubtn').click();
 /* dans le fil, toucher « Fil » passe à la carte suivante */
 t.querySelector('a').addEventListener('click',e=>{if(location.hash==='#fil'){e.preventDefault();const s=document.querySelector('.fil-s');if(s)s.scrollBy({top:s.clientHeight,behavior:'smooth'})}});
 const marque=()=>t.querySelectorAll('a').forEach(a=>{const r=a.dataset.r;if(location.hash===r||location.hash.startsWith(r+'-')||(r==='#podcasts'&&/^#(podcast|episode|hors|telecharges)/.test(location.hash)))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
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

/* ---------- podcasts sans connexion ----------
   Le son est dans le cache mer-audio (clé = adresse du mp3) ; mer-audio (localStorage) = {adresse: poids}, lu sans attendre par le lecteur.
   mer-audio-file = file d'attente, reprise à l'ouverture si iOS a coupé le téléchargement. */
const SON='mer-audio',POIDS=window.MER_POIDS||{},lis=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(_){return d}},pose=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
let LA=lis(SON,{}),FILE=lis('mer-audio-file',[]),actif=null,octets=0,stopper=null,panne='',verrou=null;
const abs=f=>new URL(f,document.baseURI).href.split('#')[0],eps=()=>(window.MER_EPS||[]).filter(e=>e.audio),aLui=e=>e.audio in LA,somme=L=>L.reduce((s,e)=>s+(POIDS[e.audio]||0),0),mo=o=>{const m=o/1e6;return (m<10?m.toFixed(1).replace('.',','):Math.round(m))+' Mo'};
window.MER_SRC=f=>f in LA&&navigator.serviceWorker&&navigator.serviceWorker.controller?f+'?local':f;
/* le cache fait foi : iOS peut l'avoir vidé, ou un fichier peut avoir changé sur le site */
async function verifie(){if(!('caches' in window))return;try{const K=new Set((await (await caches.open(SON)).keys()).map(r=>r.url)),C=await caches.open(SON);let ch=false;
 for(const f of Object.keys(LA))if(!K.has(abs(f))){delete LA[f];ch=true}
 if(Object.keys(POIDS).length)for(const f of Object.keys(LA)){if(!(f in POIDS)){await C.delete(abs(f));delete LA[f];ch=true}else if(LA[f]!==POIDS[f]&&!FILE.includes(f)){FILE.push(f);ch=true}}
 if(ch){pose(SON,LA);pose('mer-audio-file',FILE);rends()}}catch(_){}}
async function veille(on){try{if(on&&!verrou&&'wakeLock' in navigator){verrou=await navigator.wakeLock.request('screen');verrou.addEventListener('release',()=>{verrou=null})}else if(!on&&verrou){const v=verrou;verrou=null;await v.release()}}catch(_){}}
async function prends(f){stopper=new AbortController();octets=0;const r=await fetch(f,{cache:'no-store',signal:stopper.signal});if(!r.ok)throw Error('http');
 const B=[];if(r.body&&r.body.getReader){const l=r.body.getReader();for(;;){const {done,value}=await l.read();if(done)break;B.push(value);octets+=value.length;avance()}}else B.push(await r.arrayBuffer());
 const b=new Blob(B,{type:'audio/mpeg'}),t=+r.headers.get('content-length')||POIDS[f];if(t&&b.size!==t)throw Error('incomplet');
 await (await caches.open(SON)).put(abs(f),new Response(b,{headers:{'content-type':'audio/mpeg','content-length':b.size}}));LA[f]=b.size;pose(SON,LA);
 fetch(f.replace('audio/','lyrics/').replace('.mp3','.js')).catch(()=>{})}
async function tourne(){if(actif||!FILE.length)return;if(!navigator.onLine){panne='reseau';rends();return}
 panne='';let rate=0,fait=0;veille(true);
 while(FILE.length){actif=FILE[0];rends();try{await prends(actif);FILE=FILE.filter(x=>x!==actif);rate=0;fait++}
  catch(x){if(x.name==='AbortError'){rate=0;continue}if(x.name==='QuotaExceededError'){panne='place';break}if(++rate>2||!navigator.onLine){panne='reseau';break}await new Promise(k=>setTimeout(k,1500*rate))}
  pose('mer-audio-file',FILE)}
 actif=null;octets=0;stopper=null;pose('mer-audio-file',FILE);veille(false);rends();
 if(!FILE.length&&!panne&&fait)mot(fait>1?'<b>Podcasts enregistrés.</b> Tu peux les écouter sans connexion.':'<b>Épisode enregistré.</b> Tu peux l\'écouter sans connexion.')}
function ajoute(L){for(const e of L)if(!aLui(e)&&!FILE.includes(e.audio))FILE.push(e.audio);pose('mer-audio-file',FILE);panne='';rends();tourne()}
function arrete(L){const S=L?new Set(L.map(e=>e.audio)):null;FILE=S?FILE.filter(f=>!S.has(f)):[];pose('mer-audio-file',FILE);if(actif&&!FILE.includes(actif)&&stopper)stopper.abort();rends();tourne()}
async function enleve(L){const C=await caches.open(SON);for(const e of L){await C.delete(abs(e.audio));delete LA[e.audio]}pose(SON,LA);const c=window.MER_POD&&window.MER_POD.cur(),a=$('audio');if(c&&L.includes(c)&&a.paused&&/[?]local/.test(a.src))a.src=c.audio;rends()}
/* affichage : bandeau de #podcasts, page #telecharges, bouton de l'épisode, repère sur les cartes */
const fleche='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>';
const etat=()=>{const T=eps(),D=T.filter(aLui),Q=T.filter(e=>FILE.includes(e.audio)&&!aLui(e));return {T,D,Q}};
function texte(){const {T,D,Q}=etat();
 if(actif)return (D.length?`${D.length} épisode${D.length>1?'s':''} enregistré${D.length>1?'s':''}, encore ${Q.length}. `:Q.length>1?`${Q.length} épisodes à enregistrer. `:'Un épisode à enregistrer. ')+"Garde l'application ouverte.";
 if(panne==='place')return `L'iPhone n'a plus assez de place. ${D.length} épisode${D.length>1?'s':''} enregistré${D.length>1?'s':''}.`;
 if(Q.length)return `Téléchargement en pause : il reste ${Q.length} épisode${Q.length>1?'s':''}.`;
 if(D.length===T.length)return `Les ${T.length} épisodes sont sur ton iPhone (${mo(somme(D))}).`;
 return D.length?`${D.length} épisode${D.length>1?'s':''} sur ${T.length} sur ton iPhone (${mo(somme(D))}).`:`${T.length} épisodes, ${mo(somme(T))}. Fais-le en Wi-Fi.`}
const part=()=>{const {T,D,Q}=etat(),t=somme(D)+somme(Q);return t?100*(somme(D)+(actif?octets:0))/t:0};
let av=0;function avance(){const n=Date.now();if(n-av<250)return;av=n;document.querySelectorAll('.dl-b i').forEach(i=>{i.style.width=part().toFixed(1)+'%'});
 document.querySelectorAll('[data-dl="'+CSS.escape(actif||'')+'"] .dl-p').forEach(x=>{x.textContent=Math.round(100*octets/(POIDS[actif]||1))+' %'})}
const boutons=()=>{const {T,D,Q}=etat();return actif?'<button class="x-btn alt" data-a="stop">Arrêter</button>':Q.length?'<button class="x-btn" data-a="suite">Reprendre</button><button class="x-btn alt" data-a="stop">Annuler</button>':D.length<T.length?`<button class="x-btn" data-a="tout">${fleche}${D.length?'Télécharger le reste':'Tout télécharger'}</button>`:''};
const bandeau=l=>`<b>Écouter sans connexion</b><span>${texte()}</span>${actif||FILE.length?`<div class="dl-b"><i style="width:${part().toFixed(1)}%"></i></div>`:''}<div class="dl-r">${boutons()}${l?'<a href="#telecharges">Choisir les épisodes</a>':''}</div>`;
function clic(el){el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const a=b.dataset.a;if(a==='tout')ajoute(eps());else if(a==='suite'){panne='';tourne()}else arrete()})}
const ligne=e=>{const d=aLui(e),q=FILE.includes(e.audio)&&!d;return `<li data-dl="${H.esc(e.audio)}"><a href="${window.MER_POD.href(e)}"><b>${H.esc(e.titre)}</b><span>${H.esc(e.duree)} · ${mo(POIDS[e.audio]||0)}</span></a><button data-n="${e.n}" aria-label="${d?'Enlever':q?'Annuler':'Télécharger'} ${H.esc(e.titre)}" class="${d?'ok':q?'q':''}">${d?'✓':q?`<span class="dl-p">${actif===e.audio?Math.round(100*octets/(POIDS[actif]||1))+' %':'…'}</span>`:fleche}</button></li>`};
function pageDl(){document.title='Podcasts enregistrés · Méridiens';if(window.MER_CAT)window.MER_CAT.stop();const CT=window.VIDEOS_CATS||[],C=window.POD_CATS||{},v=$('exView'),y=scrollY,deja=v.querySelector('.dl-page');
 const G=CT.map((c,i)=>[c[0],eps().filter(e=>(C[e.n]||[99])[0]===i).sort((a,b)=>C[a.n][1]-C[b.n][1])]).concat([['Autres',eps().filter(e=>!C[e.n])]]).filter(g=>g[1].length),D=etat().D;
 v.innerHTML=`<div class="x-wrap dl-page"><p class="meta"><a href="#podcasts" style="color:inherit">← Podcasts</a></p><h1>Sans connexion</h1><div class="dl">${bandeau()}</div>
 ${G.map(([t,L],i)=>{const m=L.filter(e=>!aLui(e)&&!FILE.includes(e.audio));return `<div class="dl-t"><h2>${H.esc(t)}</h2>${m.length?`<button data-g="${i}">Tout, ${mo(somme(m))}</button>`:''}</div><ul class="dl-l">${L.map(ligne).join('')}</ul>`}).join('')}
 ${D.length?`<p style="margin-top:28px"><button class="x-btn alt" id="dlvide">Libérer ${mo(somme(D))}</button></p><p class="x-muted">Tes épisodes en cours et tes scores ne bougent pas.</p>`:''}</div>`;
 clic(v.querySelector('.dl'));v.querySelectorAll('.dl-l button').forEach(b=>b.onclick=()=>{const e=eps().find(x=>x.n===+b.dataset.n);if(aLui(e))enleve([e]);else if(FILE.includes(e.audio))arrete([e]);else ajoute([e])});
 v.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>ajoute(G[+b.dataset.g][1]));
 const z=$('dlvide');if(z)z.onclick=()=>{if(z.dataset.s){arrete();enleve(etat().D)}else{z.dataset.s=1;z.textContent='Toucher encore pour tout enlever'}};
 if(deja)scrollTo(0,y)}
function plus(h,ep){if(!('caches' in window))return;const v=$('exView');
 if(h==='episode'){const e=ep||(window.MER_POD&&window.MER_POD.cur()),m=$('markbtn');if(!e||!m)return;let b=$('dlbtn');if(!b){b=document.createElement('button');b.id='dlbtn';b.type='button';b.className='markbtn';m.insertAdjacentElement('afterend',b)}
  const d=aLui(e),q=FILE.includes(e.audio)&&!d;b.dataset.dl=e.audio;b.innerHTML=d?'<span class="ck" aria-hidden="true">✓</span>Sur ton iPhone · enlever':q?'Téléchargement <span class="dl-p">'+(actif===e.audio?'':'en attente')+'</span>':'Télécharger, '+mo(POIDS[e.audio]||0);b.onclick=()=>{if(aLui(e))enleve([e]);else if(FILE.includes(e.audio))arrete([e]);else ajoute([e])};return}
 if(location.hash==='#podcasts'){let d=v.querySelector('.dl');if(!d){d=document.createElement('div');d.className='dl';const t=v.querySelector('.vd-top');if(!t)return;t.insertAdjacentElement('beforebegin',d)}d.innerHTML=bandeau(true);clic(d)}
 v.querySelectorAll('.pod-c').forEach(c=>{const e=eps().find(x=>x.n===+c.dataset.n),o=c.querySelector('.dl-m');if(e&&aLui(e)){if(!o)c.querySelector('.tx').insertAdjacentHTML('beforeend','<span class="dl-m">✓ Sur ton iPhone</span>')}else if(o)o.remove()})}
window.MER_POD_PLUS=plus;
function rends(){if(location.hash==='#telecharges'){pageDl();return}plus(location.hash);plus('episode')}
X.add(/^#telecharges$/,'podcasts',pageDl);
addEventListener('online',()=>{panne='';tourne()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(actif)veille(true);else if(FILE.length&&panne!=='place'){panne='';tourne()}}});
/* secours : si le lecteur échoue alors que l'épisode est enregistré, on le lui donne directement */
let essai='';const lecteur=()=>{const a=$('audio');if(!a)return;a.addEventListener('error',async()=>{const e=window.MER_POD&&window.MER_POD.cur();if(!e||!aLui(e)||essai===e.audio)return;essai=e.audio;const r=await (await caches.open(SON)).match(abs(e.audio));if(!r||window.MER_POD.cur()!==e)return;$('err').hidden=true;a.src=URL.createObjectURL(await r.blob());a.play().catch(()=>{})});
 /* l'épisode ouvert avant la coupure passe sur sa copie enregistrée */
 addEventListener('offline',()=>{const e=window.MER_POD&&window.MER_POD.cur();if(e&&aLui(e)&&a.paused&&!/[?]local|^blob:/.test(a.src))a.src=window.MER_SRC(e.audio)})};

/* ---------- hors connexion ---------- */
function images(){const P=Object.values(window.POD_IMG||{}).map(i=>i[0].replace(/\/330px-/,'/500px-')),V=(window.VIDEOS||[]).filter(v=>!v.img).map(v=>'https://i.ytimg.com/vi/'+v.id+'/hqdefault.jpg');return P.concat(V)}
let bouge=false,vue=Date.now(),neuf=false;
addEventListener('pointerdown',()=>{bouge=true},{capture:true,once:true});
const joue=()=>!!actif||[...document.querySelectorAll('audio,video')].some(a=>!a.paused)||[...document.querySelectorAll('iframe')].some(f=>f.offsetParent);
const recharge=()=>{if(neuf&&!joue()&&![...document.querySelectorAll('textarea')].some(t=>t.value.trim()&&t.offsetParent)){neuf=false;location.reload()}};
if('serviceWorker' in navigator){const W=navigator.serviceWorker,avait=!!W.controller;
 W.addEventListener('controllerchange',()=>{if(!avait)return;neuf=true;if(!bouge)recharge()});
 W.addEventListener('message',e=>{const m=e.data||{};if(m.t==='pret'&&!localStorage.getItem('mer-app-pret')){localStorage.setItem('mer-app-pret','1');mot('Les cartes sont enregistrées : le fil marche aussi sans connexion.')}});
 W.register('sw.js').then(r=>{document.addEventListener('visibilitychange',()=>{if(document.hidden){vue=Date.now();return}if(Date.now()-vue>6e5){if(neuf)recharge();else r.update().catch(()=>{})}});return W.ready}).then(r=>{if(navigator.onLine)setTimeout(()=>r.active.postMessage({t:'images',l:images()}),4000)}).catch(()=>{});
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
addEventListener('offline',()=>mot('<b>Pas de connexion.</b> Le fil, les cartes et les jeux marchent. '+(Object.keys(LA).length?'Tes podcasts enregistrés aussi.':'Podcasts et vidéos attendront le réseau.')));

const go=()=>{barre();lecteur();verifie().then(()=>setTimeout(tourne,2500));debut();
 if(localStorage.getItem(DEJA)&&!localStorage.getItem('mer-audio-dit')&&!Object.keys(LA).length)setTimeout(()=>{localStorage.setItem('mer-audio-dit','1');if(FILE.length||/^#(telecharges|podcasts)$/.test(location.hash))return;mot('<b>Nouveau : tes podcasts sans connexion.</b> <a href="#telecharges">Les télécharger</a>',9000)},2500)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
