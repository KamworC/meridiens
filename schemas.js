/* Méridiens · schemas.js (23/12/2026) : schémas simples en SVG, dessinés à la main à partir des fiches bleues.
   Routes #schemas et #schema-<id>. Mode quiz : cache les dates ou les détails, on touche pour vérifier. */
(function(){
if(!window.EXO||!window.EXO.H)return;
const X=window.EXO,H=X.H,{esc,refLab,refTitre,act}=H;
const $=id=>document.getElementById(id);
const view=()=>$('exView');
const C={co:'#e8543a',bl:'#3b82f6',vi:'#8b5cf6',ro:'#ec4899',ve:'#16a34a',am:'#d97706',cy:'#0891b2',gr:'#64748b',ro2:'#dc2626'};
const W=420;
function wrap(s,n){const w=String(s).split(' '),L=[];let l='';for(const x of w){if((l+' '+x).trim().length>n&&l){L.push(l);l=x}else l=(l+' '+x).trim()}if(l)L.push(l);return L}
const T=(x,y,s,o={})=>`<text x="${x}" y="${y}" font-size="${o.fs||14}" ${o.b?'font-weight="700"':''} ${o.a?`text-anchor="${o.a}"`:''} fill="${o.c||'currentColor'}" ${o.op?`fill-opacity="${o.op}"`:''} ${o.it?'font-style="italic"':''}>${esc(s)}</text>`;
// élément « à cacher » en mode quiz : un cache arrondi par-dessus, qu'on touche pour révéler
function Q(x,y,s,o={}){const fs=o.fs||14,w=Math.max(28,String(s).length*fs*(o.b?.6:.55)),a=o.a||'start',x0=a==='end'?x-w:a==='middle'?x-w/2:x;
 return `<g class="qd">${T(x,y,s,o)}<rect class="qm" x="${(x0-3).toFixed(1)}" y="${y-fs+1}" width="${(w+6).toFixed(1)}" height="${fs+6}" rx="5"/></g>`}
const defs=`<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>`;
const svg=(h,body,lab)=>`<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(lab)}" xmlns="http://www.w3.org/2000/svg">${defs}${body}</svg>`;

/* --- frise verticale : phases colorées, une ligne par événement --- */
function frise(P,lab){
 let y=8,b='';const ax=100;
 for(const p of P){
  b+=`<rect x="4" y="${y}" width="${W-8}" height="30" rx="15" fill="${p.c}" fill-opacity=".16" stroke="${p.c}" stroke-width="1.5"/>`;
  b+=`<circle cx="22" cy="${y+15}" r="6" fill="${p.c}"/>`+T(36,y+20,p.t,{b:1,fs:14})+(p.d?Q(W-14,y+20,p.d,{a:'end',fs:13,b:1,c:p.c}):'');
  y+=42;const y0=y;
  for(const e of p.e){const L=wrap(e[2],33),h=Math.max(36,L.length*17+14);
   b+=Q(ax-14,y+18,e[0],{a:'end',b:1,fs:14,c:p.c});
   b+=`<circle cx="${ax}" cy="${y+13}" r="6" fill="${p.c}" stroke-width="2.5" style="stroke:var(--bg)"/>`;
   b+=`<text x="${ax+20}" y="${y+19}" font-size="17">${e[1]}</text>`;
   b+=L.map((l,i)=>T(ax+49,y+18+i*17,l,{fs:14,b:i===0&&e[3]})).join('');
   y+=h}
  b=`<line x1="${ax}" y1="${y0+4}" x2="${ax}" y2="${y-14}" stroke="${p.c}" stroke-width="3" stroke-opacity=".5"/>`+b;
  y+=6}
 return svg(y,b,lab);
}
/* --- boîtes et flèches --- */
function box(n){const L=n.s||[],h=n.h||Math.max(46,30+L.length*16);n.h=h;
 let b=`<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${h}" rx="12" fill="${n.c}" fill-opacity=".14" stroke="${n.c}" stroke-width="2"/>`;
 const tx=n.e?n.x+38:n.x+12;
 if(n.e)b+=`<text x="${n.x+10}" y="${n.y+26}" font-size="20">${n.e}</text>`;
 b+=T(tx,n.y+22,n.t,{b:1,fs:14});
 b+=L.map((l,i)=>Q(tx,n.y+40+i*16,l,{fs:12.5,op:.85})).join('');
 return b}
function arrow(x1,y1,x2,y2,l,o={}){let b=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||'currentColor'}" stroke-width="1.8" marker-end="url(#ah)" ${o.dash?'stroke-dasharray="5 4"':''} ${o.c?`style="color:${o.c}"`:''}/>`;
 if(l){const mx=o.lx!=null?o.lx:(x1+x2)/2,my=o.ly!=null?o.ly:(y1+y2)/2,w=l.length*6.6+12;b+=`<rect x="${mx-w/2}" y="${my-10}" width="${w}" height="18" rx="9" style="fill:var(--bg)" stroke="currentColor" stroke-opacity=".25"/>`+T(mx,my+3.5,l,{fs:11.5,a:'middle',b:1})}
 return b}
function curve(d,l,lx,ly,c){let b=`<path d="${d}" fill="none" stroke="${c||'currentColor'}" stroke-width="1.8" marker-end="url(#ah)" ${c?`style="color:${c}"`:''}/>`;
 if(l){const w=l.length*6.6+12;b+=`<rect x="${lx-w/2}" y="${ly-10}" width="${w}" height="18" rx="9" style="fill:var(--bg)" stroke="currentColor" stroke-opacity=".25"/>`+T(lx,ly+3.5,l,{fs:11.5,a:'middle',b:1})}return b}

/* ================= les schémas ================= */
const S=[];

S.push({id:'regimes',refs:['b13','b3','b4'],titre:'Les régimes de la France, 1789-1905',sous:'De la Révolution à la séparation des Églises et de l\'État',
 legende:'Monarchie, République et Empire alternent pendant 80 ans avant que la République ne s\'installe pour de bon après 1870.',
 retenir:['La République est proclamée trois fois : 1792, 1848, 1870.','Deux Bonaparte, deux coups d\'État : 18 brumaire 1799 et 2 décembre 1851.','La IIIe République s\'enracine par les lois : 1875 (Constitution), 1881-1882 (école), 1905 (laïcité).'],
 svg:()=>frise([
  {t:'Révolution',d:'1789-1799',c:C.co,e:[['1789','🏰','Prise de la Bastille, Déclaration des droits de l\'homme',1],['1791','👑','Monarchie constitutionnelle'],['1792','🇫🇷','Ire République (21-22 septembre)',1],['1793','⚔️','La Terreur']]},
  {t:'Napoléon Bonaparte',d:'1799-1815',c:C.am,e:[['1799','🎖️','Coup d\'État du 18 brumaire : le Consulat',1],['1804','🦅','Premier Empire, Code civil',1],['1815','🏳️','Waterloo, fin de l\'Empire']]},
  {t:'Retour des rois',d:'1815-1848',c:C.bl,e:[['1815','👑','Restauration : Louis XVIII puis Charles X'],['1830','🗽','Trois Glorieuses : monarchie de Juillet (Louis-Philippe)',1]]},
  {t:'IIe République et Second Empire',d:'1848-1870',c:C.vi,e:[['1848','🗳️','IIe République, suffrage universel masculin, abolition de l\'esclavage',1],['1851','✊','Coup d\'État de Louis-Napoléon (2 décembre)'],['1852','🦅','Second Empire (Napoléon III)',1],['1870','💥','Défaite de Sedan contre la Prusse']]},
  {t:'La République s\'enracine',d:'1870-1905',c:C.ve,e:[['1870','🇫🇷','IIIe République (4 septembre)',1],['1875','📜','Lois constitutionnelles'],['1881','🏫','Lois Ferry : école gratuite, puis laïque et obligatoire (1882)'],['1905','⛪','Loi de séparation des Églises et de l\'État',1]]}
 ],'Frise des régimes politiques français de 1789 à 1905')});

S.push({id:'europe',refs:['b1','b2'],titre:'L\'Europe, de 6 à 27 pays',sous:'Les élargissements et les grands traités',
 legende:'Chaque marche est un élargissement. En dessous, les traités qui ont approfondi l\'Union.',
 retenir:['6 fondateurs en 1957 (traités de Rome), 28 en 2013, 27 depuis le Brexit (2020).','Le grand élargissement de 2004 : 10 pays, surtout d\'Europe centrale et orientale.','Maastricht (1992) crée l\'Union européenne et prépare l\'euro (1999, pièces en 2002).'],
 svg:()=>{const D=[['1957',6,'Fondateurs'],['1973',9,'R.-Uni, Irlande, Danemark'],['1981',10,'Grèce'],['1986',12,'Espagne, Portugal'],['1995',15,'Autriche, Finlande, Suède'],['2004',25,'10 pays, surtout à l\'Est'],['2007',27,'Bulgarie, Roumanie'],['2013',28,'Croatie'],['2020',27,'Brexit']];
  const bw=40,gap=6,x0=12,base=220,k=6.6;let b='';
  D.forEach((d,i)=>{const x=x0+i*(bw+gap),h=d[1]*k,c=i===8?C.ro2:i===5?C.vi:C.bl;
   b+=`<rect x="${x}" y="${base-h}" width="${bw}" height="${h}" rx="6" fill="${c}" fill-opacity="${i===0?.9:.55}"/>`;
   b+=T(x+bw/2,base-h-6,String(d[1]),{a:'middle',b:1,fs:14});
   b+=Q(x+bw/2,base+17,d[0],{a:'middle',b:1,fs:12.5})});
  b+=`<line x1="8" y1="${base}" x2="${W-8}" y2="${base}" stroke="currentColor" stroke-opacity=".4"/>`;
  b+=T(14,22,'🇪🇺 Nombre de pays membres',{b:1,fs:14});
  let y=base+44;
  D.slice(1).forEach((d,i)=>{b+=Q(52,y,d[0],{a:'end',b:1,fs:13,c:i===7?C.ro2:C.bl})+T(62,y,(i===7?'−1 · ':'+'+(d[1]-D[i][1])+' · ')+d[2],{fs:13});y+=19});
  y+=10;b+=T(14,y,'📜 Les traités qui approfondissent',{b:1,fs:14});y+=10;
  const TR=[['1951','CECA'],['1957','CEE (Rome)'],['1986','Acte unique'],['1992','Maastricht'],['2007','Lisbonne']];
  const tw=(W-24)/TR.length;TR.forEach((t,i)=>{const x=12+i*tw;b+=`<rect x="${x+2}" y="${y}" width="${tw-4}" height="48" rx="10" fill="${C.am}" fill-opacity=".16" stroke="${C.am}" stroke-width="1.5"/>`+Q(x+tw/2,y+20,t[0],{a:'middle',b:1,fs:13})+wrap(t[1],11).map((l,j)=>T(x+tw/2,y+36+j*12,l,{a:'middle',fs:11})).join('')});
  return svg(y+60,b,'Élargissements de l\'Union européenne de 6 à 27 pays')}});

S.push({id:'ue',refs:['b2'],titre:'Qui décide dans l\'Union européenne ?',sous:'Le triangle institutionnel',
 legende:'La Commission propose, le Parlement et le Conseil votent ensemble, la Cour veille au respect du droit.',
 retenir:['Commission : 27 commissaires, monopole de l\'initiative des lois.','Parlement européen (élu par les citoyens) + Conseil de l\'UE (les ministres) = codécision.','Ne pas confondre le Conseil européen (chefs d\'État, il fixe le cap) et le Conseil de l\'UE (ministres, il vote les lois).'],
 svg:()=>{const N={ce:{x:70,y:8,w:280,c:C.am,e:'🧭',t:'Conseil européen',s:['Chefs d\'État et de gouvernement','fixe les grandes orientations']},
  com:{x:120,y:118,w:180,c:C.bl,e:'💡',t:'Commission',s:['27 commissaires','propose les lois']},
  pe:{x:6,y:250,w:190,c:C.vi,e:'🗳️',t:'Parlement européen',s:['720 députés élus','vote les lois et le budget']},
  cue:{x:224,y:250,w:190,c:C.co,e:'🏛️',t:'Conseil de l\'UE',s:['Les ministres des 27','vote les lois']},
  cj:{x:20,y:400,w:180,c:C.gr,e:'⚖️',t:'Cour de justice',s:['Luxembourg','fait respecter le droit']},
  bce:{x:220,y:400,w:180,c:C.ve,e:'💶',t:'BCE',s:['Francfort','gère l\'euro']}};
  let b=Object.values(N).map(box).join('');
  b+=arrow(210,N.ce.y+N.ce.h,210,116,'impulse');
  b+=arrow(160,118+N.com.h,100,248,'propose');b+=arrow(260,118+N.com.h,320,248,'propose');
  b+=`<line x1="198" y1="285" x2="222" y2="285" stroke="currentColor" stroke-width="2"/>`+T(210,330,'codécision',{a:'middle',b:1,fs:12.5,c:C.vi});
  b+=`<path d="M100 ${250+N.pe.h} Q210 ${330+30} 320 ${250+N.cue.h}" fill="none" stroke="${C.vi}" stroke-width="2" stroke-dasharray="4 4"/>`;
  b+=T(210,385,'⬇ la loi s\'applique dans les 27 pays',{a:'middle',fs:12.5,op:.8});
  return svg(400+N.cj.h+10,b,'Les institutions de l\'Union européenne et leur rôle')}});

S.push({id:'vrep',refs:['b9'],titre:'Les pouvoirs sous la Ve République',sous:'Constitution du 4 octobre 1958',
 legende:'Un exécutif fort : le président est élu par le peuple depuis 1962 et peut dissoudre l\'Assemblée, qui peut renverser le gouvernement.',
 retenir:['Président élu au suffrage universel direct depuis le référendum de 1962 ; quinquennat depuis 2000 (appliqué en 2002).','L\'Assemblée peut renverser le gouvernement (motion de censure, art. 49) ; le président peut dissoudre l\'Assemblée (art. 12).','Article 16 : pouvoirs exceptionnels en cas de crise grave ; le Conseil constitutionnel contrôle les lois.'],
 svg:()=>{const N={pe:{x:110,y:8,w:200,c:C.ve,e:'👥',t:'Le peuple',s:['vote, et peut être consulté','par référendum (art. 11)']},
  pr:{x:6,y:130,w:196,c:C.co,e:'🇫🇷',t:'Président',s:['élu pour 5 ans','art. 16 : pleins pouvoirs']},
  an:{x:218,y:130,w:196,c:C.vi,e:'🏛️',t:'Parlement',s:['Assemblée (élue) + Sénat','vote la loi']},
  cc:{x:6,y:300,w:196,c:C.gr,e:'⚖️',t:'Conseil constit.',s:['9 membres, vérifie que','les lois respectent','la Constitution']},
  gv:{x:218,y:300,w:196,c:C.bl,e:'🧑‍💼',t:'Gouvernement',s:['Premier ministre','et ministres : conduit','la politique (art. 20)']}};
  let b=Object.values(N).map(box).join('');
  b+=arrow(160,8+N.pe.h,110,128,'élit (depuis 1962)',{lx:112,ly:104});
  b+=arrow(260,8+N.pe.h,310,128,'élit les députés',{lx:318,ly:104});
  b+=arrow(204,152,216,152,'');b+=T(210,128+N.pr.h+18,'dissout (art. 12)',{a:'middle',fs:11.5,b:1,c:C.co});
  b+=arrow(130,130+N.pr.h,250,298,'nomme le PM',{lx:170,ly:250});
  b+=arrow(360,130+N.an.h,360,298,'censure (art. 49)',{lx:360,ly:252,c:C.vi});
  return svg(300+Math.max(N.gv.h,N.cc.h)+10,b,'Les pouvoirs sous la Cinquième République')}});

S.push({id:'gfroide',refs:['b5'],titre:'La guerre froide en 4 temps',sous:'1947-1991 : deux blocs, jamais d\'affrontement direct',
 legende:'Les tensions montent et descendent, mais la dissuasion nucléaire empêche la guerre directe entre États-Unis et URSS.',
 retenir:['Début : doctrine Truman et plan Marshall (1947) ; fin : disparition de l\'URSS (25 décembre 1991).','Les crises les plus graves : Berlin (1948, 1961) et Cuba (octobre 1962).','Détente après 1962 (téléphone rouge 1963, SALT I 1972), puis « guerre fraîche » avec l\'Afghanistan (1979).'],
 svg:()=>frise([
  {t:'Naissance des blocs',d:'1947-1953',c:C.co,e:[['1947','🇺🇸','Doctrine Truman et plan Marshall',1],['1948','🧱','Blocus de Berlin (1948-1949)'],['1949','🛡️','OTAN ; bombe atomique soviétique'],['1950','💥','Guerre de Corée (1950-1953)']]},
  {t:'Coexistence et grandes crises',d:'1953-1962',c:C.am,e:[['1955','🤝','Pacte de Varsovie'],['1961','🧱','Mur de Berlin (13 août)',1],['1962','🚀','Crise des missiles de Cuba (octobre)',1]]},
  {t:'Détente',d:'1963-1979',c:C.bl,e:[['1963','☎️','Téléphone rouge Washington-Moscou'],['1972','✍️','Accords SALT I sur les armes nucléaires'],['1975','🕊️','Conférence d\'Helsinki']]},
  {t:'Guerre fraîche et fin',d:'1979-1991',c:C.vi,e:[['1979','🪖','L\'URSS envahit l\'Afghanistan'],['1985','🔓','Gorbatchev au pouvoir'],['1989','🎉','Chute du mur de Berlin (9 novembre)',1],['1991','🏳️','Fin de l\'URSS (25 décembre)',1]]}
 ],'Frise de la guerre froide en quatre phases')});

S.push({id:'gm1',refs:['b12'],titre:'La Première Guerre mondiale',sous:'1914-1918 : la première guerre totale',
 legende:'Une guerre de mouvement qui s\'enlise dans les tranchées, puis le tournant de 1917.',
 retenir:['Attentat de Sarajevo (28 juin 1914), armistice le 11 novembre 1918.','Verdun (1916) : symbole de la guerre de position, environ 300 000 morts.','1917 : les États-Unis entrent en guerre, la Russie en sort.'],
 svg:()=>frise([
  {t:'Guerre de mouvement',d:'1914',c:C.co,e:[['1914','🔫','Attentat de Sarajevo (28 juin)',1],['1914','🚩','Bataille de la Marne (septembre) : Paris sauvé']]},
  {t:'Guerre de position',d:'1915-1917',c:C.am,e:[['1915','🪖','Tranchées de la mer du Nord à la Suisse'],['1916','💣','Verdun et la Somme',1]]},
  {t:'Le tournant',d:'1917',c:C.bl,e:[['1917','🇺🇸','Les États-Unis entrent en guerre (avril)',1],['1917','☭','Révolutions russes ; paix de Brest-Litovsk (1918)']]},
  {t:'Victoire et paix',d:'1918-1919',c:C.ve,e:[['1918','🕊️','Armistice du 11 novembre',1],['1919','📜','Traité de Versailles (28 juin)']]}
 ],'Frise de la Première Guerre mondiale')});

S.push({id:'crise29',refs:['b14'],titre:'La crise de 1929 : la spirale',sous:'Comment un krach boursier devient une crise mondiale',
 legende:'Le krach coupe le crédit ; la baisse de la production et de la consommation s\'entretiennent l\'une l\'autre, puis la crise traverse l\'Atlantique.',
 retenir:['Jeudi noir à Wall Street : 24 octobre 1929.','Cercle vicieux : faillites → chômage → moins de consommation → moins de production.','Réponses : protectionnisme, New Deal de Roosevelt (1933) ; en Allemagne, la crise aide Hitler à arriver au pouvoir (1933).'],
 svg:()=>{const N={k:{x:90,y:6,w:240,c:C.ro2,e:'📉',t:'Krach de Wall Street',s:['Jeudi noir, 24 octobre 1929']},
  ba:{x:110,y:96,w:200,c:C.co,e:'🏦',t:'Faillites des banques',s:['le crédit s\'arrête']},
  pr:{x:250,y:200,w:164,c:C.am,e:'🏭',t:'Production ↓',s:['usines fermées']},
  ch:{x:128,y:300,w:164,c:C.vi,e:'🧑‍🏭',t:'Chômage ↑',s:['jusqu\'à 25 % (1933)']},
  co:{x:6,y:200,w:164,c:C.bl,e:'🛒',t:'Consommation ↓',s:['les prix baissent']},
  mo:{x:6,y:410,w:196,c:C.cy,e:'🌍',t:'Crise mondiale',s:['capitaux rapatriés,','protectionnisme (1930)']},
  re:{x:218,y:410,w:196,c:C.ve,e:'🛠️',t:'Réponses',s:['New Deal (1933)','montée des extrémismes']}};
  let b=Object.values(N).map(box).join('');
  b+=arrow(210,6+N.k.h,210,94);
  b+=arrow(270,96+N.ba.h,320,198);
  b+=curve(`M330 ${200+N.pr.h} Q330 300 294 318`,'licenciements',360,282);
  b+=curve(`M128 340 Q88 330 88 ${202+N.co.h}`,'moins de salaires',70,320);
  b+=curve('M170 226 Q210 214 248 226','commandes ↓',210,190);
  b+=T(210,262,'🔁 cercle vicieux',{a:'middle',b:1,fs:13,c:C.ro2});
  b+=arrow(180,300+N.ch.h,120,408);b+=arrow(240,300+N.ch.h,300,408);
  return svg(410+N.mo.h+8,b,'La spirale de la crise de 1929')}});

S.push({id:'urbain',refs:['b11','b19'],titre:'La ville française, du centre à la campagne',sous:'Urbanisation, périurbanisation, métropolisation',
 legende:'Autour du centre, la banlieue puis la couronne périurbaine, reliées par les trajets quotidiens domicile-travail.',
 retenir:['Environ 80 % des Français vivent en ville ; la France est urbaine depuis 1931.','Périurbanisation : maisons individuelles et voiture, d\'où l\'étalement urbain ; objectif « zéro artificialisation nette » en 2050.','Métropolisation : 22 métropoles (loi MAPTAM, 2014) ; l\'Île-de-France, 18 % des habitants et 30 % du PIB.'],
 svg:()=>{const cx=210,cy=200;let b='';
  [[190,C.ve,.12],[132,C.am,.16],[80,C.bl,.2],[36,C.co,.5]].forEach(r=>b+=`<circle cx="${cx}" cy="${cy}" r="${r[0]}" fill="${r[1]}" fill-opacity="${r[2]}" stroke="${r[1]}" stroke-width="1.5"/>`);
  b+=`<text x="${cx}" y="${cy+7}" font-size="22" text-anchor="middle">🏙️</text>`;
  b+=Q(cx,cy-46,'Centre-ville',{a:'middle',b:1,fs:13});
  b+=Q(cx,cy-92,'Banlieue',{a:'middle',b:1,fs:13})+`<text x="${cx-60}" y="${cy+60}" font-size="22">🏢</text>`;
  b+=Q(cx,cy-148,'Couronne périurbaine',{a:'middle',b:1,fs:13})+`<text x="${cx+88}" y="${cy+96}" font-size="22">🏡</text><text x="${cx-118}" y="${cy-70}" font-size="22">🏡</text>`;
  b+=Q(cx,cy+178,'Espace rural',{a:'middle',b:1,fs:13})+`<text x="${cx+150}" y="${cy-96}" font-size="22">🌾</text>`;
  b+=`<path d="M${cx+160} ${cy+40} Q${cx+90} ${cy+20} ${cx+30} ${cy+8}" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#ah)" stroke-dasharray="6 4"/>`;
  b+=`<text x="${cx+120}" y="${cy+52}" font-size="16">🚗</text>`+T(cx+150,cy+76,'trajets',{a:'middle',fs:11.5,b:1})+T(cx+150,cy+89,'domicile-travail',{a:'middle',fs:11.5,b:1});
  let y=410;b+=T(12,y,'Les mots à placer dans ta copie',{b:1,fs:14});y+=8;
  [['Urbanisation','hausse de la part des urbains',C.co],['Périurbanisation','la ville s\'étend sur la campagne',C.am],['Métropolisation','tout se concentre dans les grandes villes',C.bl]].forEach(m=>{y+=22;b+=`<circle cx="18" cy="${y-5}" r="5" fill="${m[2]}"/>`+T(30,y,m[0],{b:1,fs:13})+Q(150,y,m[1],{fs:12.5,op:.85})});
  return svg(y+14,b,'Schéma en cercles de la ville française')}});

S.push({id:'tg',refs:['b20'],titre:'Les moteurs des Trente Glorieuses',sous:'1945-1975 : croissance de 5 % par an',
 legende:'Quatre moteurs font tourner la croissance, qui change la vie des Français jusqu\'au choc pétrolier.',
 retenir:['Croissance d\'environ 5 % par an, niveau de vie multiplié par 3.','Moteurs : État planificateur (Plan, 1946), aide américaine (plan Marshall, 1947), baby-boom, ouverture européenne (CEE, 1957).','Fin : choc pétrolier de 1973, première récession en 1975 ; l\'expression vient de Fourastié (1979).'],
 svg:()=>{const M=[{x:6,y:8,w:200,c:C.bl,e:'🏛️',t:'L\'État',s:['nationalisations (1945)','Plan (1946)']},{x:214,y:8,w:200,c:C.co,e:'🇺🇸',t:'Les États-Unis',s:['plan Marshall (1947)']},
  {x:6,y:96,w:200,c:C.ro,e:'👶',t:'Le baby-boom',s:['plus de consommateurs']},{x:214,y:96,w:200,c:C.am,e:'🇪🇺',t:'L\'Europe',s:['marché commun (1957)']}];
  const G={x:90,y:210,w:240,c:C.ve,e:'📈',t:'Croissance forte',s:['environ 5 % par an','plein emploi']};
  const R=[{x:6,y:320,w:200,c:C.vi,e:'🚗',t:'Consommation',s:['de masse : voiture, télé,','hypermarché (1963)']},{x:214,y:320,w:200,c:C.cy,e:'🏙️',t:'Une France qui change',s:['exode rural, grands','ensembles, tertiaire']}];
  const F={x:90,y:430,w:240,c:C.ro2,e:'🛢️',t:'Fin : choc pétrolier',s:['1973 ; récession en 1975']};
  let b=[...M,G,...R,F].map(box).join('');
  b+=arrow(106,8+96+46,170,208);b+=arrow(314,8+96+46,250,208);
  b+=arrow(150,210+G.h,106,318);b+=arrow(270,210+G.h,314,318);
  b+=arrow(210,320+R[0].h+4,210,428,'',{dash:1});
  return svg(430+F.h+8,b,'Les moteurs et les effets des Trente Glorieuses')}});

S.push({id:'indus',refs:['b10'],titre:'L\'industrialisation de la France',sous:'XIXe siècle : une réaction en chaîne',
 legende:'Le charbon et la vapeur entraînent le rail, qui unifie le marché ; une nouvelle société naît, et avec elle la question sociale.',
 retenir:['Machine à vapeur de Watt (1769) ; la France s\'industrialise à partir de 1830, plus lentement que le Royaume-Uni.','Le rail : loi de 1842 (étoile autour de Paris), environ 40 000 km en 1914.','Question sociale : droit de grève (1864), syndicats (1884), CGT (1895).'],
 svg:()=>{const N=[{x:110,y:6,w:200,c:C.gr,e:'⛏️',t:'Charbon et vapeur',s:['machine de Watt (1769)']},
  {x:110,y:92,w:200,c:C.am,e:'🏭',t:'Grandes usines',s:['Schneider au Creusot']},
  {x:110,y:178,w:200,c:C.co,e:'🚂',t:'Chemin de fer',s:['loi de 1842','40 000 km en 1914']},
  {x:6,y:290,w:200,c:C.bl,e:'🏦',t:'Banques et magasins',s:['Crédit lyonnais (1863)','Bon Marché (1852)']},
  {x:214,y:290,w:200,c:C.vi,e:'🧑‍🏭',t:'Ouvriers',s:['exode rural','misère (Germinal)']},
  {x:214,y:400,w:200,c:C.ve,e:'✊',t:'Question sociale',s:['grève (1864), syndicats','(1884), CGT (1895)']},
  {x:6,y:400,w:200,c:C.cy,e:'⚡',t:'2e industrialisation',s:['vers 1880 : électricité,','pétrole, chimie']}];
  let b=N.map(box).join('');
  b+=arrow(210,6+46,210,90);b+=arrow(210,92+46,210,176);
  b+=arrow(160,178+N[2].h,110,288,'marché national',{lx:118,ly:262});b+=arrow(260,178+N[2].h,310,288,'');
  b+=arrow(314,290+N[4].h,314,398,'');
  return svg(400+N[5].h+8,b,'La réaction en chaîne de l\'industrialisation')}});

S.push({id:'vichy',refs:['b8','b7'],titre:'Vichy, la Résistance, la Libération',sous:'1940-1946',
 legende:'Deux France s\'opposent de 1940 à 1944 ; la Libération refonde la République.',
 retenir:['10 juillet 1940 : pleins pouvoirs à Pétain ; 18 juin 1940 : appel du général de Gaulle.','Vichy collabore : statut des Juifs (octobre 1940), rafle du Vél d\'Hiv (16-17 juillet 1942).','Libération : CNR (1943), droit de vote des femmes (1944), Sécurité sociale (1945).'],
 svg:()=>frise([
  {t:'Défaite et deux France',d:'1940',c:C.gr,e:[['1940','📻','Appel du 18 juin (de Gaulle, Londres)',1],['1940','🏛️','10 juillet : pleins pouvoirs à Pétain, régime de Vichy',1],['1940','🤝','Montoire : collaboration ; statut des Juifs']]},
  {t:'Occupation et persécutions',d:'1941-1943',c:C.ro2,e:[['1942','🚋','Rafle du Vél d\'Hiv (16-17 juillet)',1],['1942','🪖','Occupation de la zone sud (novembre)'],['1943','✊','Conseil national de la Résistance (Jean Moulin)',1]]},
  {t:'Libération et refondation',d:'1944-1946',c:C.ve,e:[['1944','🚤','Débarquement en Normandie (6 juin)',1],['1944','🗳️','Droit de vote des femmes (21 avril)'],['1944','🇫🇷','Libération de Paris (25 août)'],['1945','🩺','Sécurité sociale'],['1946','📜','IVe République']]}
 ],'Frise de Vichy, la Résistance et la Libération')});

S.push({id:'decolo',refs:['b15'],titre:'La décolonisation',sous:'1945-1975 : la fin des empires',
 legende:'L\'Asie d\'abord, puis l\'Afrique ; certaines indépendances sont négociées, d\'autres arrachées par la guerre.',
 retenir:['L\'Inde, indépendante en 1947, ouvre la voie ; Bandung (1955) fait naître le tiers-monde.','Deux guerres pour la France : Indochine (1946-1954, Diên Biên Phu) et Algérie (1954-1962, accords d\'Évian).','1960 : « année de l\'Afrique », 17 pays indépendants.'],
 svg:()=>frise([
  {t:'L\'Asie se libère',d:'1945-1954',c:C.am,e:[['1945','💥','Massacres de Sétif en Algérie (8 mai)'],['1946','🪖','Début de la guerre d\'Indochine'],['1947','🇮🇳','Indépendance de l\'Inde (15 août)',1],['1954','🏳️','Diên Biên Phu, accords de Genève',1]]},
  {t:'Le tiers-monde s\'affirme',d:'1955-1956',c:C.vi,e:[['1955','🤝','Conférence de Bandung',1],['1956','🇲🇦','Indépendance du Maroc et de la Tunisie']]},
  {t:'L\'Afrique',d:'1954-1975',c:C.ve,e:[['1954','🔥','Toussaint rouge : guerre d\'Algérie (1er novembre)'],['1960','🌍','« Année de l\'Afrique » : 17 pays indépendants',1],['1962','✍️','Accords d\'Évian, indépendance de l\'Algérie',1],['1975','🇵🇹','Fin de l\'empire portugais']]}
 ],'Frise de la décolonisation')});

window.SCHEMAS=S;

/* ================= pages ================= */
const css=`
.sch{margin:8px 0 0}.sch figure{margin:0}
.sch svg{display:block;width:100%;max-width:620px;height:auto;margin:0 auto;color:var(--ink);font-family:Inter,system-ui,sans-serif}
.sch figcaption{max-width:620px;margin:12px auto 0;color:var(--muted);font-size:14.5px;line-height:1.5}
.qd .qm{fill:var(--c3,#8b5cf6);opacity:0;pointer-events:none;transition:opacity .15s}
.sch.quiz .qd{cursor:pointer}.sch.quiz .qd text{opacity:0}.sch.quiz .qd .qm{opacity:.9;pointer-events:auto}
.sch.quiz .qd.v text{opacity:1}.sch.quiz .qd.v .qm{opacity:0}
.sch-wrap{background:var(--soft);border-radius:18px;padding:18px 14px}
.sch-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px;margin-top:18px}
.sch-card{display:flex;flex-direction:column;background:var(--soft);border-radius:16px;overflow:hidden;color:var(--ink);text-decoration:none;border-top:4px solid var(--g,var(--c2))}
.sch-card .th{height:150px;overflow:hidden;padding:10px 12px 0;color:var(--ink);-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}
.sch-card .th svg{width:100%;height:auto;display:block}
.sch-card .tx{padding:4px 16px 16px}.sch-card b{font:700 16px/1.3 Plus Jakarta Sans,system-ui,sans-serif;display:block}.sch-card span{font-size:13.5px;color:var(--muted)}
.sch-card:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.08)}
.sch-ret{max-width:620px;margin:22px auto 0;padding:16px 18px;border-radius:14px;background:rgba(22,163,74,.1);border-left:4px solid #16a34a}
.sch-ret h2{margin:0 0 8px;font-size:18px}.sch-ret li{margin:6px 0;line-height:1.5}
.sch-nav{display:flex;justify-content:space-between;gap:10px;max-width:620px;margin:20px auto 0;flex-wrap:wrap}
@media print{.sch .qm{display:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const cache={};const draw=s=>cache[s.id]||(cache[s.id]=s.svg());

function listPage(){
 document.title='Schémas · Méridiens';
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Apprendre</b> · ${S.length} schémas</p><h1>Schémas</h1>
 <p class="x-intro">Un dessin pour chaque grand chapitre des fiches bleues : frises, enchaînements, institutions. Regarde-le une minute, puis passe en mode quiz : les dates et les détails se cachent, tu les retrouves de mémoire et tu touches pour vérifier. Idéal à recopier à la main sur une fiche.</p>
 <div class="sch-grid">${S.map(s=>`<a class="sch-card" href="#schema-${s.id}"><div class="th" aria-hidden="true">${draw(s)}</div><div class="tx"><b>${esc(s.titre)}</b><span>${esc(refLab(s.refs[0]))} · ${esc(s.sous)}</span></div></a>`).join('')}</div></div>`;
}
function onePage(id){
 const i=S.findIndex(s=>s.id===id),s=S[i];if(!s){listPage();return}
 document.title=s.titre+' · Méridiens';
 const prev=S[(i-1+S.length)%S.length],next=S[(i+1)%S.length];
 view().innerHTML=`<div class="x-wrap"><p class="meta"><b>Schéma</b> · <a href="#schemas" style="color:inherit">tous les schémas</a></p><h1>${esc(s.titre)}</h1>
 <p class="x-muted" style="margin-top:-6px">${esc(s.sous)} · ${s.refs.map(r=>`<a href="#f-${r}">${esc(refLab(r))}</a>`).join(', ')}</p>
 <div class="x-chips" role="group" aria-label="Affichage"><button class="x-chip" id="sq0" aria-pressed="true">Tout voir</button><button class="x-chip" id="sq1" aria-pressed="false">Mode quiz : cacher les dates et détails</button></div>
 <div class="sch sch-wrap" id="schbox"><figure>${draw(s)}<figcaption>${esc(s.legende)}</figcaption></figure></div>
 <p class="x-muted" id="sqinfo" hidden style="text-align:center">Retrouve chaque élément caché de mémoire, puis touche-le pour vérifier. <span id="sqn"></span></p>
 <div class="sch-ret"><h2>À retenir pour la copie</h2><ul>${s.retenir.map(r=>`<li>${esc(r)}</li>`).join('')}</ul></div>
 <div class="sch-nav"><a class="x-btn alt" href="#schema-${prev.id}">← ${esc(prev.titre)}</a><a class="x-btn" href="#schema-${next.id}">${esc(next.titre)} →</a></div></div>`;
 const box=$('schbox'),all=[...box.querySelectorAll('.qd')];
 const cnt=()=>{const v=box.querySelectorAll('.qd.v').length;$('sqn').textContent=v+' sur '+all.length+' retrouvés';if(v===all.length&&all.length){$('sqn').textContent='Tout est retrouvé, bravo.';if(!box.dataset.done){box.dataset.done=1;act('schema')}}};
 const set=q=>{box.classList.toggle('quiz',q);$('sq0').setAttribute('aria-pressed',!q);$('sq1').setAttribute('aria-pressed',q);$('sqinfo').hidden=!q;all.forEach(g=>g.classList.remove('v'));delete box.dataset.done;cnt()};
 $('sq0').onclick=()=>set(false);$('sq1').onclick=()=>set(true);
 all.forEach(g=>g.addEventListener('click',()=>{if(box.classList.contains('quiz')){g.classList.toggle('v');cnt()}}));
}
X.add(/^#schemas$/,'schemas',listPage);
X.add(/^#schema-([a-z0-9]+)$/,'schemas',m=>onePage(m[1]));

/* menu : lien « Schémas » après « Définitions » */
function nav(){const d=$('nv-defs');if(!d||$('nv-schemas'))return;const a=document.createElement('a');a.className='navl';a.id='nv-schemas';a.href='#schemas';a.style.setProperty('--g','var(--c2)');
 a.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v4a2 2 0 0 0 2 2H14"/></svg>Schémas <small>nouveau</small>';
 d.insertAdjacentElement('afterend',a);if(X.key(location.hash)==='schemas')a.setAttribute('aria-current','page')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',nav);else nav();
})();
