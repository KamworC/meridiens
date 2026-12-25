// Exercices de Méridiens : Aujourd'hui (tableau de bord), cartes mémoire, dates et chiffres à trous,
// frise chronologique, définitions (quiz + lexique), QRC chronométrée, sujets de dissertation.
// Tout est tiré automatiquement de fiches.js (jaunes) et fiches-qrc.js (bleues) : une nouvelle fiche
// ajoute toute seule ses cartes, ses trous, ses dates et ses définitions.
// Sauvegardes (localStorage) : meridiens-cartes, -act, -err, -trous, -chrono, -defs, -qrctrain, -sujets, -seen, brouillons.
(function(){
const css=`
.x-wrap{max-width:1080px;margin:0 auto;padding:34px max(5vw,16px,env(safe-area-inset-left,0px)) 120px}
.x-intro{max-width:64ch;font-size:18px;margin:0 0 22px}
.x-muted{color:var(--muted);font-size:14px}
.x-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.x-chip{font:600 14px Inter,sans-serif;min-height:40px;padding:0 14px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}
.x-chip[aria-pressed=true]{border-color:var(--ink);background:var(--ink);color:var(--bg)}
.x-chip:focus-visible,.x-btn:focus-visible,.x-ev:focus-visible,.x-ck:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.x-sel{font:15px Inter,sans-serif;min-height:40px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:0 12px;max-width:100%}
.x-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:600 15px Inter,sans-serif;min-height:48px;padding:0 22px;border-radius:999px;border:0;background:var(--red);color:#fff;cursor:pointer;text-decoration:none}
.x-btn.alt{background:transparent;color:var(--ink);border:1.5px solid var(--ink)}
.x-btn.dark{background:var(--ink);color:var(--bg)}
.x-btn:disabled{opacity:.45;cursor:default}
.x-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0}
.x-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin:8px 0 26px}
.x-stat{background:var(--soft);border-radius:8px;padding:14px 16px}
.x-stat b{display:block;font:600 30px/1.1 Plus Jakarta Sans,system-ui,sans-serif}
.x-stat span{font-size:13px;color:var(--muted)}
.x-pbar{height:6px;background:var(--line);border-radius:3px;overflow:hidden;margin-top:8px}.x-pbar i{display:block;height:100%;background:var(--red)}
.x-flash{max-width:720px;margin:0 auto}
.x-face{border-radius:10px;box-shadow:0 1px 2px rgba(0,0,0,.18),0 8px 22px rgba(0,0,0,.08);background:#fffefb;color:#111;color-scheme:light;padding:22px 24px;min-height:260px;display:flex;flex-direction:column}
.x-face.front{justify-content:center;align-items:center;text-align:center;gap:8px;cursor:pointer}
.x-face.front.j{background:#fff8d6}.x-face.front.b{background:#e8f1fb}
.x-face .src{font:600 13px Inter,sans-serif;color:#6b665c}
.x-face .ft{font:600 16px Inter,sans-serif;color:#6b665c}
.x-face .kw{font:700 clamp(28px,5vw,40px)/1.15 Kalam,"Comic Sans MS",cursive;color:#d0201f}
.x-face .kw.q{font:700 clamp(21px,3.2vw,28px)/1.3 'Plus Jakarta Sans',Inter,sans-serif;color:#10243d;max-width:30ch}
.x-back .bcard.qa p{margin:0 0 6px;padding-left:18px;position:relative;color:#1d4f9a}
.x-back .bcard.qa p::before{content:'➝';position:absolute;left:0;color:#d0201f}
.x-back .bcard.qa p.qq{padding:0;margin:0 0 12px;font:600 15px/1.4 Inter,sans-serif;color:#6b665c}
.x-back .bcard.qa p.qq::before{content:none}
.x-face .hint{font-size:14px;color:#6b665c;margin-top:10px}
.x-back .bcard,.x-back .qrcx .card{box-shadow:none;margin:0;border-top:0;border-radius:0}
.x-back{border-radius:10px;box-shadow:0 1px 2px rgba(0,0,0,.18),0 8px 22px rgba(0,0,0,.08);overflow:hidden}
.x-back .bcard{font-size:18px;line-height:30px;padding:16px 22px 24px}.x-back .src2{font:600 13px Inter,sans-serif;color:#6b665c;background:#fffefb;padding:12px 18px 0;color-scheme:light}
.x-grade{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:16px}
.x-grade button{font:600 15px Inter,sans-serif;min-height:56px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;line-height:1.2}
.x-grade button small{display:block;font-weight:400;font-size:12px;color:var(--muted)}
.x-grade .ko{border-color:var(--red);color:var(--red)}.x-grade .ok{border-color:var(--ok);color:var(--ok)}
.x-q{font:600 clamp(20px,2.8vw,26px)/1.35 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 20px}
.x-line{font-size:18px;line-height:1.6;background:var(--soft);border-radius:8px;padding:16px 18px;margin:0 0 20px}
.x-line .r{color:var(--red);font-weight:600}.x-line mark{background:transparent;color:inherit;font-weight:600}
.x-line .blank{display:inline-block;min-width:4.5em;border-bottom:2.5px solid var(--red);text-align:center;color:var(--red);font-weight:700}
.x-line .kwc{font-size:13px;color:var(--muted);display:block;margin-bottom:4px}
.x-evs{display:grid;gap:10px}
.x-ev{text-align:left;font:16px/1.4 Inter,sans-serif;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:8px;padding:12px 14px;min-height:52px;cursor:pointer;display:flex;gap:12px;align-items:flex-start}
.x-ev:hover:not(:disabled){border-color:var(--ink)}
.x-ev .o{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px;background:var(--soft);color:var(--muted)}
.x-ev.on .o{background:var(--ink);color:var(--bg)}
.x-ev.on{border-color:var(--ink)}
.x-ev.good{border-color:var(--ok)}.x-ev.good .o{background:var(--ok);color:#fff}
.x-ev.bad{border-color:var(--red)}.x-ev.bad .o{background:var(--red);color:#fff}
.x-ev>span:nth-child(2){flex:1 1 auto}.x-ev .y{flex:none;margin-left:auto;font-weight:700;padding-left:8px;max-width:7.5em;text-align:right}.x-ev mark{background:transparent;color:inherit;font-weight:600}
.x-list{list-style:none;padding:0;margin:0}
.x-list li{padding:12px 0;border-bottom:1px solid var(--line);display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}
.x-list .t{font:600 19px/1.3 Plus Jakarta Sans,system-ui,sans-serif;flex:1 1 320px}
.x-list .m{font-size:13px;color:var(--muted)}
.x-grp{margin-top:34px}
.x-lex dt{font-weight:700;color:var(--red);margin-top:14px}
.x-lex dd{margin:2px 0 0;max-width:70ch}
.x-lex dd small{color:var(--muted)}
.x-type{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.x-type .x-search{flex:1 1 220px;margin:0}
.x-search{font:16px Inter,sans-serif;width:100%;max-width:420px;min-height:46px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:0 18px;margin-bottom:10px}
.x-ta{font:17px/1.6 Inter,sans-serif;width:100%;min-height:340px;border-radius:8px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:14px 16px;resize:vertical}
.x-ta.sm{min-height:90px}
.x-ta:focus-visible,.x-search:focus-visible{outline:3px solid var(--red);outline-offset:1px}
.x-timer{font:600 28px Inter,sans-serif;font-variant-numeric:tabular-nums}
.x-timer.over{color:var(--red)}
.x-cks{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
.x-ck{width:100%;text-align:left;font:15px/1.35 Inter,sans-serif;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:8px;padding:10px 12px;cursor:pointer;display:flex;gap:10px;align-items:flex-start}
.x-ck .b{flex:none;width:20px;height:20px;border-radius:5px;border:1.5px solid var(--line);display:grid;place-items:center;font-size:13px;font-weight:700}
.x-ck[aria-pressed=true]{border-color:var(--ok)}.x-ck[aria-pressed=true] .b{background:var(--ok);border-color:var(--ok);color:#fff}
.x-ck.auto{background:light-dark(#eef8f0,#14281a)}
.x-panel{background:var(--soft);border-radius:8px;padding:16px 20px;margin:16px 0}
.x-panel h3{margin-top:0}
.x-plan ol{margin:6px 0 0;padding-left:20px}.x-plan li{margin:2px 0}
.x-plan .p{font-weight:700;margin-top:10px}
.x-dash{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:40px;margin-top:10px}
.x-cd{display:flex;flex-wrap:wrap;gap:14px;margin:0 0 24px}
.x-cd div{border-top:2px solid var(--ink);padding-top:10px;min-width:180px}
.x-cd b{display:block;font:600 46px/1 Plus Jakarta Sans,system-ui,sans-serif;color:var(--red)}
.x-cd span{font-size:14px;color:var(--muted)}
.x-todo{list-style:none;padding:0;margin:0;counter-reset:t}
.x-todo li{border-top:1px solid var(--line)}
.x-todo a{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:12px;align-items:center;padding:14px 4px;color:inherit;text-decoration:none}
.x-todo a:hover .tt{text-decoration:underline}.x-todo a:focus-visible{outline:2px solid var(--red);outline-offset:2px}
.x-todo .n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;background:var(--soft)}
.x-todo .done .n{background:var(--ok);color:#fff}
.x-todo .tt{font:600 19px/1.25 Plus Jakarta Sans,system-ui,sans-serif;display:block}
.x-todo .d{font-size:14px;color:var(--muted)}
.x-skip{margin:-6px 0 10px 50px;padding:4px 0;border:0;background:none;color:var(--muted);font:13px Inter,sans-serif;text-decoration:underline;cursor:pointer;min-height:32px}
.x-todo .go{color:var(--red);font-weight:600;font-size:14px;white-space:nowrap}
.x-days{display:flex;gap:5px;flex-wrap:wrap;margin:8px 0 4px}
.x-days i{width:22px;height:22px;border-radius:5px;background:var(--line)}
.x-days i.on{background:var(--ok)}.x-days i.td{outline:2px solid var(--ink);outline-offset:1px}
.x-weak{list-style:none;padding:0;margin:0}
.x-weak li{padding:10px 0;border-bottom:1px solid var(--line)}
.x-weak a{color:var(--red);font-weight:600;font-size:14px;margin-right:12px}
.x-note{border-left:3px solid var(--red);padding:6px 0 6px 14px;margin:0 0 22px;max-width:70ch}
.qrcx .pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:22px}
@media(max-width:820px){.x-dash{grid-template-columns:minmax(0,1fr)}.qrcx .pair{grid-template-columns:minmax(0,1fr)}}
@media(max-width:520px){.x-face{padding:18px 16px;min-height:220px}.x-grade button{min-height:52px;font-size:14px}}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');
document.documentElement.style.setProperty('--ok','light-dark(#1a7f37,#4ac26b)');

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const S={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const DAY=864e5;
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const view=()=>$('exView');
const top0=()=>window.scrollTo(0,0);
const plural=(n,w)=>n+' '+w+(n>1?'s':'');
const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const fmtD=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'short'});

/* ---------- suivi ---------- */
function act(type,n=1){const A=S.get('meridiens-act',{}),k=dkey();A[k]=A[k]||{};A[k][type]=(A[k][type]||0)+n;S.set('meridiens-act',A)}
function err(ref,ok){if(!ref)return;const E=S.get('meridiens-err',{});const e=E[ref]||(E[ref]={ko:0,ok:0});ok?e.ok++:e.ko++;S.set('meridiens-err',E)}
const refLab=r=>r[0]==='j'?'Fiche '+r.slice(1):'Fiche bleue '+r.slice(1);
const refHref=r=>r[0]==='j'?'#fiche-'+r.slice(1):'#qrc-'+r.slice(1);
const refTitre=r=>{const L=r[0]==='j'?(window.FICHES||[]):(window.FICHES_QRC||[]);const f=L.find(x=>x.n===+r.slice(1));return f?f.titre.replace(/^Géopolitique : /,''):''};
function hist(key,id,entry){const H=S.get(key,{});(H[id]=H[id]||[]).push(entry);S.set(key,H)}

/* ---------- extraction des fiches ---------- */
const tok=(l,hide)=>{let i=-1;return esc(l.replace(/^G:/,'')).replace(/\{([A-Za-z])\|([^}]*)\}/g,(m,c,t)=>{if(c==='k'){i++;if(hide==='all'&&/\d{3,4}/.test(t)||i===hide)return '<span class="blank">?</span>'}return c==='R'?`<b class="r">${t}</b>`:c==='r'?`<span class="r">${t}</span>`:c==='k'||c==='v'?`<mark>${t}</mark>`:c==='b'?`<b>${t}</b>`:t})};
const plain=l=>l.replace(/^G:/,'').replace(/\{[A-Za-z]\|([^}]*)\}/g,'$1');
const yearOf=v=>{const m=/\b(\d{3,4})\b/.exec(v);return m?+m[1]:null};
let DB=null;
function build(){
 if(DB)return DB;
 if(window.QRC_CSS&&!document.getElementById('qrcxCss')){const st=document.createElement('style');st.id='qrcxCss';st.textContent=window.QRC_CSS.split('#qrcView').join('.qrcx');document.head.appendChild(st);if(!document.querySelector('link[href*="Caveat"]')){const ln=document.createElement('link');ln.rel='stylesheet';ln.href='https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&family=Caveat:wght@600;700&display=swap';document.head.appendChild(ln)}}
 const cards=[],trous=[],events=[],defs=[];
 for(const f of (window.FICHES_QRC||[]))for(const side of ['recto','verso']){
  const fc=f[side];if(!fc||!fc.bl)continue;
  fc.bl.forEach((bl,bi)=>{
   const first=bl[0]||'';const g=first.startsWith('G:');
   const km=/\{[Rr]\|([^}]*)\}/.exec(first);const kw=km?km[1].replace(/\s*:\s*$/,'').trim():'';
   bl.forEach((l,li)=>{
    if(l.startsWith('G:'))return;
    const dm=/\{r\|([^}]*?)\s*:\}\s*(.*)$/.exec(l);
    if(dm){const d=plain(dm[2]).replace(/^\(|\)$/g,'').trim();if(d.length>8)defs.push({term:dm[1].trim(),def:d,ref:'b'+f.n})}
   });
  });
 }
 {const TQ={};(window.FICHES_QRC||[]).forEach(f=>TQ[f.n]=f.titre);const K={};
  (window.FLASH_QRC||'').trim().split('\n').forEach(ln=>{const [r,q,a]=ln.split('|');if(!a)return;const n=+r.slice(1);K[r]=(K[r]||0)+1;
   cards.push({id:'bq'+n+'-'+K[r],ref:r,n,titre:TQ[n]||'',face:'',kw:q,ans:a.split(' // ')})});}
 const dp=new DOMParser();
 for(const f of (window.FICHES||[]))for(const side of ['recto','verso']){
  const root=dp.parseFromString('<div>'+(f[side]||'')+'</div>','text/html').body.firstChild;
  const faceT=(root.querySelector('.t')||{}).textContent||'';
  let blocks=[...root.querySelectorAll('.bl')];
  if(!blocks.length)blocks=[...root.querySelectorAll('li,p:not(.t)')].filter(e=>{const r=e.querySelector('.kw,.r');if(!r)return false;const tx=r.textContent.trim();return e.textContent.trim().startsWith(tx)&&/:$/.test(tx)&&e.textContent.length>tx.length+8});
  blocks.forEach((b,bi)=>{
   const r=b.querySelector('.kw,.r');if(!r)return;const kw=r.textContent.replace(/\s*:\s*$/,'').trim();
   if(!kw||/^(copie|plan|pi[eè]ge|attention|d[ée]finition)/i.test(kw)||kw.length>60)return;
   const html=b.tagName==='LI'?'<ul>'+b.outerHTML+'</ul>':b.outerHTML;
   cards.push({id:'j'+f.n+side[0]+bi,ref:'j'+f.n,n:f.n,titre:f.titre,face:faceT,kw,html});
  });
  root.querySelectorAll('span.r:not(.kw)').forEach(sp=>{
   const tx=sp.textContent.trim();const m=/^(.{2,50}?)\s*:\s*(.*)$/.exec(tx);if(!m)return;
   let term=m[1],def=m[2];
   if(!def){let n=sp.nextSibling,acc='';while(n&&acc.length<260){acc+=n.textContent;n=n.nextSibling}def=acc}
   def=def.replace(/\s+/g,' ').trim().replace(/^[:,]\s*/,'');
   if(/^d[ée]finition$/i.test(term))term=f.titre.split(/[:,(]/)[0].trim();
   if(/^(copie|plan|acteurs|strat[ée]gies|exemples?|limites|atouts|causes|cons[ée]quences|enjeux)$/i.test(term))return;
   if(def.length>10&&!/^(≠|\+|−)/.test(term))defs.push({term,def:def.slice(0,240),ref:'j'+f.n});
  });
 }
 (window.QBANK||'').trim().split('\n').forEach((ln,k)=>{const [r,q,a,lab]=ln.split('|');if(!a)return;const y=yearOf(a);const type=y>=1000&&!/%|M|Md|km|millions?|milliards?/.test(a)?'date':'num';
  trous.push({key:'q'+k,ref:r,q,ans:a,type});
  if(lab&&type==='date')events.push({ref:r,lab,y,ans:a});
 });
 const seen=new Set();const D2=defs.filter(d=>{const k=norm(d.term);if(seen.has(k))return false;seen.add(k);return true});
 DB={cards,trous,events,defs:D2};
 return DB;
}

/* ---------- distracteurs ---------- */
const shape=v=>/[a-zéû]{3,}/i.test(v.replace(/\d/g,''))?'mois':/\d{4}\s*-\s*\d/.test(v)?'periode':'annee';
const unit=v=>v.replace(/[\d\s.,]+/g,' ').replace(/\s+/g,' ').trim();
function perturb(v){const m=/(\d[\d\s]*(?:[.,]\d+)?)/.exec(v);if(!m)return[];const x=parseFloat(m[1].replace(/\s/g,'').replace(',','.'));if(!isFinite(x))return[];const dec=/[.,]\d/.test(m[1]);
 return [0.5,0.7,1.4,2,3,0.3,1.25].map(k=>{let y=x*k;y=dec?Math.round(y*10)/10:Math.round(y);if(y===x||y<=0)return null;let s=dec?String(y).replace('.',','):(y>=10000?y.toLocaleString('fr-FR'):String(y));return v.replace(m[1],s)}).filter(Boolean)}
function distract(q,pool){
 const out=new Set();const a=q.ans;
 if(q.type==='date'){const y=yearOf(a),sh=shape(a);
  let c=pool.filter(t=>t.type==='date'&&t.ans!==a&&shape(t.ans)===sh&&yearOf(t.ans)!==y).map(t=>t.ans);
  c=[...new Set(c)].sort((p,r)=>Math.abs(yearOf(p)-y)-Math.abs(yearOf(r)-y)).slice(0,10);
  shuffle(c).forEach(x=>{if(out.size<3)out.add(x)});
  if(out.size<3)[-3,4,-7,9,12].forEach(d=>{if(out.size<3)out.add(a.replace(String(y),String(y+d)))});
 }else{const u=unit(a);
  let c=[...new Set(pool.filter(t=>t.type==='num'&&t.ans!==a&&unit(t.ans)===u).map(t=>t.ans))];
  const pt=shuffle(perturb(a));
  shuffle(c).slice(0,2).forEach(x=>out.add(x));pt.forEach(x=>{if(out.size<3&&x!==a)out.add(x)});
  shuffle(c).forEach(x=>{if(out.size<3)out.add(x)});
 }
 const nz=v=>v.replace(/(\d)\s*%/g,'$1 %');return [...new Set([...out].map(nz))].filter(v=>v!==nz(a)).slice(0,3);
}

/* ---------- cartes mémoire (répétition espacée) ---------- */
const IV=[0,1,3,7,14,30];
const srs=()=>S.get('meridiens-cartes',{});
function dueCount(filter){const C=build().cards.filter(filter||(()=>true)),M=srs(),now=Date.now();return C.filter(c=>M[c.id]&&M[c.id].due<=now).length}
let deck='all',size=20,FS=null;
const deckFilter=d=>d==='all'?()=>true:d==='j'||d==='b'?c=>c.ref[0]===d:c=>c.ref===d;
function cardsPage(){
 document.title='Cartes mémoire · Méridiens';
 const C=build().cards,M=srs(),now=Date.now(),flt=deckFilter(deck),D=C.filter(flt);
 const due=D.filter(c=>M[c.id]&&M[c.id].due<=now).length,nw=D.filter(c=>!M[c.id]).length,mast=D.filter(c=>M[c.id]&&M[c.id].b>=3).length;
 const opts=[...new Set(C.map(c=>c.ref))].map(r=>`<option value="${r}"${deck===r?' selected':''}>${esc(refLab(r)+' · '+refTitre(r))}</option>`).join('');
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner</b> · ${C.length} cartes tirées de tes fiches</p><h1>Cartes mémoire</h1>
 <p class="x-intro">Fiches bleues : une question précise, tu réponds (à l'écrit pour les dates), puis tu retournes. Fiches jaunes : un mot-clé, tu récites ce que tu sais. Les cartes ratées reviennent vite, celles que tu sais s'espacent (le lendemain, puis 3, 7, 14 et 30 jours).</p>
 <div class="x-chips" role="group" aria-label="Paquet">${[['all','Toutes'],['j','Fiches jaunes · douanes'],['b','Fiches bleues · DGFiP']].map(o=>`<button class="x-chip" data-d="${o[0]}" aria-pressed="${deck===o[0]}">${o[1]}</button>`).join('')}
 <select class="x-sel" id="xdeck" aria-label="Une seule fiche"><option value="">Une seule fiche…</option>${opts}</select></div>
 <div class="x-stats"><div class="x-stat"><b>${due}</b><span>à revoir aujourd'hui</span></div><div class="x-stat"><b>${nw}</b><span>jamais vues</span></div><div class="x-stat"><b>${mast}/${D.length}</b><span>bien sues</span><div class="x-pbar"><i style="width:${D.length?mast/D.length*100:0}%"></i></div></div></div>
 <div class="x-row"><label class="x-muted" for="xsize">Cartes par séance</label><select class="x-sel" id="xsize">${[10,20,40].map(n=>`<option${n===size?' selected':''}>${n}</option>`).join('')}</select>
 <button class="x-btn" id="xgo"${D.length?'':' disabled'}>Commencer la séance</button></div>
 <p class="x-muted">Raccourcis clavier : espace pour retourner, puis 1 (à revoir), 2 (hésité), 3 (su).</p></div>`;
 view().querySelectorAll('.x-chip').forEach(b=>b.onclick=()=>{deck=b.dataset.d;cardsPage()});
 $('xdeck').onchange=e=>{deck=e.target.value||'all';cardsPage()};
 $('xsize').onchange=e=>{size=+e.target.value};
 $('xgo').onclick=()=>startCards();
}
function startCards(){
 const C=build().cards.filter(deckFilter(deck)),M=srs(),now=Date.now();
 const due=C.filter(c=>M[c.id]&&M[c.id].due<=now).sort((a,b)=>M[a.id].due-M[b.id].due);
 const nw=C.filter(c=>!M[c.id]);
 let q=due.slice(0,size);if(q.length<size)q=q.concat(nw.slice(0,size-q.length));
 if(q.length<size){const rest=shuffle(C.filter(c=>!q.includes(c))).sort((a,b)=>(M[a.id]?M[a.id].b:0)-(M[b.id]?M[b.id].b:0));q=q.concat(rest.slice(0,size-q.length))}
 FS={q:shuffle(q),i:0,flip:false,res:{ko:0,mid:0,ok:0},total:q.length};
 showCard();top0();
}
function backHTML(c){
 if(c.ans)return `<div class="bcard qa"><p class="qq">${esc(c.kw)}</p>${c.ans.map(l=>`<p>${esc(l)}</p>`).join('')}</div>`;
 if(c.bl){const h=window.qrcFace({n:c.n===1?2:c.n,titre:'',recto:{t:'',bl:[c.bl]}},'recto').replace(/^<p class="t r"><\/p>/,'');return `<div class="qrcx"><div class="card nv" style="margin:0">${h}</div></div>`}
 return `<div class="bcard">${c.html}</div>`;
}
function showCard(){
 const c=FS.q[FS.i];if(!c)return endCards();
 const src=(c.ref[0]==='j'?'Fiche jaune ':'Fiche bleue ')+c.n+' · '+esc(c.titre.replace(/^Géopolitique : /,''));const fce=norm(c.face)===norm(c.titre)?'':c.face;
 view().innerHTML=`<div class="x-wrap"><div class="x-flash">
 <div class="qz-top"><span><a href="#cartes" style="color:inherit">Cartes mémoire</a></span><span>Carte ${FS.i+1} sur ${FS.q.length}</span></div>
 <div class="qz-bar"><i style="width:${FS.i/FS.q.length*100}%"></i></div>
 ${FS.flip?`<div class="x-back"><p class="src2">${src}${fce?' · '+esc(fce):''}</p>${backHTML(c)}</div>
 <div class="x-grade"><button class="ko" data-g="ko">À revoir<small>1 · revient tout de suite</small></button><button data-g="mid">Hésité<small>2 · demain</small></button><button class="ok" data-g="ok">Su<small>3 · plus tard</small></button></div>`
 :`<div class="x-face front ${c.ref[0]}" id="xfront" role="button" tabindex="0" aria-label="Retourner la carte"><span class="src">${src}</span>${fce?`<span class="ft">${esc(fce)}</span>`:''}<span class="kw${c.ans?' q':''}">${esc(c.kw)}</span><span class="hint">Dis ou écris tout ce que tu sais, puis touche la carte.</span></div>
 <div class="x-row" style="justify-content:center"><button class="x-btn dark" id="xflip">Retourner la carte</button></div>`}
 </div></div>`;
 if(FS.flip){view().querySelectorAll('.x-grade button').forEach(b=>b.onclick=()=>grade(b.dataset.g));view().querySelector('.x-grade .ok').focus({preventScroll:true})}
 else{const fl=()=>{FS.flip=true;showCard()};$('xflip').onclick=fl;$('xfront').onclick=fl;$('xfront').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fl()}};$('xflip').focus({preventScroll:true})}
}
function grade(g){
 const c=FS.q[FS.i],M=srs(),now=Date.now(),s=M[c.id]||{b:0,due:0};
 if(g==='ko'){s.b=0;s.due=now;if(FS.q.filter(x=>x===c).length<3)FS.q.splice(Math.min(FS.q.length,FS.i+5),0,c)}
 else if(g==='mid'){s.b=Math.max(1,Math.min(s.b,2));s.due=now+DAY*.9}
 else{s.b=Math.min(5,s.b+1);s.due=now+IV[s.b]*DAY*.95}
 M[c.id]=s;S.set('meridiens-cartes',M);FS.res[g]++;
 err(c.ref,g!=='ko');act('cartes');
 FS.i++;FS.flip=false;showCard();
}
function endCards(){
 const r=FS.res,M=srs(),C=build().cards,now=Date.now();
 const tom=C.filter(c=>M[c.id]&&M[c.id].due<=now+DAY).length;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Séance terminée</b> · Cartes mémoire</p><div class="qz-score">${r.ok}<small>/${r.ok+r.mid+r.ko} sues</small></div>
 <p class="qz-msg">${r.ko?plural(r.ko,'carte')+' ratée'+(r.ko>1?'s':'')+' : elles reviendront en priorité.':'Aucune carte ratée.'} ${tom?plural(tom,'carte')+' à revoir d\'ici demain.':''}</p>
 <div class="x-row"><button class="x-btn" id="xagain">Nouvelle séance</button><a class="x-btn alt" href="#aujourdhui">Retour à ma journée</a></div></div>`;
 $('xagain').onclick=()=>startCards();top0();
}

document.addEventListener('keydown',e=>{if(!FS||view().hidden||location.hash!=='#cartes'||e.target.closest('input,textarea,select')||e.metaKey||e.ctrlKey)return;
 if(!view().querySelector('.x-flash'))return;
 if(!FS.flip&&(e.code==='Space'||e.key==='Enter')){e.preventDefault();FS.flip=true;showCard()}
 else if(FS.flip&&['1','2','3'].includes(e.key)){e.preventDefault();grade(['ko','mid','ok'][+e.key-1])}});
/* ---------- dates et chiffres à trous ---------- */
let tmode='date',tref='',TS=null;
const texp=()=>S.get('meridiens-trous-mode','qcm')==='saisie';
const numsOf=v=>(String(v).replace(/(\d)[\s\u202f\u00a0](?=\d{3}\b)/g,'$1').match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(',','.')));
const MOIS=[/\bjanv?/,/\bfevr?/,/\bmars\b/,/\bavr/,/\bmai\b/,/\bjuin\b/,/\bjuil/,/\baout\b/,/\bsept?/,/\boct/,/\bnov/,/\bdec/];
const moisOf=v=>{const n=norm(v);for(let i=0;i<12;i++)if(MOIS[i].test(n))return i;return -1};
function checkAns(inp,ans){
 inp=String(inp||'').trim();if(!inp)return 'ko';
 const A=numsOf(ans),I=numsOf(inp);if(!A.length)return norm(inp)===norm(ans)?'ok':'ko';
 const yrs=A.filter(x=>x>=1000&&x<2200&&Number.isInteger(x));
 if(yrs.length&&!/%|M|Md|km|millions?|milliards?/.test(ans)){
  if(!yrs.every(y=>I.includes(y)))return 'ko';
  const day=A.find(x=>x<32&&!yrs.includes(x)),mo=moisOf(ans);
  if(mo<0&&day==null)return 'ok';
  const dOk=day==null||I.includes(day),mOk=mo<0||moisOf(inp)===mo;
  return dOk&&mOk?'ok':'presque';
 }
 const a=A[0];return I.some(x=>Math.abs(x-a)<=Math.max(.0001,Math.abs(a)*.02))?'ok':'ko';
}
function trousPage(){
 document.title='Dates et chiffres · Méridiens';
 const T=build().trous,H=S.get('meridiens-trous',[]);
 const refs=[...new Set(T.map(t=>t.ref))];
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner</b> · ${T.length} questions</p><h1>Dates et chiffres</h1>
 <p class="x-intro">De vraies questions sur les faits de tes fiches : « En quelle année… ? », « Combien… ? ». Quatre propositions, et les mauvaises sont de vraies dates ou des chiffres proches, pour t'obliger à être précis.</p>
 <div class="x-chips" role="group" aria-label="Type">${[['date','Dates'],['num','Chiffres'],['all','Tout mélangé']].map(o=>`<button class="x-chip" data-m="${o[0]}" aria-pressed="${tmode===o[0]&&!tref}">${o[1]}</button>`).join('')}
 <select class="x-sel" id="xtref" aria-label="Une seule fiche"><option value="">Une seule fiche…</option>${refs.map(r=>`<option value="${r}"${tref===r?' selected':''}>${esc(refLab(r)+' · '+refTitre(r))}</option>`).join('')}</select></div>
 <div class="x-chips" role="group" aria-label="Façon de répondre"><button class="x-chip" data-x="qcm" aria-pressed="${!texp()}">Avec 4 propositions</button><button class="x-chip" data-x="saisie" aria-pressed="${texp()}">Mode expert : je tape la réponse</button></div>
 <div class="x-row"><button class="x-btn" id="xgo">Série de 10 questions</button></div>
 ${H.length?`<h2 style="margin-top:30px">Tes dernières séries</h2><div class="qz-chips">${H.slice(-12).reverse().map(h=>`<span class="qz-chip ${h.s>=8?'hi':h.s<5?'lo':''}" title="${esc(fmtD(h.d))}">${h.s}/10</span>`).join('')}</div>`:''}</div>`;
 view().querySelectorAll('.x-chip[data-m]').forEach(b=>b.onclick=()=>{tmode=b.dataset.m;tref='';trousPage()});
 view().querySelectorAll('.x-chip[data-x]').forEach(b=>b.onclick=()=>{S.set('meridiens-trous-mode',b.dataset.x);trousPage()});
 $('xtref').onchange=e=>{tref=e.target.value;trousPage()};
 $('xgo').onclick=startTrous;
}
function startTrous(){
 const T=build().trous;let P=tref?T.filter(t=>t.ref===tref):tmode==='all'?T:T.filter(t=>t.type===tmode);
 const seen=new Set(S.get('meridiens-seen',[]));let fresh=P.filter(t=>!seen.has(t.key));
 if(fresh.length<10){P.forEach(t=>seen.delete(t.key));fresh=P}
 const pick=[];const used=new Set();for(const t of shuffle(fresh)){const lk=t.key.replace(/\.\d+$/,'');if(used.has(lk))continue;used.add(lk);pick.push(t);if(pick.length===10)break}
 S.set('meridiens-seen',[...seen].concat(pick.map(t=>t.key)).slice(-3000));
 TS={q:pick.map(t=>({t,opts:shuffle([t.ans,...distract(t,T)])})),i:0,s:0,miss:[],exp:texp()};
 trouQ();top0();
}
function trouQ(){
 const {q,i}=TS,x=q[i];if(!x)return trouEnd();
 view().innerHTML=`<div class="x-wrap"><div class="qz-play">
 <div class="qz-top"><span><a href="#dates" style="color:inherit">Dates et chiffres</a></span><span>Question ${i+1} sur ${q.length} · ${TS.s} juste${TS.s>1?'s':''}</span></div>
 <div class="qz-bar"><i style="width:${i/q.length*100}%"></i></div>
 <p class="x-q">${esc(x.t.q)}</p>
 ${TS.exp?`<form class="x-type" id="xtype" autocomplete="off"><input class="x-search" id="xin" inputmode="${x.t.type==='date'?'text':'decimal'}" placeholder="${x.t.type==='date'?'Ex. 1957 ou 25 mars 1957':'Ex. 45 %'}" aria-label="Ta réponse"><button class="x-btn" type="submit">Valider</button><button class="x-btn alt" type="button" id="xidk">Je ne sais pas</button></form>`
 :`<div class="qz-opts">${x.opts.map((o,k)=>`<button class="qz-opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>`}
 <div id="xfb" aria-live="polite"></div></div></div>`;
 if(TS.exp){const f=$('xtype');f.onsubmit=e=>{e.preventDefault();trouType($('xin').value)};$('xidk').onclick=()=>trouType('');$('xin').focus({preventScroll:true})}
 else view().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>trouPick(+b.dataset.k));
}
function trouType(v){
 const x=TS.q[TS.i];if(x.done)return;x.done=true;const r=checkAns(v,x.t.ans),ok=r==='ok';if(ok)TS.s++;else TS.miss.push({x,ch:v||'(pas de réponse)'});
 err(x.t.ref,ok);$('xtype').querySelectorAll('input,button').forEach(e=>e.disabled=true);
 const last=TS.i===TS.q.length-1;
 $('xfb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${ok?'Juste : '+esc(x.t.ans):r==='presque'?'Presque : la bonne année, mais c\'était '+esc(x.t.ans):'Faux : c\'était '+esc(x.t.ans)}</p><p class="src"><a href="#f-${x.t.ref}" style="color:inherit">${esc(refLab(x.t.ref))} · ${esc(refTitre(x.t.ref))}</a></p></div><button class="qz-next" id="xnext">${last?'Voir mon score':'Question suivante'}</button>`;
 $('xnext').focus({preventScroll:true});$('xnext').onclick=()=>{TS.i++;trouQ();top0()};
}
function trouPick(k){
 const x=TS.q[TS.i],ok=x.opts[k]===x.t.ans;if(ok)TS.s++;else TS.miss.push({x,ch:x.opts[k]});
 err(x.t.ref,ok);
 view().querySelectorAll('.qz-opt').forEach((b,j)=>{b.disabled=true;if(x.opts[j]===x.t.ans)b.classList.add('ok');else if(j===k)b.classList.add('ko')});
 const last=TS.i===TS.q.length-1;
 $('xfb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${ok?'Juste':'Faux : c\'était '+esc(x.t.ans)}</p><p class="src"><a href="#f-${x.t.ref}" style="color:inherit">${esc(refLab(x.t.ref))} · ${esc(refTitre(x.t.ref))}</a></p></div><button class="qz-next" id="xnext">${last?'Voir mon score':'Question suivante'}</button>`;
 $('xnext').focus({preventScroll:true});$('xnext').onclick=()=>{TS.i++;trouQ();top0()};
}
function trouEnd(){
 const H=S.get('meridiens-trous',[]);H.push({s:TS.s,d:Date.now(),m:tref||tmode,x:TS.exp?1:0});S.set('meridiens-trous',H);act('trous');
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Résultat</b> · Dates et chiffres</p><div class="qz-score">${TS.s}<small>/${TS.q.length}</small></div>
 <p class="qz-msg">${TS.s>=9?'Très précis.':TS.s>=6?'Bien, recopie à la main les dates ratées.':'Relis les fiches concernées et refais une série.'}</p>
 <div class="x-row"><button class="x-btn" id="xagain">Nouvelle série</button><a class="x-btn alt" href="#dates">Changer de type</a></div>
 ${TS.miss.length?`<h2 style="margin-top:28px">À revoir</h2><ul class="qz-miss">${TS.miss.map(m=>`<li><div class="q">${esc(m.x.t.q)}</div><div class="y">${esc(m.ch)}</div><div class="a">${esc(m.x.t.ans)}</div><div class="qz-hist"><a href="${refHref(m.x.t.ref)}" style="color:inherit">${esc(refLab(m.x.t.ref))}</a></div></li>`).join('')}</ul>`:''}</div>`;
 $('xagain').onclick=startTrous;top0();
}

/* ---------- frise chronologique ---------- */
let cref='',CS=null;
function chronoPage(){
 document.title='Frise chronologique · Méridiens';
 const E=build().events,H=S.get('meridiens-chrono',[]);
 const ok=[...new Set(E.map(e=>e.ref))].filter(r=>new Set(E.filter(e=>e.ref===r).map(e=>e.y)).size>=5);
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner</b> · ${E.length} événements datés</p><h1>Frise chronologique</h1>
 <p class="x-intro">Cinq événements sans leur date : touche-les dans l'ordre chronologique, du plus ancien au plus récent. Idéal contre les erreurs de bornes.</p>
 <div class="x-chips"><button class="x-chip" data-c="" aria-pressed="${!cref}">Toutes les fiches mélangées</button>
 <select class="x-sel" id="xcref" aria-label="Une seule fiche"><option value="">Une seule fiche…</option>${ok.map(r=>`<option value="${r}"${cref===r?' selected':''}>${esc(refLab(r)+' · '+refTitre(r))}</option>`).join('')}</select></div>
 <div class="x-row"><button class="x-btn" id="xgo">Nouvelle frise</button></div>
 ${H.length?`<h2 style="margin-top:30px">Tes dernières frises</h2><div class="qz-chips">${H.slice(-12).reverse().map(h=>`<span class="qz-chip ${h.s===5?'hi':h.s<3?'lo':''}">${h.s}/5</span>`).join('')}</div>`:''}</div>`;
 view().querySelector('.x-chip').onclick=()=>{cref='';chronoPage()};
 $('xcref').onchange=e=>{cref=e.target.value;chronoPage()};$('xgo').onclick=startChrono;
}
function startChrono(){
 const E=build().events;let P=cref?E.filter(e=>e.ref===cref):E;const pick=[];
 for(const e of shuffle(P)){if(pick.every(p=>Math.abs(p.y-e.y)>=(cref?1:3)))pick.push(e);if(pick.length===5)break}
 CS={ev:shuffle(pick),ord:[],done:false};chronoQ();top0();
}
function chronoQ(){
 const {ev,ord,done}=CS;const sorted=ev.slice().sort((a,b)=>a.y-b.y);
 view().innerHTML=`<div class="x-wrap"><div class="qz-play">
 <div class="qz-top"><span><a href="#chrono" style="color:inherit">Frise chronologique</a></span><span>${done?'Correction':ord.length+' sur 5 placés'}</span></div>
 <p class="x-q">${done?'L\'ordre juste':'Touche les événements du plus ancien au plus récent'}</p>
 <div class="x-evs">${(done?sorted:ev).map((e,k)=>{const pos=ord.indexOf(e);const good=done&&ord[k]===e;return `<button class="x-ev ${done?(good?'good':'bad'):pos>=0?'on':''}" data-k="${k}"${done||pos>=0?' disabled':''}><span class="o">${done?k+1:pos>=0?pos+1:''}</span><span><b>${esc(e.lab)}</b>${done?`<br><small class="x-muted">${esc(refLab(e.ref))} · ${esc(refTitre(e.ref))}</small>`:''}</span>${done?`<span class="y">${esc(e.ans)}</span>`:''}</button>`}).join('')}</div>
 <div class="x-row">${done?`<button class="x-btn" id="xagain">Nouvelle frise</button>`:`<button class="x-btn alt" id="xundo"${ord.length?'':' disabled'}>Annuler le dernier</button><button class="x-btn" id="xval"${ord.length===5?'':' disabled'}>Valider</button>`}</div>
 ${done?`<p class="qz-msg">${CS.s}/5 bien placés. Une case verte = à la bonne place dans ton ordre.</p>`:''}</div></div>`;
 if(done){$('xagain').onclick=startChrono;return}
 view().querySelectorAll('.x-ev').forEach(b=>b.onclick=()=>{CS.ord.push(ev[+b.dataset.k]);chronoQ()});
 $('xundo').onclick=()=>{CS.ord.pop();chronoQ()};
 $('xval').onclick=()=>{const so=ev.slice().sort((a,b)=>a.y-b.y);CS.s=so.filter((e,k)=>CS.ord[k]===e).length;so.forEach((e,k)=>err(e.ref,CS.ord[k]===e));CS.done=true;const H=S.get('meridiens-chrono',[]);H.push({s:CS.s,d:Date.now()});S.set('meridiens-chrono',H);act('chrono');chronoQ()};
}

/* ---------- définitions ---------- */
let DS=null,lexq='';
function defsPage(){
 document.title='Définitions · Méridiens';
 const D=build().defs.slice().sort((a,b)=>a.term.localeCompare(b.term,'fr')),H=S.get('meridiens-defs',[]);
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Apprendre</b> · ${D.length} définitions de tes fiches</p><h1>Définitions</h1>
 <p class="x-intro">Les notions définies dans tes fiches. Au concours, une définition précise en introduction rapporte des points : entraîne-toi à les reconnaître, puis à les écrire.</p>
 <div class="x-row"><button class="x-btn" id="xgo">Quiz : 10 définitions</button>${H.length?`<span class="x-muted">Dernier score : ${H[H.length-1].s}/10</span>`:''}</div>
 <h2 style="margin-top:30px">Lexique</h2><input class="x-search" id="xs" type="search" placeholder="Chercher une notion…" value="${esc(lexq)}" aria-label="Chercher une notion">
 <dl class="x-lex" id="xlex"></dl></div>`;
 const draw=()=>{const q=norm(lexq);$('xlex').innerHTML=D.filter(d=>!q||norm(d.term+' '+d.def).includes(q)).map(d=>`<dt>${esc(d.term)}</dt><dd>${esc(d.def)} <small>· <a href="${refHref(d.ref)}" style="color:inherit">${esc(refLab(d.ref))}</a></small></dd>`).join('')||'<p class="x-muted">Aucune notion trouvée.</p>'};
 draw();$('xs').oninput=e=>{lexq=e.target.value;draw()};$('xgo').onclick=startDefs;
}
function startDefs(){const D=build().defs;const pick=shuffle(D).slice(0,10);DS={q:pick.map(d=>({d,opts:shuffle([d.term,...shuffle(D.filter(x=>x!==d&&norm(x.term)!==norm(d.term))).slice(0,3).map(x=>x.term)])})),i:0,s:0};defQ();top0()}
function defQ(){
 const x=DS.q[DS.i];if(!x){const H=S.get('meridiens-defs',[]);H.push({s:DS.s,d:Date.now()});S.set('meridiens-defs',H);act('defs');
  view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Résultat</b> · Définitions</p><div class="qz-score">${DS.s}<small>/10</small></div><p class="qz-msg">${DS.s>=8?'Tes définitions sont en place.':'Relis le lexique et recopie les définitions ratées sur tes fiches.'}</p><div class="x-row"><button class="x-btn" id="xagain">Nouveau quiz</button><a class="x-btn alt" href="#definitions">Lexique</a></div></div>`;$('xagain').onclick=startDefs;return}
 view().innerHTML=`<div class="x-wrap"><div class="qz-play"><div class="qz-top"><span><a href="#definitions" style="color:inherit">Définitions</a></span><span>Question ${DS.i+1} sur 10 · ${DS.s} juste${DS.s>1?'s':''}</span></div><div class="qz-bar"><i style="width:${DS.i*10}%"></i></div>
 <p class="x-q">Quelle notion correspond à cette définition ?</p><div class="x-line">« ${esc(x.d.def)} »</div>
 <div class="qz-opts">${x.opts.map((o,k)=>`<button class="qz-opt" data-k="${k}"><span class="l">${'ABCD'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div><div id="xfb" aria-live="polite"></div></div></div>`;
 view().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,ok=x.opts[k]===x.d.term;if(ok)DS.s++;err(x.d.ref,ok);
  view().querySelectorAll('.qz-opt').forEach((c,j)=>{c.disabled=true;if(x.opts[j]===x.d.term)c.classList.add('ok');else if(j===k)c.classList.add('ko')});
  $('xfb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${ok?'Juste':'Faux : c\'était « '+esc(x.d.term)+' »'}</p><p class="src">${esc(refLab(x.d.ref))} · ${esc(refTitre(x.d.ref))}</p></div><button class="qz-next" id="xnext">${DS.i===9?'Voir mon score':'Question suivante'}</button>`;
  $('xnext').focus({preventScroll:true});$('xnext').onclick=()=>{DS.i++;defQ();top0()}});
}

/* ---------- QRC chronométrée ---------- */
let timer=null;
function stopTimer(){if(timer){clearInterval(timer);timer=null}}
function qrcList(){
 document.title='QRC chronométrée · Méridiens';
 const Q=window.QRC_Q||[],H=S.get('meridiens-qrctrain',{});const nd=Q.filter(q=>(H[q[0]]||[]).length).length;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner · DGFiP épreuve 2</b> · ${nd}/${Q.length} questions traitées</p><h1>QRC chronométrée</h1>
 <p class="x-intro">Une vraie question à réponse courte : 20 lignes maximum, 20 minutes. Écris sur le site ou sur papier, puis compare avec ta fiche bleue : le site coche tout seul les repères (dates, notions) que tu as cités.</p>
 <p class="x-note">Rappel de tes corrections : réponds au « pourquoi » ou au « en quoi » dès la première phrase, ne raconte pas tout le contexte, et vérifie tes bornes chronologiques.</p>
 <ul class="x-list">${Q.map(q=>{const h=H[q[0]]||[],l=h[h.length-1];return `<li><span class="t">${esc(q[2])}</span><span class="m">Fiche bleue ${q[1]}${l?` · fait le ${esc(fmtD(l.d))}, ${l.x}/${l.y} repères`:''}</span><a class="qz-go${l?' again':''}" href="#qrc-train-${q[0]}">${l?'Refaire':'Commencer'}</a></li>`}).join('')}</ul></div>`;
}
function qrcItems(n){
 const f=(window.FICHES_QRC||[]).find(x=>x.n===n);if(!f)return[];const items=[],seen=new Set();
 for(const side of ['recto','verso'])for(const bl of f[side].bl)for(const l of bl){if(l.startsWith('G:'))continue;
  for(const m of l.matchAll(/\{([Rrk])\|([^}]*)\}/g)){let t=m[2].replace(/\s*:\s*$/,'').trim();if(m[1]==='k'&&yearOf(t)<1000)continue;if(m[1]!=='k'&&/^(pourquoi|copie|bilan|piège)/i.test(t))continue;const k=norm(t);if(!k||seen.has(k))continue;seen.add(k);items.push({t,k:m[1]})}}
 return items;
}
function found(item,txt){
 const T=' '+norm(txt)+' ';
 if(item.k==='k'){const y=yearOf(item.t);return T.includes(String(y))}
 const n=norm(item.t);if(T.includes(' '+n+' ')||T.includes(n))return true;
 const w=n.split(' ').filter(x=>x.length>=4);if(!w.length)return false;return w.filter(x=>T.includes(x)).length/w.length>=.6;
}
function qrcTrain(id){
 const q=(window.QRC_Q||[]).find(x=>x[0]===id);if(!q){location.hash='#qrc-train';return}
 stopTimer();document.title='QRC · '+q[2];
 const dk='meridiens-qrcdraft-'+id,draft=S.get(dk,{t:'',sec:0});
 view().innerHTML=`<div class="x-wrap"><div style="max-width:820px">
 <p class="meta"><a href="#qrc-train" style="color:inherit"><b>QRC chronométrée</b></a> · Fiche bleue ${q[1]} · 20 lignes maximum</p>
 <h1 style="font-size:clamp(26px,3.6vw,38px);max-width:none">${esc(q[2])}</h1>
 <div class="x-row"><span class="x-timer" id="xt">${fmtT(draft.sec)}</span><span class="x-muted">/ 20:00</span><button class="x-btn dark" id="xstart">${draft.sec?'Reprendre':'Lancer le chrono'}</button><button class="x-chip" id="xpaper" aria-pressed="false">J'écris sur papier</button></div>
 <textarea class="x-ta" id="xta" placeholder="Ta réponse. Commence par répondre directement à la question, puis justifie avec des dates et des exemples précis." aria-label="Ta réponse">${esc(draft.t)}</textarea>
 <p class="x-muted" id="xcount"></p>
 <div class="x-row"><button class="x-btn" id="xfin">J'ai fini : corriger</button></div>
 <div id="xcorr"></div></div></div>`;
 let sec=draft.sec||0;const ta=$('xta');
 const save=()=>S.set(dk,{t:ta.value,sec});
 const cnt=()=>{const w=(ta.value.match(/\S+/g)||[]).length,l=Math.ceil(w/11);$('xcount').textContent=w+' mots · environ '+l+' ligne'+(l>1?'s':'')+' manuscrites'+(l>20?' : trop long, coupe !':'');$('xcount').style.color=l>20?'var(--red)':''};
 cnt();ta.oninput=()=>{cnt();save()};
 let t0=null,base=sec;
 $('xstart').onclick=()=>{if(timer){stopTimer();$('xstart').textContent='Reprendre';save();return}t0=Date.now();base=sec;timer=setInterval(()=>{if(!$('xt'))return stopTimer();sec=base+Math.floor((Date.now()-t0)/1000);$('xt').textContent=fmtT(sec);$('xt').classList.toggle('over',sec>1200);if(sec%5===0)save()},500);$('xstart').textContent='Pause';ta.focus()};
 $('xpaper').onclick=e=>{const p=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',p);ta.hidden=p;$('xcount').hidden=p};
 $('xfin').onclick=()=>{stopTimer();$('xstart').textContent='Reprendre';save();qrcCorr(q,ta.value,sec)};
}
function qrcCorr(q,txt,sec){
 const items=qrcItems(q[1]),f=(window.FICHES_QRC||[]).find(x=>x.n===q[1]);
 const st=items.map(it=>!!txt.trim()&&found(it,txt));const auto=st.slice();
 const green=f?[...f.recto.bl,...f.verso.bl].flat().filter(l=>l.startsWith('G:')):[];
 const w=(txt.match(/\S+/g)||[]).length;
 const draw=()=>{const x=st.filter(Boolean).length;
  $('xcorr').innerHTML=`<div class="x-panel"><h3>Repères de ta fiche : <span id="xsc">${x}/${items.length}</span> cités</h3>
  <p class="x-muted" style="margin:0 0 10px">${txt.trim()?'Les cases vertes ont été trouvées dans ta réponse. ':''}Touche une case pour la cocher ou la décocher (si tu as écrit sur papier, coche toi-même).</p>
  <ul class="x-cks">${items.map((it,k)=>`<li><button class="x-ck${auto[k]?' auto':''}" data-k="${k}" aria-pressed="${st[k]}"><span class="b">${st[k]?'✓':''}</span><span>${it.k==='k'?'<b>'+esc(it.t)+'</b>':esc(it.t)}</span></button></li>`).join('')}</ul></div>
  ${green.length?`<div class="x-panel"><h3>L'idée attendue</h3>${green.map(l=>`<p style="margin:4px 0">${tok(l,-1)}</p>`).join('')}</div>`:''}
  <div class="x-row"><button class="x-btn" id="xsave">Enregistrer ce résultat</button><button class="x-btn alt" id="xcopy">Copier ma réponse pour la correction</button><span class="x-muted" id="xmsg" aria-live="polite"></span></div>
  <h2 style="margin-top:26px">Ta fiche bleue ${q[1]}</h2>${f?`<div class="qrcx"><div class="pair"><div class="card${f.n===1?'':' nv'}"><span class="face">RECTO</span>${window.qrcFace(f,'recto')}</div><div class="card${f.n===1?'':' nv'}"><span class="face">VERSO</span>${window.qrcFace(f,'verso')}</div></div></div>`:''}`;
  $('xcorr').querySelectorAll('.x-ck').forEach(b=>b.onclick=()=>{st[+b.dataset.k]=!st[+b.dataset.k];draw()});
  $('xsave').onclick=()=>{hist('meridiens-qrctrain',q[0],{d:Date.now(),x:st.filter(Boolean).length,y:items.length,sec,w});act('qrc');err('b'+q[1],st.filter(Boolean).length/Math.max(1,items.length)>=.5);try{localStorage.removeItem('meridiens-qrcdraft-'+q[0])}catch(e){}$('xmsg').textContent='Enregistré.';$('xsave').disabled=true};
  $('xcopy').onclick=()=>{const t=`QRC (fiche bleue ${q[1]}) : ${q[2]}\nTemps : ${fmtT(sec)} · ${w} mots\n\nMa réponse :\n${txt}`;const ok=()=>{$('xmsg').textContent='Copié : colle-le dans la conversation pour une correction notée.'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,()=>{$('xmsg').textContent='Copie impossible : sélectionne le texte à la main.'});else $('xmsg').textContent='Copie impossible : sélectionne le texte à la main.'};
 };
 draw();$('xcorr').scrollIntoView({behavior:'smooth',block:'start'});
}

/* ---------- sujets de dissertation ---------- */
function sujetsList(){
 document.title='Dissertation géo éco · Méridiens';
 const L=window.SUJETS||[],H=S.get('meridiens-sujets',{});
 const row=s=>{const h=H[s.id]||[];return `<li><span class="t">${esc(s.titre)}</span><span class="m">${esc(s.src)} · fiches ${s.fiches.join(', ')}${h.length?' · plan fait le '+esc(fmtD(h[h.length-1].d)):''}</span><a class="qz-go${h.length?' again':''}" href="#sujet-${s.id}">${h.length?'Refaire':'Faire le plan'}</a></li>`};
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>S'entraîner · Douanes épreuve 2</b> · géographie économique, 3 h</p><h1>Dissertation de géo éco</h1>
 <p class="x-intro">L'exercice qui fait gagner le plus de points : bâtir en 45 minutes l'introduction et le plan détaillé d'un sujet. Ensuite, compare avec les pistes et rouvre les fiches utiles.</p>
 <div class="x-grp"><h2>Sujets probables en 2027</h2><ul class="x-list">${L.filter(s=>/Pronostic/.test(s.src)).map(row).join('')}</ul></div>
 <div class="x-grp"><h2>Annales 2022-2026</h2><ul class="x-list">${L.filter(s=>!/Pronostic/.test(s.src)).map(row).join('')}</ul></div></div>`;
}
function sujet(id){
 const s=(window.SUJETS||[]).find(x=>x.id===id);if(!s){location.hash='#sujets';return}
 stopTimer();document.title=s.titre+' · Méridiens';
 const dk='meridiens-sujdraft-'+id,d=S.get(dk,{def:'',pb:'',plan:'',sec:0});let sec=d.sec||0;
 const fl=s.fiches.map(n=>`<a class="qz-chip" href="#fiche-${n}">Fiche ${n}</a>`).join('')+s.qb.map(n=>`<a class="qz-chip" href="#qrc-${n}">Fiche bleue ${n}</a>`).join('');
 view().innerHTML=`<div class="x-wrap"><div style="max-width:860px">
 <p class="meta"><a href="#sujets" style="color:inherit"><b>Dissertation</b></a> · ${esc(s.src)}</p>
 <h1 style="font-size:clamp(28px,4vw,42px);max-width:none">${esc(s.titre)}</h1>
 <div class="x-row"><span class="x-timer" id="xt">${fmtT(sec)}</span><span class="x-muted">/ 45:00</span><button class="x-btn dark" id="xstart">${sec?'Reprendre':'Lancer le chrono'}</button></div>
 <label class="x-muted" for="xdef">1. Définis les termes du sujet et délimite-le (espace, période)</label><textarea class="x-ta sm" id="xdef">${esc(d.def)}</textarea>
 <label class="x-muted" for="xpb">2. Ta problématique (une question)</label><textarea class="x-ta sm" id="xpb">${esc(d.pb)}</textarea>
 <label class="x-muted" for="xplan">3. Ton plan détaillé : I, II, III, avec 2 ou 3 sous-parties et un exemple précis chacune</label><textarea class="x-ta" id="xplan">${esc(d.plan)}</textarea>
 <div class="x-row"><button class="x-btn" id="xshow">Voir les pistes de correction</button><button class="x-btn alt" id="xcopy">Copier mon plan pour la correction</button><span class="x-muted" id="xmsg" aria-live="polite"></span></div>
 <div id="xpist"></div></div></div>`;
 const save=()=>S.set(dk,{def:$('xdef').value,pb:$('xpb').value,plan:$('xplan').value,sec});
 ['xdef','xpb','xplan'].forEach(i=>$(i).oninput=save);
 let t0,base;$('xstart').onclick=()=>{if(timer){stopTimer();$('xstart').textContent='Reprendre';save();return}t0=Date.now();base=sec;timer=setInterval(()=>{if(!$('xt'))return stopTimer();sec=base+Math.floor((Date.now()-t0)/1000);$('xt').textContent=fmtT(sec);$('xt').classList.toggle('over',sec>2700);if(sec%5===0)save()},500);$('xstart').textContent='Pause'};
 $('xcopy').onclick=()=>{const t=`Dissertation géo éco : ${s.titre}\nTemps : ${fmtT(sec)}\n\nDéfinitions :\n${$('xdef').value}\n\nProblématique :\n${$('xpb').value}\n\nPlan :\n${$('xplan').value}`;if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>{$('xmsg').textContent='Copié : colle-le dans la conversation pour une correction.'},()=>{$('xmsg').textContent='Copie impossible.'})};
 $('xshow').onclick=()=>{stopTimer();save();if(!$('xpist').innerHTML){hist('meridiens-sujets',s.id,{d:Date.now(),sec});act('sujet')}
  $('xpist').innerHTML=`<div class="x-panel x-plan"><h3>Une problématique possible</h3><p style="margin:0">${esc(s.pb)}</p></div>
  <div class="x-panel x-plan"><h3>Un plan possible</h3>${s.plan.map(p=>`<p class="p">${esc(p[0])}</p><ol type="A">${p[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`).join('')}</div>
  <div class="x-panel"><h3>Le piège</h3><p style="margin:0">${esc(s.piege)}</p></div>
  <h3>Tes fiches pour ce sujet</h3><div class="qz-chips">${fl}</div>
  <p class="x-muted" style="margin-top:14px">Ce n'est qu'un plan possible : un autre plan bien problématisé vaut autant. Pour une correction notée, copie ton plan et colle-le dans la conversation.</p>`;
  $('xpist').scrollIntoView({behavior:'smooth',block:'start'})};
}

/* ---------- Aujourd'hui ---------- */
const EXAMS=[['DGFiP',new Date(2027,0,11),'écrits du contrôleur des finances publiques'],['Douanes',new Date(2027,1,22),'écrits OPCO puis SURV (22-25 février)']];
const jMinus=d=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((d-t)/DAY)};
function sideInfo(){
 const el=$('scount');if(el)el.innerHTML=EXAMS.map(e=>{const j=jMinus(e[1]);return j>=0?`<span><b>J-${j}</b> ${e[0]}</span>`:''}).join('');
 const b=$('sb-cartes');if(b){try{const n=dueCount();b.textContent=n||'';b.hidden=!n}catch(e){}}
}
function today(){
 document.title='Aujourd\'hui · Méridiens';
 const A=S.get('meridiens-act',{}),td=A[dkey()]||{},C=build().cards,M=srs(),now=Date.now();
 const dgfip=jMinus(EXAMS[0][1])>=0;
 const t=new Date();const vac=t>=new Date(2026,11,27)&&t<new Date(2027,0,5);
 const due=C.filter(c=>M[c.id]&&M[c.id].due<=now).length,nw=C.filter(c=>!M[c.id]).length;
 const QH=S.get('meridiens-qcm',{}),Q=window.QCM||[];
 const SK=S.get('meridiens-skip',{qrc:[],qcm:[]});SK.qrc=SK.qrc||[];SK.qcm=SK.qcm||[];
 const qDone=Q.filter(z=>(QH[z.id]||[]).length||SK.qcm.includes(z.id)),qNext=Q.find(z=>!(QH[z.id]||[]).length&&!SK.qcm.includes(z.id))||Q.slice().sort((a,b)=>Math.max(...(QH[a.id]||[{s:0}]).map(x=>x.s))-Math.max(...(QH[b.id]||[{s:0}]).map(x=>x.s)))[0];
 const qToday=Object.values(QH).flat().some(x=>dkey(new Date(x.d))===dkey());
 const QT=S.get('meridiens-qrctrain',{}),qr=(window.QRC_Q||[]).find(q=>!(QT[q[0]]||[]).length&&!SK.qrc.includes(q[0]))||(window.QRC_Q||[])[0];
 const SJ=S.get('meridiens-sujets',{}),sj=(window.SUJETS||[]).find(s=>!(SJ[s.id]||[]).length)||(window.SUJETS||[])[0];
 deck=dgfip?'b':'all';
 const steps=[
  ['#cartes','Cartes mémoire',due?plural(due,'carte')+' à revoir'+(nw?', puis des nouvelles':''):nw?'20 nouvelles cartes '+(dgfip?'de tes fiches bleues':'')+' à découvrir':'Tout est à jour','cartes',15],
  dgfip?['#qrc-train-'+(qr&&qr[0]),'QRC chronométrée',qr?qr[2]:'','qrc',25]:['#sujet-'+(sj&&sj.id),'Plan de dissertation',sj?sj.titre:'','sujet',45],
  ['#dates','Dates et chiffres','Une série de 10 trous'+(dgfip?' (dates)':' (chiffres)'),'trous',8],
  qNext?['#qcm-'+qNext.id,'QCM '+qNext.niveau.toLowerCase()+' '+qNext.n,(QH[qNext.id]||[]).length?'Ton score le plus faible : à refaire':'Pas encore fait','qcm',10]:null,
  dgfip?['#ep1-seance','Analyse de dossier','Séance express : 9 exercices courts, sans rien lire avant','ep1',10]:['#chrono','Frise chronologique','Cinq événements à remettre dans l\'ordre','chrono',5]
 ].filter(Boolean);
 const isDone=k=>k==='qcm'?qToday:k==='cartes'?(td.cartes||0)>=10:!!td[k];
 const days=[];for(let i=20;i>=0;i--){const d=new Date(t);d.setDate(t.getDate()-i);const k=dkey(d);const on=!!A[k]||Object.values(QH).flat().some(x=>dkey(new Date(x.d))===k);days.push(`<i class="${on?'on':''} ${i===0?'td':''}" title="${d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}"></i>`)}
 let streak=0;for(let i=0;;i++){const d=new Date(t);d.setDate(t.getDate()-i);const k=dkey(d);if(A[k]||Object.values(QH).flat().some(x=>dkey(new Date(x.d))===k))streak++;else if(i>0)break;if(i>400)break}
 const E=S.get('meridiens-err',{});const weak=Object.entries(E).filter(([r,e])=>e.ko>=2&&e.ko/(e.ko+e.ok)>=.25).sort((a,b)=>b[1].ko*b[1].ko/(b[1].ko+b[1].ok)-a[1].ko*a[1].ko/(a[1].ko+a[1].ok)).slice(0,6);
 const mast=C.filter(c=>M[c.id]&&M[c.id].b>=3).length;
 const TR=S.get('meridiens-trous',[]).slice(-5),avg=TR.length?Math.round(TR.reduce((s,x)=>s+x.s,0)/TR.length*10)/10:null;
 const nQ=Object.values(QT).flat().length,nS=Object.values(SJ).flat().length;
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Aujourd'hui</b> · ${esc(t.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'}))}</p><h1>Ta séance du jour</h1>
 <div class="x-cd">${EXAMS.map(e=>{const j=jMinus(e[1]);return j>=0?`<div><b>J-${j}</b><span>${e[0]} · ${esc(e[2])}</span></div>`:''}).join('')}</div>
 ${vac?'<p class="x-note">Vacances jusqu\'au 4 janvier : pas de fiches Bristol à écrire. Si tu as envie, une séance légère de cartes et un QCM suffisent.</p>':dgfip?'<p class="x-note">Priorité DGFiP jusqu\'au 11 janvier : fiches bleues, QRC et analyse de dossier.</p>':'<p class="x-note">Priorité douanes : géographie économique, chiffres et plans de dissertation.</p>'}
 <div class="x-dash"><div><ol class="x-todo">${steps.map((s,i)=>`<li class="${isDone(s[3])?'done':''}"><a href="${s[0]}"><span class="n">${isDone(s[3])?'✓':i+1}</span><span><span class="tt">${esc(s[1])}</span><span class="d">${esc(s[2])} · ${s[4]} min</span></span><span class="go">${isDone(s[3])?'Refaire':'Commencer'} →</span></a>${s[3]==='qrc'&&qr||s[3]==='qcm'&&qNext?`<button class="x-skip" data-k="${s[3]}">Déjà fait ? Passer au suivant</button>`:''}</li>`).join('')}</ol>
 <p class="x-muted" style="margin-top:10px">Environ ${steps.reduce((a,s)=>a+s[4],0)} minutes en tout. Chaque étape se coche quand tu la termines.</p></div>
 <div><h2>Ta régularité</h2><div class="x-days" aria-label="Jours travaillés sur les trois dernières semaines">${days.join('')}</div><p class="x-muted">${streak?plural(streak,'jour')+' d\'affilée':'Aucune séance aujourd\'hui pour l\'instant'}</p>
 <h2 style="margin-top:26px">Ta progression</h2><div class="x-stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
 <div class="x-stat"><b>${mast}/${C.length}</b><span>cartes bien sues</span><div class="x-pbar"><i style="width:${C.length?mast/C.length*100:0}%"></i></div></div>
 <div class="x-stat"><b>${qDone.length}/${Q.length}</b><span>QCM faits</span></div>
 <div class="x-stat"><b>${avg==null?'–':String(avg).replace('.',',')}</b><span>moyenne dates et chiffres (/10)</span></div>
 <div class="x-stat"><b>${nQ}</b><span>QRC rédigées</span></div><div class="x-stat"><b>${nS}</b><span>plans de dissertation</span></div></div>
 <h2>Tes points faibles</h2>${weak.length?`<ul class="x-weak">${weak.map(([r,e])=>`<li><b>${esc(refLab(r))}</b> · ${esc(refTitre(r))}<br><span class="x-muted">${e.ko} erreur${e.ko>1?'s':''} sur ${e.ko+e.ok}</span><br><a href="${refHref(r)}">Relire la fiche</a><a href="#cartes" data-r="${r}">Ses cartes</a></li>`).join('')}</ul>`:'<p class="x-muted">Ils apparaîtront ici après quelques exercices : les fiches où tu te trompes le plus.</p>'}
 </div></div></div>`;
 view().querySelectorAll('a[data-r]').forEach(a=>a.onclick=()=>{deck=a.dataset.r});
 view().querySelectorAll('.x-skip').forEach(b=>b.onclick=()=>{const k=b.dataset.k,id=k==='qrc'?qr[0]:qNext.id;if(!SK[k].includes(id))SK[k].push(id);S.set('meridiens-skip',SK);today()});
 view().querySelector('.x-todo a[href="#cartes"]').onclick=()=>{deck=dgfip?'b':'all'};
}

/* ---------- routeur ---------- */
const R=[[/^#aujourdhui$/,'jour',today],[/^#cartes$/,'cartes',cardsPage],[/^#dates$/,'trous',trousPage],[/^#chrono$/,'chrono',chronoPage],[/^#definitions$/,'defs',defsPage],[/^#qrc-train$/,'qrctrain',qrcList],[/^#qrc-train-(\w+)$/,'qrctrain',m=>qrcTrain(m[1])],[/^#sujets$/,'sujets',sujetsList],[/^#sujet-(\w+)$/,'sujets',m=>sujet(m[1])]];
window.EXO={
 key(h){for(const r of R)if(r[0].test(h))return r[1];return null},
 render(h){stopTimer();for(const r of R){const m=r[0].exec(h);if(m){if(!window.FICHES_QRC||!window.qrcFace){view().innerHTML='<div class="x-wrap"><p>Chargement des fiches…</p></div>'}try{r[2](m)}catch(e){view().innerHTML='<div class="x-wrap"><p>Cet exercice n\'a pas pu se charger. Recharge la page.</p></div>';console.error(e)}return}}},
 side:sideInfo,
 logQcm(ans){act('qcm');ans.forEach(a=>err('j'+a.q.f,a.ok))},
 build,
 add(re,key,fn){R.unshift([re,key,fn])},
 H:{S,esc,norm,act,err,refLab,refHref,refTitre,srs,dkey,yearOf,distract,backHTML,shuffle,plural,fmtD,jMinus,EXAMS,DAY,
  srsGrade(c,g){const M=srs(),now=Date.now(),s=M[c.id]||{b:0,due:0};if(g==='ko'){s.b=0;s.due=now}else if(g==='mid'){s.b=Math.max(1,Math.min(s.b,2));s.due=now+DAY*.9}else{s.b=Math.min(5,s.b+1);s.due=now+IV[s.b]*DAY*.95}M[c.id]=s;S.set('meridiens-cartes',M);err(c.ref,g!=='ko');act('cartes')},
  check:(i,a)=>checkAns(i,a),
  setDeck(d){deck=d},setTref(r){tref=r},setCref(r){cref=r}}
};
sideInfo();
})();
