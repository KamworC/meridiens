/* Méridiens · voyage-decors.js : décors et personnages du jeu « Voyageur du temps » (29/12/2026), dessinés en SVG.
   Chaque scène mesure 1200 × 900 ; un personnage a les pieds en (0,0) et mesure environ 260. Les objets sont centrés en (0,0). */
(function(){
const R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const Pa=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
const L=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const El=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const T=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
const lys=(x,y,s,f)=>T(x,y,s,Pa('M0-22C7-13 8-6 4 3C10-8 22-9 21 2C20 9 12 9 11 4C11 10 6 10 3 11L5 22L0 18L-5 22L-3 11C-6 10-11 10-11 4C-12 9-20 9-21 2C-22-9-10-8-4 3C-8-6-7-13 0-22Z',f));

/* ---------- personnages ---------- */
function tete(o){const sk=o.sk||'#efc3a0',hr=o.hr||'#ece8df',y=-233;let h='';
 if(o.coif==='long')h+=Pa('M-25-236Q-33-190-24-176L24-176Q33-190 25-236Z',hr);
 if(o.coif==='perr')h+=El(-23,y+8,9,8,hr)+El(23,y+8,9,8,hr)+El(-23,y-5,8,7,hr)+El(23,y-5,8,7,hr)+Pa('M-6-212h12l4 30h-20z',hr);
 if(o.coif==='court')h+=Pa('M-24-222Q-29-262 0-262Q29-262 24-222L16-216H-16Z',hr);
 h+=R(-8,-216,16,18,sk)+R(-8,-214,16,7,'#000','opacity=".12"')+Pa('M-20-244Q-20-256 0-256Q20-256 20-244L19-226Q15-209 0-208Q-15-209-19-226Z',sk);
 h+=Pa('M4-256Q20-256 20-244L19-226Q15-209 0-208Q12-222 4-256Z','#a5482a','opacity=".13"');
 h+=C(-8,-234,2.4,'#25201d')+C(8,-234,2.4,'#25201d')+L('M-13-241q5-3 9 0M4-241q5-3 9 0',o.sourc||'#7a675a',2.2)+L('M0-233l-2 8h4','#b9805f',1.8)+L(o.triste?'M-6-216q6-4 12 0':'M-6-218q6 4 12 0','#9b4a3a',2.2);
 if(o.barbe)h+=Pa('M-19-228Q-15-205 0-204Q15-205 19-228Q10-216 0-221Q-10-216-19-228Z',o.barbe);
 if(o.coif==='perr'||o.coif==='long')h+=Pa('M-22-238Q-24-264 0-264Q24-264 22-238Q14-252 0-252Q-14-252-22-238Z',hr);
 if(o.coif==='court')h+=Pa('M-21-238Q-22-262 0-262Q22-262 21-240Q8-254-4-250Q-16-248-21-238Z',hr);
 const ch=o.chc||'#23262e';
 if(o.ch==='tri')h+=Pa('M-36-250Q-24-262-18-262Q-14-280 0-280Q14-280 18-262Q24-262 36-250Q14-256 0-256Q-14-256-36-250Z',ch)+L('M-35-251Q-14-259 0-259Q14-259 35-251',o.gal||'#000',2.4,o.gal?'':'opacity=".3"');
 if(o.ch==='plume')h+=Pa('M-34-250Q-20-264-16-264Q-12-280 0-280Q12-280 16-264Q20-264 34-250Q14-257 0-257Q-14-257-34-250Z',ch)+L('M-34-251Q-14-259 0-259Q14-259 34-251','#e3b341',3)+Pa('M10-266Q20-300 44-296Q36-290 40-284Q28-284 30-276Q20-274 14-262Z','#fdfaf2');
 if(o.ch==='rond')h+=Pa('M-38-250Q0-262 38-250Q0-242-38-250Z',ch)+Pa('M-20-253Q-20-280 0-280Q20-280 20-253Q0-259-20-253Z',ch);
 if(o.ch==='bonnet')h+=Pa('M-28-232Q-34-272 0-274Q34-272 28-232Q22-250 0-251Q-22-250-28-232Z','#fbf6ea')+L('M-28-233Q-20-250 0-251Q20-250 28-233','#d9ccb4',4);
 if(o.ch==='calotte')h+=Pa('M-20-250Q-16-268 0-268Q16-268 20-250Q0-258-20-250Z',ch);
 if(o.ch==='phry')h+=Pa('M-23-244Q-24-274 2-280Q30-280 30-262Q22-268 20-262Q23-254 23-244Q0-254-23-244Z','#d3382c')+C(-17,-248,4,'#2a5aa8')+C(-17,-248,2,'#fff');
 return h}
function bras(k,s,c,sk,dr){const m={bas:[[-27,-186],[-44,-150],[-38,-112]],leve:[[-26,-188],[-50,-222],[-56,-280]],tendu:[[-26,-186],[-58,-168],[-92,-186]],plie:[[-27,-186],[-48,-150],[-16,-140]],hanche:[[-27,-186],[-56,-150],[-26,-126]]}[k||'bas'].map(p=>[p[0]*s,p[1]]);
 return L(`M${m[0]}L${m[1]}L${m[2]}`,c,17)+(dr?L(`M${m[1]}L${m[2]}`,'#000',17,'opacity=".08"'):'')+C(m[2][0],m[2][1],8.5,sk)}
function P(o){const c=o.c||'#2d3b4d',sk=o.sk||'#efc3a0';let h=El(0,0,46,9,'#000','opacity=".28"');
 if(o.robe){const r=o.robe;h+=Pa('M-20-170Q-62-90-60-4Q0 8 60-4Q62-90 20-170Z',r)+Pa('M20-170Q62-90 60-4Q36 4 14 3Q34-80 8-170Z','#000','opacity=".13"');
  if(o.tab)h+=Pa('M-16-166Q-38-90-34-26Q0-18 34-26Q38-90 16-166Z',o.tab);
  h+=bras(o.g,1,c,sk)+Pa('M-28-196Q-10-204 0-204Q10-204 28-196L22-160Q0-152-22-160Z',c)+Pa('M-26-198Q0-206 26-198L4-158H-4Z',o.fichu||'#fbf6ea')+bras(o.d,-1,c,sk,1)}
 else if(o.sout){h+=Pa('M-30-194Q-46-90-44-4Q0 6 44-4Q46-90 30-194Q0-208-30-194Z',o.sout)+Pa('M30-194Q46-90 44-4Q24 2 10 2Q26-90 6-203Q20-201 30-194Z','#000','opacity=".16"')+bras(o.g,1,o.sout,sk);
  if(o.rochet)h+=Pa('M-32-192Q-40-130-38-92Q0-82 38-92Q40-130 32-192Q0-206-32-192Z',o.rochet)+L('M-38-94Q0-84 38-94','#cfc6b4',3,'stroke-dasharray="3 5"');
  if(o.mos)h+=Pa('M-32-194Q-40-160-34-140Q0-128 34-140Q40-160 32-194Q0-208-32-194Z',o.mos);
  h+=Pa('M-7-203h14l3 18h-20z','#fff')+(o.croix?L('M0-182v34M-9-170h18',o.croix,4):'')+bras(o.d,-1,o.mos||o.sout,sk,1)}
 else{const b=o.b||'#efe9dc',p=o.p||c;
  h+=L('M-13-84L-14-10M13-84L14-10',b,15)+Pa('M-24-12h20v12h-24q-4-6 4-12zM4-12h20q8 6 4 12h-24z','#221d1c')+(o.pant?L('M-13-120L-14-16M13-120L14-16',o.pant,20):Pa('M-25-132h50l-2 54h-19l-4-36-4 36h-19z',p));
  h+=Pa('M-32-192Q-42-120-36-62Q-24-56-20-64L-10-190ZM32-192Q42-120 36-62Q24-56 20-64L10-190Z',c)+Pa('M32-192Q42-120 36-62Q24-56 20-64L10-190Z','#000','opacity=".15"');
  h+=bras(o.g,1,c,sk)+Pa('M-16-198L-20-116Q0-104 20-116L16-198Z',o.w||'#e9dfc8')+Pa('M-32-193Q-14-203-8-203L-15-116L-31-112ZM32-193Q14-203 8-203L15-116L31-112Z',c)+Pa('M32-193Q14-203 8-203L15-116L31-112Z','#000','opacity=".13"');
  h+=n(4,i=>C(0,-176+i*17,2.2,o.bt||'#8b7a55'))+Pa('M-9-206h18l3 12-5 22h-14l-5-22z','#fff')+L('M-4-196l1 18M4-196l-1 18','#cfc9bc',1.5);
  if(o.or)h+=L('M-15-200L-20-118M15-200L20-118M-31-114L-36-66M31-114L36-66','#e3b341',3.5);
  if(o.cordon)h+=L('M-22-198Q-6-150 22-128',o.cordon,9)+C(23,-124,7,'#f0c64f');
  if(o.band)h+=L('M-24-196L24-124M24-196L-24-124',o.band,6);
  if(o.ceint)h+=R(-23,-128,46,12,o.ceint);
  if(o.epau)h+=El(-29,-193,10,5,o.epau)+El(29,-193,10,5,o.epau);
  if(o.tabl)h+=Pa('M-18-168h36l5 100h-46z',o.tabl);
  h+=bras(o.d,-1,c,sk,1)}
 h+=tete({coif:'court',...o});return h+(o.plus||'')}
/* silhouettes de dos, pour les foules du premier plan */
const DOS=['#1d2128','#23272f','#191c23','#282c35'];
const CHE=['#e4dfd4','#6b4a35','#d8d2c4','#3d2d24'];
function dos(x,y,s,i,ch,hr){const c=DOS[i%4];return T(x,y,s,Pa('M-62 90Q-62-8-30-18Q0-26 30-18Q62-8 62 90Z',c)+R(-9,-32,18,18,'#d9a684')+Pa('M-26-52Q-28-78 0-78Q28-78 26-52Q24-26 0-24Q-24-26-26-52Z',hr||CHE[i%4])+Pa('M-7-28Q-13 4-4 30Q0 36 4 30Q13 4 7-28Z',hr||CHE[i%4])+L('M-8-60Q-14-42-6-30M8-60Q14-42 6-30','#000',2,'opacity=".14"')+Pa('M0-22L-15-31V-13ZM0-22L15-31V-13Z','#0c0d11')+(ch==='tri'?Pa('M-40-56Q-20-72 0-72Q20-72 40-56Q20-64 0-62Q-20-64-40-56Z M-20-64Q-16-84 0-84Q16-84 20-64Q0-70-20-64Z','#14161c'):ch==='bonnet'?Pa('M-27-42Q-34-80 0-82Q34-80 27-42Q0-34-27-42Z','#efe7d6'):ch==='phry'?Pa('M-25-46Q-28-80 4-84Q30-82 28-66Q20-70 22-46Q0-54-25-46Z','#c33a2d'):''))}
const bras2=(x,y,s,c,a)=>T(x,y,s,L(`M0 0Q${a} -40 ${a*1.3} -92`,c,18)+C(a*1.3,-98,9,'#e3b190'));

/* ---------- objets ---------- */
const cadre=(w,h,f,i)=>R(-w/2-9,-h/2-9,w+18,h+18,'#7d5a1e','rx="3"')+R(-w/2-6,-h/2-6,w+12,h+12,'#d9ab45','rx="2"')+R(-w/2,-h/2,w,h,f)+i;
const papier=(w,h,i,f='#f7eed6')=>R(-w/2+3,-h/2+4,w,h,'#000','opacity=".25" rx="2"')+R(-w/2,-h/2,w,h,f,'rx="2"')+i;
const lig=(x,y,w,k,p=9,c='#8a7a5c')=>n(k,i=>L(`M${x} ${y+i*p}h${w-(i%3)*w*.12}`,c,2));
const txt=(x,y,s,t,c='#33291c',o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" ${o}>${t}</text>`;
const O={
 tricolore:()=>L('M-50-74V80','#6b4a22',7)+C(-50,-78,7,'#e3b341')+`<g class="vt-flot">`+Pa('M-46-68Q-28-76-12-68V6Q-28-2-46 6Z','#1f3f94')+Pa('M-12-68Q6-60 22-68V6Q6 14-12 6Z','#fbfaf5')+Pa('M22-68Q38-76 56-68V6Q38-2 22 6Z','#d42e2e')+'</g>',
 napoleon:()=>cadre(96,122,'#5e2430',Pa('M-40 61Q-36 6-14-4H14Q36 6 40 61Z','#b3202c')+Pa('M-40 61Q-38 14-18 0Q-10 24 0 26Q10 24 18 0Q38 14 40 61H26Q18 34 0 34Q-18 34-26 61Z','#f7f2e6')+n(7,i=>C(-32+i*10.500,48-(i%2)*8,1.8,'#222'))+C(0,-20,15,'#efc3a0')+C(-5,-21,1.7,'#222')+C(5,-21,1.7,'#222')+L('M-4-12h8','#9b4a3a',1.8)+Pa('M-15-22Q-14-40 2-38Q16-38 15-22Q8-32 2-28Q-4-34-15-22Z','#3a271c')+n(7,i=>El(-15+i*5,-34-Math.sin(i/6*3.14)*5,4.5,2.6,'#f0c64f',`transform="rotate(${-50+i*17} ${-15+i*5} -34)"`))),
 lys:()=>L('M-44-66H44','#c99a35',6)+Pa('M-38-64H38V50L0 72L-38 50Z','#f8f4e8')+Pa('M-38-64H38V50L0 72L-38 50Z','none','stroke="#d9ab45" stroke-width="4"')+lys(-17,-34,.8,'#d9a22f')+lys(17,-34,.8,'#d9a22f')+lys(0,10,.95,'#d9a22f'),
 rapport:()=>T(0,0,1,'<g transform="rotate(-6)">'+papier(84,106,txt(0,-30,12,'COMPTES')+lig(-32,-16,64,3)+L('M-32 16h64','#c43b2c',2)+txt(0,38,17,'DÉFICIT','#c43b2c')))+'</g>',
 cahier:()=>papier(80,98,R(-40,-49,12,98,'#7b3f22')+txt(7,-22,10,'CAHIER')+txt(7,-9,8.500,'de doléances')+lig(-20,6,52,4),'#eadfc0'),
 devise:()=>R(-104,-36,208,72,'#f3ead2','rx="3"')+R(-98,-30,196,60,'none','stroke="#1f3f94" stroke-width="3"')+txt(0,-3,21,'LIBERTÉ · ÉGALITÉ','#1f3f94','textLength="180" lengthAdjust="spacingAndGlyphs"')+txt(0,21,21,'FRATERNITÉ','#c8302b'),
 guillotine:()=>R(-34,54,68,12,'#5a3417')+R(-26,-66,8,122,'#7b4a22')+R(18,-66,8,122,'#7b4a22')+R(-32,-74,64,10,'#5a3417')+Pa('M-18-56H18V-34L-18-20Z','#cfd8de')+R(-18,-62,36,9,'#6b4a22')+R(-18,24,36,12,'#6b3f1c')+C(0,30,7,'#2a1a10')+L('M0-66V-60','#c9b58a',2),
 raquette:()=>'<g transform="rotate(24)">'+El(0,-30,27,36,'none','stroke="#8a5a2a" stroke-width="7"')+n(5,i=>L(`M${-16+i*8}-${58-Math.abs(i-2)*4}V-${2+Math.abs(i-2)*4}`,'#e9dfc6',1.5))+n(6,i=>L(`M${-20+Math.abs(i-2.5)*2}-${52-i*9}h${40-Math.abs(i-2.5)*4}`,'#e9dfc6',1.5))+R(-5,6,10,56,'#8a5a2a','rx="4"')+R(-6,36,12,26,'#5b3a1c','rx="4"')+'</g>'+C(34,56,8,'#f0e8d4')+L('M28 53q6 5 12 0','#b7a888',1.5),
 parapluie:()=>L('M0-46V48Q0 60 10 60Q18 60 17 50','#5a3a1e',5)+Pa('M-58-4Q-50-54 0-56Q50-54 58-4Q44-14 30-4Q15-14 0-4Q-15-14-30-4Q-44-14-58-4Z','#3e6b4e')+L('M0-56Q-22-40-30-4M0-56Q22-40 30-4M0-56V-4','#27492f',2),
 eiffel:()=>Pa('M-3-110h6l3 50 9 56h-7l-4-18h-8l-4 18h-7l9-56z','#5b4a45')+Pa('M-16-6h32l4 12h-40z','#5b4a45')+Pa('M-20 4L-46 88H-24Q-20 48 0 46Q20 48 24 88H46L20 4Z','#5b4a45')+L('M-12-2L6-44M12-2L-6-44M-4-60L4-92M4-60L-4-92M-32 72L16 14M32 72L-16 14','#867069',2)+R(-27,18,54,7,'#4a3b37')+L('M0-110v-14','#5b4a45',2.5),
 marseillaise:()=>'<g transform="rotate(5)">'+papier(92,112,txt(0,-34,11.500,'LA MARSEILLAISE','#33291c','textLength="80" lengthAdjust="spacingAndGlyphs"')+n(4,j=>n(4,i=>L(`M-37 ${-20+j*18+i*3.2}h74`,'#8a7a5c',.9))+n(5,i=>C(-30+i*14,-12+j*18-(i*7+j*5)%9,2.8,'#33291c')+L(`M${-27.500+i*14} ${-12+j*18-(i*7+j*5)%9}v-9`,'#33291c',1.3))))+'</g>',
 canon:()=>Pa('M-70 6L44-34L52-10L-58 32Q-76 30-70 6Z','#3d4347')+Pa('M-70 6L44-34L46-28L-68 14Z','#6b747a')+El(48,-22,8,14,'#23272a','transform="rotate(-19 48 -22)"')+Pa('M-66 34L10 0L24 22L-78 58Z','#6b4220')+C(-6,34,34,'#4a2c14')+C(-6,34,26,'#9b6a35')+C(-6,34,7,'#33200f')+n(4,i=>L('M-6 10V58','#4a2c14',5,`transform="rotate(${i*45} -6 34)"`)),
 cocarde:()=>R(-34,8,68,44,'#7b4e28','rx="3"')+L('M-34 24h68M-34 38h68M-12 8v44M12 8v44','#54331a',3)+C(0,-14,28,'#c9302b')+C(0,-14,20,'#274b9f')+C(0,-14,9,'#c9302b')+C(0,-14,4,'#f0c64f')+Pa('M-14 8l-8 26 10-5 6 8 4-26zM14 8l8 26-10-5-6 8-4-26z','#274b9f'),
 hache:()=>'<g transform="rotate(28)">'+R(-5,-46,10,108,'#8a5a2a','rx="4"')+Pa('M4-46H-8V-14H4Q22-18 40-4Q48-30 40-56Q22-42 4-46Z','#b9c3c9')+L('M40-4Q48-30 40-56','#eef3f5',4)+'</g>',
 code:()=>'<g transform="rotate(-5)">'+R(-42,-54,84,108,'#7c1f26','rx="4"')+R(36,-50,8,100,'#efe5cc')+R(-42,-54,10,108,'#561318')+R(-26,-44,58,88,'none','stroke="#e3b341" stroke-width="2.500"')+txt(3,-12,17,'CODE','#f0c64f')+txt(3,8,17,'CIVIL','#f0c64f')+C(3,26,6,'#f0c64f')+'</g>',
 departements:()=>papier(116,104,Pa('M-8-44L10-40L28-28L40-24L36-4L30 8L38 26L26 32L10 30L8 40L-22 34L-28 8L-42-12L-46-22L-24-22L-20-32Z','#d7e4c8','stroke="#7a8b62" stroke-width="2"')+L('M-24-22L-6-16L10-40M-6-16L-10 6L-28 8M-10 6L12 10L30 8M12 10L10 30M-6-16L16-12L36-4M16-12L12 10M-10 6L-8 37M16-12L28-28','#7a8b62',1.8)),
 terrier:()=>papier(88,108,lig(-32,-38,64,7)+C(0,38,12,'#b3261e')+C(0,38,7,'#8b1912')+L('M-14 26L0 38L14 26','#b3261e',4),'#ead9b0'),
 clochette:()=>Pa('M-30 34Q-22 24-20-2Q-18-28 0-30Q18-28 20-2Q22 24 30 34Z','#dba93a')+Pa('M0-30Q18-28 20-2Q22 24 30 34H10Q12 0 0-30Z','#a87820')+R(-34,32,68,8,'#c08f2a','rx="4"')+C(0,44,7,'#7d5a1e')+R(-5,-58,10,30,'#5a3417','rx="5"'),
 assignat:()=>'<g transform="rotate(-7)">'+papier(124,78,R(-55,-32,110,64,'none','stroke="#5a4a34" stroke-width="3"')+R(-50,-27,100,54,'none','stroke="#5a4a34" stroke-width="1"')+txt(0,-9,12.500,'ASSIGNAT')+txt(0,8,9.500,'de mille livres')+C(0,19,6.5,'none','stroke="#5a4a34" stroke-width="1.500"')+lig(-44,16,28,2,6)+lig(18,16,28,2,6),'#f3ead0')+'</g>',
 femme:()=>papier(92,116,txt(0,-38,9.500,'DÉCLARATION')+txt(0,-26,8,'DES DROITS')+txt(0,-12,11,'DE LA FEMME','#8a2a55')+L('M-24-4h48','#8a7a5c',1.5)+lig(-34,8,68,5)),
 amerique:()=>papier(96,110,txt(0,-36,13,'July 4, 1776')+lig(-38,-22,76,5)+L('M-34 32q6-10 10 0t10 0M4 34q6-12 10-2t14-2','#33291c',2),'#ecdcb4'),
 pique:()=>L('M0 96V-60','#7b4e28',7)+Pa('M-6-58L0-92L6-58Z','#c4ced4')+Pa('M-22-26Q-24-62 4-66Q32-66 32-46Q24-52 21-44Q24-34 22-26Q0-36-22-26Z','#d3382c')+Pa('M4-66Q32-66 32-46Q24-52 21-44Q24-34 22-26L12-30Q18-50 4-66Z','#000','opacity=".15"'),
 frag:()=>'<g transform="rotate(-12)">'+Pa('M-30-18L-10-22L6-17L30-21L27 4L31 20L8 17L-8 22L-29 17L-26 0Z','#f7eed6','stroke="#b9a477" stroke-width="2"')+lig(-20,-9,40,3,9,'#6b5a3c')+'</g>'
};
/* la faille : une déchirure lumineuse dans l'Histoire */
const FAILLE=`<g class="vt-fa">${El(0,0,66,96,'url(#vtGf)')}${Pa('M4-92L-14-48L6-34L-20 6L4 14L-10 58L2 92L16 46L6 34L28-2L8-14L22-54Z','#fff')}${Pa('M2-74L-6-44L12-32L-10 4L10 12L-2 54L2 74L10 42L0 32L20-2L0-12L14-52Z','#53e0ff')}</g>`;
const REPAREE=L('M2-74L-6-44L12-32L-10 4L10 12L-2 54L2 74','#ffe9a8',3,'opacity=".55"');

/* ---------- décors ---------- */
const defs=`<defs><radialGradient id="vtGf"><stop offset="0" stop-color="#8ff0ff" stop-opacity=".85"/><stop offset="1" stop-color="#2bb7e6" stop-opacity="0"/></radialGradient>
<linearGradient id="vtMur" x2="0" y2="1"><stop offset="0" stop-color="#b9c6cb"/><stop offset="1" stop-color="#e6dfcd"/></linearGradient><linearGradient id="vtNuit" x2="0" y2="1"><stop offset="0" stop-color="#141a38"/><stop offset="1" stop-color="#4a3350"/></linearGradient>
<linearGradient id="vtSol" x2="0" y2="1"><stop offset="0" stop-color="#a77b4c"/><stop offset="1" stop-color="#5e3d22"/></linearGradient><linearGradient id="vtSolN" x2="0" y2="1"><stop offset="0" stop-color="#5a3a38"/><stop offset="1" stop-color="#21141f"/></linearGradient>
<linearGradient id="vtJeu" x2="0" y2="1"><stop offset="0" stop-color="#3b3a3c"/><stop offset="1" stop-color="#6d5b48"/></linearGradient><linearGradient id="vtCiel" x2="0" y2="1"><stop offset="0" stop-color="#5f86a6"/><stop offset=".6" stop-color="#e7b98a"/><stop offset="1" stop-color="#f2d3a2"/></linearGradient>
<linearGradient id="vtBas" x2="1" y2="0"><stop offset="0" stop-color="#8b8078"/><stop offset=".45" stop-color="#b3a798"/><stop offset="1" stop-color="#5e5650"/></linearGradient><linearGradient id="vtAt" x2="0" y2="1"><stop offset="0" stop-color="#cdb996"/><stop offset="1" stop-color="#a98d66"/></linearGradient>
<radialGradient id="vtFu"><stop offset="0" stop-color="#efe8de" stop-opacity=".7"/><stop offset="1" stop-color="#efe8de" stop-opacity="0"/></radialGradient><radialGradient id="vtFl"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient><linearGradient id="vtRai" x2="0" y2="1"><stop offset="0" stop-color="#fff6d8" stop-opacity=".5"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></linearGradient></defs>`;
const colonne=(x,nu)=>{const a=nu?'#6a5f78':'#f4efe2',b=nu?'#3d3654':'#b9b09c';return R(x-24,120,48,440,a)+R(x+6,120,18,440,b,'opacity=".6"')+n(3,i=>L(`M${x-13+i*11} 134V546`,b,2,'opacity=".7"'))+R(x-32,104,64,18,a)+R(x-36,92,72,13,b)+R(x-32,556,64,20,b)};
const planche=(f,y)=>R(0,y,1200,900-y,f)+n(9,i=>L(`M${600+(i-4)*62} ${y}L${600+(i-4)*250} 900`,'#000',2,'opacity=".16"'))+n(4,i=>L(`M0 ${y+18+i*i*24+i*22}H1200`,'#000',2,'opacity=".1"'));
const bougie=(x,y,s=1)=>T(x,y,s,C(0,-30,64,'url(#vtFl)','class="vt-lu"')+R(-4,-18,8,24,'#f4ecd8')+Pa('M0-38Q8-26 0-18Q-8-26 0-38Z','#ffd25e','class="vt-fl"'));
const banc=(x,y,w,c)=>R(x,y,w,14,c)+R(x+8,y+14,10,34,c)+R(x+w-18,y+14,10,34,c);
const petit=(x,y,s,o)=>T(x,y,s,P(o));
const salle=nu=>R(0,0,1200,580,nu?'url(#vtNuit)':'url(#vtMur)')+Pa('M0 0H1200V92H0Z',nu?'#1b1c3a':'#dcd3bd')+n(20,i=>R(i*62-6,64,34,16,nu?'#2c2b50':'#c0b498'))+L('M0 92H1200',nu?'#4b4468':'#a99c80',5)
 +n(5,i=>{const x=130+i*235;return Pa(`M${x-52} 540V230Q${x-52} 172 ${x} 172Q${x+52} 172 ${x+52} 230V540Z`,nu?'#0d1230':'#93a7b0','opacity=".55"')})+n(6,i=>colonne(16+i*234,nu))+planche(nu?'url(#vtSolN)':'url(#vtSol)',574);
const NOB={c:'#5a2d6e',w:'#f0e6cc',p:'#3a1d48',or:1,coif:'perr',ch:'plume'},TIERS={c:'#23262c',w:'#2c2f36',p:'#23262c',b:'#23262c',coif:'court',hr:'#5a4031',ch:'tri'};
const D={
versailles:()=>salle(0)
 +Pa('M430 40H770L800 150Q700 176 600 176Q500 176 400 150Z','#6a2a84')+Pa('M400 150Q500 176 600 176Q700 176 800 150V172Q700 200 600 200Q500 200 400 172Z','#e0b040')+Pa('M430 60Q470 300 400 560H470Q520 300 500 70ZM770 60Q730 300 800 560H730Q680 300 700 70Z','#7d3798')+Pa('M500 172H700V560H500Z','#54206b')+n(12,i=>lys(526+(i%4)*50,230+Math.floor(i/4)*90,.62,'#d9ab45'))
 +R(430,574,340,26,'#8b2436')+R(400,598,400,28,'#a42c40')+R(370,624,460,26,'#8b2436')+R(546,400,108,174,'#d9ab45','rx="10"')+R(558,412,84,150,'#5b2473','rx="6"')
 +banc(40,590,300,'#6b4426')+[70,130,196,262].map((x,i)=>petit(x,640-(i%2)*6,.72,i%2?{sout:'#6b2a83',rochet:'#fbf7ec',croix:'#d9ab45',ch:'calotte',chc:'#6b2a83',coif:'court',hr:'#cfcac0'}:{sout:'#23222a',coif:'court',hr:i?'#7a5a42':'#bdb6a8',g:'plie'})).join('')
 +banc(866,590,300,'#6b4426')+[900,960,1024,1090,1146].map((x,i)=>petit(x,640-(i%2)*6,.72,{...NOB,c:['#8c2f45','#2f4f86','#5a2d6e','#2d6a5b','#7a5423'][i]})).join('')
 +R(690,650,150,12,'#5a3417')+R(700,662,10,66,'#472910')+R(820,662,10,66,'#472910'),
versaillesAv:()=>n(11,i=>dos(40+i*114,868-(i%3)*10,1.05,i,i%3===1?'':'tri')),
paume:()=>R(0,0,1200,620,'url(#vtJeu)')+R(0,0,1200,46,'#2a2220')+n(9,i=>L(`M${i*150} 46L${i*150+40} 0`,'#4a3a30',12))
 +n(6,i=>{const x=52+i*200;return R(x,86,116,150,'#cfe0ea')+R(x,86,116,150,'#fff','opacity=".25"')+L(`M${x+58} 86v150M${x} 160h116`,'#4a3a30',5)+Pa(`M${x} 78Q${x+44} 130 ${x+18+(i%2)*26} 262Q${x-4} 240 ${x-10} 80Z`,'#d9cfb8','class="vt-rid" opacity=".92"')})
 +R(0,250,1200,14,'#3b2a20')+n(5,i=>Pa(`M${80+i*200} 236L${168+i*200} 236L${330+i*190} 780L${120+i*190} 780Z`,'url(#vtRai)','opacity=".5"'))+R(0,300,1200,10,'#2c211b')
 +planche('#8a6a48',604)+L('M0 604H1200','#33251b',7)
 +L('M-10 470Q150 560 330 500','#e9dfc6',5)+n(17,i=>L(`M${i*20} ${488+Math.sin(i/16*3.14)*42}V${566+Math.sin(i/16*3.14)*30}`,'#d6caa9',1.6,'opacity=".7"'))+n(4,i=>L(`M0 ${500+i*18}Q150 ${572+i*16} 330 ${516+i*16}`,'#d6caa9',1.4,'opacity=".7"'))+R(326,440,12,176,'#5a3a22')
 +[392,446,500,706,760,818,1010,1070,1140].map((x,i)=>petit(x,664-(i%3)*10,.8,{...TIERS,c:['#23262c','#3a3230','#2b3440'][i%3],hr:['#5a4031','#d8d2c4','#33261f'][i%3],ch:i%2?'':'tri',g:i%3?'leve':'bas',d:i%3===1?'bas':'leve'})).join('')
 +R(530,640,150,14,'#7b4e28')+R(544,654,12,74,'#5a3417')+R(654,654,12,74,'#5a3417'),
paumeAv:()=>n(9,i=>(i%2?bras2(120+i*128,830,1.1,DOS[i%4],i%4===1?22:-22):'')+dos(60+i*136,880-(i%2)*12,1.12,i+1,i%3===2?'tri':'')),
bastille:(loin='')=>R(0,0,1200,640,'url(#vtCiel)')+['M180 150q50-50 110-16q60-40 100 14q-100 34-210 2z','M860 96q40-34 86-10q50-30 90 10q-84 28-176 0z'].map(d=>Pa(d,'#fff','opacity=".35"')).join('')+loin
 +n(11,i=>{const x=i*46-20,h=[90,130,104,150,112,96,140,88,120,100,92][i];return Pa(`M${x} 640V${560-h}L${x+23} ${534-h}L${x+46} ${560-h}V640Z`,['#a58b78','#947a69','#b39a85'][i%3])+n(3,j=>R(x+9,582-h+j*32,9,15,'#5a4a44')+R(x+28,582-h+j*32,9,15,'#5a4a44'))})
 +n(4,i=>{const x=1000+i*56;return Pa(`M${x} 640V${470-(i%2)*36}L${x+28} ${440-(i%2)*36}L${x+56} ${470-(i%2)*36}V640Z`,['#a58b78','#947a69'][i%2])+n(4,j=>R(x+12,486-(i%2)*36+j*36,10,16,'#5a4a44')+R(x+33,486-(i%2)*36+j*36,10,16,'#5a4a44'))})
 +R(440,250,540,400,'#80756c')+n(12,i=>R(440+i*46,232,26,20,'#80756c'))
 +n(4,i=>{const x=404+i*152;return R(x,196,118,460,'url(#vtBas)')+R(x-8,176,134,30,'#8f8479')+n(4,j=>R(x-8+j*36,156,24,22,'#8f8479'))+n(5,j=>R(x+52,250+j*64,11,26,'#2e2925'))+n(12,j=>R(x+8+(j*37)%84,226+j*34,22,3,'#000','opacity=".12"'))})
 +Pa('M618 640V474Q618 424 672 424Q726 424 726 474V640Z','#1d1917')
 +R(0,636,1200,264,'#a58c6c')+Pa('M380 640H1010L1050 700H340Z','#4e6470')+L('M392 656H1004M372 674H1026','#7f98a3',3,'opacity=".7"')+n(26,i=>El((i*173)%1200,730+(i*61)%150,16+(i%4)*6,4,'#7f6a50','opacity=".5"')),
bastilleAv:()=>`<g class="vt-fum">${C(330,560,120,'url(#vtFu)')+C(410,500,140,'url(#vtFu)')+C(960,540,130,'url(#vtFu)')+C(1050,470,120,'url(#vtFu)')}</g>`+n(10,i=>(i%2?L(`M${72+i*124} 850L${84+i*126} 660`,'#6b4a2a',6)+Pa(`M${78+i*126} 664L${85+i*126} 630L${91+i*126} 664Z`,'#c4ced4'):'')+dos(44+i*126,876-(i%3)*10,1.05,i,['bonnet','','tri','phry','tri'][i%5]==='phry'?'':['bonnet','','tri','','tri'][i%5])),
pont:ouv=>ouv?Pa('M622 640H722L752 712H592Z','#7b4e28')+n(4,i=>L(`M${618-i*7} ${654+i*16}H${726+i*7}`,'#54331a',3)):R(622,452,100,188,'#7b4e28')+n(6,i=>L(`M${634+i*15} 456V636`,'#54331a',3))+R(622,490,100,9,'#3a3632')+R(622,590,100,9,'#3a3632'),
chaine:()=>L('M46-120L-20 92','#2e2b29',9,'stroke-dasharray="3 14"')+L('M46-120L-20 92','#8d959a',5,'stroke-dasharray="9 8"')+R(-34,86,28,20,'#3a3632','rx="4"'),
nuit:()=>salle(1)+R(430,574,340,30,'#3b1f38')+R(400,602,400,30,'#4a2744')
 +n(5,i=>bougie(134+i*234,300,1.25))
 +[40,96,152,1010,1072,1140].map((x,i)=>petit(x,650-(i%2)*8,.74,i%2?{...NOB,c:'#3c2a58'}:{...TIERS,c:'#1c1e2c'})).join('')
 +R(510,470,190,14,'#7b4e28')+R(522,484,166,104,'#5a3417')+R(536,498,138,76,'#6b4220')+bougie(536,466)+bougie(676,466)
 +T(700,720,1,n(7,i=>'<g transform="rotate('+((i*37)%24-12)+')">'+R(-46+(i%3)*8,-i*7,86,7,i%2?'#efe2c0':'#dccda4')+'</g>')),
nuitAv:()=>n(11,i=>dos(40+i*114,872-(i%3)*10,1.05,i+2,i%3?'tri':'')),
atelier:()=>R(0,0,1200,620,'url(#vtAt)')+n(7,i=>R(i*200-30,0,34,40,'#5e4327'))+R(0,34,1200,14,'#6f5133')
 +R(60,110,210,270,'#dcebf0')+R(60,110,210,270,'none','stroke="#6f5133" stroke-width="13"')+L('M165 110V380M60 200H270M60 290H270','#6f5133',7)+Pa('M60 116H270L640 860H250Z','url(#vtRai)')
 +L('M300 150Q420 176 560 148','#6b5a3c',3)+[330,404,478].map((x,i)=>R(x,157+(i%2)*4,52,68,'#f4ebd3',`class="vt-rid"`)+lig(x+8,172+(i%2)*4,36,5,9)).join('')
 +planche('#8b6540',612)
 +L('M560 700L640 90M900 700L820 90','#6b4220',16)+R(520,560,420,18,'#5a3417')+R(530,110,400,452,'#7d5a1e','rx="4"')+R(538,118,384,436,'#d9ab45')+R(548,128,364,416,'#6f7f8e')
 +Pa('M560 250Q560 190 642 190Q722 190 722 250V528H560ZM738 250Q738 190 818 190Q900 190 900 250V528H738Z','#4a3a34')+Pa('M568 254Q568 198 642 198Q714 198 714 254V520H568ZM746 254Q746 198 818 198Q892 198 892 254V520H746Z','#2e2623')
 +lig(584,270,112,24,10,'#d9ab45')+lig(762,270,112,24,10,'#d9ab45')+Pa('M700 176L730 136L760 176Z','#ffe39a')+C(730,163,6,'#33291c')+n(9,i=>L('M730 126V112','#ffe39a',3,`transform="rotate(${-80+i*20} 730 160)"`))
 +R(960,470,220,14,'#5a3417')+R(976,484,14,180,'#472910')+R(1150,484,14,180,'#472910')
 +R(20,640,330,16,'#7b4e28')+R(40,656,16,120,'#5a3417')+R(314,656,16,120,'#5a3417')
 +R(990,300,16,176,'#6b4220')+R(1130,300,16,176,'#6b4220')+R(976,284,184,24,'#5a3417')+R(1060,308,16,70,'#8d959a')+R(1020,376,96,18,'#5a3417')+R(1006,440,124,30,'#8a5a2a'),
atelierAv:()=>'',
bureau:()=>R(0,0,1200,900,'#0b2536')+C(600,400,330,'#123a52')+C(600,400,300,'#0e3047')+n(12,i=>R(594,118,12,44,'#ffb199',`rx="6" transform="rotate(${i*30} 600 400)"`))+n(60,i=>R(599,112,2,14,'#5f8ba3',`transform="rotate(${i*6} 600 400)"`))+L('M600 400L600 190','#fff',12,'class="vt-ag"')+L('M600 400L730 470','#ff6b4a',14)+C(600,400,20,'#ff6b4a')
};
window.VT_ART={P,O,D,defs,FAILLE,REPAREE,R,L,C,El,Pa,T,petit};
})();
