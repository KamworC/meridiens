/* Méridiens · ep2.js (26/12/2026) : épreuve 2 DGFiP (QCM + QRC histoire-géographie-géopolitique).
   #ep2 accueil · #ep2-serie-<fr|cg|ma|lo|mix> séries de 10 · #ep2-qcm 30 questions au hasard en 1 h
   #ep2-blanc-<1..4|2026> épreuve complète en 2 h · #ep2-bilan-<date> correction.
   Données : ep2-data.js (fabriqué par ep2-src/build.py). Sauvegardes : meridiens-ep2 {h}, -ep2-q (réussite par question), -ep2-cours, -ep2-pen. */
(function(){
const X=window.EXO,D=window.EP2;if(!X||!X.H||!D)return;
const {S,esc,act,shuffle,jMinus}=X.H,$=id=>document.getElementById(id),view=()=>$('exView'),top0=()=>scrollTo(0,0);
const typo=t=>esc(t).replace(/ ([?!:;»%€])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0');
const pl=(n,m)=>n+' '+m+(n>1?'s':''),nb=(x,d=2)=>{const s=(Math.round(x*100)/100).toFixed(d).replace('.',',').replace('-','−');return s.includes(',')?s.replace(/0+$/,'').replace(/,$/,''):s};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/œ/g,'oe').replace(/[’`]/g,"'").replace(/\u00a0/g,' ');
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.charCodeAt(0))>>>0;return h.toString(36)};
const MAT={cg:['Connaissances générales','Histoire, géographie, institutions, Europe, numérique','🏛️'],fr:['Français','Grammaire, orthographe, vocabulaire','✍️'],ma:['Mathématiques','Calcul, pourcentages, problèmes, algèbre','🧮'],lo:['Raisonnement logique','Suites, codes, énigmes, figures','🧩']};
const TH={h:['cg','Histoire'],g:['cg','Géographie'],i:['cg','Institutions'],u:['cg','Union européenne'],n:['cg','Numérique'],gr:['fr','Grammaire'],or:['fr','Orthographe'],vo:['fr','Vocabulaire'],m:['ma','Mathématiques'],l:['lo','Logique']};
const ORD=['cg','fr','ma','lo'],matOf=q=>TH[q.t][0];
const lire=b=>b.trim().split('\n').map(l=>{const c=l.split('|');let q=c[1],img='';q=q.replace(/«IMG:(\w)»/,(_,k)=>{img=k;return''});return{t:c[0],q,good:c[2],f:c.slice(3,6),e:c[6],img,id:hash(c[1]+c[2])}});
const BANQUE=lire(D.BANQUE);
/* comme sur le vrai sujet : propositions en ordre croissant ou alphabétique */
const val=o=>{const m=/^[−-]?[\d\u00a0 ]+(?:,\d+)?/.exec(o);return m&&m[0].trim()?parseFloat(m[0].replace(/[\u00a0 ]/g,'').replace('−','-').replace(',','.')):null};
const opts=q=>{const l=[q.good,...q.f],v=l.map(val);return v.every(x=>x!=null)&&new Set(v).size===4?l.sort((a,b)=>val(a)-val(b)):l.sort((a,b)=>a.localeCompare(b,'fr'))};
const PEN=()=>S.get('meridiens-ep2-pen',.25);

/* ---------- composition des épreuves ---------- */
const PL_M=[['remise','vitesse','premier','mediane','benefice','identite','echelle','scientifique'],['retour','ppcm','equation','proba','priorites','ttc','masse','minutes'],['taux','moyenne','factoriser','ouvriers','fraction','inequation','litres','pgcd'],['deuxtaux','systeme','puissance','euclide','interets','trinome','partage','facture']];
const PL_L=[['ecarts','livres','domino','famille','code','syllogisme'],['somme','grille','ordre','jour','triangles','negation'],['alterne','horloge','metiers','valeur','moitie','poignees'],['deuxlettres','livres','grille','intrus','rang','syllogisme']];
const GR={1:[1101,2207],2:[3303,4411],3:[5507,6613],4:[7703,8821]};
const EXAMS={};[1,2,3,4].forEach(n=>EXAMS[n]={id:''+n,titre:'Épreuve blanche '+n,qs:()=>[...lire(D.BLANCS_Q[n-1]),...PL_M[n-1].map((k,i)=>D.fabrique('m',k,GR[n][0]+i*17)),...PL_L[n-1].map((k,i)=>D.fabrique('l',k,GR[n][1]+i*23))],qrc:D.QRC[n-1]});
EXAMS[2026]={id:'2026',titre:'Sujet officiel 2026',qs:()=>lire(D.ANNALE_Q),qrc:D.QRC[4]};
/* priorité aux questions ratées la dernière fois, puis jamais vues, puis les plus anciennes */
function choisir(pool,n){const M=S.get('meridiens-ep2-q',{}),p=q=>{const s=M[q.id];return !s?1:s.l?2+s.t/1e13:0};return shuffle(pool).sort((a,b)=>p(a)-p(b)).slice(0,n)}
const graine=()=>Math.floor(Math.random()*1e8);
function tirer(m,n){
 if(m==='ma'||m==='lo'){const t=m==='ma'?'m':'l',B=t==='m'?D.MATHS:D.LOGIQUE,M=S.get('meridiens-ep2-q',{});const w=k=>{const s=M[t+':'+k];return Math.random()*(s?1+2*(s.k/(s.o+s.k)):1.6)};return Object.keys(B).map(k=>[w(k),k]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>D.fabrique(t,x[1],graine()))}
 const quota=m==='fr'?{gr:.25,or:.45,vo:.3}:{h:.25,g:.12,i:.27,u:.24,n:.12};let r=[];
 const parts=Object.entries(quota).map(([t,x])=>[t,Math.floor(n*x),n*x%1]);let reste=n-parts.reduce((a,b)=>a+b[1],0);parts.sort((a,b)=>b[2]-a[2]).forEach(p=>{if(reste>0){p[1]++;reste--}});
 for(const [t,k] of parts)r.push(...choisir(BANQUE.filter(q=>q.t===t),k));return shuffle(r)}
const mix=()=>[...tirer('cg',3),...tirer('fr',3),...tirer('ma',2),...tirer('lo',2)];
function noter(q,ok){const M=S.get('meridiens-ep2-q',{}),s=M[q.id]||(M[q.id]={o:0,k:0});ok?s.o++:s.k++;s.l=ok?1:0;s.t=Date.now();s.m=q.t;S.set('meridiens-ep2-q',M)}

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
.e2{max-width:1000px;margin:0 auto;padding:34px max(5vw,16px,env(safe-area-inset-left,0px)) 140px}
.e2 h1{max-width:none}.e2 h2{margin:36px 0 4px}.e2 .s{color:var(--muted);margin:0 0 14px;max-width:66ch}
.e2-f{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0 8px}.e2-f div{background:var(--soft);border-radius:14px;padding:12px 14px}.e2-f b{display:block;font:800 22px Plus Jakarta Sans,system-ui,sans-serif}.e2-f span{font-size:14px;color:var(--muted)}
.e2-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
.e2-c{display:flex;flex-direction:column;gap:3px;background:var(--soft);border-radius:16px;padding:16px 18px;color:var(--ink);text-decoration:none;border:1.5px solid transparent}
.e2-c:hover{border-color:var(--c4,#db2777)}.e2-c:focus-visible,.e2 button:focus-visible,.e2 textarea:focus-visible,.e2 select:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.e2-c .i{font-size:26px;line-height:1.3}.e2-c b{font:700 17px/1.3 Plus Jakarta Sans,system-ui,sans-serif}.e2-c span{font-size:14px;color:var(--muted)}.e2-c .r{margin-top:auto;padding-top:8px;font-weight:600;color:var(--ink)}
.e2-bar{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.e2-bar i{display:block;height:100%;border-radius:99px;background:var(--c4,#db2777)}
.e2-re{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;background:linear-gradient(120deg,#0c3a52,#17639a);color:#fff;border-radius:18px;padding:18px 20px;margin:20px 0}.e2-re b{display:block;font:800 19px Plus Jakarta Sans,system-ui,sans-serif}.e2-re .x-btn{background:#fff;color:#0c3a52}
.e2 details{margin:18px 0;background:var(--soft);border-radius:14px;padding:4px 18px}.e2 summary{cursor:pointer;font-weight:700;padding:12px 0}.e2 details ul{margin:0 0 14px;padding-left:20px;line-height:1.65}
.e2-p{max-width:760px;margin:0 auto}
.e2-q{font:700 clamp(19px,2.7vw,25px)/1.4 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 18px;text-wrap:pretty}
.e2-fig{margin:0 0 18px}.e2-fig svg,.e2-fig img{display:block;width:100%;height:auto}.e2-fig img{background:#fff;border-radius:10px;max-width:620px}
.e2-fig .bx{fill:light-dark(#cfe6ff,#23415c);stroke:var(--ink);stroke-width:1.2}.e2-fig .bx2{fill:var(--bg);stroke:var(--ink);stroke-width:1.4}.e2-fig .li{stroke:var(--ink);stroke-width:1;fill:none}.e2-fig .pt{fill:var(--ink)}.e2-fig .tx{fill:var(--ink);font:700 17px Inter,sans-serif}.e2-fig .tr{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round}.e2-fig .ai{stroke:var(--ink);stroke-width:2;stroke-linecap:round}.e2-fig .ai.g{stroke-width:3.6}
.e2 .qz-opt{border-radius:12px}
.e2-ab{margin-top:12px;background:none;border:0;color:var(--muted);font:600 15px Inter,sans-serif;min-height:44px;padding:0 6px;cursor:pointer;text-decoration:underline;text-underline-offset:4px}.e2-ab:hover{color:var(--ink)}
.e2-bd{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--line);padding:10px 0;margin-bottom:22px;display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap}
.e2-t{font:800 24px Inter,sans-serif;font-variant-numeric:tabular-nums}.e2-t.w{color:#b45309}.e2-t.z{color:var(--red)}
.e2-tabs{display:flex;gap:6px}.e2-tabs button{font:600 15px Inter,sans-serif;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}.e2-tabs button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.e2-bd .fin{margin-left:auto;display:flex;gap:8px}.e2-bd .x-btn{min-height:44px;padding:0 18px}
.e2-av{background:light-dark(#fff3dc,#3d2f10);border-radius:12px;padding:12px 16px;margin:0 0 18px;line-height:1.5}.e2-av[hidden]{display:none}
.e2-sec{font:800 21px Plus Jakarta Sans,system-ui,sans-serif;margin:38px 0 4px;padding-bottom:8px;border-bottom:2px solid var(--ink)}
.e2-i{padding:22px 0;border-bottom:1px solid var(--line);scroll-margin-top:80px}.e2-i h3,.e2-r h3,.e2-sec{color:var(--ink)}.e2-i h3{font:600 17.5px/1.5 Inter,sans-serif;margin:0 0 12px}.e2-i h3 em{font-style:normal;font-weight:800;margin-right:6px}
.e2-o{display:grid;gap:7px}.e2-o button{display:flex;gap:12px;align-items:flex-start;text-align:left;font:16px/1.4 Inter,sans-serif;color:var(--ink);background:var(--bg);border:1.5px solid var(--line);border-radius:10px;padding:11px 14px;min-height:46px;cursor:pointer}
.e2-o button i{font-style:normal;flex:none;width:22px;height:22px;border-radius:5px;border:1.5px solid var(--muted);display:grid;place-items:center;font:700 13px Inter,sans-serif;color:var(--muted)}
@media(hover:hover){.e2-o button:hover:not(:disabled){border-color:var(--ink)}}
.e2-o button[aria-pressed=true]{border-color:var(--ink);background:var(--soft);font-weight:600}.e2-o button[aria-pressed=true] i{background:var(--ink);border-color:var(--ink);color:var(--bg)}
.e2-o button:disabled{cursor:default}.e2-o .ok{border-color:var(--ok)!important;background:light-dark(#eef8f0,#14281a)!important}.e2-o .ok i{background:var(--ok);border-color:var(--ok);color:#fff}.e2-o .ko{border-color:var(--red)!important;background:light-dark(#fdf0f2,#2c1418)!important}.e2-o .ko i{background:var(--red);border-color:var(--red);color:#fff}
.e2-m{display:flex;gap:18px;margin-top:6px}
.e2-n{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}.e2-n button{width:40px;height:40px;border-radius:9px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);font:600 14px Inter,sans-serif;cursor:pointer}.e2-n .f{background:var(--ink);color:var(--bg);border-color:var(--ink)}.e2-n .d{box-shadow:inset 0 0 0 2.5px #f59e0b;border-color:#f59e0b}.e2-n .ok{background:var(--ok);border-color:var(--ok);color:#fff}.e2-n .ko{background:#c62f3d;border-color:#c62f3d;color:#fff}
.e2-r{margin:0 0 44px;scroll-margin-top:90px}.e2-r h3{font:700 20px/1.4 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 14px}
.e2-doc{margin:0 0 18px;background:var(--soft);border-radius:14px;padding:16px 18px}.e2-doc figcaption{font-weight:700;margin-bottom:12px}.e2-doc small{display:block;margin-top:10px;color:var(--muted);font-size:13px}
.e2-b{display:grid;grid-template-columns:minmax(110px,210px) 1fr auto;gap:10px;align-items:center;margin:6px 0;font-size:15px}.e2-b i{height:16px;border-radius:0 5px 5px 0;background:#17639a;justify-self:start;min-width:2px}.e2-b b{font-variant-numeric:tabular-nums}
.e2-tw{overflow-x:auto}.e2-doc table{border-collapse:collapse;width:100%;font-size:15px}.e2-doc th,.e2-doc td{padding:8px 10px;border-bottom:1px solid var(--line);text-align:right;font-variant-numeric:tabular-nums}.e2-doc th:first-child{text-align:left}
.e2 textarea{display:block;font:17px/1.65 Inter,sans-serif;width:100%;box-sizing:border-box;min-height:380px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:14px 16px;resize:vertical}
.e2-s{display:grid;grid-template-columns:auto 1fr;gap:10px 34px;align-items:center;margin:10px 0 24px}.e2-s .n{font:800 clamp(56px,10vw,92px)/1 Plus Jakarta Sans,system-ui,sans-serif;white-space:nowrap}.e2-s .n small{font-size:.38em;color:var(--muted)}.e2-s p{margin:0 0 6px;line-height:1.55}
.e2-k{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:12px 0 18px}.e2-k div{background:var(--soft);border-radius:14px;padding:14px 16px}.e2-k b{display:block;font:800 21px Plus Jakarta Sans,system-ui,sans-serif}.e2-k span{font-size:14px;color:var(--muted)}.e2-k .e2-bar{margin-top:8px;padding:0;border-radius:99px;background:var(--line)}
.e2-x{background:var(--soft);border-radius:10px;padding:11px 14px;margin-top:10px;line-height:1.55}
.e2-mo{border-left:4px solid var(--ok);padding:2px 0 2px 18px;margin:12px 0 20px;max-width:72ch}.e2-mo p{margin:0 0 10px;line-height:1.65}
.e2-to{white-space:pre-wrap;background:var(--soft);border-radius:12px;padding:14px 16px;line-height:1.6}
.e2 .x-cks{grid-template-columns:repeat(auto-fill,minmax(270px,1fr));margin:10px 0 18px}
.e2-h{width:100%;border-collapse:collapse}.e2-h td{padding:10px 8px 10px 0;border-bottom:1px solid var(--line)}.e2-h td:last-child{text-align:right;font-weight:700;padding-right:0}
.e2 select{font:15px Inter,sans-serif;min-height:40px;border-radius:10px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);padding:0 10px}
@media(max-width:700px){.e2-f,.e2-k{grid-template-columns:1fr 1fr}.e2{padding-top:18px}.e2-s{grid-template-columns:1fr}.e2-bd{gap:8px 10px}.e2-t{font-size:16px}.e2-bd{gap:6px;flex-wrap:nowrap}.e2-bd .la{display:none}.e2-bd .x-btn,.e2-tabs button{font-size:13.5px;padding:0 9px;white-space:nowrap}.e2-bd .fin{gap:4px}.e2-tabs{gap:4px}.e2-b{grid-template-columns:minmax(96px,120px) 1fr auto;font-size:14px}}
`;document.head.appendChild(st);

/* ---------- accueil ---------- */
const hist=()=>S.get('meridiens-ep2',{h:[]}).h;
function taux(){const M=S.get('meridiens-ep2-q',{}),r={};for(const k in M){const s=M[k],m=(TH[s.m]||[])[0];if(!m)continue;r[m]=r[m]||[0,0];r[m][0]+=s.o;r[m][1]+=s.o+s.k}return r}
function accueil(){
 document.title='Épreuve 2 DGFiP · Méridiens';const T=taux(),H=hist(),C=S.get('meridiens-ep2-cours',null),j=jMinus(X.H.EXAMS[0][1]);
 const best=id=>{const l=H.filter(x=>x.id===id&&x.k==='blanc');return l.length?l[l.length-1]:null};
 const cs=[['mix','Mélange','Les quatre matières, comme le jour J','🎲'],...ORD.map(m=>[m,...MAT[m]])].map(([m,t,d,i])=>{const x=T[m];return`<a class="e2-c" href="#ep2-serie-${m}"><span class="i" aria-hidden="true">${i}</span><b>${t}</b><span>${d}</span>${x?`<span class="r">${Math.round(x[0]/x[1]*100)} % de réussite sur ${x[1]}</span><span class="e2-bar"><i style="width:${x[0]/x[1]*100}%"></i></span>`:m==='mix'?'':'<span class="r">Pas encore commencé</span>'}</a>`}).join('');
 const bl=['1','2','3','4','2026'].map(id=>{const x=best(id),E=EXAMS[id];return`<a class="e2-c" href="#ep2-blanc-${id}"><b>${E.titre}</b><span>${id==='2026'?'Le vrai sujet tombé en 2026, avec un corrigé':'30 QCM et 3 QRC inédites'}</span><span class="r">${x?`Dernière note : ${nb(x.note)}/20`:'Pas encore faite'}</span></a>`}).join('');
 view().innerHTML=`<div class="e2"><p class="meta"><b>Épreuves blanches</b> · DGFiP, 11 janvier 2027${j>=0?' · J-'+j:''}</p>
 <h1>L'épreuve 2 en conditions réelles</h1>
 <div class="e2-f"><div><b>30 QCM</b><span>une seule bonne réponse sur quatre</span></div><div><b>3 QRC</b><span>20 lignes maximum chacune</span></div><div><b>2 heures</b><span>coefficient 2, dans l'ordre que tu veux</span></div><div><b>Malus</b><span>une erreur retire des points, une case vide vaut zéro</span></div></div>
 ${C?`<div class="e2-re"><div><b>${EXAMS[C.id]?EXAMS[C.id].titre:'QCM seul'} en cours</b>${C.t0?'Le chronomètre tourne.':'En pause.'} ${pl(Object.keys(C.rep).length,'réponse')} au QCM.</div><a class="x-btn" href="#ep2-${C.id==='qcm'?'qcm':'blanc-'+C.id}">Reprendre</a></div>`:''}
 <h2>Séries courtes</h2><p class="s">Dix questions, corrigées une par une. Les questions ratées reviennent en premier. En maths et en logique, les nombres changent à chaque fois.</p>
 <div class="e2-g">${cs}</div>
 <h2>Épreuves blanches</h2><p class="s">Deux heures, chronomètre lancé, puis la correction et une note estimée. Ces questions ne sont jamais posées dans les séries.</p>
 <div class="e2-g">${bl}<a class="e2-c" href="#ep2-qcm"><b>QCM seul</b><span>30 questions au hasard en 1 heure, différentes à chaque fois</span><span class="r">Sans les QRC</span></a></div>
 <details><summary>Comment gérer les 2 heures et les points retirés</summary><ul>
 <li>Le guide officiel conseille une heure au plus pour le QCM, environ 2 minutes par question, puis une heure pour les QRC et 5 minutes de relecture.</li>
 <li>Fais d'abord toutes les questions sûres. Marque les autres et reviens dessus ensuite.</li>
 <li>Si tu hésites entre deux réponses, réponds. Si tu n'en élimines aucune, laisse vide.</li>
 <li>En QRC, ta première phrase doit déjà répondre à la question. Le guide parle d'une quinzaine de lignes, le sujet 2026 en autorise 20.</li>
 <li>Une calculatrice est autorisée si elle est non programmable, ou si elle a un mode examen.</li></ul></details>
 <details><summary>Barème utilisé ici</summary><p style="line-height:1.6;margin-top:0">La DGFiP ne publie ni les points par question, ni le montant retiré. La note du site est donc une estimation : 10 points pour le QCM, 10 pour les QRC. <label>Points retirés par erreur : <select id="e2pen">${[[.25,'0,25 (un quart de question)'],[.33,'0,33 (un tiers)'],[.5,'0,5 (une demi-question)']].map(x=>`<option value="${x[0]}"${PEN()===x[0]?' selected':''}>${x[1]}</option>`).join('')}</select></label></p></details>
 ${H.length?`<h2>Mes résultats</h2><table class="e2-h">${H.slice().reverse().slice(0,15).map(x=>`<tr><td>${new Date(x.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}</td><td>${x.k==='serie'?'Série · '+(x.m==='mix'?'Mélange':MAT[x.m][0]):x.id==='qcm'?'<a href="#ep2-bilan-'+x.d+'">QCM seul</a>':`<a href="#ep2-bilan-${x.d}">${EXAMS[x.id].titre}</a>`}</td><td>${x.k==='serie'?x.b+'/'+x.n:x.id==='qcm'?nb(x.pts)+'/30':nb(x.note)+'/20'}</td></tr>`).join('')}</table>`:''}</div>`;
 $('e2pen').onchange=e=>S.set('meridiens-ep2-pen',+e.target.value);
}
const fig=q=>q.svg?`<div class="e2-fig">${q.svg}</div>`:q.img?`<div class="e2-fig"><img src="${D.IMG[q.img]}" alt="Figure du sujet"></div>`:'';

/* ---------- série de 10 ---------- */
let R0=null;
function serie(m){if(m!=='mix'&&!MAT[m]){location.hash='#ep2';return}R0={m,qs:m==='mix'?mix():tirer(m,10),i:0,b:0,f:0,a:0,miss:[]};document.title=(m==='mix'?'Mélange':MAT[m][0])+' · Méridiens';sq()}
function sq(){const q=R0.qs[R0.i],o=opts(q);
 view().innerHTML=`<div class="e2"><div class="e2-p"><div class="qz-top"><span><a href="#ep2" style="color:inherit">Épreuve 2</a> · ${TH[q.t][1]}</span><span>${R0.i+1} sur ${R0.qs.length}</span></div><div class="qz-bar"><i style="width:${R0.i*10}%"></i></div>
 <h1 class="e2-q">${typo(q.q)}</h1>${fig(q)}<div class="qz-opts" role="group" aria-label="Réponses">${o.map((x,k)=>`<button class="qz-opt" data-k="${k}"><span class="l">${k+1}</span><span>${typo(x)}</span></button>`).join('')}</div>
 <button class="e2-ab" id="e2ab">Je m'abstiens</button><div id="e2fb" aria-live="polite"></div></div></div>`;
 const rep=k=>{const c=k==null?null:o[k],ok=c===q.good;noter(q,ok);if(k==null)R0.a++;else ok?R0.b++:R0.f++;if(!ok)R0.miss.push([q,c]);
  view().querySelectorAll('.qz-opt').forEach((b,j)=>{b.disabled=true;if(o[j]===q.good)b.classList.add('ok');else if(j===k)b.classList.add('ko')});$('e2ab').remove();
  const last=R0.i===R0.qs.length-1;$('e2fb').innerHTML=`<div class="qz-fb"><p class="v ${ok?'ok':'ko'}">${k==null?'Tu t\'es abstenu : 0 point':ok?'Bonne réponse : +1':'Mauvaise réponse : −'+nb(PEN())}</p><p>${typo(q.e)}</p></div><button class="qz-next" id="e2n">${last?'Voir mon score':'Question suivante'}</button>`;
  const n=$('e2n');n.focus({preventScroll:true});if(n.getBoundingClientRect().bottom>innerHeight-90)n.scrollIntoView({block:'center',behavior:'smooth'});n.onclick=()=>{if(last)sfin();else{R0.i++;sq();top0()}}};
 view().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>rep(+b.dataset.k));$('e2ab').onclick=()=>rep(null)}
function sfin(){const {m,b,f,a,qs,miss}=R0,O=S.get('meridiens-ep2',{h:[]});O.h.push({k:'serie',m,b,f,a,n:qs.length,d:Date.now()});garder(O);act('ep2');
 const pts=b-f*PEN(),nx=ORD[(ORD.indexOf(m)+1)%4];
 view().innerHTML=`<div class="e2"><p class="meta"><b>Résultat</b> · ${m==='mix'?'Mélange':MAT[m][0]}</p><div class="e2-s"><div class="n">${b}<small>/${qs.length}</small></div><div><p>${pl(f,'erreur')}, ${pl(a,'abstention')}. Avec les points retirés : <b>${nb(pts)} sur ${qs.length}</b>.</p><p class="x-muted">${f>=3?'Trop de réponses au hasard coûtent cher : laisse vide quand tu n\'élimines rien.':a>=3?'Tu t\'abstiens beaucoup : si tu peux éliminer deux réponses, réponds.':b>=8?'Très bon rythme pour le jour J.':'Relis les explications ci-dessous, ces questions reviendront en premier.'}</p></div></div>
 <div class="x-row"><button class="x-btn" id="e2re">Encore 10 questions</button><a class="x-btn alt" href="#ep2-serie-${nx}">${MAT[nx][0]}</a><a class="x-btn alt" href="#ep2">Retour à l'épreuve 2</a></div>
 ${miss.length?`<h2>À revoir</h2>${miss.map(([q,c])=>`<div class="e2-i"><h3>${typo(q.q)}</h3>${fig(q)}${c?`<div style="color:var(--red);text-decoration:line-through">${typo(c)}</div>`:'<div class="x-muted">Abstention</div>'}<div style="color:var(--ok);font-weight:600">${typo(q.good)}</div><div class="e2-x">${typo(q.e)}</div></div>`).join('')}`:'<p>Aucune erreur.</p>'}</div>`;
 top0();$('e2re').onclick=()=>{serie(m);top0()}}
/* garde le détail complet des 8 dernières épreuves seulement */
function garder(O){O.h=O.h.slice(-200);let n=0;for(let i=O.h.length-1;i>=0;i--){const x=O.h[i];if(x.det&&++n>8)delete x.det}S.set('meridiens-ep2',O)}

/* ---------- épreuve chronométrée ---------- */
let tick=null,C=null,Q=null,E=null;const CK='meridiens-ep2-cours';
const sauve=()=>S.set(CK,C),duree=()=>C.id==='qcm'?3600:7200,ecoule=()=>C.acc+(C.t0?(Date.now()-C.t0)/1000:0);
const hms=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function epreuve(id){
 clearInterval(tick);E=id==='qcm'?{id:'qcm',titre:'QCM seul',qrc:[]}:EXAMS[id];if(!E){location.hash='#ep2';return}document.title=E.titre+' · Méridiens';
 C=S.get(CK,null);
 if(C&&C.id===id){Q=C.Q||E.qs();copie();return}
 const autre=C;C=null;
 view().innerHTML=`<div class="e2"><div class="e2-p"><p class="meta"><a href="#ep2" style="color:inherit"><b>Épreuve 2</b></a> · DGFiP</p><h1>${E.titre}</h1>
 <p style="font-size:18px;line-height:1.6">${id==='qcm'?'30 questions en 1 heure : 8 de connaissances générales, 8 de français, 8 de maths et 6 de logique.':'30 questions de QCM et 3 QRC de 20 lignes maximum, en 2 heures. Tu peux commencer par la partie que tu veux.'}</p>
 <ul style="line-height:1.75;font-size:16.5px;padding-left:20px"><li>Prépare un brouillon, un stylo${id==='qcm'?'':', des feuilles à carreaux'} et ta calculatrice.</li><li>Une bonne réponse vaut 1 point, une erreur retire ${nb(PEN())}, une case vide vaut 0.</li>${id==='qcm'?'':'<li>Tu peux écrire les QRC sur papier, comme le jour J, ou au clavier.</li>'}<li>Tes réponses sont enregistrées au fur et à mesure. Si tu fermes la page, le temps continue, sauf si tu mets en pause.</li></ul>
 ${autre?`<div class="e2-av">Une autre épreuve est en cours (${EXAMS[autre.id]?EXAMS[autre.id].titre:'QCM seul'}). La commencer effacera ses réponses. <a href="#ep2-${autre.id==='qcm'?'qcm':'blanc-'+autre.id}">Reprendre l'autre</a></div>`:''}
 <div class="x-row"><button class="x-btn" id="e2go">Lancer le chronomètre</button><a class="x-btn alt" href="#ep2">Plus tard</a></div></div></div>`;
 $('e2go').onclick=()=>{C={id,acc:0,t0:Date.now(),rep:{},dr:{},t:E.qrc.map(()=>''),pa:E.qrc.map(()=>false),tab:'q'};
  if(id==='qcm'){C.Q=[];for(const [m,n] of [['cg',8],['fr',8],['ma',8],['lo',6]])C.Q.push(...tirer(m,n));Q=C.Q}else Q=E.qs();sauve();copie();top0()};
}
const mots=t=>(t.match(/\S+/g)||[]).length,lignes=t=>Math.ceil(mots(t)/11.5);
function copie(){
 const n=Object.keys(C.rep).length;
 view().innerHTML=`<div class="e2"><div class="e2-bd"><span class="e2-t" id="e2t" role="timer"></span><div class="e2-tabs">${E.qrc.length?`<button id="e2tq" aria-pressed="${C.tab==='q'}">QCM <span id="e2c">${n}/30</span></button><button id="e2tr" aria-pressed="${C.tab==='r'}">QRC</button>`:`<button aria-pressed="true">QCM <span id="e2c">${n}/30</span></button>`}</div><div class="fin"><button class="x-btn alt pa" id="e2pa">${C.t0?'Pause':'Reprendre'}</button><button class="x-btn" id="e2fi">Rendre<span class="la"> la copie</span></button></div></div>
 <div class="e2-av" id="e2av" hidden></div><div id="e2co"></div></div>`;
 const co=$('e2co');
 if(!C.t0){co.innerHTML=`<h1>En pause</h1><p style="font-size:18px">Il te reste ${hms(duree()-C.acc)}. Le jour J, il n'y a pas de pause : essaie de finir d'une traite.</p><button class="x-btn" id="e2pl">Reprendre l'épreuve</button> <button class="x-btn alt" id="e2su">Abandonner</button>`;$('e2pl').onclick=pause;
  $('e2su').onclick=e=>{const b=e.currentTarget;if(b.dataset.s){S.set(CK,null);location.hash='#ep2'}else{b.dataset.s=1;b.textContent='Effacer mes réponses ?'}}}
 else if(C.tab==='q'){let last='';
  co.innerHTML=`<nav class="e2-n" id="e2nv" aria-label="Aller à une question">${Q.map((_,i)=>`<button data-i="${i}">${i+1}</button>`).join('')}</nav><p class="x-muted">Noir : répondu. Orange : à revoir.</p>`+Q.map((q,i)=>{const m=matOf(q),h=m!==last?`<h2 class="e2-sec">${MAT[m][0]}</h2>`:'';last=m;return h+`<section class="e2-i" id="e2q${i}"><h3><em>${i+1}</em>${typo(q.q)}</h3>${fig(q)}<div class="e2-o" role="group" aria-label="Question ${i+1}">${opts(q).map((o,k)=>`<button data-q="${i}" data-o="${esc(o)}" aria-pressed="${C.rep[i]===o}"><i>${k+1}</i><span>${typo(o)}</span></button>`).join('')}</div><div class="e2-m"><button class="e2-ab" data-d="${i}">${C.dr[i]?'Ne plus revoir':'À revoir'}</button></div></section>`}).join('')+(E.qrc.length?'<div class="x-row" style="margin-top:26px"><button class="x-btn dark" id="e2vq">Passer aux QRC</button></div>':'');
  const nav=()=>{$('e2nv').querySelectorAll('button').forEach((b,i)=>{b.className=(C.rep[i]!=null?'f ':'')+(C.dr[i]?'d':'')});$('e2c').textContent=Object.keys(C.rep).length+'/30'};nav();
  co.onclick=e=>{const b=e.target.closest('button');if(!b)return;
   if(b.dataset.i){$('e2q'+b.dataset.i).scrollIntoView({block:'start',behavior:'smooth'});return}
   if(b.dataset.d){const i=b.dataset.d;C.dr[i]?delete C.dr[i]:C.dr[i]=1;b.textContent=C.dr[i]?'Ne plus revoir':'À revoir';sauve();nav();return}
   if(b.dataset.q){const i=b.dataset.q;C.rep[i]===b.dataset.o?delete C.rep[i]:C.rep[i]=b.dataset.o;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',C.rep[i]===x.dataset.o));sauve();nav();return}
   if(b.id==='e2vq')onglet('r')}}
 else{co.onclick=null;co.innerHTML=`<p class="x-muted" style="margin-top:0">20 lignes au maximum par réponse, dans l'ordre de ton choix. Compte environ 20 minutes chacune.</p>`+E.qrc.map((q,i)=>`<section class="e2-r"><h3>Question ${i+1} : ${typo(q.q)}</h3>${q.doc||''}<div class="x-row"><button class="x-chip" data-p="${i}" aria-pressed="${C.pa[i]}">J'écris sur papier</button></div><div ${C.pa[i]?'hidden':''} id="e2w${i}"><textarea data-t="${i}" aria-label="Réponse à la question ${i+1}" placeholder="Commence par répondre à la question en une phrase.">${esc(C.t[i])}</textarea><p class="x-muted" id="e2l${i}"></p></div></section>`).join('');
  const cpt=i=>{const l=lignes(C.t[i]);$('e2l'+i).textContent=pl(mots(C.t[i]),'mot')+', environ '+pl(l,'ligne')+' à la main'+(l>20?' : trop long, coupe':'');$('e2l'+i).style.color=l>20?'var(--red)':''};E.qrc.forEach((_,i)=>cpt(i));
  co.querySelectorAll('textarea').forEach(t=>t.oninput=()=>{C.t[t.dataset.t]=t.value;cpt(t.dataset.t);sauve()});
  co.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const i=b.dataset.p;C.pa[i]=!C.pa[i];b.setAttribute('aria-pressed',C.pa[i]);$('e2w'+i).hidden=C.pa[i];sauve()})}
 const onglet=t=>{C.tab=t;sauve();copie();top0()};
 if($('e2tq')){$('e2tq').onclick=()=>onglet('q');$('e2tr').onclick=()=>onglet('r')}
 $('e2pa').onclick=pause;
 $('e2fi').onclick=e=>{const b=e.currentTarget;if(b.dataset.s||ecoule()>=duree()){rendre();return}b.dataset.s=1;b.textContent='Confirmer';avis(`Il te reste ${hms(duree()-ecoule())} et ${pl(30-Object.keys(C.rep).length,'question')} sans réponse au QCM. Touche « Confirmer » pour rendre ta copie.`);setTimeout(()=>{if(b.isConnected){delete b.dataset.s;b.innerHTML='Rendre<span class="la"> la copie</span>'}},8000)};
 clearInterval(tick);battre();tick=setInterval(battre,500);
}
const avis=t=>{const a=$('e2av');if(a){a.textContent=t;a.hidden=false;if(a.getBoundingClientRect().top<0)scrollTo({top:0,behavior:'smooth'})}};
function pause(){if(C.t0){C.acc=ecoule();C.t0=null;C.ps=1}else C.t0=Date.now();sauve();copie();top0()}
function battre(){const t=$('e2t');if(!t||!C){clearInterval(tick);return}const e=ecoule(),r=duree()-e;t.textContent=hms(r);t.className='e2-t'+(r<=0?' z':r<=600?' w':'');
 if(!C.t0)return;
 if(r<=0){clearInterval(tick);t.textContent='0:00:00';t.className='e2-t z';$('e2co').querySelectorAll('textarea,.e2-o button').forEach(x=>x.disabled=true);$('e2pa').hidden=true;$('e2fi').textContent='Correction';avis('Temps écoulé : les copies sont ramassées. Touche « Correction ».');return}
 if(E.qrc.length&&C.tab==='q'&&e>=3600&&!C.a1){C.a1=1;sauve();$('e2av').textContent='Une heure est passée. Le guide officiel conseille de commencer les QRC maintenant.';$('e2av').hidden=false}}
function rendre(){clearInterval(tick);const sec=Math.round(Math.min(duree(),ecoule()));
 let b=0,f=0;const par={};Q.forEach((q,i)=>{const m=matOf(q),p=par[m]||(par[m]=[0,0,0]);const c=C.rep[i];p[2]++;if(c==null)return;const ok=c===q.good;ok?(b++,p[0]++):(f++,p[1]++)});
 Q.forEach((q,i)=>noter(q,C.rep[i]===q.good));
 const x={k:'blanc',id:C.id,d:Date.now(),b,f,par,pen:PEN(),pts:b-f*PEN(),sec,ps:C.ps||0,det:{rep:C.rep,t:C.t,pa:C.pa,Q:C.Q}};
 if(E.qrc.length){x.q=E.qrc.map((q,i)=>{const T=norm(C.t[i]);return{r:q.reps.map(r=>T.trim()&&r[1].split(',').some(k=>T.includes(norm(k)))?1:0),c:[0,0,0,T.trim()&&lignes(C.t[i])<=20?1:0]}});x.note=total(x)}
 const O=S.get('meridiens-ep2',{h:[]});O.h.push(x);garder(O);act('ep2',C.id==='qcm'?2:5);S.set(CK,null);C=null;location.hash='#ep2-bilan-'+x.d}
/* QRC sur 10 : jusqu'à 5 points de repères (6 suffisent), 5 points de méthode */
const CRI=['Ma première phrase répond à la question','Chaque paragraphe donne une raison, sans raconter pour raconter','Mes dates et mes chiffres sont justes','20 lignes au plus, et je me suis relu'];
const qrcN=z=>Math.min(6,z.r.reduce((a,b)=>a+b,0))/6*5+z.c.reduce((a,b)=>a+b,0)*1.25;
const total=x=>Math.round((Math.max(0,x.pts)/30*10+x.q.reduce((a,z)=>a+qrcN(z),0)/x.q.length)*4)/4;

/* ---------- correction ---------- */
function bilan(d){
 const O=S.get('meridiens-ep2',{h:[]}),x=O.h.find(z=>z.d===+d);if(!x){location.hash='#ep2';return}
 const Ex=x.id==='qcm'?{titre:'QCM seul',qrc:[]}:EXAMS[x.id],qs=x.det?(x.det.Q||Ex.qs()):[],rep=x.det?x.det.rep:{};document.title='Correction · '+Ex.titre;
 const vide=30-x.b-x.f,perdu=x.f*x.pen;let filtre='ko',last='';
 const carte=(q,i)=>{const c=rep[i],ok=c===q.good;if(filtre==='ko'&&ok)return'';return`<section class="e2-i" id="e2q${i}"><h3><em>${i+1}</em>${typo(q.q)}</h3>${fig(q)}<div class="e2-o">${opts(q).map((o,k)=>`<button disabled class="${o===q.good?'ok':o===c?'ko':''}"><i>${k+1}</i><span>${typo(o)}</span></button>`).join('')}</div><div class="e2-x"><b>${c==null?'Sans réponse. ':ok?'Juste. ':'Faux. '}</b>${typo(q.e)}</div></section>`};
 view().innerHTML=`<div class="e2"><p class="meta"><a href="#ep2" style="color:inherit"><b>Épreuve 2</b></a> · ${Ex.titre} · ${new Date(x.d).toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}</p>
 <div class="e2-s"><div class="n"><span id="e2no">${x.q?nb(x.note):nb(x.pts)}</span><small>/${x.q?20:30}</small></div><div>${x.q?`<p><b>Note estimée</b> : ${nb(Math.max(0,x.pts)/3)}/10 au QCM et <span id="e2nq"></span>/10 aux QRC.</p>`:''}<p>${pl(x.b,'bonne')} ${x.b>1?'réponses':'réponse'}, ${pl(x.f,'erreur')}, ${vide} sans réponse. Les erreurs t'ont retiré ${nb(perdu)} ${perdu>=2?'points':'point'} sur 30.</p><p class="x-muted">${x.sec?`Copie rendue en ${Math.floor(x.sec/3600)?Math.floor(x.sec/3600)+' h ':''}${Math.floor(x.sec%3600/60)} min${x.ps?', avec pause':''}. `:''}${x.q?'La note se précise quand tu coches les cases des QRC plus bas.':''}</p></div></div>
 <div class="e2-k">${ORD.map(m=>{const p=x.par[m]||[0,0,0];return`<div><b>${p[0]}/${p[2]}</b><span>${MAT[m][0]}</span><div class="e2-bar"><i style="width:${p[0]/p[2]*100}%"></i></div></div>`}).join('')}</div>
 ${(()=>{const l=ORD.map(m=>[m,x.par[m]]).filter(z=>z[1]).sort((a,b)=>a[1][0]/a[1][2]-b[1][0]/b[1][2])[0];return l&&l[1][0]<l[1][2]?`<div class="x-row"><a class="x-btn" href="#ep2-serie-${l[0]}">S'entraîner : ${MAT[l[0]][0].toLowerCase()}</a><a class="x-btn alt" href="#ep2">Retour à l'épreuve 2</a></div>`:'<div class="x-row"><a class="x-btn alt" href="#ep2">Retour à l\'épreuve 2</a></div>'})()}
 ${x.q?`<h2>Tes QRC</h2><p class="s">Compare avec le modèle, puis coche ce que ta copie contient vraiment. Pour une correction exigeante et une note, copie tes réponses et colle-les dans la conversation, ou envoie la photo de tes feuilles.</p><div class="x-row"><button class="x-btn dark" id="e2cp">Copier mes QRC</button><span class="x-muted" id="e2ms" aria-live="polite"></span></div><div id="e2qr"></div>`:''}
 ${qs.length?`<h2>Correction du QCM</h2><nav class="e2-n" id="e2nv" aria-label="Aller à une question">${qs.map((q,i)=>`<button data-i="${i}" class="${rep[i]==null?'':rep[i]===q.good?'ok':'ko'}">${i+1}</button>`).join('')}</nav><p class="x-muted">Vert : juste. Rouge : faux. Blanc : sans réponse.</p><div class="x-row"><button class="x-chip" data-f="ko" aria-pressed="true">À revoir</button><button class="x-chip" data-f="tout" aria-pressed="false">Toutes les questions</button></div><div id="e2qc"></div>`:'<p class="x-muted">Le détail des questions n\'est gardé que pour les huit dernières épreuves.</p>'}</div>`;
 const maj=()=>{if(!x.q)return;x.note=total(x);garder(O);$('e2no').textContent=nb(x.note);$('e2nq').textContent=nb(x.q.reduce((a,z)=>a+qrcN(z),0)/x.q.length)};
 const drawC=()=>{const h=qs.map((q,i)=>{const c=carte(q,i);if(!c)return'';const m=matOf(q),t=m!==last?`<h3 class="e2-sec">${MAT[m][0]}</h3>`:'';last=m;return t+c}).join('');last='';$('e2qc').innerHTML=h||'<p>Aucune erreur au QCM.</p>'};
 if(qs.length){drawC();view().querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{filtre=b.dataset.f;view().querySelectorAll('[data-f]').forEach(y=>y.setAttribute('aria-pressed',y===b));drawC()});
  $('e2nv').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(!$('e2q'+b.dataset.i)){view().querySelector('[data-f=tout]').click()}$('e2q'+b.dataset.i).scrollIntoView({block:'start',behavior:'smooth'})}}
 if(x.q){const box=$('e2qr');box.innerHTML=Ex.qrc.map((q,i)=>`<section class="e2-r" style="margin-top:26px"><h3>Question ${i+1} : ${typo(q.q)}</h3>${q.doc||''}
  ${x.det&&x.det.t[i].trim()?`<p><b>Ta réponse</b> <span class="x-muted">(environ ${pl(lignes(x.det.t[i]),'ligne')})</span></p><div class="e2-to">${esc(x.det.t[i])}</div>`:x.det&&x.det.pa[i]?'<p class="x-muted">Réponse écrite sur papier.</p>':'<p class="x-muted">Pas de réponse au clavier.</p>'}
  <p style="margin-top:18px"><b>La réponse attendue en une idée</b><br>${typo(q.these)}</p>
  <p><b>Les repères cités</b> <span class="x-muted">(six suffisent)</span></p><ul class="x-cks">${q.reps.map((r,k)=>`<li><button class="x-ck" data-r="${i},${k}" aria-pressed="${!!x.q[i].r[k]}"><span class="b">${x.q[i].r[k]?'✓':''}</span><span>${typo(r[0])}</span></button></li>`).join('')}</ul>
  <p><b>La méthode</b></p><ul class="x-cks">${CRI.map((r,k)=>`<li><button class="x-ck" data-c="${i},${k}" aria-pressed="${!!x.q[i].c[k]}"><span class="b">${x.q[i].c[k]?'✓':''}</span><span>${r}</span></button></li>`).join('')}</ul>
  <details><summary>Lire une copie modèle en 20 lignes</summary><div class="e2-mo">${q.modele.split('\n').map(p=>`<p>${typo(p)}</p>`).join('')}</div>${q.fiche?`<p><a href="#f-b${q.fiche}">Revoir la fiche bleue ${q.fiche}</a></p>`:'<p><a href="#f-j15">Revoir la fiche jaune 15</a></p>'}</details></section>`).join('');
  box.onclick=e=>{const b=e.target.closest('.x-ck');if(!b)return;const k=b.dataset.r?'r':'c',[i,j]=b.dataset[k].split(',');const v=x.q[i][k][j]=x.q[i][k][j]?0:1;b.setAttribute('aria-pressed',!!v);b.querySelector('.b').textContent=v?'✓':'';maj()};
  $('e2nq').textContent=nb(x.q.reduce((a,z)=>a+qrcN(z),0)/x.q.length);
  $('e2cp').onclick=()=>{const m=t=>$('e2ms').textContent=t,t=`${Ex.titre} (DGFiP, épreuve 2) : corrige et note mes QRC sur 20.\n\n`+Ex.qrc.map((q,i)=>`Question ${i+1} : ${q.q}\n${x.det&&x.det.t[i].trim()||'(réponse sur papier ou absente)'}`).join('\n\n');if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>m('Copié. Colle-le dans la conversation.'),()=>m('Copie impossible : sélectionne le texte à la main.'));else m('Copie impossible : sélectionne le texte à la main.')}}
}
const fin=f=>m=>{clearInterval(tick);f(m)};
X.add(/^#ep2$/,'ep2',fin(accueil));X.add(/^#ep2-serie-(\w+)$/,'ep2',fin(m=>serie(m[1])));X.add(/^#ep2-qcm$/,'ep2',fin(()=>epreuve('qcm')));X.add(/^#ep2-blanc-(\d+)$/,'ep2',fin(m=>epreuve(m[1])));X.add(/^#ep2-bilan-(\d+)$/,'ep2',fin(m=>bilan(m[1])));
window.MER_EP2={EXAMS,opts,lire,tirer,n:Object.keys(EXAMS).length};
})();
