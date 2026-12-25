// Espace QCM de Méridiens : liste (#qcm) et passage d'un QCM (#qcm-<id>).
// Historique gardé dans localStorage, clé "meridiens-qcm" : {id: [{s: score, d: horodatage}]}
(function(){
const css=`
.qz-intro{max-width:62ch;font-size:18px;margin:0 0 8px}
.qz-legend{font-size:14px;color:var(--muted);margin:0 0 30px}
.qz-level{margin-top:34px}
.qz-level h2{display:flex;align-items:baseline;gap:12px}
.qz-level h2 small{font:400 14px Inter,sans-serif;color:var(--muted)}
.qz-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px}
.qz-card{border-top:2px solid var(--ink);padding-top:14px;display:flex;flex-direction:column;gap:8px}
.qz-card .t{font:600 22px/1.15 Plus Jakarta Sans,system-ui,sans-serif}
.qz-card .th{font-size:14px;color:var(--muted)}
.qz-go{align-self:flex-start;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;background:var(--red);color:#fff;text-decoration:none;font-weight:600;font-size:14px}
.qz-go.again{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
.qz-go:focus-visible,.qz-opt:focus-visible,.qz-next:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.qz-hist{font-size:14px;color:var(--muted)}
.qz-hist b{color:var(--ink);font-variant-numeric:tabular-nums}
.qz-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.qz-chip{font:600 13px Inter,sans-serif;font-variant-numeric:tabular-nums;padding:2px 9px;border-radius:999px;background:var(--soft);color:var(--ink)}
.qz-chip.hi{background:light-dark(#e3f3e6,#183a22);color:var(--ok)}
.qz-chip.lo{background:light-dark(#fbe5e8,#3d1a20);color:var(--red)}
.qz-play{max-width:760px}
.qz-top{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:14px;color:var(--muted);margin-bottom:8px}
.qz-bar{height:4px;background:var(--line);margin-bottom:28px}.qz-bar i{display:block;height:100%;background:var(--red);transition:width .3s}
.qz-q{font:600 clamp(24px,3.4vw,32px)/1.2 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 22px;text-wrap:balance}
.qz-opts{display:grid;gap:10px}
.qz-opt{text-align:left;font:16px/1.4 Inter,sans-serif;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:8px;padding:14px 16px;min-height:52px;cursor:pointer;display:flex;gap:12px;align-items:flex-start}
.qz-opt:hover:not(:disabled){border-color:var(--ink)}
.qz-opt .l{font-weight:600;color:var(--muted);flex:none;width:1.2em}
.qz-opt:disabled{cursor:default}
.qz-opt.ok{border-color:var(--ok);background:light-dark(#eef8f0,#14281a)}
.qz-opt.ok .l{color:var(--ok)}
.qz-opt.ko{border-color:var(--red);background:light-dark(#fdf0f2,#2c1418)}
.qz-opt.ko .l{color:var(--red)}
.qz-fb{margin-top:18px;padding:14px 18px;background:var(--soft);border-radius:6px}
.qz-fb .v{font-weight:600;margin:0 0 4px}
.qz-fb .v.ok{color:var(--ok)}.qz-fb .v.ko{color:var(--red)}
.qz-fb p{margin:0}
.qz-fb .src{font-size:13px;color:var(--muted);margin-top:6px}
.qz-next{margin-top:20px;font:600 15px Inter,sans-serif;min-height:48px;padding:0 22px;border-radius:999px;border:0;background:var(--ink);color:var(--bg);cursor:pointer}
.qz-score{font:600 clamp(64px,12vw,110px)/1 Plus Jakarta Sans,system-ui,sans-serif;margin:6px 0 4px}
.qz-score small{font-size:.4em;color:var(--muted)}
.qz-msg{font-size:18px;margin:0 0 22px}
.qz-res{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:40px;margin-top:30px}
.qz-miss{list-style:none;padding:0;margin:0}
.qz-miss li{padding:12px 0;border-bottom:1px solid var(--line)}
.qz-miss .q{font-weight:600}
.qz-miss .a{color:var(--ok)}
.qz-miss .y{color:var(--red);text-decoration:line-through}
.qz-tab{width:100%;border-collapse:collapse;font-size:14px;font-variant-numeric:tabular-nums}
.qz-tab td{padding:8px 0;border-bottom:1px solid var(--line)}
.qz-tab td:last-child{text-align:right;font-weight:600}
.qz-tab tr.now td{color:var(--red)}
.qz-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:8px}
.qz-home{margin-top:48px;padding-top:22px;border-top:1px solid var(--ink);display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:28px;align-items:center}
.qz-home p{margin:0;color:var(--muted)}
@media(max-width:760px){.qz-res,.qz-home{grid-template-columns:minmax(0,1fr)}}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.documentElement.style.setProperty('--ok','light-dark(#1a7f37,#4ac26b)');

const KEY='meridiens-qcm';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const save=h=>{try{localStorage.setItem(KEY,JSON.stringify(h))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const titres=()=>{const m={};(window.FICHES||[]).forEach(f=>m[f.n]=f.titre.replace(/^Géopolitique : /,''));return m};
const fmtD=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})+' · '+new Date(t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
const cls=s=>s>=8?'hi':s<5?'lo':'';
const LV={Facile:'Définitions et repères de base',Moyen:'Exemples, acteurs et mécanismes',Difficile:'Chiffres précis, auteurs et nuances'};
const view=()=>document.getElementById('qcmView');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function histHTML(id){
  const h=(load()[id]||[]);
  if(!h.length)return '<div class="qz-hist">Pas encore fait</div>';
  const best=Math.max(...h.map(x=>x.s));
  const last=h.slice(-6).reverse();
  return `<div class="qz-hist">Meilleur score <b>${best}/10</b> · ${h.length} essai${h.length>1?'s':''}</div>
  <div class="qz-chips" aria-label="Derniers scores, du plus récent au plus ancien">${last.map(x=>`<span class="qz-chip ${cls(x.s)}" title="${esc(fmtD(x.d))}">${x.s}/10</span>`).join('')}</div>`;
}

function list(){
  document.title='QCM · Méridiens';
  const T=titres(), all=load();
  const done=Object.keys(all).filter(k=>all[k].length).length;
  let html=`<p class="meta"><b>S'entraîner</b> · ${QCM.length} QCM · ${QCM.length*10} questions</p>
  <h1>Les QCM de Méridiens</h1>
  <p class="qz-intro">Dix questions par QCM, tirées de tes fiches Bristol 1 à ${Object.keys(T).length}. Chaque niveau couvre l'ensemble des thèmes, sans reposer deux fois la même question.</p>
  <p class="qz-legend">${done} QCM sur ${QCM.length} déjà faits. Ton historique reste enregistré dans ce navigateur, à côté de chaque QCM.</p>`;
  for(const lv of ['Facile','Moyen','Difficile']){
    html+=`<section class="qz-level"><h2>${lv} <small>${LV[lv]}</small></h2><div class="qz-cards">`;
    for(const z of QCM.filter(q=>q.niveau===lv)){
      const fs=[...new Set(z.qs.map(q=>q[0]))].sort((a,b)=>a-b);
      const did=(all[z.id]||[]).length;
      html+=`<div class="qz-card"><span class="t">${lv} ${z.n}</span>
      <span class="th">Fiches ${fs.join(', ')}</span>
      ${histHTML(z.id)}
      <a class="qz-go${did?' again':''}" href="#qcm-${z.id}">${did?'Refaire':'Commencer'}</a></div>`;
    }
    html+='</div></section>';
  }
  view().innerHTML=html;
}

let S=null;
function start(id){
  const z=QCM.find(q=>q.id===id);if(!z){location.hash='#qcm';return}
  S={z,i:0,score:0,ans:[],qs:z.qs.map(q=>({f:q[0],q:q[1],good:q[2],e:q[6],opts:shuffle([q[2],q[3],q[4],q[5]])}))};
  document.title=`QCM ${z.niveau.toLowerCase()} ${z.n} · Méridiens`;
  question();
}
function question(){
  const {z,i,qs}=S, q=qs[i], T=titres();
  view().innerHTML=`<div class="qz-play">
  <div class="qz-top"><span><a href="#qcm" style="color:inherit">QCM</a> · ${z.niveau} ${z.n}</span><span>Question ${i+1} sur 10 · ${S.score} bonne${S.score>1?'s':''} réponse${S.score>1?'s':''}</span></div>
  <div class="qz-bar"><i style="width:${i*10}%"></i></div>
  <h1 class="qz-q">${esc(q.q)}</h1>
  <div class="qz-opts" role="group" aria-label="Réponses">${q.opts.map((o,k)=>`<button class="qz-opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
  <div id="qzfb" aria-live="polite"></div></div>`;
  view().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>pick(+b.dataset.k));
  view().querySelector('.qz-opt').focus({preventScroll:true});
}
function pick(k){
  const q=S.qs[S.i], chosen=q.opts[k], ok=chosen===q.good, T=titres();
  if(ok)S.score++;
  S.ans.push({q,chosen,ok});
  view().querySelectorAll('.qz-opt').forEach((b,j)=>{b.disabled=true;if(q.opts[j]===q.good)b.classList.add('ok');else if(j===k)b.classList.add('ko')});
  const last=S.i===9;
  document.getElementById('qzfb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${ok?'Bonne réponse':'Mauvaise réponse'}</p><p>${ok?'':'La réponse était : <b>'+esc(q.good)+'</b>. '}${esc(q.e)}</p><p class="src">Fiche ${q.f}${T[q.f]?' · '+esc(T[q.f]):''}</p></div>
  <button class="qz-next" id="qznext">${last?'Voir mon score':'Question suivante'}</button>`;
  view().querySelector('.qz-top span:last-child').textContent=`Question ${S.i+1} sur 10 · ${S.score} bonne${S.score>1?'s':''} réponse${S.score>1?'s':''}`;
  view().querySelector('.qz-bar i').style.width=((S.i+1)*10)+'%';
  const n=document.getElementById('qznext');n.focus({preventScroll:true});
  n.onclick=()=>{if(last)finish();else{S.i++;question();window.scrollTo(0,0)}};
}
function finish(){
  const {z,score,ans}=S, h=load(), T=titres(), now=Date.now();
  (h[z.id]=h[z.id]||[]).push({s:score,d:now});save(h);if(window.EXO)window.EXO.logQcm(ans);
  const msg=score===10?'Sans faute. Passe au niveau suivant.':score>=8?'Très bien : tu maîtrises ces fiches.':score>=5?'C\'est en place, mais relis les fiches des questions manquées.':'Relis les fiches ci-dessous, puis refais ce QCM.';
  const miss=ans.filter(a=>!a.ok);
  const rows=h[z.id].slice().reverse().slice(0,12);
  const next=QCM[QCM.indexOf(z)+1];
  view().innerHTML=`<div class="qz-play" style="max-width:none">
  <p class="meta"><b>Résultat</b> · QCM ${z.niveau.toLowerCase()} ${z.n}</p>
  <div class="qz-score">${score}<small>/10</small></div>
  <p class="qz-msg">${msg}</p>
  <div class="qz-actions"><a class="qz-go" href="#qcm-${z.id}" id="qzagain">Refaire ce QCM</a>${next?`<a class="qz-go again" href="#qcm-${next.id}">QCM suivant : ${next.niveau} ${next.n}</a>`:''}<a class="qz-go again" href="#qcm">Tous les QCM</a></div>
  <div class="qz-res">
  <div><h2>${miss.length?'À revoir':'Aucune erreur'}</h2>${miss.length?`<ul class="qz-miss">${miss.map(a=>`<li><div class="q">${esc(a.q.q)}</div><div class="y">${esc(a.chosen)}</div><div class="a">${esc(a.q.good)}</div><div class="qz-hist">Fiche ${a.q.f}${T[a.q.f]?' · '+esc(T[a.q.f]):''}</div></li>`).join('')}</ul>`:'<p class="qz-hist">Les dix réponses étaient justes.</p>'}</div>
  <div><h2>Historique</h2><table class="qz-tab">${rows.map((r,j)=>`<tr class="${j===0?'now':''}"><td>${esc(fmtD(r.d))}</td><td>${r.s}/10</td></tr>`).join('')}</table></div>
  </div></div>`;
  window.scrollTo(0,0);
  document.getElementById('qzagain').onclick=e=>{e.preventDefault();start(z.id);window.scrollTo(0,0)};
}

window.qcmRoute=function(){
  const m=/^#qcm-(\w+)$/.exec(location.hash);
  if(m)start(m[1]);else list();
};
})();
