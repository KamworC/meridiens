/* Méridiens · plus.js (23/12/2026)
   Recherche, fiche-hub, carte de maîtrise, révision éclair, mon historique (journal + sauvegarde),
   objectif du jour, raccourcis clavier des quiz, barre d'onglets mobile.
   Lit les données existantes sans jamais renommer une clé : toute nouvelle donnée commence par « meridiens- ». */
(function(){
if(!window.EXO||!window.EXO.H)return;
const X=window.EXO,H=X.H,{S,esc,norm,act,err,refLab,refTitre,refHref,srs,dkey,DAY,shuffle,plural,fmtD,jMinus,EXAMS}=H;
const $=id=>document.getElementById(id);
const view=()=>$('exView');
const top0=()=>window.scrollTo(0,0);
const EPS=()=>window.MER_EPS||[];
const epHref=e=>e.q?'#podcast-qrc-'+e.q:e.hs?'#hors-serie-'+e.hs:'#episode-'+e.n;
const epLab=e=>e.q?'Podcast QRC '+e.q:e.hs?'Hors-série '+e.hs:'Épisode '+e.n;
const dgfipFirst=()=>jMinus(EXAMS[0][1])>=0;

/* ---------- styles ---------- */
const css=`
.p-kbd{font:600 11px Inter,sans-serif;border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;padding:1px 6px;color:var(--muted)}
.ssearch{display:flex;align-items:center;gap:10px;width:calc(100% - 8px);margin:4px 4px 6px;min-height:42px;padding:0 12px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.1);color:#fff;font:500 14px Inter,sans-serif;cursor:pointer;text-align:left}
.ssearch:hover{background:rgba(255,255,255,.18)}.ssearch span:not(.p-kbd){flex:1}.ssearch .p-kbd{color:rgba(255,255,255,.75);border-color:rgba(255,255,255,.3)}
.sgoal{display:flex;align-items:center;gap:12px;margin:2px 8px 4px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.08);color:#fff;text-decoration:none;font:500 13px/1.3 Inter,sans-serif}
.sgoal svg{flex:none}.sgoal b{display:block;font-size:14px}.sgoal small{color:rgba(255,255,255,.7)}
.p-ov{position:fixed;inset:0;z-index:60;background:rgba(10,20,40,.55);display:flex;justify-content:center;align-items:flex-start;padding:8vh 14px 14px;backdrop-filter:blur(3px)}
.p-ov[hidden]{display:none}
.p-box{width:100%;max-width:680px;max-height:84vh;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden}
.p-box .p-in{display:flex;align-items:center;gap:10px;padding:12px 16px;border-bottom:1px solid var(--line)}
.p-box input{flex:1;font:500 18px Inter,sans-serif;border:0;background:transparent;color:var(--ink);min-height:44px;outline:none}
.p-box .p-x{border:0;background:var(--soft);color:var(--ink);border-radius:999px;min-width:44px;min-height:36px;font:600 13px Inter,sans-serif;cursor:pointer}
.p-res{overflow:auto;padding:6px 8px 12px}
.p-res h3{font:700 11.5px Inter,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--muted);margin:14px 10px 4px}
.p-res a{display:block;padding:9px 12px;border-radius:10px;color:var(--ink);text-decoration:none}
.p-res a .t{font-weight:600}.p-res a .s{display:block;font-size:13.5px;color:var(--muted);margin-top:2px;line-height:1.4}
.p-res a .s mark,.p-res a .t mark{background:rgba(255,107,74,.25);color:inherit;border-radius:3px}
.p-res a.sel,.p-res a:hover{background:var(--soft)}
.p-res .p-empty{padding:18px 12px;color:var(--muted)}
.p-res .p-ans{color:var(--ok,#1a7f4b);font-weight:600}
.p-hub-h{display:flex;gap:22px;align-items:center;flex-wrap:wrap;margin:6px 0 18px}
.p-ring{position:relative;width:112px;height:112px;flex:none}.p-ring svg{display:block}
.p-ring b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 26px Plus Jakarta Sans,system-ui,sans-serif}
.p-ring b small{font:500 11px Inter,sans-serif;color:var(--muted)}
.p-acts{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px;margin:16px 0 8px}
.p-act{display:flex;flex-direction:column;gap:4px;padding:16px;border-radius:14px;background:var(--soft);color:var(--ink);text-decoration:none;border:0;text-align:left;font:inherit;cursor:pointer;border-top:4px solid var(--g,var(--red))}
.p-plus summary{cursor:pointer;font-weight:600;padding:10px 0;color:var(--red)}.p-acts:empty,.p-acts:not(:has(*)){display:none}
.p-act:hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.08)}
.p-act b{font:700 16px Plus Jakarta Sans,system-ui,sans-serif}.p-act span{font-size:13.5px;color:var(--muted)}
.p-act[disabled]{opacity:.5;cursor:default;transform:none;box-shadow:none}
.p-facts{list-style:none;padding:0;margin:8px 0}
.p-facts li{padding:10px 0;border-bottom:1px solid var(--line);display:flex;gap:12px;justify-content:space-between;align-items:baseline;flex-wrap:wrap}
.p-facts .a{font-weight:700;color:var(--red);filter:blur(6px);cursor:pointer;transition:filter .2s;user-select:none}
.p-facts .a.v,.p-facts.all .a{filter:none;user-select:auto}
.p-map{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:8px;margin:10px 0 6px}
.p-map a{position:relative;display:flex;flex-direction:column;justify-content:space-between;aspect-ratio:1;border-radius:12px;padding:8px;text-decoration:none;color:#14213d;font:800 18px Plus Jakarta Sans,system-ui,sans-serif;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
.p-map a small{font:600 11px Inter,sans-serif;opacity:.8}
.p-map a:hover{outline:2px solid var(--ink);outline-offset:1px}
.p-map a.nw{background:var(--soft)!important;color:var(--muted)}
.p-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--muted);margin:4px 0 18px}.p-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-1px;margin-right:5px}
.p-mapmini{display:grid;grid-template-columns:repeat(auto-fill,minmax(26px,1fr));gap:4px;margin:8px 0}
.p-mapmini a{aspect-ratio:1;border-radius:5px;display:block}.p-mapmini a.nw{background:var(--line)!important}
.p-hero{display:flex;gap:14px;align-items:center;flex-wrap:wrap;justify-content:space-between;padding:18px 20px;border-radius:16px;margin:0 0 22px;background:linear-gradient(120deg,var(--c3,#8b5cf6),var(--c4,#ec4899));color:#fff}
.p-hero b{font:800 19px Plus Jakarta Sans,system-ui,sans-serif;display:block}.p-hero span{font-size:14px;opacity:.92}
.p-hero a{background:#fff;color:#3b1f6e;border-radius:999px;padding:12px 20px;font:700 15px Inter,sans-serif;text-decoration:none;white-space:nowrap}
.p-heat{display:grid;grid-auto-flow:column;grid-template-rows:repeat(7,14px);grid-auto-columns:14px;gap:3px;overflow-x:auto;padding:4px 0 8px}
.p-heat i{width:14px;height:14px;border-radius:3px;background:var(--line)}
.p-heat i.l1{background:#bfe6cf}.p-heat i.l2{background:#6cc795}.p-heat i.l3{background:#2a9d5c}.p-heat i.l4{background:#156b3c}.p-heat i.td{outline:2px solid var(--ink);outline-offset:0}
.p-day{border-bottom:1px solid var(--line);padding:12px 0}
.p-day h3{font:700 15px Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 6px;display:flex;justify-content:space-between;gap:10px}
.p-day h3 small{font:500 13px Inter,sans-serif;color:var(--muted)}
.p-day ul{margin:0;padding-left:18px}.p-day li{font-size:14.5px;margin:2px 0}
.p-sv{background:var(--soft);border-radius:14px;padding:16px 18px;margin-top:26px}
.p-sv textarea{width:100%;min-height:90px;font:13px ui-monospace,monospace;border-radius:8px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:8px}
.p-tag{display:inline-block;font:600 12px Inter,sans-serif;border-radius:999px;padding:2px 9px;background:var(--soft);color:var(--muted);margin-left:6px}
.p-ecl .x-face{min-height:180px}
@media(max-width:600px){.p-acts{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.p-act{padding:13px}.p-act b{font-size:15px}.p-ring{width:88px;height:88px}.p-ring svg{width:88px;height:88px}.p-ring b{font-size:21px}}
.tabbar{display:none}
@media(max-width:999px){
 .tabbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;background:var(--bg);border-top:1px solid var(--line);padding:4px 4px calc(4px + env(safe-area-inset-bottom,0px));box-shadow:0 -4px 18px rgba(0,0,0,.06)}
 .tabbar a,.tabbar button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;min-height:52px;justify-content:center;border:0;background:none;color:var(--muted);font:600 11px Inter,sans-serif;text-decoration:none;cursor:pointer;position:relative}
 .tabbar svg{width:22px;height:22px}
 .tabbar [aria-current=page]{color:var(--red)}
 .tabbar .bd{position:absolute;top:4px;left:calc(50% + 6px);min-width:17px;height:17px;border-radius:9px;background:var(--red);color:#fff;font:700 10.5px/17px Inter,sans-serif;padding:0 4px}
 body{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
 .mini{bottom:calc(60px + env(safe-area-inset-bottom,0px))!important}
 .atdocs .tabbar{display:none}
}
@media print{.tabbar{display:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- maîtrise par fiche ---------- */
function allRefs(){
 const b=(window.FICHES_QRC||[]).map(f=>'b'+f.n),j=(window.FICHES||[]).map(f=>'j'+f.n);
 return dgfipFirst()?b.concat(j):j.concat(b);
}
function mastery(ref){
 const C=X.build().cards.filter(c=>c.ref===ref),M=srs(),E=S.get('meridiens-err',{})[ref]||{ko:0,ok:0};
 const seen=C.filter(c=>M[c.id]).length;
 const card=C.length?C.reduce((s,c)=>s+Math.min((M[c.id]||{b:0}).b,4)/4,0)/C.length:0;
 const tot=E.ok+E.ko,acc=tot>=3?E.ok/tot:null;
 const worked=seen>0||tot>0;
 const m=!worked?0:acc==null?card:C.length?.6*card+.4*acc:acc;
 return {m:Math.round(m*100),card,acc,tot,ko:E.ko,ok:E.ok,n:C.length,seen,worked,due:C.filter(c=>M[c.id]&&M[c.id].due<=Date.now()).length};
}
const mColor=p=>{const h=Math.round(p*1.25);return `hsl(${h} 70% ${78-p*.18}%)`};
function ring(p,size=112,col){const r=size/2-9,c=2*Math.PI*r;return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--line)" stroke-width="9"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col||'var(--red)'}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(c*p/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${size/2} ${size/2})"/></svg>`}

/* ---------- fiche-hub ---------- */
function hub(ref){
 const isB=ref[0]==='b',n=+ref.slice(1),f=(isB?window.FICHES_QRC:window.FICHES||[]).find(x=>x.n===n);
 if(!f){view().innerHTML='<div class="x-wrap"><p>Fiche introuvable.</p><p><a href="#maitrise">Voir toutes les fiches</a></p></div>';return}
 const D=X.build(),T=D.trous.filter(t=>t.ref===ref),EV=D.events.filter(e=>e.ref===ref),DF=D.defs.filter(d=>d.ref===ref),st=mastery(ref);
 document.title=refLab(ref)+' · Méridiens';
 const eps=EPS().filter(e=>e.audio&&(isB?(e.qb||[]).includes(n):!e.q&&(e.fiches||[]).includes(n)));
 const qrc=isB?(window.QRC_Q||[]).filter(q=>q[1]===n):[];
 const suj=!isB?(window.SUJETS||[]).filter(s=>(s.fiches||[]).includes(n)):[];
 const lvl=!st.worked?'Pas encore travaillée':st.m>=80?'Bien maîtrisée':st.m>=50?'En bonne voie':'À consolider';
 const QT=S.get('meridiens-qrctrain',{});
 /* vidéos de la fiche : celles qui traitent d'abord ce sujet, puis les autres ; sans publicité en premier */
 const VID=(window.VIDEOS||[]).filter(v=>v.refs.includes(ref)).map((v,i)=>[(v.refs[0]===ref?0:2)+(v.arte?0:1),i,v]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
 const vidA=v=>`<a class="p-act" style="--g:var(--c1)" href="#video-${v.id.replace(/[^A-Za-z0-9]/g,'-')}"><b>🎬 Vidéo${v.duree?' · '+esc(v.duree):''}</b><span>${esc(v.titre)}</span></a>`;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>${isB?'Fiche bleue · DGFiP':'Fiche jaune · douanes'}</b> · <a href="#maitrise" style="color:inherit">Carte de maîtrise</a></p>
 <div class="p-hub-h"><div class="p-ring">${ring(st.m,112,mColor(st.m).replace(/ \d+(\.\d+)?%\)$/,' 45%)'))}<b>${st.m}%<small>maîtrise</small></b></div>
 <div style="flex:1 1 280px"><h1 style="margin:0 0 6px">${esc(f.titre.replace(/^Géopolitique : /,''))}</h1><p class="x-muted" style="margin:0">${esc(refLab(ref))} · ${lvl}</p>
 <p class="x-muted" style="margin:6px 0 0">${st.n?`${st.seen}/${st.n} cartes vues${st.due?', '+st.due+' à revoir':''}`:''}${st.tot?` · ${st.ok} bonnes réponses, ${st.ko} erreur${st.ko>1?'s':''}`:''}</p></div></div>
 <div class="p-acts">
  <button class="p-act" style="--g:var(--c4)" id="ph-ecl"><b>⚡ Quiz éclair</b><span>10 questions mêlées sur cette fiche</span></button>
  <button class="p-act" style="--g:var(--c3)" id="ph-cards"${st.n?'':' disabled'}><b>Ses ${st.n} cartes</b><span>Réciter puis noter</span></button>
  <button class="p-act" style="--g:var(--c3)" id="ph-dates"${T.length?'':' disabled'}><b>Dates et chiffres</b><span>${plural(T.length,'question')}</span></button>
  <button class="p-act" style="--g:var(--c3)" id="ph-chrono"${EV.length>=5?'':' disabled'}><b>Frise</b><span>${EV.length>=5?plural(EV.length,'événement'):'Pas assez de dates'}</span></button>
  <a class="p-act" style="--g:var(--c2)" href="${refHref(ref)}"><b>Relire la fiche</b><span>Recto et verso</span></a>
  ${qrc.map(q=>`<a class="p-act" style="--g:var(--c4)" href="#qrc-train-${q[0]}"><b>QRC en 20 min</b><span>${esc(q[2])}${(QT[q[0]]||[]).length?' · déjà faite':''}</span></a>`).join('')}
  ${eps.map(e=>`<a class="p-act" style="--g:var(--c1)" href="${epHref(e)}"><b>▶ ${esc(epLab(e))}</b><span>${esc(e.titre)}${localStorage.getItem('meridiens-'+e.n+'-done')?' · écouté':''}</span></a>`).join('')}
  ${VID.slice(0,VID.length>8?6:8).map(vidA).join('')}
 </div>${VID.length>8?`<details class="p-plus"><summary>Voir ${VID.length-6} autres vidéos sur ce sujet</summary><div class="p-acts">${VID.slice(6).map(vidA).join('')}</div></details>`:''}<div class="p-acts">
  ${(window.SCHEMAS||[]).filter(s=>s.refs.includes(ref)).map(s=>`<a class="p-act" style="--g:var(--c2)" href="#schema-${s.id}"><b>🗺️ Schéma</b><span>${esc(s.titre)}</span></a>`).join('')}
  ${suj.map(s=>`<a class="p-act" style="--g:var(--c4)" href="#sujet-${s.id}"><b>Dissertation</b><span>${esc(s.titre)}</span></a>`).join('')}
 </div>
 ${T.length?`<h2 style="margin-top:28px">Les faits à savoir <span class="p-tag">${T.length}</span></h2><p class="x-muted">Cache-réponse : dis la réponse dans ta tête, puis touche-la pour vérifier. <button class="x-chip" id="ph-all" aria-pressed="false" style="margin-left:6px">Tout afficher</button></p>
 <ul class="p-facts" id="ph-facts">${T.map(t=>`<li><span>${esc(t.q)}</span><span class="a" tabindex="0" role="button" aria-label="Afficher la réponse">${esc(t.ans)}</span></li>`).join('')}</ul>`:''}
 ${DF.length?`<h2 style="margin-top:28px">Définitions</h2><dl class="x-lex">${DF.map(d=>`<dt>${esc(d.term)}</dt><dd>${esc(d.def)}</dd>`).join('')}</dl>`:''}
 </div>`;
 $('ph-ecl').onclick=()=>{location.hash='#eclair-'+ref};
 $('ph-cards').onclick=()=>{H.setDeck(ref);location.hash='#cartes'};
 $('ph-dates').onclick=()=>{H.setTref(ref);location.hash='#dates'};
 $('ph-chrono').onclick=()=>{H.setCref(ref);location.hash='#chrono'};
 const fl=$('ph-facts');if(fl){fl.querySelectorAll('.a').forEach(a=>{const t=()=>a.classList.toggle('v');a.onclick=t;a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}});
  $('ph-all').onclick=e=>{const on=fl.classList.toggle('all');e.target.setAttribute('aria-pressed',on);e.target.textContent=on?'Tout cacher':'Tout afficher'}}
}

/* ---------- carte de maîtrise ---------- */
function mapHTML(refs,mini){
 return `<div class="${mini?'p-mapmini':'p-map'}">${refs.map(r=>{const s=mastery(r);const t=refLab(r)+' · '+refTitre(r)+' : '+(s.worked?s.m+' %':'pas encore travaillée');
  return `<a href="#f-${r}" class="${s.worked?'':'nw'}" style="background:${mColor(s.m)}" title="${esc(t)}" aria-label="${esc(t)}">${mini?'':`<span>${r.slice(1)}</span><small>${s.worked?s.m+' %':'–'}</small>`}</a>`}).join('')}</div>`;
}
function mapPage(){
 document.title='Carte de maîtrise · Méridiens';
 const B=(window.FICHES_QRC||[]).map(f=>'b'+f.n),J=(window.FICHES||[]).map(f=>'j'+f.n);
 const avg=L=>{const w=L.map(mastery);return w.length?Math.round(w.reduce((s,x)=>s+x.m,0)/w.length):0};
 const weakest=allRefs().map(r=>[r,mastery(r)]).filter(x=>x[1].worked).sort((a,b)=>a[1].m-b[1].m).slice(0,3);
 const grp=(lab,L,sub)=>`<h2 style="margin-top:26px">${lab} <span class="p-tag">${avg(L)} % en moyenne</span></h2><p class="x-muted">${sub}</p>${mapHTML(L)}`;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Mon suivi</b> · ${B.length+J.length} fiches</p><h1>Carte de maîtrise</h1>
 <p class="x-intro">Chaque case est une fiche. Sa couleur mélange tes cartes mémoire (60 %) et tes bonnes réponses aux exercices (40 %). Touche une case pour tout travailler sur cette fiche.</p>
 <div class="p-leg"><span><i style="background:var(--soft);border:1px solid var(--line)"></i>pas encore travaillée</span><span><i style="background:${mColor(15)}"></i>à consolider</span><span><i style="background:${mColor(55)}"></i>en bonne voie</span><span><i style="background:${mColor(90)}"></i>bien maîtrisée</span></div>
 ${weakest.length?`<div class="p-hero"><div><b>Tes 3 fiches les plus fragiles</b><span>${weakest.map(w=>esc(refLab(w[0]))+' ('+w[1].m+' %)').join(' · ')}</span></div><a href="#eclair-faibles">⚡ Quiz éclair dessus</a></div>`:''}
 ${dgfipFirst()?grp('Fiches bleues · DGFiP',B,'Les QRC du 11 janvier.')+grp('Fiches jaunes · douanes',J,'La dissertation de géographie économique de février.'):grp('Fiches jaunes · douanes',J,'La dissertation de février.')+grp('Fiches bleues · DGFiP',B,'')}
 </div>`;
}

/* ---------- révision éclair ---------- */
let ES=null;
function pickRefs(scope){
 if(scope&&/^[jb]\d+$/.test(scope))return [scope];
 let R=allRefs();
 if(scope==='faibles'){const w=R.map(r=>[r,mastery(r)]).filter(x=>x[1].worked).sort((a,b)=>a[1].m-b[1].m).slice(0,3).map(x=>x[0]);return w.length?w:R}
 return R;
}
function buildEclair(scope){
 const D=X.build(),refs=pickRefs(scope),M=srs(),now=Date.now(),one=refs.length<=3;
 const w={};refs.forEach(r=>{const m=mastery(r);let x=1.25-m.m/100;if(!one&&dgfipFirst()&&r[0]==='b')x*=2.2;if(!one&&!dgfipFirst()&&r[0]==='j')x*=2.2;w[r]=x});
 const tot=Object.values(w).reduce((a,b)=>a+b,0);
 const draw=()=>{let x=Math.random()*tot;for(const r of refs){x-=w[r];if(x<=0)return r}return refs[0]};
 const items=[],used=new Set(),N=one&&refs.length===1?10:12;
 const due=shuffle(D.cards.filter(c=>refs.includes(c.ref)&&M[c.id]&&M[c.id].due<=now)).slice(0,3);
 due.forEach(c=>{items.push({k:'card',c,ref:c.ref});used.add(c.id)});
 let guard=0;
 while(items.length<N&&guard++<400){
  const r=draw(),roll=Math.random();
  if(roll<.55){const P=D.trous.filter(t=>t.ref===r&&!used.has(t.key));if(!P.length)continue;const t=P[Math.floor(Math.random()*P.length)];used.add(t.key);
   items.push({k:'mcq',ref:r,q:t.q,ans:t.ans,opts:shuffle([t.ans,...H.distract(t,D.trous)]),lab:'Dates et chiffres'})}
  else if(roll<.8){const P=D.cards.filter(c=>c.ref===r&&!used.has(c.id));if(!P.length)continue;const c=P.sort((a,b)=>((M[a.id]||{b:-1}).b-(M[b.id]||{b:-1}).b))[Math.floor(Math.random()*Math.min(4,P.length))];used.add(c.id);items.push({k:'card',c,ref:r})}
  else{const P=D.defs.filter(d=>d.ref===r&&!used.has('d'+d.term));if(!P.length)continue;const d=P[Math.floor(Math.random()*P.length)];used.add('d'+d.term);
   const others=shuffle(D.defs.filter(x=>x.term!==d.term&&norm(x.term)!==norm(d.term))).slice(0,3).map(x=>x.term);if(others.length<3)continue;
   items.push({k:'mcq',ref:r,q:'Quel mot correspond à cette définition ? « '+d.def+' »',ans:d.term,opts:shuffle([d.term,...others]),lab:'Définition'})}
 }
 return shuffle(items);
}
function eclairIntro(scope){
 document.title='Révision éclair · Méridiens';
 const lbl=scope==='faibles'?'tes 3 fiches les plus fragiles':/^[jb]\d+$/.test(scope||'')?refLab(scope)+' · '+refTitre(scope):'tout le programme, en visant tes points faibles';
 const Hs=S.get('meridiens-eclair',[]);
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner</b> · 5 minutes</p><h1>⚡ Révision éclair</h1>
 <p class="x-intro">Une seule série qui mélange tout : cartes à revoir, dates et chiffres, définitions. Les questions viennent d'abord des fiches où tu te trompes le plus${dgfipFirst()?', et surtout des fiches bleues jusqu\'au 11 janvier':''}.</p>
 <p><b>Sur :</b> ${esc(lbl)}</p>
 <div class="x-chips" role="group" aria-label="Sur quoi"><a class="x-chip" href="#eclair" aria-pressed="${!scope}" style="display:inline-flex;align-items:center;text-decoration:none">Tout le programme</a><a class="x-chip" href="#eclair-faibles" aria-pressed="${scope==='faibles'}" style="display:inline-flex;align-items:center;text-decoration:none">Mes points faibles</a></div>
 <div class="x-row"><button class="x-btn" id="ego">C'est parti</button></div>
 <p class="x-muted">Raccourcis : 1 à 4 ou A à D pour répondre, Entrée pour continuer, espace pour retourner une carte.</p>
 ${Hs.length?`<h2 style="margin-top:28px">Tes dernières séries</h2><div class="qz-chips">${Hs.slice(-12).reverse().map(h=>`<span class="qz-chip ${h.s/h.n>=.8?'hi':h.s/h.n<.5?'lo':''}" title="${esc(fmtD(h.d))}">${h.s}/${h.n}</span>`).join('')}</div>`:''}</div>`;
 $('ego').onclick=()=>startEclair(scope);
}
function startEclair(scope){
 const q=buildEclair(scope);if(!q.length){view().innerHTML='<div class="x-wrap"><p>Pas encore de questions pour cette fiche.</p></div>';return}
 ES={q,i:0,s:0,miss:[],scope,flip:false};eclQ();top0();
}
function eclHead(){return `<div class="qz-top"><span><a href="#eclair" style="color:inherit">⚡ Révision éclair</a></span><span>${ES.i+1} sur ${ES.q.length} · ${ES.s} juste${ES.s>1?'s':''}</span></div><div class="qz-bar"><i style="width:${ES.i/ES.q.length*100}%"></i></div>`}
function eclQ(){
 const x=ES.q[ES.i];if(!x)return eclEnd();
 const src=`<a href="#f-${x.ref}" style="color:inherit">${esc(refLab(x.ref))} · ${esc(refTitre(x.ref))}</a>`;
 if(x.k==='card'){const c=x.c;
  view().innerHTML=`<div class="x-wrap p-ecl"><div class="x-flash">${eclHead()}
  ${ES.flip?`<div class="x-back"><p class="src2">${src}</p>${H.backHTML(c)}</div>
  <div class="x-grade"><button class="ko" data-g="ko">À revoir<small>1</small></button><button data-g="mid">Hésité<small>2</small></button><button class="ok" data-g="ok">Su<small>3</small></button></div>`
  :`<div class="x-face front ${c.ref[0]}" id="efront" role="button" tabindex="0" aria-label="Retourner la carte"><span class="src">Carte mémoire · ${esc(refLab(c.ref))}</span><span class="kw">${esc(c.kw)}</span></div>
  <div class="x-row" style="justify-content:center"><button class="x-btn dark" id="eflip">Retourner</button></div>`}</div></div>`;
  if(ES.flip){view().querySelectorAll('.x-grade button').forEach(b=>b.onclick=()=>eclGrade(b.dataset.g));view().querySelector('.x-grade .ok').focus({preventScroll:true})}
  else{const fl=()=>{ES.flip=true;eclQ()};$('eflip').onclick=fl;$('efront').onclick=fl;$('eflip').focus({preventScroll:true})}
  return}
 view().innerHTML=`<div class="x-wrap p-ecl"><div class="qz-play">${eclHead()}
 <p class="x-muted" style="margin:14px 0 0">${esc(x.lab)}</p><p class="x-q">${esc(x.q)}</p>
 <div class="qz-opts">${x.opts.map((o,k)=>`<button class="qz-opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
 <div id="efb" aria-live="polite"></div></div></div>`;
 view().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>{
  const k=+b.dataset.k,ok=x.opts[k]===x.ans;if(ok)ES.s++;else ES.miss.push({q:x.q,a:x.ans,y:x.opts[k],ref:x.ref});err(x.ref,ok);
  view().querySelectorAll('.qz-opt').forEach((o,j)=>{o.disabled=true;if(x.opts[j]===x.ans)o.classList.add('ok');else if(j===k)o.classList.add('ko')});
  const last=ES.i===ES.q.length-1;
  $('efb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${ok?'Juste':'Faux : c\'était '+esc(x.ans)}</p><p class="src">${src}</p></div><button class="qz-next" id="xnext">${last?'Voir mon score':'Suivante'}</button>`;
  $('xnext').focus({preventScroll:true});$('xnext').onclick=()=>{ES.i++;eclQ();top0()};
 });
}
function eclGrade(g){
 const x=ES.q[ES.i];H.srsGrade(x.c,g);if(g==='ok')ES.s++;else if(g==='ko')ES.miss.push({q:x.c.kw,a:(x.c.ans||[]).join(' · ')||'(voir la carte)',ref:x.ref});
 ES.i++;ES.flip=false;eclQ();
}
function eclEnd(){
 const Hs=S.get('meridiens-eclair',[]);Hs.push({s:ES.s,n:ES.q.length,d:Date.now(),m:ES.scope||'tout'});S.set('meridiens-eclair',Hs.slice(-500));act('eclair');
 const p=ES.s/ES.q.length;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Résultat</b> · Révision éclair</p><div class="qz-score">${ES.s}<small>/${ES.q.length}</small></div>
 <p class="qz-msg">${p>=.85?'Excellent, tu tiens tes fiches.':p>=.6?'Solide. Les ratés reviendront dans tes prochaines séries.':'Les fiches ratées sont maintenant prioritaires : ouvre-les depuis la liste ci-dessous.'}</p>
 <div class="x-row"><button class="x-btn" id="eagain">Encore une série</button><a class="x-btn alt" href="#maitrise">Ma carte de maîtrise</a></div>
 ${ES.miss.length?`<h2 style="margin-top:28px">À revoir</h2><ul class="qz-miss">${ES.miss.map(m=>`<li><div class="q">${esc(m.q)}</div>${m.y?`<div class="y">${esc(m.y)}</div>`:''}<div class="a">${esc(m.a)}</div><div class="qz-hist"><a href="#f-${m.ref}" style="color:inherit">${esc(refLab(m.ref))}</a></div></li>`).join('')}</ul>`:''}</div>`;
 $('eagain').onclick=()=>startEclair(ES.scope);top0();side();
}
document.addEventListener('keydown',e=>{
 if(!ES||view().hidden||!/^#eclair/.test(location.hash)||e.target.closest('input,textarea,select')||e.metaKey||e.ctrlKey||e.altKey)return;
 const x=ES.q[ES.i];if(!x||x.k!=='card'||!view().querySelector('.x-flash'))return;
 if(!ES.flip&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();ES.flip=true;eclQ()}
 else if(ES.flip&&['1','2','3'].includes(e.key)){e.preventDefault();eclGrade(['ko','mid','ok'][+e.key-1])}
});

/* ---------- raccourcis clavier communs aux quiz ---------- */
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select'))return;
 const root=[view(),$('qcmView')].find(v=>v&&!v.hidden);if(!root)return;
 const opts=[...root.querySelectorAll('.qz-opt')].filter(b=>!b.disabled&&b.offsetParent);
 const k=e.key.toLowerCase(),i='1234'.indexOf(k)>=0?'1234'.indexOf(k):'abcd'.indexOf(k);
 if(opts.length&&i>=0&&i<opts.length&&!(location.hash==='#cartes')){e.preventDefault();opts[i].click();return}
 if(e.key==='Enter'&&!e.target.closest('button,a')){const nx=root.querySelector('#xnext,.qz-next,#qznext');if(nx&&nx.offsetParent){e.preventDefault();nx.click()}}
});

/* ---------- mon historique ---------- */
const TYP={cartes:['carte revue','cartes revues'],trous:['série Dates et chiffres','séries Dates et chiffres'],chrono:['frise à ordonner','frises à ordonner'],defs:['quiz de définitions','quiz de définitions'],qcm:['QCM','QCM'],qrc:['QRC rédigée','QRC rédigées'],sujet:['plan de dissertation','plans de dissertation'],eclair:['révision éclair','révisions éclair'],schema:['schéma retrouvé en mode quiz','schémas retrouvés en mode quiz'],video:['vidéo regardée','vidéos regardées'],carte:['carte muette','cartes muettes'],frise:['frise sans fin','frises sans fin'],siecle:['étape sur la carte des deux siècles','étapes sur la carte des deux siècles'],voyage:['mission de voyage dans le temps','missions de voyage dans le temps'],fil:['série de dix cartes du fil','séries de dix cartes du fil'],ep1:['série d\'analyse de dossier','séries d\'analyse de dossier'],ep2:['exercice d\'épreuve 2','exercices d\'épreuve 2']};
const tl=(t,n)=>n+' '+(TYP[t]?TYP[t][n>1?1:0]:t);
function journal(){
 const days={};const add=(d,line,t)=>{const k=dkey(new Date(d));(days[k]=days[k]||{l:[],t:{}}).l.push([d,line]);if(t)days[k].t[t]=1};
 const A=S.get('meridiens-act',{});
 const QZ=(window.QCM||[]);Object.entries(S.get('meridiens-qcm',{})).forEach(([id,L])=>{const z=QZ.find(q=>q.id===id);(L||[]).forEach(x=>add(x.d,`QCM ${z?z.niveau.toLowerCase()+' '+z.n:id} : ${x.s}/${z&&z.qs?z.qs.length:20}`))});
 S.get('meridiens-trous',[]).forEach(x=>add(x.d,`Dates et chiffres${x.x?' (mode expert)':''} : ${x.s}/10${/^[jb]\d+$/.test(x.m||'')?' · '+refLab(x.m):''}`));
 S.get('meridiens-chrono',[]).forEach(x=>add(x.d,`Frise chronologique : ${x.s}/5`));
 (S.get('meridiens-carte',{}).h||[]).forEach(x=>{const t=(window.LIEUX||[]).find(z=>z.id===x.t);add(x.d,`Carte muette : ${t?t.titre:x.t}, ${x.s}/${x.m==='libre'?1000:x.n}`)});
 S.get('meridiens-frise',[]).forEach(x=>add(x.d,`Frise sans fin : ${x.s} ${x.s>1?'événements placés':'événement placé'}`));
 (S.get('meridiens-voyage',{}).h||[]).forEach(x=>add(x.d,`Voyageur du temps, mission ${x.e} : ${x.p} ${x.p>1?'erreurs':'erreur'}`));
 S.get('meridiens-defs',[]).forEach(x=>add(x.d,`Définitions : ${x.s}/10`));
 S.get('meridiens-eclair',[]).forEach(x=>add(x.d,`Révision éclair : ${x.s}/${x.n}`));
 (S.get('meridiens-ep1',{}).s||[]).forEach(x=>add(x.d,`Analyse de dossier : ${x.k==='seance'?'séance express':'série'} ${x.ok}/${x.n}`));
 (S.get('meridiens-ep2',{}).h||[]).forEach(x=>add(x.d,x.k==='serie'?`Épreuve 2, série de QCM : ${x.b}/${x.n}`:x.id==='qcm'?`Épreuve 2, QCM seul : ${x.b}/30`:`Épreuve 2, ${x.id==='2026'?'sujet officiel 2026':'épreuve blanche '+x.id} : ${String(x.note).replace('.',',')}/20`));
 {const VV=window.VIDEOS||[];Object.entries(S.get('meridiens-videos',{})).forEach(([id,x])=>{const v=VV.find(z=>z.id===id);if(x&&x.vu&&x.d)add(x.d,`Vidéo regardée : ${v?v.titre:id}`)})}
 const QQ=window.QRC_Q||[];Object.entries(S.get('meridiens-qrctrain',{})).forEach(([id,L])=>{const q=QQ.find(z=>z[0]===id);(L||[]).forEach(x=>add(x.d,`QRC rédigée${x.sec?' en '+Math.round(x.sec/60)+' min':''} : ${q?q[2]:id}`))});
 const SJ=window.SUJETS||[];Object.entries(S.get('meridiens-sujets',{})).forEach(([id,L])=>{const s=SJ.find(z=>z.id===id);(L||[]).forEach(x=>add(x.d,`Plan de dissertation : ${s?s.titre:id}`))});
 EPS().forEach(e=>{const at=+localStorage.getItem('meridiens-'+e.n+'-at');if(at)add(at,`${localStorage.getItem('meridiens-'+e.n+'-done')?'Écouté':'Écoute en cours'} : ${epLab(e)} « ${e.titre} »`)});
 Object.entries(A).forEach(([k,o])=>{const d=days[k]=days[k]||{l:[],t:{}};d.cards=o.cartes||0;d.act=o});
 return days;
}
/* Fusionne une sauvegarde avec ce qui est déjà dans ce navigateur, sans rien perdre des deux côtés. */
function fusion(o){const ks=Object.keys(o.data).filter(k=>/^(meridiens|ad)-/.test(k));
 ks.forEach(k=>{const cur=localStorage.getItem(k),nv=o.data[k];if(cur==null){localStorage.setItem(k,nv);return}
   try{const a=JSON.parse(cur),b=JSON.parse(nv);let m=null;
    if(Array.isArray(a)&&Array.isArray(b)){const seen=new Set(a.map(x=>JSON.stringify(x)));m=a.concat(b.filter(x=>!seen.has(JSON.stringify(x))));if(m.length&&m[0]&&m[0].d)m.sort((p,q)=>p.d-q.d)}
    else if(a&&b&&typeof a==='object'&&typeof b==='object'){m=Object.assign({},b,a);for(const kk in b){if(Array.isArray(a[kk])&&Array.isArray(b[kk])){const seen=new Set(a[kk].map(x=>JSON.stringify(x)));m[kk]=a[kk].concat(b[kk].filter(x=>!seen.has(JSON.stringify(x))))}
     else if(k==='meridiens-act'&&a[kk]&&b[kk]){m[kk]={};for(const t of new Set([...Object.keys(a[kk]),...Object.keys(b[kk])]))m[kk][t]=Math.max(a[kk][t]||0,b[kk][t]||0)}
     else if(k==='meridiens-err'&&a[kk]&&b[kk])m[kk]={ok:Math.max(a[kk].ok,b[kk].ok),ko:Math.max(a[kk].ko,b[kk].ko)}
     else if(k==='meridiens-cartes'&&a[kk]&&b[kk])m[kk]=(b[kk].b>a[kk].b?b[kk]:a[kk])}}
    if(m)localStorage.setItem(k,JSON.stringify(m))}catch(_){}});
 return ks.length}
X.H.fusion=fusion;
function histPage(){
 document.title='Mon historique · Méridiens';
 const J=journal(),keys=Object.keys(J).sort().reverse(),A=S.get('meridiens-act',{});
 const tot={};Object.values(A).forEach(o=>Object.entries(o).forEach(([t,n])=>tot[t]=(tot[t]||0)+n));
 const nQ=Object.values(S.get('meridiens-qcm',{})).flat().length;
 const nEp=EPS().filter(e=>localStorage.getItem('meridiens-'+e.n+'-done')).length;
 const M=srs(),known=Object.values(M).filter(s=>s.b>=3).length;
 const t=new Date();t.setHours(0,0,0,0);const start=new Date(t);start.setDate(t.getDate()-7*17-t.getDay()+1);
 const cells=[];for(let d=new Date(start);d<=t;d.setDate(d.getDate()+1)){const k=dkey(d),x=J[k],n=x?x.l.length+(x.cards?Math.ceil(x.cards/10):0)+Object.keys(x.act||{}).length:0;
  cells.push(`<i class="${n>=8?'l4':n>=5?'l3':n>=3?'l2':n>=1?'l1':''} ${k===dkey()?'td':''}" title="${esc(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}${n?' · '+n+' activité'+(n>1?'s':''):''}"></i>`)}
 let streak=0,best=0,run=0;const all=Object.keys(J).filter(k=>J[k].l.length||J[k].act).sort();
 {let prev=null;for(const k of all){const d=new Date(k+'T12:00');run=prev&&Math.round((d-prev)/DAY)===1?run+1:1;best=Math.max(best,run);prev=d}
  for(let i=0;;i++){const d=new Date(t);d.setDate(t.getDate()-i);const x=J[dkey(d)];if(x&&(x.l.length||x.act))streak++;else if(i>0)break;if(i>800)break}}
 const first=all[0];
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Mon suivi</b>${first?' · depuis le '+esc(new Date(first+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long'})):''}</p><h1>Mon historique</h1>
 <p class="x-intro">Tout ce que tu as fait sur Méridiens, jour par jour. ${window.MER_HORS?'Ton historique est enregistré dans ce navigateur. Pour le retrouver sur un autre appareil, passe par <a href="#transfert">Transférer ma progression</a>.':'Rien n\'est effacé : ton historique est enregistré dans ton compte et reste là quand tu changes d\'appareil.'}</p>
 <div class="x-stats" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">
 <div class="x-stat"><b>${all.length}</b><span>jours de travail</span></div>
 <div class="x-stat"><b>${streak}</b><span>jours d'affilée (record ${best})</span></div>
 <div class="x-stat"><b>${tot.cartes||0}</b><span>cartes revues · ${known} bien sues</span></div>
 <div class="x-stat"><b>${nQ}</b><span>QCM faits</span></div>
 <div class="x-stat"><b>${(tot.trous||0)+(tot.chrono||0)+(tot.defs||0)+(tot.eclair||0)}</b><span>séries d'exercices</span></div>
 <div class="x-stat"><b>${(tot.qrc||0)+(tot.sujet||0)}</b><span>QRC et plans rédigés</span></div>
 <div class="x-stat"><b>${nEp}</b><span>épisodes écoutés en entier</span></div></div>
 <h2 style="margin-top:28px">Les 4 derniers mois</h2><div class="p-heat" aria-label="Calendrier d'activité">${cells.join('')}</div>
 <p class="x-muted">Plus la case est foncée, plus tu as travaillé ce jour-là.</p>
 <h2 style="margin-top:28px">Jour par jour</h2>
 ${keys.length?keys.slice(0,90).map(k=>{const x=J[k];const L=x.l.sort((a,b)=>a[0]-b[0]);const extra=x.act?Object.entries(x.act).filter(([t])=>t==='cartes'||!L.length).map(([t,n])=>tl(t,n)):[];
  const d=new Date(k+'T12:00');return `<div class="p-day"><h3>${esc(d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}<small>${k===dkey()?'aujourd\'hui':''}</small></h3><ul>${extra.map(e=>`<li>${esc(e)}</li>`).join('')}${L.map(l=>`<li>${esc(l[1])} <span class="x-muted">${new Date(l[0]).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}</span></li>`).join('')}</ul></div>`}).join(''):'<p class="x-muted">Rien pour l\'instant : ta première séance apparaîtra ici.</p>'}
 <div class="p-sv"><h2 style="margin-top:0">Copie de secours</h2>
 <p class="x-muted">${window.MER_HORS?'':'Ton historique est déjà enregistré en ligne. '}Si tu veux une copie à toi (ou passer sur un autre navigateur), télécharge-la ici. Le fichier ne contient que tes données Méridiens.</p>
 <div class="x-row"><button class="x-btn" id="hexp">Télécharger ma sauvegarde</button><button class="x-btn alt" id="hcopy">Copier le texte</button><label class="x-btn alt" style="cursor:pointer">Restaurer un fichier<input type="file" id="himp" accept=".json,application/json" hidden></label><a class="x-btn alt" href="#transfert">Transférer vers un autre Méridiens</a></div>
 <div id="hmsg" aria-live="polite" class="x-muted"></div></div>
 </div>`;
 const dump=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&/^(meridiens|ad)-/.test(k))o[k]=localStorage.getItem(k)}return JSON.stringify({app:'meridiens',v:1,date:new Date().toISOString(),data:o})};
 $('hexp').onclick=()=>{try{const b=new Blob([dump()],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='meridiens-sauvegarde-'+dkey()+'.json';document.body.appendChild(a);a.click();a.remove();$('hmsg').textContent='Fichier téléchargé.'}catch(e){$('hmsg').textContent='Le téléchargement est bloqué ici : utilise « Copier le texte ».'}};
 $('hcopy').onclick=()=>{const t=dump();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$('hmsg').textContent='Copié : colle-le dans un fichier ou une note pour le garder.').catch(()=>{$('hmsg').innerHTML='<textarea readonly style="width:100%;min-height:90px"></textarea>';$('hmsg').firstChild.value=t;$('hmsg').firstChild.select()})};
 $('himp').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(txt=>{let o;try{o=JSON.parse(txt)}catch(_){}
  if(!o||o.app!=='meridiens'||!o.data){$('hmsg').textContent='Ce fichier n\'est pas une sauvegarde Méridiens.';return}
  const ks=Object.keys(o.data).filter(k=>/^(meridiens|ad)-/.test(k));
  $('hmsg').innerHTML=`Sauvegarde du ${esc(new Date(o.date).toLocaleDateString('fr-FR'))} : ${ks.length} éléments. Les séances des deux côtés sont gardées. <button class="x-btn" id="hok" style="margin-left:8px">Restaurer</button>`;
  $('hok').onclick=()=>{fusion(o);
   $('hmsg').textContent='Restauré. Ton historique contient maintenant les deux.';setTimeout(histPage,900)};
 })};
}

/* ---------- objectif du jour (menu) ---------- */
const GOAL=40;
function todayPts(){const o=S.get('meridiens-act',{})[dkey()]||{};let p=0;for(const [t,n] of Object.entries(o))p+=t==='cartes'?n:n*8;return p}
function side(){
 const g=$('sgoal');if(!g)return;const p=todayPts(),f=Math.min(1,p/GOAL),r=17,c=2*Math.PI*r;
 g.innerHTML=`<svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="${r}" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="5"/><circle cx="22" cy="22" r="${r}" fill="none" stroke="${f>=1?'#4ade80':'#ffb199'}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(c*f).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 22 22)"/><text x="22" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Inter,sans-serif">${Math.round(f*100)}%</text></svg><span><b>${f>=1?'Objectif du jour atteint':'Objectif du jour'}</b><small>${f>=1?'Bravo. Le reste est du bonus.':p+' / '+GOAL+' points · 1 carte = 1, 1 série = 8'}</small></span>`;
 const bd=$('tb-bd');if(bd){const n=+(($('sb-cartes')||{}).textContent||0);bd.textContent=n||'';bd.hidden=!n}
}

/* ---------- recherche universelle ---------- */
let IDX=null;
const strip=h=>String(h||'').replace(/<[^>]+>/g,' ').replace(/\{[A-Za-z]\|([^}]*)\}/g,'$1').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
function index(){
 if(IDX)return IDX;const I=[],D=X.build();
 const P=[['#aujourdhui','Aujourd\'hui','Ta séance du jour'],['#eclair','Révision éclair','5 minutes, tout mélangé'],['#maitrise','Carte de maîtrise','Toutes les fiches en couleur'],['#historique','Mon historique','Journal et sauvegarde'],['#cartes','Cartes mémoire','Répétition espacée'],['#qcm','QCM','Trois niveaux'],['#dates','Dates et chiffres','Dont le mode expert'],['#chrono','Frise chronologique',''],['#fil','Le fil','Faits et questions à faire défiler'],['#fil-gardes','Mes cartes gardées','Ce que tu as mis de côté dans le fil'],['#siecle','Deux siècles sous tes doigts','Carte vivante de 1815 à aujourd\'hui'],['#voyage','Voyageur du temps','Jeu : explorer 1789 et réparer l\'Histoire'],['#carte','Carte muette','Placer les lieux sur la carte'],['#frise','Frise sans fin','Placer les événements un par un'],['#definitions','Définitions','Quiz et lexique'],['#schemas','Schémas','Frises et dessins des fiches bleues'],['#ep2','Épreuve 2 DGFiP','QCM et QRC en conditions réelles, séries de français, maths et logique'],['#qrc-train','QRC chronométrée','20 minutes'],['#atelier-suivi','Ancien atelier d\'analyse de dossier','Brouillons, copies notées, leçons'],['#sujets','Dissertation géo éco','Plans en 45 minutes'],['#fiches','Fiches jaunes','Douanes'],['#fiches-qrc','Fiches bleues','DGFiP'],['#podcasts','Podcasts','Tous les épisodes, par époque et par thème'],['#videos','Vidéos','Documentaires et enquêtes résumés'],['#ep1','Analyse de dossier','Séance express, dossiers en bouchées, exercices éclair'],['#ep1-seance','Séance express analyse de dossier','10 minutes, sans rien lire avant'],['#themes','Grands thèmes','Épisodes'],['#hors-series','Hors-séries','']];
 P.forEach(p=>I.push({g:'Pages',t:p[1],s:p[2],h:p[0],w:3}));
 (window.FICHES_QRC||[]).forEach(f=>{const tx=['recto','verso'].map(s=>f[s]&&f[s].bl?f[s].bl.flat().join(' '):'').join(' ');I.push({g:'Fiches',t:'Fiche bleue '+f.n+' · '+f.titre,s:'',h:'#f-b'+f.n,body:strip(tx),w:4})});
 (window.FICHES||[]).forEach(f=>I.push({g:'Fiches',t:'Fiche jaune '+f.n+' · '+f.titre.replace(/^Géopolitique : /,''),s:'',h:'#f-j'+f.n,body:strip(f.recto+' '+f.verso),w:4}));
 EPS().filter(e=>e.audio).forEach(e=>I.push({g:'Podcasts',t:e.titre,s:epLab(e)+' · '+(e.theme||''),h:epHref(e),body:strip(e.chapo),w:2}));
 D.defs.forEach(d=>I.push({g:'Définitions',t:d.term,s:d.def,h:'#f-'+d.ref,w:3}));
 D.trous.forEach(t=>I.push({g:'Faits et dates',t:t.q,a:t.ans,s:refLab(t.ref),h:'#f-'+t.ref,w:1}));
 D.cards.filter(c=>c.ans).forEach(c=>I.push({g:'Faits et dates',t:c.kw,a:c.ans.join(' · '),s:refLab(c.ref),h:'#f-'+c.ref,w:1}));
 (window.VIDEOS||[]).forEach(v=>I.push({g:'Podcasts',t:'Vidéo · '+v.titre,s:v.chaine+(v.duree?' · '+v.duree:''),h:'#video-'+v.id.replace(/[^A-Za-z0-9]/g,'-'),body:v.resume+' '+v.moments.map(m=>m[1]).join(' '),w:2}));
 (window.SCHEMAS||[]).forEach(s=>I.push({g:'Pages',t:'Schéma · '+s.titre,s:s.sous,h:'#schema-'+s.id,body:s.retenir.join(' '),w:3}));
 (window.QRC_Q||[]).forEach(q=>I.push({g:'Sujets',t:q[2],s:'QRC · fiche bleue '+q[1],h:'#qrc-train-'+q[0],w:2}));
 (window.SUJETS||[]).forEach(s=>I.push({g:'Sujets',t:s.titre,s:'Dissertation · '+(s.src||''),h:'#sujet-'+s.id,w:2}));
 (window.QCM||[]).forEach(z=>I.push({g:'Pages',t:'QCM '+z.niveau.toLowerCase()+' '+z.n,s:(z.qs||[]).length+' questions',h:'#qcm-'+z.id,w:1}));
 I.forEach(x=>{x.nt=norm(x.t);x.na=norm((x.a||'')+' '+x.s);x.nb=x.body?norm(x.body):''});
 return IDX=I;
}
function hl(txt,toks){let h=esc(txt);toks.forEach(t=>{if(t.length<2)return;const re=new RegExp('('+t.split('').map(ch=>ch.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('[\\u0300-\\u036f]*')+')','gi');try{const n=txt.normalize('NFD');h=esc(n).replace(re,'<mark>$1</mark>').normalize('NFC')}catch(e){}});return h}
function snippet(body,toks){const n=norm(body),i=n.indexOf(toks[0]);if(i<0)return '';const s=Math.max(0,i-50);return (s?'…':'')+body.slice(s,s+150)+'…'}
function search(q){
 const toks=norm(q).split(' ').filter(Boolean);if(!toks.length)return [];
 const out=[];for(const x of index()){let sc=0,ok=true;for(const t of toks){const inT=x.nt.includes(t),inA=x.na.includes(t),inB=x.nb&&x.nb.includes(t);if(!inT&&!inA&&!inB){ok=false;break}sc+=inT?(new RegExp('\\b'+t).test(x.nt)?6:4):inA?2:1}
  if(ok)out.push([sc*x.w+(x.nt.startsWith(toks[0])?5:0),x])}
 return out.sort((a,b)=>b[0]-a[0]).map(a=>a[1]);
}
let ov=null,sel=0;
function openSearch(pre){
 if(!ov){ov=document.createElement('div');ov.className='p-ov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Rechercher');
  ov.innerHTML=`<div class="p-box"><div class="p-in"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="pq" type="search" placeholder="Une date, un mot, une fiche… ex. Maastricht, 1958, ZEE" autocomplete="off" aria-label="Rechercher dans Méridiens"><button class="p-x" id="pqx">Fermer</button></div><div class="p-res" id="pres" role="listbox"></div></div>`;
  document.body.appendChild(ov);
  ov.onclick=e=>{if(e.target===ov)closeSearch()};$('pqx').onclick=closeSearch;
  const inp=$('pq');let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>renderRes(inp.value),90)};
  inp.onkeydown=e=>{const L=[...$('pres').querySelectorAll('a')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=Math.max(0,Math.min(L.length-1,sel+(e.key==='ArrowDown'?1:-1)));L.forEach((a,i)=>a.classList.toggle('sel',i===sel));if(L[sel])L[sel].scrollIntoView({block:'nearest'})}
   else if(e.key==='Enter'&&L[sel]){e.preventDefault();L[sel].click()}else if(e.key==='Escape'){e.preventDefault();closeSearch()}};
 }
 ov.hidden=false;document.documentElement.style.overflow='hidden';const inp=$('pq');inp.value=pre||'';renderRes(inp.value);setTimeout(()=>inp.focus(),30);
}
function closeSearch(){if(ov){ov.hidden=true;document.documentElement.style.overflow=''}}
function renderRes(q){
 const box=$('pres');sel=0;
 if(!q.trim()){const R=JSON.parse(localStorage.getItem('meridiens-recherches')||'[]');
  box.innerHTML=`<h3>Raccourcis</h3>${[['#eclair','⚡ Révision éclair','Tout mélangé, en 5 minutes'],['#maitrise','Carte de maîtrise','Où tu en es, fiche par fiche'],['#aujourdhui','Ma séance du jour',''],['#historique','Mon historique','']].map(p=>`<a href="${p[0]}"><span class="t">${p[1]}</span><span class="s">${p[2]}</span></a>`).join('')}
  ${R.length?`<h3>Tes dernières recherches</h3>${R.map(r=>`<a href="javascript:void 0" data-q="${esc(r)}"><span class="t">${esc(r)}</span></a>`).join('')}`:''}
  <p class="p-empty">Astuce : <span class="p-kbd">Ctrl</span> + <span class="p-kbd">K</span> ou <span class="p-kbd">/</span> ouvre la recherche de partout.</p>`;
  box.querySelectorAll('a').forEach(a=>a.onclick=e=>{if(a.dataset.q){e.preventDefault();$('pq').value=a.dataset.q;renderRes(a.dataset.q)}else closeSearch()});return}
 const toks=norm(q).split(' ').filter(Boolean),res=search(q);
 if(!res.length){box.innerHTML=`<p class="p-empty">Rien trouvé pour « ${esc(q)} ». Essaie un seul mot, ou une année.</p>`;return}
 const G={};res.forEach(x=>{(G[x.g]=G[x.g]||[]).push(x)});
 const order=['Pages','Fiches','Faits et dates','Définitions','Sujets','Podcasts'];
 box.innerHTML=order.filter(g=>G[g]).map(g=>`<h3>${g} <span class="p-tag">${G[g].length}</span></h3>${G[g].slice(0,g==='Faits et dates'?12:6).map(x=>{
  const sn=x.a?`<span class="s"><span class="p-ans">${hl(x.a,toks)}</span> · ${esc(x.s)}</span>`:x.body&&!x.nt.includes(toks[0])?`<span class="s">${hl(snippet(x.body,toks),toks)}</span>`:x.s?`<span class="s">${hl(x.s.slice(0,160),toks)}</span>`:'';
  return `<a href="${x.h}" role="option"><span class="t">${hl(x.t,toks)}</span>${sn}</a>`}).join('')}`).join('');
 const L=box.querySelectorAll('a');if(L[0])L[0].classList.add('sel');
 L.forEach(a=>a.onclick=()=>{const R=JSON.parse(localStorage.getItem('meridiens-recherches')||'[]').filter(r=>r!==q.trim());R.unshift(q.trim());localStorage.setItem('meridiens-recherches',JSON.stringify(R.slice(0,6)));closeSearch()});
}
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ov&&!ov.hidden?closeSearch():openSearch();return}
 if(e.key==='/'&&!e.target.closest('input,textarea,select,[contenteditable]')&&(!ov||ov.hidden)){e.preventDefault();openSearch()}
 if(e.key==='Escape'&&ov&&!ov.hidden)closeSearch();
});
window.MER_SEARCH=openSearch;

/* ---------- menu latéral, barre mobile, accueil ---------- */
const ICO={jour:'<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',eclair:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',cartes:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',map:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'};
const svg=(k,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
function setupNav(){
 const sd=$('side');if(!sd||$('ssearch'))return;
 const nav=sd.querySelector('nav'),cnt=$('scount');
 const b=document.createElement('button');b.className='ssearch';b.id='ssearch';b.type='button';b.innerHTML=`${svg('search',16)}<span>Rechercher</span><span class="p-kbd">${/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl'} K</span>`;b.onclick=()=>openSearch();
 const g=document.createElement('a');g.className='sgoal';g.id='sgoal';g.href='#historique';
 (cnt||nav).insertAdjacentElement(cnt?'afterend':'beforebegin',g);g.insertAdjacentElement('beforebegin',b);
 const jour=$('nv-jour');
 const mk=(id,href,txt,ic,g)=>{const a=document.createElement('a');a.className='navl';a.id=id;a.href=href;a.innerHTML=txt;if(ic)a.dataset.pico=ic;a.style.setProperty('--g',g||'#22c55e');return a};
 const ecl=mk('nv-eclair','#eclair','Révision éclair <small>5 min</small>','eclair','var(--c3)');
 const tr=$('nv-cartes');if(tr)tr.insertAdjacentElement('beforebegin',ecl);else if(jour)jour.insertAdjacentElement('afterend',ecl);
 const grp=document.createElement('p');grp.className='sgrp';grp.style.setProperty('--g','#22c55e');grp.textContent='Mon suivi';
 nav.appendChild(grp);nav.appendChild(mk('nv-maitrise','#maitrise','Carte de maîtrise','map'));nav.appendChild(mk('nv-historique','#historique','Mon historique','hist'));
 // icônes : réutilise celles du site si présentes, sinon les nôtres
 nav.querySelectorAll('.navl[data-pico]').forEach(a=>{if(!a.querySelector('svg'))a.insertAdjacentHTML('afterbegin',svg(a.dataset.pico))});
 // barre mobile
 const tb=document.createElement('nav');tb.className='tabbar';tb.setAttribute('aria-label','Raccourcis');
 tb.innerHTML=`<a href="#aujourdhui" data-k="jour">${svg('jour')}Aujourd'hui</a><a href="#eclair" data-k="eclair">${svg('eclair')}Éclair</a><a href="#cartes" data-k="cartes">${svg('cartes')}Cartes<span class="bd" id="tb-bd" hidden></span></a><button type="button" id="tb-s">${svg('search')}Chercher</button><button type="button" id="tb-m">${svg('menu')}Menu</button>`;
 document.body.appendChild(tb);
 $('tb-s').onclick=()=>openSearch();$('tb-m').onclick=()=>{const m=$('menubtn');if(m)m.click()};
 side();
}
function markTab(){const k=X.key(location.hash)||'';document.querySelectorAll('.tabbar a').forEach(a=>{if(a.dataset.k===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}

/* ---------- Aujourd'hui : bandeau éclair + mini-carte ---------- */
function decorateToday(){
 const w=view().querySelector('.x-wrap');if(!w||w.querySelector('.p-hero'))return;
 const h1=w.querySelector('h1');const cd=w.querySelector('.x-cd');
 const box=document.createElement('div');box.className='p-hero';
 box.innerHTML=`<div><b>Pas le temps ? 5 minutes suffisent.</b><span>Une révision éclair mélange cartes, dates et définitions, en visant tes points faibles.</span></div><a href="#eclair">⚡ Révision éclair</a>`;
 (cd||h1).insertAdjacentElement('afterend',box);
 const weak=w.querySelector('.x-weak')||[...w.querySelectorAll('h2')].pop();
 const B=(dgfipFirst()?(window.FICHES_QRC||[]).map(f=>'b'+f.n):(window.FICHES||[]).map(f=>'j'+f.n));
 const m=document.createElement('div');m.innerHTML=`<h2 style="margin-top:26px">Ta carte de maîtrise</h2><p class="x-muted">${dgfipFirst()?'Fiches bleues':'Fiches jaunes'} : une case par fiche, du rouge (fragile) au vert (maîtrisée).</p>${mapHTML(B,true)}<p><a href="#maitrise">Voir toutes les fiches →</a></p>`;
 const col=w.querySelector('.x-dash>div:last-child');if(col)col.appendChild(m);else w.appendChild(m);
 // liens des points faibles vers le hub
 w.querySelectorAll('.x-weak li').forEach(li=>{const a=li.querySelector('a[data-r]');if(a&&!li.querySelector('.p-hl')){const r=a.dataset.r;li.insertAdjacentHTML('beforeend',`<a class="p-hl" href="#f-${r}">Tout travailler sur cette fiche</a>`)}});
}

/* ---------- routes ---------- */
X.add(/^#historique$/,'historique',histPage);
X.add(/^#maitrise$/,'maitrise',mapPage);
X.add(/^#eclair(?:-([jb]\d+|faibles))?$/,'eclair',m=>{ES=null;eclairIntro(m[1]||'')});
X.add(/^#f-([jb]\d+)$/,'maitrise',m=>hub(m[1]));
const r0=X.render.bind(X);X.render=h=>{r0(h);if(h==='#aujourdhui')try{decorateToday()}catch(e){}markTab()};
const s0=X.side.bind(X);X.side=()=>{s0();side();markTab()};
window.addEventListener('hashchange',()=>{markTab();closeSearch()});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setupNav);else setupNav();
window.addEventListener('storage',side);
})();
