/* Méridiens · siecle.js : « Deux siècles sous tes doigts », carte vivante de 1815 à aujourd'hui (29/12/2026).
   #siecle (accueil), #siecle-carte (jeu), #siecle-vie-<id> (suivre une vie). Ni question ni score.
   Données : siecle-geo.js (GÉNÉRÉ par siecle-src/geo.js), siecle-data.js (événements, fils, vies), siecle-scenes.js (scènes animées).
   Sauvegarde : meridiens-siecle {v:{id:1} lieux vus, f:{"a>b":1} fils tirés, p:{vie:étape}, y:année, c:[x,y,z], s:0 si le son est coupé}.
   Ambiances : musique/*.mp3, composées et rendues par siecle-src/musique.py (durées de boucle dans MUS). */
(function(){
const X=window.EXO,G=window.SIECLE_GEO,SD=window.SIECLE,SC=window.SIECLE_SC;if(!X||!X.H||!G||!SD||!SC)return;
const {S,esc,act,refHref}=X.H,$=i=>document.getElementById(i),view=()=>$('exView');
const typo=t=>esc(t).replace(/ ([?!:;»%€])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0');
const CLE='meridiens-siecle',A0=1815,A1=2026.99,cl=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const lit=()=>{const m=S.get(CLE,{})||{};return {v:m.v||{},f:m.f||{},p:m.p||{},y:m.y,c:m.c,s:m.s}};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- données ---------- */
const TH={N:['Nations et révolutions','#ffc857'],R:['La France politique','#7aa7ff'],I:['Industrie, villes, migrations','#ff9f6b'],C:['Colonies et indépendances','#6fdc9a'],G:['Guerres mondiales','#ff6b6b'],T:['Crises et dictatures','#e08bd0'],F:['Guerre froide','#ff8f8f'],U:['Europe unie','#6fd3ff'],A:['Le monde actuel','#c9b6ff']};
const Fy=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l*Math.PI/180))*20000/(2*Math.PI),TOP=Fy(78),pt=(lon,lat)=>[(lon-11+180)/360*20000,TOP-Fy(lat)];
const EV=SD.E.trim().split('\n').map(l=>{const c=l.split('|'),[lo,la]=c[3].split(',').map(Number),[x,y]=pt(lo,la);return {id:c[0],y:+c[1],date:c[2],wx:x,wy:y,th:c[4],sc:c[5],ref:'b'+c[6],t:c[7],q:c[8],p:c[9]}}).sort((a,b)=>a.y-b.y);
const EI=Object.fromEntries(EV.map(e=>[e.id,e]));
const FILS=SD.L.trim().split('\n').map(l=>{const m=l.match(/^(\w+)>(\w+)\|(.*)$/);return {a:EI[m[1]],b:EI[m[2]],t:m[3],k:m[1]+'>'+m[2]}}).filter(f=>f.a&&f.b);
const VIES=SD.V.map(v=>({...v,p:v.p.map(s=>{const [x,y]=pt(s[1],s[2]);return {y:s[0],wx:x,wy:y,age:s[3],t:s[4]}})}));
const PER=[[1815,'L\'Europe des rois'],[1848,'Le réveil des nations'],[1871,'Le temps des empires'],[1914,'La Première Guerre mondiale'],[1919,'L\'entre-deux-guerres'],[1929,'Crise et dictatures'],[1939,'La Seconde Guerre mondiale'],[1945,'Reconstruire'],[1947,'La guerre froide'],[1963,'La Détente'],[1979,'Le retour des tensions'],[1985,'Le bloc de l\'Est se fissure'],[1992,'Après la guerre froide'],[2001,'Un monde incertain']];
const per=y=>{let p=PER[0][1];for(const q of PER)if(y>=q[0])p=q[1];return p};

/* puissances : nom, couleur */
const PU={FR:['France','#4f7fe0'],GB:['Royaume-Uni','#d9657f'],DE:['Allemagne','#6f7b90'],PR:['Prusse','#5a78ad'],EA:['Petits États allemands','#9aa9c2'],AH:['Autriche-Hongrie','#d8b45c'],RU:['Russie','#5f9c72'],SU:['URSS','#c4483f'],OT:['Empire ottoman','#5fa596'],IT:['Italie','#63b276'],SA:['Royaume de Piémont-Sardaigne','#3f9a7c'],PP:['États du pape','#e4d59a'],DS:['Royaume des Deux-Siciles','#d9905f'],DU:['Duchés italiens','#b49bd0'],ES:['Espagne','#dfa445'],PT:['Portugal','#9468ba'],NL:['Pays-Bas','#e58d48'],BE:['Belgique','#b08c3f'],US:['États-Unis','#459fc2'],JP:['Japon','#e0809f'],DK:['Danemark','#c47c74'],SE:['Suède','#7fb1d6'],VI:['Régime de Vichy','#8ea2cf'],OC:['Occupée par les quatre Alliés','#9a9ea6'],RF:['Allemagne de l\'Ouest','#7f94bf'],RD:['Allemagne de l\'Est','#b5725f']};
const HOME={FRA:'FR VI',DEU:'DE PR EA RF RD OC',RUS:'RU SU',GBR:'GB',ITA:'IT SA PP DS DU',TUR:'OT',AUT:'AH',HUN:'AH',ESP:'ES',PRT:'PT',NLD:'NL',BEL:'BE',USA:'US',JPN:'JP',DNK:'DK',SWE:'SE'};
const A3P={FRA:'FR',GBR:'GB',DEU:'DE',RUS:'RU',ITA:'IT',TUR:'OT2',ESP:'ES',PRT:'PT',NLD:'NL',BEL:'BE',USA:'US',JPN:'JP',DNK:'DK',SWE:'SE'};
const DOUX=['#8fae7c','#c9a86c','#a893c4','#7fb2a9','#cf9b83','#a3b57c','#b58d9f','#80a2ba','#cbb97d','#9c9fcb'];
const nomA={};
const parse=c=>c.split(' ').map((p,i)=>{const m=p.match(/^(?:(\d+):)?([^!]+)(!?)$/);return {y:m[1]?+m[1]:0,c:m[2],occ:!!m[3]}});
let U=null,ARC,ARCU,ARCP;
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h};
const cle=(u,c)=>c==='-'?(A3P[u.a3]||u.a3):c.length===3?c.toUpperCase():c;
const coul=k=>k==='0'?'#8d8874':PU[k]?PU[k][1]:DOUX[hash(k)%DOUX.length];
const etat=(u,y)=>{let r=u.ch[0];for(const s of u.ch)if(s.y<=y)r=s;return r};
function prepare(){if(U)return;
 ARC=G.a.map(s=>{const n=s.match(/-?\d+/g),o=new Int32Array(n.length);let x=0,y=0;for(let i=0;i<n.length;i+=2){x+=+n[i];y+=+n[i+1];o[i]=x;o[i+1]=y}return o});
 ARCU=ARC.map(()=>[]);ARCP=ARC.map(a=>{const p=new Path2D();p.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)p.lineTo(a[i],a[i+1]);return p});
 U=G.u.map((u,ix)=>{const p=new Path2D();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const po of u[7])for(const ring of (Array.isArray(po[0])?po:[po])){let f=true;for(const r of ring){const i=r<0?~r:r,a=ARC[i],n=a.length/2;if(!ARCU[i].includes(ix))ARCU[i].push(ix);for(let k=0;k<n;k++){const j=(r<0?n-1-k:k)*2,x=a[j],y=a[j+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(f){p.moveTo(x,y);f=false}else if(k)p.lineTo(x,y)}}p.closePath()}
  return {ix,id:u[0],a3:u[1],nom:u[2],ch:parse(u[3]),cx:u[4],cy:u[5],sz:u[6],p,b:[x0,y0,x1,y1]}});
 const best={};U.forEach(u=>{if(!best[u.a3]||u.sz>best[u.a3].sz)best[u.a3]=u});U.forEach(u=>u.main=best[u.a3]===u);
 Object.assign(nomA,{YUG:'Yougoslavie',CSK:'Tchécoslovaquie',DEU:'Allemagne',ITA:'Italie',VNM:'Viêt Nam',CHN:'Chine',GRC:'Grèce',SRB:'Serbie',POL:'Pologne',ROU:'Roumanie',UKR:'Ukraine',BLR:'Biélorussie',LTU:'Lituanie',TUR:'Turquie',RUS:'Russie',USA:'États-Unis',FRA:'France',PSX:'Palestine',SDS:'Soudan du Sud'});
 U.forEach(u=>{if(!nomA[u.a3])nomA[u.a3]=u.nom.replace(/^([^/]+)\/(.*)$/,'$1')})}

/* noms selon l'époque */
const nomU=u=>{const m=u.nom.match(/^(.+)\/(.+)$/);return m?m[1]+' ('+m[2]+')':u.nom};
function nomP(k,y){if(k==='DE')return y<1919?'Empire allemand':y<1933?'Allemagne (République de Weimar)':y<1946?'Allemagne nazie':'Allemagne';if(k==='RU')return y<1917?'Empire russe':y<1922?'Russie des bolcheviks':'Russie';if(k==='AH')return y<1867?'Empire d\'Autriche':'Autriche-Hongrie';if(k==='OT2')return 'Turquie';if(k==='FR'&&y>=1852&&y<1870)return 'France (Second Empire)';if(k==='SRB'&&y>=1992&&y<2006)return 'Serbie-et-Monténégro';if(k==='SRB'&&y>=1912&&y<1918)return 'Serbie';if(k==='YUG'&&y<1929)return 'Royaume des Serbes, Croates et Slovènes';return PU[k]?PU[k][0]:nomA[k]||k}
const SPEC=[['VN_N',1954,1976,'Nord-Viêt Nam, communiste'],['VN_S',1954,1976,'Sud-Viêt Nam, soutenu par les États-Unis'],['SVK',1939,1945,'État satellite de l\'Allemagne nazie'],['UKR',1918,1920,'Indépendante, en pleine guerre civile'],['US_T',1836,1845,'République du Texas, indépendante du Mexique'],['US_N',1815,1846,'Territoire disputé par Londres et Washington'],['TWN',1949,2100,'Régime séparé de Pékin, qui revendique l\'île'],['HRV',1941,1945,'État satellite de l\'Allemagne nazie'],['CZE',1939,1945,'Protectorat de Bohême-Moravie, sous contrôle nazi']];
function statut(u,y){const s=etat(u,y),k=cle(u,s.c);for(const q of SPEC)if(q[0]===u.id&&y>=q[1]&&y<q[2])return q[3];
 if(s.c==='0')return 'Pas encore colonisé ou rattaché';if(s.c==='OC')return PU.OC[0];if(s.occ)return 'Occupé : '+nomP(k,y);if(s.c==='-')return u.a3==='TUR'?'Turquie':/DEU|ITA|POL|GRC|ROU|SRB/.test(u.a3)&&!u.main?nomP(k,y):'Indépendant';
 if((HOME[u.a3]||'').split(' ').includes(s.c)||s.c.length===3)return nomP(k,y);return (/^(FR|GB|BE|PT|ES|NL|IT|DE|JP|US|DK)$/.test(s.c)&&!/^(POL|AUT|NOR|ISL|FIN|LUX|BEL)$/.test(u.a3)?'Sous domination : ':'')+nomP(k,y)}

/* calques */
const OTAN={US:1949,CAN:1949,GB:1949,FR:1949,IT:1949,BE:1949,NL:1949,LUX:1949,DK:1949,NOR:1949,ISL:1949,PT:1949,GRC:1952,OT2:1952,RF:1949,ES:1953,JP:1952,KOR:1948,TWN:1949,AUS:1951,NZL:1951},EST={SU:1947,POL:1947,HUN:1947,ROU:1947,BGR:1947,CSK:1948,RD:1949,PRK:1948,MNG:1947};
const bloc=(u,y)=>{const k=cle(u,etat(u,y).c);if(y<1947||y>=1992)return 0;if(u.id==='VN_S')return y<1954?1:y<1975?1:2;if(k==='VNM')return y>=1954?2:0;if(k==='CHN')return y<1949?0:y<1961?2:3;if(k==='ALB')return y<1961?2:y<1978?3:0;if(k==='CUB')return y>=1961?2:0;if(k==='YUG')return y<1948?2:0;if(k==='AFG')return y>=1979&&y<1989?2:0;if(/^(AGO|MOZ)$/.test(k))return y>=1975&&y<1990?2:0;if(k==='ETH')return y>=1974&&y<1991?2:0;if(k==='DE')return y>=1990?1:0;if(/^(POL|HUN|CSK|BGR|ROU|MNG)$/.test(k)&&y>=1990)return 0;return OTAN[k]&&y>=OTAN[k]?1:EST[k]&&y>=EST[k]?2:0};
const BC=['#77786c','#4b87d8','#cf4a40','#e08a3a'];
const UEA={FRA:1951,ITA:1951,BEL:1951,NLD:1951,LUX:1951,DEU:1951,GBR:1973,IRL:1973,DNK:1973,GRL:1973,GRC:1981,ESP:1986,PRT:1986,AUT:1995,SWE:1995,FIN:1995,POL:2004,CZE:2004,SVK:2004,HUN:2004,SVN:2004,EST:2004,LVA:2004,LTU:2004,MLT:2004,CYP:2004,ROU:2007,BGR:2007,HRV:2013},UEC={1951:'#2f5fd0',1973:'#3b83de',1981:'#3fa3dd',1986:'#46bccb',1990:'#46bccb',1995:'#5fcda4',2004:'#a5d86c',2007:'#dcd45e',2013:'#ffbe55'};
const ue=(u,y)=>{let a=UEA[u.a3];if(!a||y<a)return 0;if(u.a3==='GBR'&&y>=2020||u.a3==='GRL'&&y>=1985)return 0;if(u.a3==='DEU'&&etat(u,y).c==='RD')return 0;if(/^DE_[PE]$/.test(u.id)){if(y<1990)return 0;a=1990}return a};
const LENT={etats:['États et empires',''],blocs:['Les deux blocs','<i style="background:#4b87d8"></i>Occidentaux <i style="background:#cf4a40"></i>Alliés de l\'URSS <i style="background:#e08a3a"></i>Pékin, brouillé avec Moscou <i style="background:#77786c"></i>Hors des blocs'],ue:['L\'Europe qui s\'unit',['1951','1973','1981','1986','1995','2004','2007','2013'].map(a=>`<i style="background:${UEC[a]}"></i>${a}`).join(' ')]};

/* ---------- apparence ---------- */
const css=document.createElement('style');css.textContent=SC.css+`
html:has(#exView:not([hidden]) .sq){overflow:hidden}
.sq{position:fixed;inset:0;z-index:55;background:#081826;color:#f3f6f8;font:16px/1.45 Inter,system-ui,sans-serif;color-scheme:dark;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;overflow:hidden;overflow:clip;touch-action:none}
.sq button{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}.sq button:focus-visible,.sq [tabindex]:focus-visible{outline:3px solid #ffd98a;outline-offset:2px}
.sq #sqC{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.sq-h{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top,0px)) calc(10px + env(safe-area-inset-right,0px)) 22px calc(10px + env(safe-area-inset-left,0px));background:linear-gradient(#081826e6,#08182600);pointer-events:none}.sq-h>*{pointer-events:auto}
.sq-r{min-height:44px;min-width:44px;border:1px solid #ffffff2b;border-radius:22px;background:#12293be8;padding:0 14px;font-weight:600;font-size:15px;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap}.sq-r[aria-pressed=true]{background:#ffd98a;color:#1b2531}.sq-r svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sq-g{flex:1}
.sq-l{position:absolute;left:50%;top:calc(62px + env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);background:#0d2132ee;border:1px solid #ffffff22;border-radius:14px;padding:8px 12px;font-size:13.500px;line-height:1.7;text-align:center}.sq-l i{display:inline-block;width:11px;height:11px;border-radius:3px;margin:0 5px 0 9px;vertical-align:-1px}.sq-l i:first-of-type{margin-left:0}.sq-l b{display:block;font-size:14px}
.sq-l[hidden],.sq [hidden]{display:none!important}
.sq-b{position:absolute;left:0;right:0;bottom:0;padding:26px 0 calc(6px + env(safe-area-inset-bottom,0px));background:linear-gradient(#08182600,#081826ee 34%,#081826);transition:transform .35s,opacity .35s}.sq.o .sq-b{transform:translateY(110%);opacity:0;visibility:hidden}
.sq-a{display:flex;align-items:center;gap:10px;padding:0 12px;max-width:900px;margin:0 auto}.sq-a>div{flex:1;text-align:center;min-width:0}
.sq-y{font:800 46px/1 Plus Jakarta Sans,system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.01em;display:block}.sq-pe{font-size:14px;color:#ffd98a;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sq #sqD{display:block;width:100%;height:66px;touch-action:none;cursor:ew-resize;margin-top:4px}
.sq-p{position:absolute;left:0;right:0;bottom:0;max-height:70%;background:#10202f;border-radius:22px 22px 0 0;border-top:1px solid #ffffff26;transform:translateY(104%);transition:transform .42s cubic-bezier(.2,.9,.3,1);display:flex;flex-direction:column;visibility:hidden}.sq-p.v{transform:none;visibility:visible}
.sq-z{overflow-y:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;overscroll-behavior:contain;padding:0 18px calc(20px + env(safe-area-inset-bottom,0px))}
.sq-sc{margin:0 -18px;position:relative;background:#0a1520;border-radius:22px 22px 0 0;overflow:hidden}.sq-sc>svg{display:block;width:100%;height:auto;max-height:32vh}
.sq-x{position:absolute;right:10px;top:10px;z-index:3;width:44px;height:44px;border-radius:50%;border:0;background:#0b1a27d9;font-size:22px;line-height:1}
.sq-p h2{font:800 25px/1.15 Plus Jakarta Sans,system-ui,sans-serif;margin:4px 0 8px;color:#fff}.sq-p p{margin:0 0 12px;font-size:17px}.sq-da{margin:14px 0 0!important;font-size:14.500px!important;font-weight:600}
.sq-pq{background:#1a3146;border-radius:14px;padding:12px 14px;margin:0 0 14px}.sq-pq b{display:block;color:#ffd98a;font-size:15px;margin-bottom:2px}
.sq-p h3{font-size:15px;margin:16px 0 8px;color:#b9cbd9;font-weight:600}
.sq-fi{display:flex;width:100%;align-items:center;gap:12px;text-align:left;background:#0b1926;border:1px solid #ffffff24;border-radius:14px;padding:11px 13px;margin:0 0 8px;min-height:52px}.sq-fi>span{flex:1}.sq-fi b{display:block;font-size:16px;line-height:1.3}.sq-fi small{font-size:14px;color:#b9cbd9;display:block}
.sq-pe2{flex:0 0 22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#ffd98a 45%,#e08a2a);box-shadow:0 0 14px #ffc75f}.sq-fi.vu .sq-pe2{background:#33506a;box-shadow:none}
.sq-bt{display:block;width:100%;min-height:50px;border:0;border-radius:14px;background:#ffd98a;color:#1b2531!important;font-weight:700;margin:12px 0 0;font-size:17px}.sq-bt.g{background:#223b50;color:#f3f6f8!important}
.sq-du{display:flex;gap:10px}.sq-du>*{flex:1}
.sq-ph{position:absolute;left:12px;right:12px;top:calc(62px + env(safe-area-inset-top,0px));max-width:560px;margin:0 auto;background:#0d2132f2;border:1px solid #ffd98a66;border-radius:16px;padding:13px 16px;font:600 18px/1.4 Plus Jakarta Sans,system-ui,sans-serif;text-align:center}.sq-ph span{opacity:.2;transition:opacity .3s}.sq-ph span.v{opacity:1}.sq-ph small{display:block;font:14px Inter,sans-serif;color:#ffd98a;margin-top:6px}
.sq-fb{position:absolute;left:0;right:0;bottom:calc(16px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;justify-content:center;padding:0 14px;align-items:center}.sq-fb .sq-y{font-size:38px;min-width:104px;text-align:center;text-shadow:0 2px 14px #000}
.sq-fr{display:flex;height:16px;border-radius:8px;overflow:hidden;margin:8px 0 10px;position:relative}.sq-fr i{display:block;height:100%}.sq-fr em{position:absolute;top:-3px;bottom:-3px;width:3px;background:#fff;border-radius:2px}
.sq-li{list-style:none;margin:0;padding:0}.sq-li li{display:flex;gap:10px;padding:7px 0;border-top:1px solid #ffffff17;font-size:16px;align-items:baseline}.sq-li li:first-child{border:0}.sq-li b{flex:0 0 58px;font-variant-numeric:tabular-nums}.sq-li i{flex:0 0 11px;height:11px;border-radius:3px}
.sq-av{display:flex;gap:14px;align-items:flex-end;margin:12px 0 10px}.sq-av svg{flex:0 0 84px;height:128px;background:#1a3146;border-radius:16px}.sq-av>div{flex:1}.sq-av strong{font:800 24px/1.15 Plus Jakarta Sans,system-ui,sans-serif;display:block}.sq-av span{color:#b9cbd9;font-size:15px;display:block}
.sq-et{display:flex;gap:5px;margin:0 0 12px}.sq-et i{flex:1;height:5px;border-radius:3px;background:#2a4359}.sq-et i.v{background:#ffd98a}
.sq-pi{position:absolute;left:0;top:0;width:54px;height:82px;margin:-80px 0 0 -27px;pointer-events:none;filter:drop-shadow(0 4px 5px #0009)}.sq-pi.m svg{animation:sq-pas .34s infinite alternate ease-in-out}@keyframes sq-pas{from{transform:rotate(-5deg)}to{transform:rotate(5deg) translateY(-4px)}}.sq-pi svg{display:block;width:100%;height:100%;transform-origin:50% 100%}
.sq-ca{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:9px}.sq-ca button{text-align:left;background:#0b1926;border:1px solid #ffffff1f;border-radius:13px;padding:10px 11px;min-height:66px;border-left:4px solid var(--c)}.sq-ca b{display:block;font-size:15.500px;line-height:1.25}.sq-ca small{font-size:13.500px;color:#b9cbd9}.sq-ca .n{opacity:.62}
.sq-ba{height:8px;border-radius:4px;background:#22394d;overflow:hidden;margin:4px 0 10px}.sq-ba i{display:block;height:100%;background:linear-gradient(90deg,#ff9f6b,#ffd98a)}
.sq-vi{display:flex;width:100%;gap:12px;align-items:center;text-align:left;background:#0b1926;border:1px solid #ffffff1f;border-radius:16px;padding:8px 12px 8px 8px;margin:0 0 9px}.sq-vi svg{flex:0 0 54px;height:78px;background:#1a3146;border-radius:11px}.sq-vi b{display:block;font-size:18px}.sq-vi small{font-size:14.500px;color:#b9cbd9;display:block}
.sq-ai{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);width:min(340px,calc(100% - 40px));background:#10202ff7;border:1px solid #ffffff2b;border-radius:20px;padding:20px}.sq-ai ul{list-style:none;margin:0 0 4px;padding:0}.sq-ai li{display:flex;gap:12px;padding:8px 0;font-size:16.500px;line-height:1.35}.sq-ai li svg{flex:0 0 34px;height:34px}.sq-ai h2{margin:0 0 6px;font:800 23px/1.15 Plus Jakarta Sans,system-ui,sans-serif;color:#fff}
@media(max-width:560px){.sq-r span.t{display:none}.sq-r{padding:0 12px}}@media(max-width:350px){.sq-h{gap:5px}#sqBa svg{display:none}}
@media(min-width:860px),(orientation:landscape) and (max-height:520px){.sq-p{left:auto;right:14px;bottom:14px;top:calc(64px + env(safe-area-inset-top,0px));width:min(410px,46%);max-height:none;border-radius:20px;border:1px solid #ffffff26;transform:translateX(112%)}.sq-sc{border-radius:20px 20px 0 0}.sq-sc>svg{max-height:none}}
@media(orientation:landscape) and (max-height:520px){.sq-p{top:8px;bottom:8px}.sq-y{font-size:32px}.sq #sqD{height:52px}.sq-b{padding-top:10px}.sq-ai{top:50%;width:min(560px,calc(100% - 40px));padding:12px 18px}.sq-ai li{padding:4px 0;font-size:15px}.sq-ai h2{font-size:19px}.sq-ai .sq-bt{min-height:44px;margin-top:6px}}
.sqh{position:relative;border-radius:20px;overflow:hidden;background:#081826;color:#fff;display:block;text-decoration:none!important;margin:0 0 16px}.sqh canvas{display:block;width:100%;aspect-ratio:1.45}.sqh div{position:absolute;inset:auto 0 0 0;padding:60px 18px 16px;background:linear-gradient(#08182600,#081826f2 62%)}.sqh b{display:block;font:800 26px/1.1 Plus Jakarta Sans,system-ui,sans-serif;color:#fff}.sqh span{display:block;margin:4px 0 12px;color:#dbe6ee;font-size:16px}.sqh em{display:inline-block;background:#ffd98a;color:#1b2531;font-style:normal;font-weight:700;border-radius:12px;padding:11px 18px}.sqh strong{position:absolute;right:16px;top:12px;font:800 40px/1 Plus Jakarta Sans,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 2px 12px #000a}
.sqv{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;margin:0 0 18px}.sqv a{display:flex;gap:12px;align-items:center;border:1px solid var(--line,#8884);border-radius:16px;padding:8px 12px 8px 8px;text-decoration:none!important;color:inherit}.sqv svg{flex:0 0 54px;height:78px;background:#dfe7ec;border-radius:11px}.sqv b{display:block;font-size:17px}.sqv small{display:block;font-size:14.500px;opacity:.8}
`;document.head.append(css);

/* ---------- personnages des vies ---------- */
function perso(l,age){const sk=l.sk||'#ecc09b',vieux=age>=60,enf=age<13,bebe=age<3,hr=vieux?'#dcd8d0':l.hr,R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,P=(d,f)=>`<path d="${d}" fill="${f}"/>`;let h='';
 if(bebe)h=`<ellipse cx="42" cy="104" rx="23" ry="15" fill="#fbf6ea"/>`+P('M20 104Q42 90 64 104Q60 120 42 120Q24 120 20 104Z',l.c)+`<circle cx="42" cy="84" r="14" fill="${sk}"/><circle cx="37" cy="84" r="1.700" fill="#222"/><circle cx="47" cy="84" r="1.700" fill="#222"/>`+P('M36 72Q42 62 48 72Z',hr)+`<path d="M38 90q4 3 8 0" fill="none" stroke="#9b4a3a" stroke-width="1.600"/>`;
 else{const f=!!l.robe;
  h+=f?P('M31 62H53L63 112Q42 118 21 112Z',l.robe)+R(33,111,6,11,sk)+R(45,111,6,11,sk)+R(31,119,9,5,'#222','rx="2"')+R(44,119,9,5,'#222','rx="2"'):R(30,86,10,34,l.pant||'#333')+R(44,86,10,34,l.pant||'#333')+R(28,118,13,6,'#1d1a18','rx="2"')+R(43,118,13,6,'#1d1a18','rx="2"');
  h+=P('M24 58Q24 46 42 46Q60 46 60 58L58 92H26Z',l.c)+(f?(l.tab?P('M33 70H51L56 108Q42 112 28 108Z',l.tab):''):P('M36 46H48L44 90H40Z',l.w||'#eee'))+(l.ceint?R(26,82,32,7,l.ceint):'');
  h+=`<path d="M26 56L18 78L22 90M58 56L66 78L62 90" fill="none" stroke="${l.c}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="22" cy="92" r="4.500" fill="${sk}"/><circle cx="62" cy="92" r="4.500" fill="${sk}"/>`;
  if(f)h+=P('M27 30Q24 10 42 10Q60 10 57 30L58 46Q42 52 26 46Z',hr);
  h+=R(38,38,8,10,sk)+`<circle cx="42" cy="28" r="14" fill="${sk}"/><circle cx="37" cy="29" r="1.700" fill="#222"/><circle cx="47" cy="29" r="1.700" fill="#222"/><path d="M37 35q5 4 10 0" fill="none" stroke="#9b4a3a" stroke-width="1.700" stroke-linecap="round"/>`+P('M27 28Q26 11 42 11Q58 11 57 28Q52 18 42 19Q32 18 27 28Z',hr);
  if(l.fichu&&!enf)h+=P('M30 46Q42 56 54 46L50 60L42 54L34 60Z',l.fichu);
  if(!enf&&l.ch==='rond')h+=P('M26 19Q28 6 42 6Q56 6 58 19Q42 14 26 19Z',l.chc)+P('M24 20Q42 12 62 21L60 23Q42 17 26 22Z',l.chc);
  if(age>=18&&age<50&&l.ch==='bonnet2')h+=P('M30 18L32 3H52L54 18Q42 14 30 18Z','#c4362c')+`<path d="M50 4L58 14" stroke="#1d1a18" stroke-width="2.500"/>`;
  if(vieux)h+=`<path d="M68 90V124M68 90q-6-6-8 1" fill="none" stroke="#7a5230" stroke-width="3.500" stroke-linecap="round"/>`+(l.robe?'':P('M34 33Q42 31 50 33Q48 37 42 36Q36 37 34 33Z','#dcd8d0'))}
 const s=bebe?1:enf?.72:age<18?.88:1;return `<svg viewBox="0 0 84 128" aria-hidden="true"><g transform="translate(${42-42*s} ${124-124*s}) scale(${s})">${h}</g></svg>`}

/* ---------- moteur ---------- */
/* ---------- ambiances ---------- */
/* chaque fichier garde sa résonance finale : la boucle suivante part à la durée indiquée, par-dessus */
const MV=1,MUS={valse:41.739,marseillaise:58.182,europe:45.714,belle:48.649,rag:58.182,nations:54.857,guerre:56,recueillement:55.385,blues:46.452,ombre:57.931,musette:38.4,froide:50.909,afrique:50,orient:44.211,asie:40,glorieuses:51.429,synthe:52.174,present:53.333,guitare:49.231};
const MEP=[[1815,'valse'],[1848,'nations'],[1871,'belle'],[1914,'guerre'],[1919,'rag'],[1929,'blues'],[1933,'ombre'],[1939,'guerre'],[1945,'musette'],[1947,'froide'],[1958,'glorieuses'],[1975,'froide'],[1981,'synthe'],[2001,'present']],MEV={};
for(const l of `valse:vienne train expo51 haussmann|marseillaise:glorieuses repub48 commune|nations:belgique grece printemps mille italie rome70 alsace canuts inde|belle:wallon ferry eiffel jaccuse laicite fachoda versailles sdn|rag:transcontinental ellis ford cuba98 newdeal|guerre:amerique17 appel cnr debarquement secession ukraine22|recueillement:irlande courrieres armistice juin40 hiroshima tchernobyl lesbos tiananmen|blues:ruhr krach berlin32|ombre:coup51 reich berlin85 octobre rome22 urss hitler munich pacte vichy sarajevo ethiopie|musette:syndicats frontpop huitmai secu|afrique:esclavage bandung accra afrique60 mandela|orient:alger suez69 maroc toussaint evian petrole tunis|asie:perry meiji tsushima mandchourie dien pekin|guitare:oeillets douze immigration|glorieuses:cinquieme mai68 sarcelles|synthe:lune tgv mitterrand defferre mur89 reunif|present:brexit covid xynthia cop21 lehman non2005`.split('|')){const [k,v]=l.split(':');v.split(' ').forEach(i=>MEV[i]=k)}
const MVI={jeanne:{1914:'guerre',1918:'marseillaise',1942:'recueillement',1944:'musette',1949:'europe'},giuseppe:{1893:'recueillement'},stanislas:{1919:'nations',1936:'musette',1941:'recueillement',1946:'musette',1990:'recueillement'},demba:{1896:'afrique',1917:'recueillement',1918:'recueillement',1923:'afrique',1940:'recueillement',1944:'recueillement',1947:'afrique',1960:'afrique'},ingrid:{1945:'recueillement',1989:'synthe',2004:'europe'},karim:{1932:'orient',1945:'recueillement',1953:'orient',1961:'recueillement',1962:'orient'},ana:{1950:'guitare',1966:'guitare',1967:'guitare',1974:'guitare',1986:'guitare',1995:'europe',2002:'europe',2008:'europe'}};
const epoque=y=>{let k='valse';for(const q of MEP)if(y>=q[0])k=q[1];return k};
const ambE=e=>MEV[e.id]||(e.sc==='bougie'?'recueillement':/^(bataille|tranchee|attentat)/.test(e.sc)||e.th==='G'?'guerre':e.th==='U'?'europe':e.th==='F'?'froide':e.th==='A'?'present':epoque(Math.floor(e.y)));
const mu=(()=>{let ax,maitre,cour=null,veut=null,tampon=new Map(),tic=0,tout=false;const V=.75;
 const ouvrir=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;try{if(navigator.audioSession)navigator.audioSession.type='ambient'}catch(_){}if(!ax){ax=new C();maitre=ax.createGain();maitre.gain.value=V;maitre.connect(ax.destination)}if(ax.state!=='running')ax.resume().catch(()=>{});return true};
 const charge=async k=>{if(tampon.has(k)){const b=tampon.get(k);tampon.delete(k);tampon.set(k,b);return b}const p=fetch(`musique/${k}.mp3?v=${MV}`).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>new Promise((o,n)=>ax.decodeAudioData(b,o,n)));tampon.set(k,p);p.catch(()=>tampon.delete(k));while(tampon.size>3)tampon.delete(tampon.keys().next().value);return p};
 const boucle=c=>{while(c.t<ax.currentTime+3){const s=ax.createBufferSource();s.buffer=c.b;s.connect(c.g);s.start(Math.max(c.t,ax.currentTime));c.s.push(s);if(c.s.length>3)c.s.shift();c.t=Math.max(c.t,ax.currentTime)+MUS[c.k]}};
 const eteint=(c,d)=>{const t=ax.currentTime;c.g.gain.cancelScheduledValues(t);c.g.gain.setValueAtTime(c.g.gain.value,t);c.g.gain.linearRampToValueAtTime(0,t+d);c.s.forEach(s=>{try{s.stop(t+d+.05)}catch(_){}});setTimeout(()=>c.g.disconnect(),(d+.3)*1000)};
 return {get etat(){return {k:cour&&cour.k,veut,ctx:ax&&ax.state,gain:cour?cour.g.gain.value:0,maitre,ax}},ouvrir,
 async va(k){if(k===veut)return;veut=k;if(!k){if(cour){eteint(cour,.8);cour=null}return}if(!ax)return;let b;try{b=await charge(k)}catch(_){if(veut===k)setTimeout(()=>{if(veut===k)veut=null},8000);return}if(veut!==k||cour&&cour.k===k)return;if(cour)eteint(cour,2.4);const n=ax.createGain(),t=ax.currentTime;n.gain.setValueAtTime(0,t);n.gain.linearRampToValueAtTime(1,t+2.4);n.connect(maitre);cour={k,b,g:n,s:[],t:t+.05};boucle(cour);if(!tic)tic=setInterval(()=>{if(cour&&ax.state==='running')boucle(cour)},900);
  /* application installée : toutes les ambiances gardées pour jouer sans connexion */
  if(window.MER_APP&&!tout&&navigator.onLine){tout=true;(async()=>{for(const q in MUS)try{await fetch(`musique/${q}.mp3?v=${MV}`)}catch(_){break}})()}},
 dort(o){if(!ax)return;if(o)ax.suspend().catch(()=>{});else ax.resume().catch(()=>{})},
 fin(){if(!ax)return;this.va(null);clearInterval(tic);tic=0;tampon.clear();setTimeout(()=>{if(!vivant())ax.suspend().catch(()=>{})},1000);try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch(_){}}}})();
function ambiance(){/* quelle musique maintenant ? */
 const a=$('audio');if(g.m.s===0||a&&!a.paused&&!a.ended){mu.va(null);return}let k,d=200;if(g.e){k=ambE(g.e);g.mE=g.e}else if(g.vie){const p=g.vie.v.p[g.vie.i],y=Math.floor(p.y);k=(MVI[g.vie.v.id]||{})[y]||epoque(y);g.mE=null}else if(g.fil)return;else if(g.mE&&Math.abs(g.y-g.mE.y)<1.6)k=ambE(g.mE);else{g.mE=null;k=epoque(Math.floor(g.y));d=g.joue?500:1300}
 if(k!==g.mk){g.mk=k;g.mt=g.t}else if(g.t-g.mt>d)mu.va(k)}
const majSon=()=>{const b=$('sqSo');if(!b)return;const o=g.m.s!==0;b.innerHTML=ic(o?'son':'muet');b.setAttribute('aria-label',o?'Couper la musique':'Mettre la musique')};

let g=null;const vivant=()=>g&&document.body.contains(g.r);
const IC={vies:'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M5 21c0-5 3-7 7-7s7 2 7 7',car:'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6',cal:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5',jouer:'M7 4l13 8-13 8z',pause:'M7 4v16M17 4v16',suiv:'M5 5l9 7-9 7M18 5v14',son:'M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12',muet:'M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5'},ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const dpr=()=>Math.min(window.devicePixelRatio||1,2);
const nuages=(()=>{let c;return()=>{if(c)return c;const N=256;c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),im=x.createImageData(N,N),R=[];for(let o=0;o<4;o++){const n=4<<o;R.push({n,v:Array.from({length:n*n},Math.random)})}
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let v=0,a=.5;for(const {n,v:t} of R){const u=i/N*n,w=j/N*n,i0=u|0,j0=w|0,f=u-i0,h=w-j0,s=f*f*(3-2*f),q=h*h*(3-2*h),k=(p,r)=>t[(r%n)*n+p%n];v+=a*lerp(lerp(k(i0,j0),k(i0+1,j0),s),lerp(k(i0,j0+1),k(i0+1,j0+1),s),q);a*=.5}
  const e=(j*N+i)*4;im.data[e]=196;im.data[e+1]=212;im.data[e+2]=226;im.data[e+3]=cl((v-.2)*420,95,235)}x.putImageData(im,0,0);return c}})();
let hach;const hachure=x=>{if(hach)return hach;const c=document.createElement('canvas');c.width=c.height=12;const k=c.getContext('2d');k.strokeStyle='rgba(12,20,30,.5)';k.lineWidth=2.6;k.beginPath();k.moveTo(-3,3);k.lineTo(3,-3);k.moveTo(0,12);k.lineTo(12,0);k.moveTo(9,15);k.lineTo(15,9);k.stroke();return hach=x.createPattern(c,'repeat')};

const teinte=(u,y,l)=>{if(l==='blocs')return BC[bloc(u,y)];if(l==='ue'){const a=ue(u,y);return a?UEC[a]:'#77786c'}return coul(cle(u,etat(u,y).c))};
/* fond : territoires, frontières, noms, dessinés dans x pour une caméra (cx,cy,z) et une taille w × h */
function fond(x,w,h,cam,y,l,noms,ech){const k=ech,X0=cam.x-w/2/cam.z,Y0=cam.y-h/2/cam.z,X1=cam.x+w/2/cam.z,Y1=cam.y+h/2/cam.z,vu=b=>b[2]>X0&&b[0]<X1&&b[3]>Y0&&b[1]<Y1;
 x.setTransform(1,0,0,1,0,0);const gr=x.createLinearGradient(0,0,0,h*k);gr.addColorStop(0,'#123a55');gr.addColorStop(1,'#0c2a42');x.fillStyle=gr;x.fillRect(0,0,w*k,h*k);
 const T=()=>x.setTransform(cam.z*k,0,0,cam.z*k,(w/2-cam.x*cam.z)*k,(h/2-cam.y*cam.z)*k);T();
 x.strokeStyle='rgba(190,220,240,.09)';x.lineWidth=1/cam.z;x.beginPath();for(let i=0;i<=36;i++){const q=i*20000/36;x.moveTo(q,0);x.lineTo(q,G.h)}for(let a=-50;a<=70;a+=10){const q=TOP-Fy(a);x.moveTo(0,q);x.lineTo(20000,q)}x.stroke();
 const E=U.map(u=>{const s=etat(u,y);return {k:cle(u,s.c),occ:s.occ}});
 /* halo des côtes */
 x.lineJoin='round';x.strokeStyle='rgba(120,190,220,.17)';x.lineWidth=9/cam.z;const cote=new Path2D(),fr=new Path2D(),fin=new Path2D();
 ARC.forEach((a,i)=>{const o=ARCU[i];if(!o.length||!o.some(q=>vu(U[q].b)))return;if(o.length<2)cote.addPath(ARCP[i]);else{const [p,q]=o;(E[p].k!==E[q].k||E[p].occ!==E[q].occ?fr:U[p].a3!==U[q].a3?fin:null)?.addPath(ARCP[i])}});
 if(cam.z>.03)x.stroke(cote);
 U.forEach(u=>{if(!vu(u.b))return;x.fillStyle=teinte(u,y,l);x.fill(u.p,'evenodd')});
 if(l==='etats')U.forEach(u=>{if(!E[u.ix].occ||!vu(u.b))return;x.save();x.clip(u.p,'evenodd');x.setTransform(1,0,0,1,0,0);x.fillStyle=hachure(x);const b=u.b,q=[(b[0]-cam.x)*cam.z*k+w*k/2,(b[1]-cam.y)*cam.z*k+h*k/2,(b[2]-b[0])*cam.z*k,(b[3]-b[1])*cam.z*k];x.fillRect(...q);x.restore();T()});
 x.strokeStyle='rgba(8,24,38,.16)';x.lineWidth=.8/cam.z;x.stroke(fin);
 x.strokeStyle='rgba(8,22,34,.78)';x.lineWidth=1.500/cam.z;x.stroke(fr);x.strokeStyle='rgba(8,24,38,.55)';x.lineWidth=.9/cam.z;x.stroke(cote);
 if(noms){x.setTransform(k,0,0,k,0,0);x.textAlign='center';x.textBaseline='middle';const pris=[];
  /* empires d'un seul tenant : un nom pour l'ensemble ; colonies : le nom du territoire */
  const chef={};U.forEach(u=>{const s=etat(u,y);if(s.occ||!CONT[s.c])return;const p=chef[s.c];if(!p||(s.c==='OT'?u.a3==='TUR':u.sz>p.sz&&p.a3!=='TUR'))chef[s.c]=u});
  U.filter(u=>vu(u.b)&&u.sz*cam.z>30).sort((a,b)=>b.sz-a.sz).forEach(u=>{const s=etat(u,y);if(s.c==='0'&&u.sz*cam.z<60)return;let n=nomA[u.a3];if(CONT[s.c]&&!s.occ){if(chef[s.c]!==u)return;n=s.c==='AH'&&y<1867?'Autriche':CONT[s.c]}else if(!u.main)return;const t=cl(u.sz*cam.z/9,10,15);x.font=`600 ${t}px Inter,system-ui,sans-serif`;const q=x.measureText(n).width,px=(u.cx-cam.x)*cam.z+w/2,py=(u.cy-cam.y)*cam.z+h/2;if(q>u.sz*cam.z*2.4||px<q/2||px>w-q/2)return;const b=[px-q/2-3,py-t/2-2,px+q/2+3,py+t/2+2];if(pris.some(p=>b[0]<p[2]&&b[2]>p[0]&&b[1]<p[3]&&b[3]>p[1]))return;pris.push(b);x.lineWidth=3;x.strokeStyle='rgba(255,255,255,.34)';x.strokeText(n,px,py);x.fillStyle='rgba(12,26,38,.86)';x.fillText(n,px,py)})}}

const CONT={RU:'Empire russe',SU:'URSS',AH:'Autriche-Hongrie',OT:'Empire ottoman',PR:'Prusse',EA:'États allemands',SA:'Piémont',PP:'États du pape',DS:'Deux-Siciles',DU:'Duchés',DE:'Allemagne',RF:'RFA',RD:'RDA',yug:'Yougoslavie',csk:'Tchécoslovaquie'};
const sauve=()=>{if(!g)return;const m=g.m;m.y=+g.y.toFixed(2);m.c=[Math.round(g.cam.x),Math.round(g.cam.y),+g.cam.z.toFixed(4)];S.set(CLE,m)};
const ecran=(x,y)=>[(x-g.cam.x)*g.cam.z+g.W/2,(y-g.cam.y)*g.cam.z+g.H/2];
const zMin=()=>Math.max(g.W/20000,g.H/G.h*.72);
function borne(){const c=g.cam;c.z=cl(c.z,zMin(),.95);const w=g.W/2/c.z,h=g.H/2/c.z;c.x=w*2>=20000?10000:cl(c.x,w,20000-w);c.y=h*2>=G.h*1.25?G.h/2:cl(c.y,h*.62,G.h-h*.45)}
/* zone libre de l'écran, hors panneaux */
function libre(){const p=g.p,o=p.classList.contains('v'),r=o?p.getBoundingClientRect():null;let x0=0,x1=g.W,y0=62,y1=g.H-(g.fil?90:150);if(o){if(r.width<g.W*.8){x1=g.W-r.width-14;y1=g.H}else y1=g.H-p.offsetHeight}if(g.fil)y0=150;return {cx:(x0+x1)/2,cy:(y0+y1)/2,w:x1-x0,h:Math.max(120,y1-y0)}}
function vole(wx,wy,z,an,ms,fin){const a={...g.cam},y0=g.y,l=libre();z=cl(z,zMin(),.95);const bx=wx-(l.cx-g.W/2)/z,by=wy-(l.cy-g.H/2)/z,d=Math.hypot(bx-a.x,by-a.y)*Math.min(a.z,z)/g.W;ms=calme?1:ms||cl(700+d*420+Math.abs((an??y0)-y0)*14,700,2400);const creux=Math.min(.75,d*.28);
 g.v=null;g.joue=false;g.vol={t0:performance.now(),ms,pas:t=>{const e=ease(t);const lz=lerp(Math.log(a.z),Math.log(z),e)-creux*Math.sin(Math.PI*e);g.cam.z=Math.exp(lz);g.cam.x=lerp(a.x,bx,e);g.cam.y=lerp(a.y,by,e);borne();if(an!=null)annee(lerp(y0,an,e))},fin}}
function annee(y){y=cl(y,A0,A1);const a=Math.floor(g.y),b=Math.floor(y);g.y=y;if(a!==b){change(a,b);const s=$('sqY');if(s)s.textContent=b;const f=$('sqF');if(f)f.textContent=b;const p=$('sqP');if(p)p.textContent=per(b);const d=$('sqD');if(d){d.setAttribute('aria-valuenow',b);d.setAttribute('aria-valuetext',b+', '+per(b))}}}
/* les territoires qui changent de main : fondu et étiquette */
function change(a,b){const vite=Math.abs(b-a)>6;let n=0;for(const u of U){const p=teinte(u,a,g.l),q=teinte(u,b,g.l);if(p===q)continue;g.fl=g.fl.filter(f=>f.u!==u);g.fl.push({u,c:p,t:g.t});
  if(g.vie||vite||g.l!=='etats'||u.sz*g.cam.z<16||b<a)continue;const s=etat(u,b),pa=etat(u,a);if(s.occ||pa.occ||!u.main&&u.a3!=='ITA'&&u.a3!=='DEU')continue;const [x,y]=ecran(u.cx,u.cy);if(x<20||x>g.W-20||y<80||y>g.H-150||g.et.length>7||g.et.some(q=>{const [a,c]=ecran(q.x,q.y);return Math.abs(a-x)<170&&Math.abs(c-(g.t-q.t)/2300*34-y)<20}))continue;n++;
  const nom=(u.main?nomA[u.a3]:u.nom).replace(/\/.*/,'').replace(/,.*/,''),dej=s.c==='-'&&U.some(q=>q!==u&&q.a3===u.a3&&etat(q,a).c==='-');g.et.push({x:u.cx,y:u.cy,t:g.t,s:nom+(dej?' → '+nomA[u.a3]:s.c==='-'&&pa.c!=='-'?' : indépendance':'')+(s.c==='-'?'':' → '+nomP(cle(u,s.c),b))})}
 g.sale=true}

const AL=e=>cl(1-Math.abs(e.y-g.y)/2.2,0,1);
function lueurs(){/* lieux allumés autour de l'année, écartés s'ils se touchent */
 const L=[];for(const e of EV){const a=AL(e);if(a<=0)continue;const [x,y]=ecran(e.wx,e.wy);L.push({e,a,x,y})}L.sort((p,q)=>q.a-p.a);
 L.forEach((p,i)=>{const x0=p.x,y0=p.y;for(let k=0;k<6;k++){const c=L.slice(0,i).find(q=>Math.hypot(q.x-p.x,q.y-p.y)<34);if(!c)break;const d=Math.hypot(p.x-c.x,p.y-c.y),an=(d>1?Math.atan2(p.y-c.y,p.x-c.x):i*2.4)+k*.5;p.x=c.x+36*Math.cos(an);p.y=c.y+36*Math.sin(an);const e=Math.hypot(p.x-x0,p.y-y0);if(e>52){p.x=x0+(p.x-x0)*52/e;p.y=y0+(p.y-y0)*52/e}}});return L}

function dessine(){const x=g.x,k=g.k,W=g.W,H=g.H,c=g.cam,t=g.t;
 /* fond en cache, refait quand la caméra s'éloigne ou que l'année change */
 const b=g.b,M=1.3,rz=c.z/b.cam.z,ox=Math.abs(c.x-b.cam.x)*c.z,oy=Math.abs(c.y-b.cam.y)*c.z,bouge=g.vol||g.v||g.doigts.size;
 if(!b.ok||g.sale||rz>1.35||rz<.86||ox>W*(M-1)/2*rz||oy>H*(M-1)/2*rz||(!bouge&&(Math.abs(rz-1)>.002))){fond(b.x,W*M,H*M,c,Math.floor(g.y),g.l,true,k);b.cam={...c};b.ok=true;g.sale=false}
 x.setTransform(k,0,0,k,0,0);x.fillStyle='#0c2a42';x.fillRect(0,0,W,H);const r=c.z/b.cam.z;x.drawImage(b.c,W/2+(b.cam.x-c.x)*c.z-W*M*r/2,H/2+(b.cam.y-c.y)*c.z-H*M*r/2,W*M*r,H*M*r);
 /* fondus */
 if(g.fl.length){g.fl=g.fl.filter(f=>t-f.t<900);x.save();x.translate(W/2-c.x*c.z,H/2-c.y*c.z);x.scale(c.z,c.z);for(const f of g.fl){const q=(t-f.t)/900;x.globalAlpha=Math.max(0,1-q*1.6);x.fillStyle=f.c;x.fill(f.u.p,'evenodd');x.globalAlpha=Math.sin(Math.PI*q)*.8;x.strokeStyle='#fff6d8';x.lineWidth=2.4/c.z;x.stroke(f.u.p)}x.restore();x.globalAlpha=1}
 /* brouillard */
 const n=Math.ceil(W/5),m=Math.ceil(H/5),f=g.f;if(f.width!==n||f.height!==m){f.width=n;f.height=m}const y=f.getContext('2d');y.globalCompositeOperation='source-over';y.clearRect(0,0,n,m);
 const vus=EV.filter(e=>g.m.v[e.id]),part=vus.length/EV.length,al=.95*(1-part*.75);const nu=nuages(),pose=(e,dx,dy,a)=>{y.globalAlpha=a;const s=256*e,x0=-(((c.x*c.z/5+dx)%s)+s)%s,y0=-(((c.y*c.z/5+dy)%s)+s)%s;for(let i=x0;i<n;i+=s)for(let j=y0;j<m;j+=s)y.drawImage(nu,i,j,s,s)};pose(.9,t/900,t/2600,al);pose(.55,-t/1500,t/3400,al*.55);y.globalAlpha=1;
 y.globalCompositeOperation='destination-out';const trou=(wx,wy,ra,a)=>{const [px,py]=ecran(wx,wy),q=ra/5;if(px<-ra||px>W+ra||py<-ra||py>H+ra)return;const h=y.createRadialGradient(px/5,py/5,0,px/5,py/5,q);h.addColorStop(0,`rgba(0,0,0,${a})`);h.addColorStop(.55,`rgba(0,0,0,${a*.85})`);h.addColorStop(1,'rgba(0,0,0,0)');y.fillStyle=h;y.fillRect(px/5-q,py/5-q,2*q,2*q)};
 const ray=Math.max(420*c.z,46);for(const e of vus){const q=g.neuf&&g.neuf.id===e.id?cl((t-g.neuf.t)/1600,0,1):1;trou(e.wx,e.wy,ray*(.2+.8*ease(q)),1)}for(const v of VIES)for(let i=0;i<(g.m.p[v.id]||0);i++)trou(v.p[i].wx,v.p[i].wy,ray*.7,.9);
 const L=g.fil||g.vie?[]:lueurs();for(const l of L)trou(l.e.wx,l.e.wy,Math.max(ray*.62,60),l.a*.85);if(g.vie){const q=g.vie.pos;trou(q[0],q[1],Math.max(ray,120),1)}if(g.fil&&g.fil.B)y.fillRect(0,0,n,m);
 y.globalCompositeOperation='source-over';x.imageSmoothingEnabled=true;x.drawImage(f,0,0,n*5,m*5);
 /* fils déjà tirés */
 x.lineCap='round';const cour=(a,b)=>{const [x0,y0]=ecran(a.wx,a.wy),[x1,y1]=ecran(b.wx,b.wy),d=Math.hypot(x1-x0,y1-y0)||1,h=Math.min(d*.2,120);return [x0,y0,(x0+x1)/2+(y1-y0)/d*h,(y0+y1)/2-(x1-x0)/d*h-d*.06,x1,y1]};
 const Q=(p,s)=>{const u=1-s;return [u*u*p[0]+2*u*s*p[2]+s*s*p[4],u*u*p[1]+2*u*s*p[3]+s*s*p[5]]};
 if(!g.fil&&!g.vie)for(const h of FILS){const act2=g.e&&(h.a===g.e||h.b===g.e),fait=g.m.f[h.k];if(!act2&&!fait)continue;const p=cour(h.a,h.b);if(!act2&&(Math.max(p[0],p[4])<0||Math.min(p[0],p[4])>W||Math.max(p[1],p[5])<0||Math.min(p[1],p[5])>H))continue;if(Math.hypot(p[4]-p[0],p[5]-p[1])<14)continue;
  x.beginPath();x.moveTo(p[0],p[1]);x.quadraticCurveTo(p[2],p[3],p[4],p[5]);x.strokeStyle=act2?'rgba(255,217,138,.85)':'rgba(255,217,138,.2)';x.lineWidth=act2?2.4:1.2;x.stroke();if(act2)for(let i=0;i<3;i++){const [a,b]=Q(p,((t/2600+i/3)%1));x.fillStyle='#fff3cf';x.beginPath();x.arc(a,b,3,0,7);x.fill()}}
 /* lieux */
 const pris=[];g.L=L.map(l=>({...l}));for(const l of g.L){const e=l.e,vu=g.m.v[e.id],co=TH[e.th][1],hors=l.x<18||l.x>W-18||l.y<70||l.y>H-160;if(hors){if(vu||l.a<.45||g.e||g.vie){l.no=1;continue}const zx=cl(l.x,26,W-26),zy=cl(l.y,100,H-185);const an=Math.atan2(l.y-zy,l.x-zx);l.x=zx;l.y=zy;l.bord=1;x.save();x.translate(zx,zy);x.globalAlpha=l.a;x.fillStyle='#0d2132';x.beginPath();x.arc(0,0,17,0,7);x.fill();x.strokeStyle=co;x.lineWidth=2;x.stroke();x.rotate(an);x.fillStyle=co;x.beginPath();x.moveTo(9,0);x.lineTo(-5,-7);x.lineTo(-5,7);x.fill();x.restore();continue}
  x.globalAlpha=l.a;const pu=(t/1500+hash(e.id)%10/10)%1;
  if(!vu){for(const q of [pu,(pu+.5)%1]){x.strokeStyle=co;x.globalAlpha=(1-q)*l.a*.8;x.lineWidth=2;x.beginPath();x.arc(l.x,l.y,9+q*26,0,7);x.stroke()}x.globalAlpha=l.a;const h=x.createRadialGradient(l.x,l.y,2,l.x,l.y,30);h.addColorStop(0,co);h.addColorStop(1,co+'00');x.fillStyle=h;x.beginPath();x.arc(l.x,l.y,30,0,7);x.fill()}
  x.fillStyle=vu?co:'#fffdf4';x.strokeStyle=vu?'#0d2132':co;x.lineWidth=2.6;x.beginPath();x.arc(l.x,l.y,vu?6.5:8,0,7);x.fill();x.stroke();
  if(l.a>.42&&!g.e&&!g.vie){x.font='600 14px Inter,system-ui,sans-serif';const w=x.measureText(e.t).width+18;let bx=cl(l.x-w/2,6,W-w-6),by=l.y+17;const bo=()=>[bx,by,bx+w,by+25],tc=()=>pris.some(p=>bx<p[2]&&bx+w>p[0]&&by<p[3]&&by+25>p[1]);if(tc())by=l.y-42;if(!tc()&&by>66){pris.push(bo());x.fillStyle='rgba(10,26,40,.9)';x.beginPath();x.roundRect?x.roundRect(bx,by,w,25,12.5):x.rect(bx,by,w,25);x.fill();x.fillStyle=vu?'#c5d3de':'#fff';x.textAlign='left';x.textBaseline='middle';x.fillText(e.t,bx+9,by+13);l.lab=bo()}}}
 x.globalAlpha=1;
 if(g.e&&!g.fil){const [a,b]=ecran(g.e.wx,g.e.wy);x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(a,b,15+Math.sin(t/260)*2,0,7);x.stroke()}
 if(g.sel){x.save();x.translate(W/2-c.x*c.z,H/2-c.y*c.z);x.scale(c.z,c.z);x.strokeStyle='#fff';x.lineWidth=2.6/c.z;x.stroke(g.sel.p);x.restore()}
 /* étiquettes des changements */
 g.et=g.et.filter(q=>t-q.t<2300);if(!g.e)for(const q of g.et){const s=(t-q.t)/2300,[a,b]=ecran(q.x,q.y);x.globalAlpha=Math.min(1,s*8,(1-s)*3);x.font='700 14px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='#0a1a28';x.lineJoin='round';const w=x.measureText(q.s).width/2,ax=cl(a,w+6,Math.max(w+6,W-w-6));if(pris.some(p=>ax-w<p[2]&&ax+w>p[0]&&b-s*34-9<p[3]&&b-s*34+9>p[1]))continue;x.strokeText(q.s,ax,b-s*34);x.fillStyle='#fff3cf';x.fillText(q.s,ax,b-s*34)}x.globalAlpha=1;
 if(g.vie)dessVie(x);if(g.fil)dessFil(x);
 g.pa=g.pa.filter(p=>(p.v-=.02)>0);for(const p of g.pa){p.x+=p.dx;p.y+=p.dy;p.dy+=.05;x.globalAlpha=p.v;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}x.globalAlpha=1}
const gerbe=(x,y,c)=>{if(!calme)for(let i=0;i<34;i++){const a=Math.random()*6.3,v=1+Math.random()*4;g.pa.push({x,y,dx:Math.cos(a)*v,dy:Math.sin(a)*v-1,v:.7+Math.random()*.3,r:1.5+Math.random()*2.5,c:i%3?c:'#fff3cf'})}};

/* molette */
const PPA=15;
function molette(){const c=$('sqD');if(!c)return;const w=c.clientWidth,h=c.clientHeight,k=dpr();if(!w)return;if(c.width!==Math.round(w*k)||c.height!==Math.round(h*k)){c.width=Math.round(w*k);c.height=Math.round(h*k)}const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);const n=w/2/PPA+1,ec=a=>w/2+(a-g.y)*PPA,al=X=>cl(1.15-Math.abs(X-w/2)/(w/2),0,1);
 x.textAlign='center';x.textBaseline='alphabetic';for(let a=Math.ceil(Math.max(A0,g.y-n));a<=Math.min(2026,g.y+n);a++){const X=ec(a),d=a%10===0,ci=a%5===0;x.globalAlpha=al(X)*(d?1:ci?.7:.38);x.fillStyle='#dbe8f2';x.fillRect(X-(d?1:.5),h-(d?38:ci?32:28),d?2:1,d?16:ci?10:6);if(d){x.font='600 13px Inter,system-ui,sans-serif';x.fillText(a,X,h-6)}}
 for(const e of EV){if(Math.abs(e.y-g.y)>n)continue;const X=ec(e.y),vu=g.m.v[e.id];x.globalAlpha=al(X);x.fillStyle=TH[e.th][1];x.beginPath();x.arc(X,h-50,vu?3:5,0,7);if(vu){x.globalAlpha*=.6}x.fill()}
 x.globalAlpha=1;x.fillStyle='#ffd98a';x.beginPath();x.moveTo(w/2-7,0);x.lineTo(w/2+7,0);x.lineTo(w/2+1.5,9);x.lineTo(w/2+1.5,h-22);x.lineTo(w/2-1.5,h-22);x.lineTo(w/2-1.5,9);x.fill()}

function boucle(t){if(!vivant()){g=null;mu.fin();return}requestAnimationFrame(boucle);const dt=Math.min(50,t-(g.t||t));if(!g.vol&&!g.v&&!g.doigts.size&&!g.joue&&!g.fil&&!g.pa.length&&!g.fl.length&&dt<30&&t-g.t<30)return;g.t=t;
 if(g.vol){const v=g.vol,q=cl((performance.now()-v.t0)/v.ms,0,1);v.pas(q);if(q>=1){g.vol=null;if(v.fin)v.fin();if(!vivant())return}}
 else if(g.v&&!g.doigts.size){const v=g.v,f=Math.pow(.94,dt/16);if(v.y!=null){annee(g.y+v.y*dt);v.y*=f;if(Math.abs(v.y)<.0004){g.v=null;sauve()}}else{g.cam.x-=v.dx*dt/g.cam.z;g.cam.y-=v.dy*dt/g.cam.z;borne();v.dx*=f;v.dy*=f;if(Math.hypot(v.dx,v.dy)<.02){g.v=null;sauve()}}}
 if(g.joue){const pr=EV.some(e=>!g.m.v[e.id]&&Math.abs(e.y-g.y)<.7);annee(g.y+dt/1000*(pr?1.1:3.6));if(g.y>=A1-.01)joue(false)}
 if(g.fil&&g.fil.auto){g.fil.s=Math.min(1,g.fil.s+dt/3200);avance()}
 ambiance();dessine();molette()}

/* ---------- panneaux ---------- */
function panneau(h,o={}){g.p.innerHTML=`<button type="button" class="sq-x" aria-label="Fermer">×</button><div class="sq-z">${h}</div>`;g.p.classList.add('v');g.r.classList.add('o');g.p.setAttribute('aria-label',o.nom||'');g.p.querySelector('.sq-x').onclick=()=>{ferme();if(o.quit)o.quit()};g.p.querySelector('.sq-z').scrollTop=0;aide(false);lire()}
function ferme(){if(!g)return;g.p.classList.remove('v');g.r.classList.remove('o');g.e=null;g.sel=null}
const lire=()=>{const l=$('sqL');if(l){l.hidden=g.l==='etats'||g.r.classList.contains('o')&&g.W<860||!!g.fil;if(!l.hidden)l.innerHTML=`<b>${LENT[g.l][0]}</b>${LENT[g.l][1]}`}};
const filsDe=e=>[FILS.filter(f=>f.a===e),FILS.filter(f=>f.b===e)];
function ouvre(e,sansVol){if(g.vie)finVie();g.fil=null;g.joue=false;majJoue();ouvreFil(false);const neuf=!g.m.v[e.id];if(neuf){g.m.v[e.id]=1;g.neuf={id:e.id,t:performance.now()};const n=Object.keys(g.m.v).length;compte();if(n%8===0||n===EV.length)act('siecle')}
 const [av,ar]=filsDe(e),fi=(f,o)=>`<button type="button" class="sq-fi${g.m.f[f.k]?' vu':''}" data-k="${f.k}" data-o="${o}"><i class="sq-pe2"></i><span><b>${typo((o?f.a:f.b).t)}, ${Math.floor((o?f.a:f.b).y)}</b><small>${typo(f.t)}</small></span></button>`;
 panneau(`<div class="sq-sc">${SC.dessine(e.sc)}</div><p class="sq-da" style="color:${TH[e.th][1]}">${typo(e.date)}</p><h2>${typo(e.t)}</h2><p>${typo(e.q)}</p><div class="sq-pq"><b>Pourquoi ?</b>${typo(e.p)}</div>${av.length?`<h3>Tire le fil : ce que ça provoque</h3>${av.map(f=>fi(f,0)).join('')}`:''}${ar.length?`<h3>Remonte le fil : d'où ça vient</h3>${ar.map(f=>fi(f,1)).join('')}`:''}<div class="sq-du"><button type="button" class="sq-bt g" data-r>Lire la fiche</button><button type="button" class="sq-bt" data-s>Lieu suivant</button></div>`,{nom:e.t});
 g.e=e;g.p.querySelectorAll('.sq-fi').forEach(b=>b.onclick=()=>fil(FILS.find(f=>f.k===b.dataset.k),b.dataset.o==='1'));g.p.querySelector('[data-r]').onclick=()=>{sauve();location.hash=refHref(e.ref)};g.p.querySelector('[data-s]').onclick=suivant;
 g.et=[];if(!sansVol||true)vole(e.wx,e.wy,cl(g.cam.z,.13,.3),e.y);sauve()}
function suivant(){const y=g.e?g.e.y:g.y,e=EV.find(e=>!g.m.v[e.id]&&e.y>y-.02&&e!==g.e)||EV.find(e=>!g.m.v[e.id])||EV.find(e=>e.y>y+.001)||EV[0];const etait=!!g.e;ferme();if(etait)ouvre(e);else{const [x,y]=ecran(e.wx,e.wy);if(Math.abs(e.y-g.y)<.3&&x>20&&x<g.W-20&&y>90&&y<g.H-170)ouvre(e);else vole(e.wx,e.wy,cl(g.cam.z,.12,.26),e.y)}}
const compte=()=>{const c=$('sqN');if(c)c.textContent=Object.keys(g.m.v).length+'/'+EV.length};
const majJoue=()=>{const b=$('sqJ');if(b){b.innerHTML=ic(g.joue?'pause':'jouer');b.setAttribute('aria-label',g.joue?'Mettre le temps en pause':'Laisser défiler le temps')}};
const joue=o=>{g.joue=o;if(o){g.vol=null;g.v=null;if(g.y>2025)annee(A0)}majJoue();if(!o)sauve()};
function aide(o){const a=$('sqA');if(a&&!o)a.remove()}

/* fiche d'un territoire */
function pays(u){const y=Math.floor(g.y),L=u.ch.map((s,i)=>({a:Math.max(A0,s.y||A0),b:u.ch[i+1]?u.ch[i+1].y:2027,s})).filter(q=>q.b>A0);
 panneau(`<p class="sq-da" style="color:#ffd98a">En ${y}</p><h2 style="padding-right:46px">${typo(nomU(u))}</h2><p>${typo(statut(u,y))}</p><div class="sq-fr">${L.map(q=>`<i style="width:${(q.b-q.a)/212*100}%;background:${coul(cle(u,q.s.c))}"></i>`).join('')}<em style="left:${(g.y-A0)/212*100}%"></em></div><ul class="sq-li">${L.map(q=>`<li><b>${q.a===A0?'1815':q.a}</b><i style="background:${coul(cle(u,q.s.c))}"></i><span>${typo(statut(u,q.a))}</span></li>`).join('')}</ul>${UEA[u.a3]?`<p style="margin-top:12px">${typo(/^DE_[PE]$/.test(u.id)?'Entre dans l\'Europe communautaire en 1990, avec la réunification.':u.a3==='GRL'?'Entré dans la CEE avec le Danemark en 1973, il en sort en 1985.':(UEA[u.a3]===1951?'Pays fondateur : CECA en 1951, CEE en 1957.':'Entre dans l\'Europe unie en '+UEA[u.a3]+'.')+(u.a3==='GBR'?' La quitte en 2020.':''))}</p>`:''}<p style="font-size:14px;color:#b9cbd9;margin-top:12px">Les frontières anciennes sont simplifiées.</p>`,{nom:nomU(u)});g.sel=u}

/* carnet */
function carnet(){const n=Object.keys(g.m.v).length,nf=Object.keys(g.m.f).length;panneau(`<h2 style="margin-top:18px">Ton carnet</h2><p style="margin:0">${n} lieux éclairés sur ${EV.length}, ${nf} ${nf>1?'fils tirés':'fil tiré'} sur ${FILS.length}. Touche une case pour y aller.</p><div class="sq-ba"><i style="width:${n/EV.length*100}%"></i></div>${Object.entries(TH).map(([k,[t,c]])=>{const L=EV.filter(e=>e.th===k);return `<h3 style="color:${c}">${t}, ${L.filter(e=>g.m.v[e.id]).length}/${L.length}</h3><div class="sq-ca" style="--c:${c}">${L.map(e=>g.m.v[e.id]?`<button type="button" data-e="${e.id}"><b>${typo(e.t)}</b><small>${Math.floor(e.y)}</small></button>`:`<button type="button" class="n" data-e="${e.id}"><b>Dans le brouillard</b><small>${Math.floor(e.y)}</small></button>`).join('')}</div>`}).join('')}`,{nom:'Carnet'});
 g.p.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const e=EI[b.dataset.e];ferme();if(g.m.v[e.id])ouvre(e);else vole(e.wx,e.wy,.2,e.y)})}
function menuVies(){panneau(`<h2 style="margin-top:18px">Suivre une vie</h2><p>Des personnages inventés, dans une histoire vraie. La carte et les années tournent avec eux.</p>${VIES.map(v=>{const p=g.m.p[v.id]||0;return `<button type="button" class="sq-vi" data-v="${v.id}">${perso(v.look,30)}<span><b>${v.nom}</b><small>${typo(v.sous)}</small><small>${p>=v.p.length?'Vie parcourue':p?`Étape ${p} sur ${v.p.length}`:`${v.p[0].y}, ${v.p.length} étapes`}</small></span></button>`}).join('')}`,{nom:'Suivre une vie'});g.p.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>vie(VIES.find(v=>v.id===b.dataset.v)))}
function calques(){panneau(`<h2 style="margin-top:18px">Changer de regard</h2>${[['etats','Qui possède quoi, année après année. Les hachures montrent une occupation militaire.'],['blocs','Le monde coupé en deux, de 1947 à 1991.'],['ue','Des Six de 1951 aux 27, vague après vague.']].map(([k,t])=>`<button type="button" class="sq-fi${g.l===k?'':' vu'}" data-l="${k}"><i class="sq-pe2"></i><span><b>${LENT[k][0]}</b><small>${typo(t)}</small></span></button>`).join('')}`,{nom:'Calques'});
 g.p.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{g.l=b.dataset.l;g.sale=true;g.fl=[];g.et=[];ferme();lire();const [x,y]=pt(15,50);if(g.l==='blocs'&&(g.y<1947||g.y>=1992))vole(...pt(30,48),zMin()*2,1949);if(g.l==='ue'&&g.y<1951)vole(x,y,g.W/3200,1951)})}

/* ---------- tirer un fil ---------- */
function ouvreFil(o){$('sqPh').hidden=!o;$('sqFB').hidden=!o;g.r.classList.toggle('o',o||g.p.classList.contains('v'))}
function fil(f,rev){const a=rev?f.b:f.a,b=rev?f.a:f.b;ferme();g.fil={f,a,b,s:0,y0:a.y,y1:b.y};ouvreFil(true);lire();$('sqF').textContent=Math.floor(a.y);
 $('sqPh').innerHTML=typo(f.t).split(' ').map(m=>`<span>${m}</span>`).join(' ')+`<small>${rev?'Remonte jusqu\'à la cause : f':'F'}ais glisser la perle avec ton doigt.</small>`;
 const l=libre(),dx=Math.abs(a.wx-b.wx),dy=Math.abs(a.wy-b.wy),z=Math.min(l.w*.62/Math.max(dx,1),l.h*.5/Math.max(dy,1),.24);
 vole((a.wx+b.wx)/2,(a.wy+b.wy)/2,Math.max(z,zMin()),a.y,0,()=>{if(!g||!g.fil||g.fil.f!==f)return;const p=ecran(a.wx,a.wy),q=ecran(b.wx,b.wy),d=Math.hypot(q[0]-p[0],q[1]-p[1]);let B;
  if(d<130){const u=l.cy,R=Math.min(150,l.w*.36);const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];p[0]=m[0]-24;q[0]=m[0]+24;p[1]=q[1]=m[1]+14;B=[p,[p[0]-R*1.5,p[1]-R*1.7],[q[0]+R*1.5,q[1]-R*1.7],q]}
  else{const h=cl(d*.3,40,130),nx=(q[1]-p[1])/d,ny=-(q[0]-p[0])/d,s=ny>0?-1:1;B=[p,[lerp(p[0],q[0],.25)+nx*h*s,lerp(p[1],q[1],.25)+ny*h*s],[lerp(p[0],q[0],.75)+nx*h*s,lerp(p[1],q[1],.75)+ny*h*s],q]}
  for(const r of B){r[0]=cl(r[0],-60,g.W+60)}g.fil.B=B})}
const bez=(B,s)=>{const u=1-s,k=[u*u*u,3*u*u*s,3*u*s*s,s*s*s];return [0,1].map(i=>k.reduce((t,c,j)=>t+c*B[j][i],0))};
function avance(){const F=g.fil;annee(lerp(F.y0,F.y1,F.s));const m=$('sqPh').querySelectorAll('span');m.forEach((e,i)=>e.classList.toggle('v',F.s>=(i+.5)/m.length*.94));if(F.s>=.985){const p=F.B[3],b=F.b;g.m.f[F.f.k]=1;m.forEach(e=>e.classList.add('v'));gerbe(p[0],p[1],TH[b.th][1]);F.auto=false;F.fini=true;const h=F;h.B=null;h.fin=[...p];setTimeout(()=>{if(vivant()&&g.fil===h)ouvre(b)},calme?400:1100)}}
function dessFil(x){const F=g.fil,B=F.B,t=g.t;if(!B)return;const tr=(a,b,c,w)=>{x.beginPath();for(let i=0;i<=40;i++){const p=bez(B,lerp(a,b,i/40));i?x.lineTo(...p):x.moveTo(...p)}x.strokeStyle=c;x.lineWidth=w;x.stroke()};
 x.setLineDash([2,9]);tr(F.s,1,'rgba(255,240,205,.75)',3);x.setLineDash([]);tr(0,F.s,'rgba(255,180,80,.3)',13);tr(0,F.s,'#ffd98a',4);
 const e=B[3],co=TH[F.b.th][1],pu=(t/1300)%1;x.strokeStyle=co;x.lineWidth=2.5;x.globalAlpha=1-pu;x.beginPath();x.arc(e[0],e[1],10+pu*24,0,7);x.stroke();x.globalAlpha=1;x.fillStyle='#fffdf4';x.beginPath();x.arc(e[0],e[1],8,0,7);x.fill();x.stroke();
 x.font='700 15px Inter,system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const eti=(p,s,dy)=>{const w=x.measureText(s).width/2,ax=cl(p[0],w+8,g.W-w-8);x.lineWidth=4;x.strokeStyle='#0a1a28';x.strokeText(s,ax,p[1]+dy);x.fillStyle='#fff';x.fillText(s,ax,p[1]+dy)};const pr=Math.abs(B[0][1]-e[1])<30&&Math.abs(B[0][0]-e[0])<190;eti(B[0],F.a.t,30);eti(e,F.b.t,pr?52:30);
 const p=bez(B,F.s),r=15+(F.pris?4:Math.sin(t/240)*1.6),h=x.createRadialGradient(p[0],p[1],3,p[0],p[1],46);h.addColorStop(0,'rgba(255,214,120,.95)');h.addColorStop(1,'rgba(255,190,80,0)');x.fillStyle=h;x.beginPath();x.arc(p[0],p[1],46,0,7);x.fill();const q=x.createRadialGradient(p[0]-5,p[1]-5,1,p[0],p[1],r);q.addColorStop(0,'#fff');q.addColorStop(.5,'#ffd98a');q.addColorStop(1,'#e0862a');x.fillStyle=q;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();
 if(F.pris&&Math.random()<.5)g.pa.push({x:p[0],y:p[1],dx:Math.random()*2-1,dy:Math.random()*-1.5,v:.6,r:2,c:'#ffd98a'})}
function tire(mx,my){const F=g.fil;let best=F.s,bd=1e9;for(let s=Math.max(0,F.s-.16);s<=Math.min(1,F.s+.16)+1e-6;s+=.01){const p=bez(F.B,Math.min(1,s)),d=Math.hypot(p[0]-mx,p[1]-my);if(d<bd){bd=d;best=Math.min(1,s)}}F.s=best;avance()}

/* ---------- suivre une vie ---------- */
function vie(v,i){if(!v)return;ferme();g.joue=false;majJoue();g.et=[];const p=g.m.p[v.id]||0;if(i==null)i=p>=v.p.length?0:Math.max(0,p-1);let d=$('sqV');if(!d){d=document.createElement('div');d.id='sqV';d.className='sq-pi';g.r.insertBefore(d,g.p)}
 g.vie={v,i,pos:[v.p[i].wx,v.p[i].wy]};etape(i,true)}
function finVie(){const d=$('sqV');if(d)d.remove();g.vie=null}
function etape(i,saut){const V=g.vie,v=V.v,e=v.p[i],a=[...V.pos],d=$('sqV');V.i=i;d.innerHTML=perso(v.look,e.age);const pl=Math.floor(e.y);const deja=g.m.p[v.id]||0;
 if(i+1>deja){g.m.p[v.id]=i+1;if(i+1===v.p.length)act('siecle')}
 panneau(`<div class="sq-av">${perso(v.look,e.age)}<div><span>${typo(v.sous)}</span><strong>${pl}</strong><span>${v.nom}, ${e.age===0?'nouveau-né'+(v.look.robe?'e':''):v.id==='stanislas'&&e.age>80?'aurait eu '+e.age+' ans':e.age+' an'+(e.age>1?'s':'')}</span></div></div><div class="sq-et">${v.p.map((_,j)=>`<i class="${j<=i?'v':''}"></i>`).join('')}</div><p>${typo(e.t)}</p>${i===v.p.length-1?`<div class="sq-pq"><b>${v.nom}, en bref</b>${v.p.map(s=>Math.floor(s.y)).join(' · ')}<br>Personnage inventé, événements réels.</div>`:''}<div class="sq-du">${i?'<button type="button" class="sq-bt g" data-p>Avant</button>':''}${i<v.p.length-1?'<button type="button" class="sq-bt" data-n>La suite</button>':'<button type="button" class="sq-bt" data-f>Lire la fiche</button>'}</div>${i===v.p.length-1?'<button type="button" class="sq-bt g" data-a>Choisir une autre vie</button>':''}`,{nom:v.nom,quit:finVie});
 const q=s=>g.p.querySelector(s);if(q('[data-n]'))q('[data-n]').onclick=()=>etape(i+1);if(q('[data-p]'))q('[data-p]').onclick=()=>etape(i-1);if(q('[data-f]'))q('[data-f]').onclick=()=>{sauve();location.hash=refHref('b'+v.ref)};if(q('[data-a]'))q('[data-a]').onclick=()=>{finVie();menuVies()};
 const loin=Math.hypot(e.wx-a[0],e.wy-a[1])>8;if(loin)d.classList.add('m');vole(e.wx,e.wy,.24,e.y+(e.y%1?0:.5),saut?0:cl(900+Math.abs(e.y-g.y)*45,1100,2600),()=>{d.classList.remove('m');sauve()});const pas=g.vol.pas;g.vol.pas=t=>{const s=ease(t);V.pos=[lerp(a[0],e.wx,s),lerp(a[1],e.wy,s)-Math.sin(Math.PI*s)*(loin?14/g.cam.z:0)];pas(t)}}
function dessVie(x){const V=g.vie,P=V.v.p;x.setLineDash([3,7]);x.strokeStyle='#ffd98a';x.lineWidth=3;x.beginPath();for(let i=0;i<=V.i;i++){const p=i===V.i?ecran(...V.pos):ecran(P[i].wx,P[i].wy);i?x.lineTo(...p):x.moveTo(...p)}x.stroke();x.setLineDash([]);for(let i=0;i<V.i;i++){const p=ecran(P[i].wx,P[i].wy);x.fillStyle='#ffd98a';x.beginPath();x.arc(p[0],p[1],5,0,7);x.fill()}const p=ecran(...V.pos),d=$('sqV');if(d)d.style.transform=`translate(${p[0]}px,${p[1]}px)`}

/* ---------- gestes ---------- */
function gestes(){const c=g.c,D=g.doigts;let dep=null,der=null,pince=null;const pos=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 c.addEventListener('pointerdown',e=>{try{c.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);if(g.fil){if(!g.fil.B)return;const b=bez(g.fil.B,g.fil.s);if(Math.hypot(b[0]-p[0],b[1]-p[1])<58){g.fil.pris=true;g.fil.auto=false;D.set(e.pointerId,p);dep=[...p,performance.now()]}return}
  aide(false);D.set(e.pointerId,p);g.v=null;if(g.vol&&!g.vie&&!g.e)g.vol=null;if(D.size===1){dep=[...p,performance.now()];der=[...p,performance.now(),0,0]}else{dep=null;const [a,b]=[...D.values()];pince={d:Math.hypot(a[0]-b[0],a[1]-b[1]),z:g.cam.z}}});
 c.addEventListener('pointermove',e=>{if(!D.has(e.pointerId))return;const p=pos(e),a=D.get(e.pointerId);if(g.fil){D.set(e.pointerId,p);if(g.fil.pris&&g.fil.B)tire(...p);return}
  if(g.vol)return;if(D.size===1){if(dep&&Math.hypot(p[0]-dep[0],p[1]-dep[1])<7)return;dep=null;g.cam.x-=(p[0]-a[0])/g.cam.z;g.cam.y-=(p[1]-a[1])/g.cam.z;const t=performance.now(),dt=Math.max(1,t-der[2]);der=[p[0],p[1],t,lerp(der[3],(p[0]-a[0])/dt,.4),lerp(der[4],(p[1]-a[1])/dt,.4)];D.set(e.pointerId,p)}
  else if(pince){const av=[...D.values()],m0=[(av[0][0]+av[1][0])/2,(av[0][1]+av[1][1])/2];D.set(e.pointerId,p);const [q,r]=[...D.values()],m=[(q[0]+r[0])/2,(q[1]+r[1])/2];zoome(pince.z*Math.hypot(q[0]-r[0],q[1]-r[1])/Math.max(20,pince.d)/g.cam.z,...m);g.cam.x-=(m[0]-m0[0])/g.cam.z;g.cam.y-=(m[1]-m0[1])/g.cam.z}borne()});
 const fin=e=>{if(!D.has(e.pointerId))return;const p=pos(e);D.delete(e.pointerId);if(g.fil){const F=g.fil;F.pris=false;if(dep&&F.B&&!F.fini&&performance.now()-dep[2]<260&&Math.hypot(p[0]-dep[0],p[1]-dep[1])<8)F.auto=true;dep=null;return}
  if(D.size===1){const q=[...D.values()][0];der=[...q,performance.now(),0,0];pince=null;dep=null;return}if(e.type==='pointercancel'){dep=null;return}
  if(dep){dep=null;touche(...p)}else if(der&&performance.now()-der[2]<70&&Math.hypot(der[3],der[4])>.08&&!calme)g.v={dx:der[3],dy:der[4]};else sauve()};
 c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
 c.addEventListener('wheel',e=>{e.preventDefault();if(g.fil||g.vol)return;aide(false);zoome(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),...pos(e));borne()},{passive:false});
 /* molette */
 const d=$('sqD');let m=null;d.addEventListener('pointerdown',e=>{try{d.setPointerCapture(e.pointerId)}catch(_){}aide(false);joue(false);g.vol=null;g.v=null;m={x:e.clientX,x0:e.clientX,t:performance.now(),v:0};g.doigts.set('d',[0,0])});
 d.addEventListener('pointermove',e=>{if(!m)return;const dx=e.clientX-m.x,t=performance.now(),dt=Math.max(1,t-m.t);annee(g.y-dx/PPA);m.v=lerp(m.v,-dx/PPA/dt,.45);m.x=e.clientX;m.t=t});
 const f=e=>{if(!m)return;g.doigts.delete('d');const r=d.getBoundingClientRect();if(Math.abs(e.clientX-m.x0)<5&&e.type==='pointerup'){const y=cl(g.y+(e.clientX-r.left-r.width/2)/PPA,A0,A1),y0=g.y;g.vol={t0:performance.now(),ms:500,pas:t=>annee(lerp(y0,y,ease(t))),fin:sauve}}else if(performance.now()-m.t<80&&Math.abs(m.v)>.002&&!calme)g.v={y:cl(m.v,-.06,.06)};else sauve();m=null};d.addEventListener('pointerup',f);d.addEventListener('pointercancel',f);
 d.addEventListener('wheel',e=>{e.preventDefault();g.vol=null;joue(false);annee(g.y+(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*.02)},{passive:false});
 d.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(k){e.preventDefault();joue(false);g.vol=null;annee(Math.floor(g.y)+k+.5)}})}
function zoome(k,mx,my){const c=g.cam,z=cl(c.z*k,zMin(),.95),wx=(mx-g.W/2)/c.z+c.x,wy=(my-g.H/2)/c.z+c.y;c.z=z;c.x=wx-(mx-g.W/2)/z;c.y=wy-(my-g.H/2)/z}
function touche(px,py){if(g.vol&&!g.e)return;if(g.vie)return;let b=null,bd=34;for(const l of g.L||[]){if(l.no)continue;let d=Math.hypot(l.x-px,l.y-py);if(l.lab&&px>l.lab[0]&&px<l.lab[2]&&py>l.lab[1]&&py<l.lab[3])d=Math.min(d,12);if(d<bd){bd=d;b=l}}
 if(b){if(b.bord&&!g.m.v[b.e.id])vole(b.e.wx,b.e.wy,cl(g.cam.z,.12,.3),b.e.y);else ouvre(b.e);return}
 if(g.e||g.sel){const wide=g.W>=860;ferme();lire();if(!wide)return}
 const wx=(px-g.W/2)/g.cam.z+g.cam.x,wy=(py-g.H/2)/g.cam.z+g.cam.y;g.x.setTransform(1,0,0,1,0,0);for(const u of U)if(wx>=u.b[0]&&wx<=u.b[2]&&wy>=u.b[1]&&wy<=u.b[3]&&g.x.isPointInPath(u.p,wx,wy,'evenodd')){pays(u);return}}

function taille(){if(!vivant())return;const w=g.r.clientWidth,h=g.r.clientHeight;if(!w||w===g.W&&h===g.H)return;g.W=w;g.H=h;g.k=dpr();for(const [c,m] of [[g.c,1],[g.b.c,1.3]]){c.width=Math.round(w*m*g.k);c.height=Math.round(h*m*g.k)}g.b.ok=false;borne();lire();if(g.fil&&g.fil.B)fil(g.fil.f,g.fil.b===g.fil.f.a)}

function lance(idv){prepare();document.title='Deux siècles sous tes doigts · Méridiens';if(vivant()){if(idv)vie(VIES.find(v=>v.id===idv));return}const m=lit(),neuf=m.y==null;
 view().innerHTML=`<div class="sq" id="sq"><canvas id="sqC" aria-label="Carte du monde"></canvas><div class="sq-h"><button type="button" class="sq-r" id="sqX" aria-label="Quitter">‹</button><span class="sq-g"></span><button type="button" class="sq-r" id="sqSo"></button><button type="button" class="sq-r" id="sqBv" aria-label="Suivre une vie">${ic('vies')}<span class="t">Vies</span></button><button type="button" class="sq-r" id="sqBc" aria-label="Changer de regard">${ic('cal')}<span class="t">Regards</span></button><button type="button" class="sq-r" id="sqBa" aria-label="Ouvrir le carnet">${ic('car')}<span id="sqN"></span></button></div><div class="sq-l" id="sqL" hidden></div><div class="sq-ph" id="sqPh" hidden></div>
 <div class="sq-b"><div class="sq-a"><button type="button" class="sq-r" id="sqJ"></button><div><span class="sq-y" id="sqY">1815</span><span class="sq-pe" id="sqP">${per(1815)}</span></div><button type="button" class="sq-r" id="sqS" aria-label="Aller au prochain lieu à découvrir">${ic('suiv')}</button></div><canvas id="sqD" tabindex="0" role="slider" aria-label="Année" aria-valuemin="1815" aria-valuemax="2026" aria-valuenow="1815"></canvas></div>
 <div class="sq-fb" id="sqFB" hidden><button type="button" class="sq-r" id="sqFx">Laisser le fil</button><span class="sq-y" id="sqF"></span><button type="button" class="sq-r" id="sqFa">Le suivre seul</button></div>
 <section class="sq-p" id="sqPa" role="dialog"></section>
 ${neuf&&!idv?`<div class="sq-ai" id="sqA"><h2>Deux siècles sous tes doigts</h2><ul><li><svg viewBox="0 0 34 34"><path d="M3 20h28M8 14v12M14 17v6M20 17v6M26 14v12" stroke="#ffd98a" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M17 4l4 6h-8z" fill="#ffd98a"/></svg>Fais glisser les années : les frontières bougent toutes seules.</li><li><svg viewBox="0 0 34 34"><circle cx="17" cy="17" r="6" fill="#fffdf4"/><circle cx="17" cy="17" r="13" fill="none" stroke="#ff9f6b" stroke-width="2.500"/></svg>Touche ce qui s'allume pour lever le brouillard, ou un pays pour voir son histoire.</li><li><svg viewBox="0 0 34 34"><path d="M4 26Q14 2 30 12" stroke="#ffd98a" stroke-width="2.500" fill="none" stroke-dasharray="2 5" stroke-linecap="round"/><circle cx="8" cy="19" r="6" fill="#ffd98a"/></svg>Tire les fils lumineux d'une cause à sa conséquence.</li></ul><button type="button" class="sq-bt" id="sqGo">C'est parti</button></div>`:''}</div>`;
 const r=$('sq'),c=$('sqC'),bc=document.createElement('canvas'),[ex,ey]=pt(12,48);
 g={r,c,x:c.getContext('2d'),p:$('sqPa'),b:{c:bc,x:bc.getContext('2d'),cam:{x:0,y:0,z:1},ok:false},f:document.createElement('canvas'),m,y:neuf?1815.3:m.y,l:'etats',cam:m.c?{x:m.c[0],y:m.c[1],z:m.c[2]}:{x:ex,y:ey,z:.03},doigts:new Map(),fl:[],et:[],pa:[],t:0,W:0,H:0};
 r.addEventListener('scroll',()=>{r.scrollTop=r.scrollLeft=0});
 taille();$('sqY').textContent=Math.floor(g.y);$('sqP').textContent=per(g.y);compte();majJoue();majSon();gestes();
 const reveil=()=>{if(vivant()&&g.m.s!==0)mu.ouvrir()};reveil();for(const e of ['pointerup','click','keydown'])r.addEventListener(e,reveil,true);
 $('sqSo').onclick=()=>{g.m.s=g.m.s===0?1:0;majSon();if(g.m.s)mu.ouvrir();g.mk=null;sauve()};
 $('sqX').onclick=()=>{sauve();location.hash='#siecle'};$('sqBv').onclick=()=>{if(!g.fil){finVie();menuVies()}};$('sqBc').onclick=()=>{if(!g.fil){finVie();calques()}};$('sqBa').onclick=()=>{if(!g.fil){finVie();carnet()}};$('sqJ').onclick=()=>{aide(false);joue(!g.joue)};$('sqS').onclick=()=>{aide(false);suivant()};
 $('sqFx').onclick=()=>{const a=g.fil.a;g.fil=null;ouvreFil(false);ouvre(a)};$('sqFa').onclick=()=>{if(g.fil&&g.fil.B)g.fil.auto=true};const go=$('sqGo');if(go)go.onclick=()=>aide(false);
 new ResizeObserver(taille).observe(r);requestAnimationFrame(t=>{if(g)g.t=t-16;boucle(t)});
 if(idv)vie(VIES.find(v=>v.id===idv));else if(neuf)vole(ex,ey,g.W/Math.max(2700,g.W*3.4),1815.3,1900)}

/* ---------- accueil ---------- */
function accueil(){prepare();document.title='Deux siècles sous tes doigts · Méridiens';const m=lit(),n=Object.keys(m.v).length;
 view().innerHTML=`<div class="jx"><p class="meta"><b>Jouer</b></p><h1>Deux siècles sous tes doigts</h1><p class="x-intro">Une carte vivante, de 1815 à aujourd'hui. Pas de question, pas de score : tu tournes les années, tu touches ce qui s'allume et tu tires les fils.</p>
 <a class="sqh" href="#siecle-carte"><canvas id="sqH"></canvas><strong id="sqHy">1815</strong><div><b>${n?'Reprendre le voyage':'Explorer la carte'}</b><span>${n?`${n} lieux éclairés sur ${EV.length}. Ta place est gardée.`:`${EV.length} événements, ${FILS.length} fils de causes et de conséquences.`}</span><em>${n?'Continuer':'Commencer'}</em></div></a>
 <h2>Suivre une vie</h2><p class="x-muted">Des personnages inventés, dans une histoire vraie.</p><div class="sqv">${VIES.map(v=>`<a href="#siecle-vie-${v.id}">${perso(v.look,30)}<span><b>${v.nom}</b><small>${typo(v.sous)}</small>${(m.p[v.id]||0)>=v.p.length?'<small>Vie parcourue</small>':''}</span></a>`).join('')}</div></div>`;
 const c=$('sqH'),k=dpr(),w=c.clientWidth,h=c.clientHeight;c.width=w*k;c.height=h*k;const x=c.getContext('2d'),[cx,cy]=pt(18,44);let y=1815;const pas=()=>{if(!document.body.contains(c)||document.hidden&&0)return;fond(x,w,h,{x:cx,y:cy,z:w/3900},y,'etats',false,k);$('sqHy').textContent=y;if(calme)return;y=y>=2026?1815:y+1;setTimeout(()=>requestAnimationFrame(pas),y===1815?1800:110)};pas()}
X.add(/^#siecle$/,'siecle',accueil);X.add(/^#siecle-carte$/,'siecle',()=>lance());X.add(/^#siecle-vie-(\w+)$/,'siecle',a=>lance(a[1]));
addEventListener('hashchange',()=>{if(!/^#siecle-/.test(location.hash)&&g){const v=view();if(v&&v.querySelector('.sq'))v.innerHTML='';g=null}});
addEventListener('pagehide',()=>{if(vivant())sauve()});
document.addEventListener('visibilitychange',()=>{if(vivant()&&g.m.s!==0)mu.dort(document.hidden)});
document.addEventListener('keydown',e=>{if(!vivant()||e.key!=='Escape')return;e.preventDefault();if(g.fil)$('sqFx').click();else if(g.p.classList.contains('v')){ferme();finVie()}else{sauve();location.hash='#siecle'}});
window.MER_SIECLE={mu,ambE,MUS,n:EV.length,f:FILS.length,get g(){return g},EV,FILS,VIES};
})();
