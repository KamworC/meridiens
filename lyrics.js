/* Méridiens · lyrics.js (23/12/2026) : sous-titres qui défilent pendant l'écoute, façon « paroles » d'Apple Music.
   Les textes sont dans lyrics/<nom-du-mp3>.js (window.LYR[nom] = [[début en s, texte], ...]), chargés à la demande.
   Ils viennent d'une transcription automatique de l'audio (reconnaissance vocale), puis d'un nettoyage (chiffres, hésitations). */
(function(){
const a=document.getElementById('audio');if(!a)return;
window.LYR=window.LYR||{};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>{t=Math.max(0,Math.floor(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=`
.ly-strip{display:none;width:100%;flex-basis:100%;grid-column:1/-1;box-sizing:border-box;margin:14px 0 0;padding:12px 16px;border-radius:14px;border:0;background:linear-gradient(135deg,#0b3954,#1d4e89);color:#fff;text-align:left;cursor:pointer;font:600 16px/1.4 Inter,sans-serif;align-items:center;gap:12px}
.ly-strip.on{display:flex}
.ly-strip .tx{flex:1;min-height:1.4em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ly-strip .tx.dim{opacity:.6;font-weight:500}
.ly-strip b{flex:none;font:700 13px Inter,sans-serif;background:rgba(255,255,255,.18);border-radius:999px;padding:6px 12px}
.ly-mini{display:none;flex:none;border:0;background:rgba(255,255,255,.14);color:inherit;border-radius:999px;font:700 12px Inter,sans-serif;padding:6px 10px;cursor:pointer}
.ly-mini.on{display:inline-block}
.ly-ov{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;color:#fff;background:radial-gradient(120% 80% at 15% 10%,var(--ly1,#1d4e89) 0%,transparent 60%),radial-gradient(90% 70% at 90% 90%,var(--ly2,#7c2d12) 0%,transparent 60%),#08131d;animation:lyin .25s ease-out}
@keyframes lyin{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
.ly-ov[hidden]{display:none}
.ly-hd{display:flex;align-items:center;gap:14px;padding:max(14px,env(safe-area-inset-top)) 20px 8px}
.ly-hd .t{flex:1;min-width:0}.ly-hd .t b{display:block;font:800 17px/1.25 Plus Jakarta Sans,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ly-hd .t span{font-size:13px;opacity:.7}
.ly-x{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:20px;cursor:pointer}
.ly-list{flex:1;overflow-y:auto;padding:28vh 8vw 50vh;-webkit-mask-image:linear-gradient(transparent 0,#000 14%,#000 78%,transparent 100%);mask-image:linear-gradient(transparent 0,#000 14%,#000 78%,transparent 100%);overscroll-behavior:contain}
.ly-l{display:block;width:100%;text-align:left;background:none;border:0;padding:6px 0;margin:0 0 .45em;font:800 clamp(25px,3.2vw,40px)/1.25 Plus Jakarta Sans,system-ui,sans-serif;color:rgba(255,255,255,.3);cursor:pointer;transition:color .35s,transform .35s,filter .35s;filter:blur(.7px);transform-origin:left center;max-width:900px}
.ly-l:hover{color:rgba(255,255,255,.6)}
.ly-l.past{color:rgba(255,255,255,.42)}
.ly-l.on{color:#fff;filter:none;transform:scale(1.03)}
.ly-l.gap{font-size:22px;letter-spacing:.3em}
.ly-note{font:500 13px Inter,sans-serif;opacity:.55;margin:40px 0 0;max-width:60ch}
.ly-ft{padding:10px 20px max(18px,env(safe-area-inset-bottom));display:grid;gap:10px;max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}
.ly-pr{display:flex;align-items:center;gap:12px;font:600 13px ui-monospace,monospace;opacity:.9}
.ly-pr input{flex:1;accent-color:#fff;height:28px}
.ly-ct{display:flex;align-items:center;justify-content:center;gap:18px}
.ly-ct button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:999px;font:700 15px Inter,sans-serif;min-width:64px;height:48px;cursor:pointer}
.ly-ct .pp{width:68px;height:68px;border-radius:50%;background:#fff;color:#08131d;font-size:24px}
.ly-back{position:absolute;left:50%;bottom:150px;transform:translateX(-50%);border:0;border-radius:999px;background:#fff;color:#08131d;font:700 14px Inter,sans-serif;padding:10px 18px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}
.ly-back[hidden]{display:none}
.ly-sp{font:600 14px Inter,sans-serif;background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;height:36px;padding:0 12px}
@media(max-width:600px){.ly-list{padding:24vh 6vw 50vh}.ly-l{font-size:26px}.ly-back{bottom:170px}}
@media(prefers-reduced-motion:reduce){.ly-ov{animation:none}.ly-l{transition:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

let base=null,L=null,cur=-1,open=false,userAt=0;
const PAL={qrc:['#1d4e89','#0e7490'],episode:['#7c2d12','#1d4e89'],'hors-serie':['#5b21b6','#be185d']};
const baseOf=()=>{const s=a.getAttribute('src')||'';const m=/([^\/]+)\.mp3$/.exec(s);return m?m[1]:null};

/* bandeau sous le lecteur */
const strip=document.createElement('button');strip.className='ly-strip';strip.type='button';strip.setAttribute('aria-label','Afficher les sous-titres en plein écran');
strip.innerHTML='<span aria-hidden="true">💬</span><span class="tx dim">Les sous-titres défilent ici pendant l\'écoute.</span><b>Plein écran</b>';
const pl=document.querySelector('#epView .player');if(pl){const r=pl.querySelector('.row');(r||pl).insertAdjacentElement('afterend',strip)}
const mini=document.createElement('button');mini.className='ly-mini';mini.type='button';mini.textContent='💬 Paroles';mini.setAttribute('aria-label','Sous-titres en plein écran');
const mi=document.querySelector('#mini .in');if(mi){const tm=mi.querySelector('.time');mi.insertBefore(mini,tm||null)}

/* plein écran */
const ov=document.createElement('div');ov.className='ly-ov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Sous-titres');
ov.innerHTML=`<div class="ly-hd"><div class="t"><b id="lyT"></b><span id="lyS"></span></div><select class="ly-sp" id="lySp" aria-label="Vitesse"><option value="0.9">0,9×</option><option value="1">1×</option><option value="1.15">1,15×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select><button class="ly-x" id="lyX" aria-label="Fermer">✕</button></div>
<div class="ly-list" id="lyL"></div><button class="ly-back" id="lyB" hidden>↓ Revenir à la lecture</button>
<div class="ly-ft"><div class="ly-pr"><span id="lyC">0:00</span><input type="range" id="lyR" min="0" max="1000" value="0" aria-label="Position"><span id="lyD">0:00</span></div>
<div class="ly-ct"><button id="lyM" aria-label="Reculer de 15 secondes">−15</button><button class="pp" id="lyP" aria-label="Lecture ou pause">▶</button><button id="lyF" aria-label="Avancer de 15 secondes">+15</button></div></div>`;
document.body.appendChild(ov);
const list=$('lyL');

function build(){
 if(!L){list.innerHTML='<p class="ly-l on" style="cursor:default">Les sous-titres de cet épisode ne sont pas encore prêts.</p>';return}
 list.innerHTML=L.map((l,i)=>`<button class="ly-l" data-i="${i}" type="button">${esc(l[1])}</button>`).join('')+'<p class="ly-note">Sous-titres générés automatiquement à partir de l\'audio : quelques noms propres peuvent être mal reconnus. Touche une phrase pour y aller.</p>';
 cur=-1;tick(true);
}
function idx(t){if(!L||!L.length)return -1;let lo=0,hi=L.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(L[m][0]<=t+0.15){r=m;lo=m+1}else hi=m-1}return r}
function scrollTo(i,force){const el=list.children[i];if(!el)return;if(!force&&Date.now()-userAt<5000)return;const y=el.offsetTop-list.clientHeight*0.3;list.scrollTo({top:Math.max(0,y),behavior:RM||force?'auto':'smooth'});$('lyB').hidden=true}
function tick(force){
 const t=a.currentTime||0,i=idx(t);
 if(open){$('lyC').textContent=fmt(t);$('lyD').textContent=fmt(a.duration);if(a.duration&&!dragging)$('lyR').value=Math.round(t/a.duration*1000)}
 if(i!==cur||force){
  if(open&&L){const ch=list.children;if(ch[cur])ch[cur].classList.remove('on');for(let k=0;k<L.length;k++)ch[k].classList.toggle('past',k<i);if(ch[i])ch[i].classList.add('on');scrollTo(Math.max(0,i),force)}
  cur=i;
  const tx=strip.querySelector('.tx');
  if(L){if(i>=0){tx.textContent=L[i][1];tx.classList.remove('dim')}else{tx.textContent=L[0]?L[0][1]:'';tx.classList.add('dim')}}
 }
}
function load(){
 const b=baseOf();if(b===base)return;base=b;L=null;cur=-1;
 strip.classList.remove('on');mini.classList.remove('on');
 if(!b)return;
 const got=()=>{if(base!==b)return;L=window.LYR[b]||null;if(L){strip.classList.add('on');mini.classList.add('on');strip.querySelector('.tx').textContent=L[0]?L[0][1]:'';strip.querySelector('.tx').classList.add('dim')}if(open)build();tick(true)};
 if(window.LYR[b])return got();
 const s=document.createElement('script');s.src='lyrics/'+b+'.js';s.onload=got;s.onerror=()=>{};document.head.appendChild(s);
}
function show(){
 load();open=true;ov.hidden=false;document.documentElement.style.overflow='hidden';
 const k=Object.keys(PAL).find(p=>(base||'').startsWith(p))||'qrc';ov.style.setProperty('--ly1',PAL[k][0]);ov.style.setProperty('--ly2',PAL[k][1]);
 $('lyT').textContent=(document.getElementById('hTitle')||{}).textContent||'Méridiens';$('lyS').textContent=((document.getElementById('mEp')||{}).textContent||'');
 $('lySp').value=String(a.playbackRate||1);if(!$('lySp').value)$('lySp').value='1';
 build();sync();setTimeout(()=>$('lyX').focus({preventScroll:true}),50);
}
function hide(){open=false;ov.hidden=true;document.documentElement.style.overflow='';strip.focus({preventScroll:true})}
const sync=()=>{$('lyP').textContent=a.paused?'▶':'❚❚'};
strip.onclick=show;mini.onclick=e=>{e.stopPropagation();show()};
$('lyX').onclick=hide;
ov.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();hide()}else if(e.key===' '&&e.target.tagName!=='SELECT'&&e.target.tagName!=='INPUT'){e.preventDefault();e.stopPropagation();$('lyP').click()}});
list.addEventListener('click',e=>{const b=e.target.closest('.ly-l[data-i]');if(!b)return;const i=+b.dataset.i;a.currentTime=Math.max(0,L[i][0]-0.05);userAt=0;if(a.paused){const p=a.play();if(p)p.catch(()=>{})}tick(true)});
['wheel','touchmove'].forEach(ev=>list.addEventListener(ev,()=>{userAt=Date.now();$('lyB').hidden=false},{passive:true}));
$('lyB').onclick=()=>{userAt=0;scrollTo(Math.max(0,cur),true)};
$('lyP').onclick=()=>{if(a.paused){const p=a.play();if(p)p.catch(()=>{})}else a.pause()};
$('lyM').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-15);userAt=0};
$('lyF').onclick=()=>{a.currentTime=Math.min(a.duration||0,a.currentTime+15);userAt=0};
let dragging=false;const R=$('lyR');R.oninput=()=>{dragging=true;if(a.duration)$('lyC').textContent=fmt(R.value/1000*a.duration)};R.onchange=()=>{if(a.duration)a.currentTime=R.value/1000*a.duration;dragging=false;userAt=0};
$('lySp').onchange=()=>{const v=$('lySp').value;a.playbackRate=parseFloat(v);const r=document.getElementById('rate');if(r){r.value=v;r.dispatchEvent(new Event('change'))}};
a.addEventListener('timeupdate',()=>tick(false));a.addEventListener('seeked',()=>tick(true));
a.addEventListener('play',sync);a.addEventListener('pause',sync);
a.addEventListener('loadstart',load);a.addEventListener('loadedmetadata',()=>{load();tick(true)});
new MutationObserver(load).observe(a,{attributes:true,attributeFilter:['src']});
load();
})();

/* Volume (24/12/2026, : réglage dans le lecteur, la mini-barre et les sous-titres plein écran.
   Mémorisé dans meridiens-volume. Sur iPhone/iPad, Safari ignore le volume d'une page : on garde alors la coupure du son
   et on renvoie vers les boutons du téléphone. */
(function(){
const a=document.getElementById('audio');if(!a)return;
const K='meridiens-volume';const get=()=>{try{return localStorage.getItem(K)}catch(e){return null}};const put=v=>{try{localStorage.setItem(K,v)}catch(e){}};
const old=a.volume;a.volume=.5;const can=Math.abs(a.volume-.5)<.01;a.volume=old;
const css=`
.vol{display:inline-flex;align-items:center;gap:6px;min-height:44px;border:1px solid var(--line);border-radius:999px;padding:0 12px 0 4px;background:var(--bg)}
.vol button{border:0;background:none;color:inherit;font-size:18px;min-width:36px;min-height:40px;cursor:pointer;border-radius:999px}
.vol input{width:110px;accent-color:var(--red,#e5452b);cursor:pointer}
.vol output{font:600 12px Inter,sans-serif;min-width:34px;color:var(--muted,#667)}
.vol .ios{font:500 12px Inter,sans-serif;color:var(--muted,#667);max-width:180px;line-height:1.25}
.vol-mini{position:relative;flex:none}
.vol-mini>button{border:0;background:rgba(127,127,127,.14);color:inherit;border-radius:999px;font-size:16px;width:40px;height:40px;cursor:pointer}
.vol-pop{position:absolute;bottom:52px;right:-8px;background:var(--bg,#fff);color:var(--ink,#111);border:1px solid var(--line,#ddd);border-radius:16px;padding:12px 14px;box-shadow:0 10px 30px rgba(0,0,0,.18);display:flex;align-items:center;gap:8px;z-index:30}
.vol-pop[hidden]{display:none}
.vol-pop button{border:0;background:none;color:inherit;font-size:18px;min-width:36px;min-height:40px;cursor:pointer}
.vol-pop input{width:150px;accent-color:var(--red,#e5452b)}
.ly-list{min-height:0;padding:22vh 8vw 30vh!important}.ly-ft{flex:none}
@media(max-width:600px){.ly-list{padding:18vh 6vw 28vh!important}}
.ly-vol{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 auto;width:min(340px,100%);color:#fff}
.ly-vol button{border:0;background:none;color:#fff;font-size:18px;min-width:40px;min-height:40px;cursor:pointer}
.ly-vol input{flex:1;accent-color:#fff}
.ly-vol span{font:500 12px Inter,sans-serif;opacity:.75}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const icon=()=>a.muted||a.volume===0?'🔇':a.volume<.4?'🔈':a.volume<.75?'🔉':'🔊';
const ranges=[],icons=[],outs=[];
function refresh(){const v=Math.round((a.muted?0:a.volume)*100);ranges.forEach(r=>{r.value=v;r.setAttribute('aria-valuetext',v+' %')});outs.forEach(o=>o.textContent=v+' %');icons.forEach(b=>{b.textContent=icon();b.setAttribute('aria-label',a.muted?'Remettre le son':'Couper le son')})}
function setVol(v){v=Math.max(0,Math.min(1,v));if(can)a.volume=v;a.muted=v===0;if(v>0)put(String(v));refresh()}
function toggleMute(){if(a.muted||a.volume===0){a.muted=false;if(a.volume===0&&can)a.volume=parseFloat(get())||1}else a.muted=true;refresh()}
function mk(cls){const w=document.createElement('div');w.className=cls;
 const b=document.createElement('button');b.type='button';b.onclick=toggleMute;icons.push(b);w.appendChild(b);
 if(can){const r=document.createElement('input');r.type='range';r.min=0;r.max=100;r.step=1;r.setAttribute('aria-label','Volume');r.oninput=()=>setVol(r.value/100);ranges.push(r);w.appendChild(r)}
 else{const s=document.createElement('span');s.className='ios';s.textContent='Volume : boutons du téléphone';w.appendChild(s)}
 return w}
// lecteur de l'épisode
const rate=document.getElementById('rate');
if(rate){const w=mk('vol');if(can){const o=document.createElement('output');outs.push(o);w.appendChild(o)}rate.insertAdjacentElement('afterend',w)}
// mini-barre
const mi=document.querySelector('#mini .in');
if(mi){const box=document.createElement('div');box.className='vol-mini';const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Volume');icons.push(b);
 const pop=mk('vol-pop');pop.hidden=true;b.onclick=e=>{e.stopPropagation();if(!can){toggleMute();return}pop.hidden=!pop.hidden};
 pop.addEventListener('click',e=>e.stopPropagation());document.addEventListener('click',()=>{pop.hidden=true});
 box.appendChild(pop);box.appendChild(b);const tm=mi.querySelector('.time');mi.insertBefore(box,tm||null)}
// sous-titres plein écran
const ft=document.querySelector('.ly-ov .ly-ft');if(ft){ft.appendChild(mk('ly-vol'))}
a.addEventListener('volumechange',refresh);
const v0=parseFloat(get());if(can&&v0>0&&v0<=1)a.volume=v0;refresh();
// clavier : ↑ / ↓ quand on n'écrit pas
document.addEventListener('keydown',e=>{if(!can||e.altKey||e.ctrlKey||e.metaKey)return;const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))return;
 const ep=document.getElementById('epView'),ov=document.querySelector('.ly-ov');if(!((ep&&!ep.hidden)||(ov&&!ov.hidden)))return;
 if(e.key==='ArrowUp'){e.preventDefault();setVol((a.muted?0:a.volume)+.1)}else if(e.key==='ArrowDown'){e.preventDefault();setVol((a.muted?0:a.volume)-.1)}});
})();
