/* Méridiens TV : écrit en JavaScript ancien (ES5) exprès, car les navigateurs de télé ont plusieurs années de retard. */
(function(){
/* Règle de cette page : le moins de travail possible. On n'écrit dans la page que ce qui change, on ne mesure jamais la page
   pendant un déplacement (tout est calculé), et rien ne tourne en fond quand ce n'est pas utile. */
var EL={},TX={};
function $(i){return EL[i]||(EL[i]=document.getElementById(i))}
function txt(i,v){if(TX[i]!==v){TX[i]=v;$(i).textContent=v}}
function get(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function obj(k){try{return JSON.parse(get(k,'{}'))||{}}catch(e){return {}}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
var VU={};
function show(i,v){v=!!v;if(VU[i]===v)return;VU[i]=v;$(i).classList[v?'remove':'add']('hide')}
function mmss(t){t=Math.max(0,Math.floor(t||0));var h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return (h?h+':'+(m<10?'0':''):'')+m+':'+(s<10?'0':'')+s}
var D=window.TV,A=$('audio'),APP=window.MerApp||null;
/* Dans l'application Android, les podcasts passent par le lecteur de la télé (copie locale). Même interface que <audio>. */
if(APP)A=(function(){
 var o={src_:'',getAttribute:function(){return o.src_},removeAttribute:function(){o.src_='';APP.arrete()},play:function(){APP.joue()},pause:function(){APP.pause()}};
 function p(n,g,z){Object.defineProperty(o,n,{get:g,set:z||function(){}})}
 p('src',function(){return o.src_},function(v){o.src_=v;APP.charge(v.replace('../',''))});
 p('currentTime',function(){return APP.position()},function(t){APP.va(t)});p('duration',function(){return APP.duree()});
 p('paused',function(){return !APP.enLecture()});p('volume',function(){return 1},function(v){APP.volume(v)});
 window.MER_EVT=function(e){if(!o.src_)return;if(e==='pret'&&o.onloadedmetadata)o.onloadedmetadata();if(e==='fini'&&o.onended)o.onended();if(e==='erreur'&&o.onerror)o.onerror()};
 return o})();
var PAL=['#14527a','#a3401f','#5b2bb0','#08704f','#a31d5c','#1b6391'];

/* ---------- minuterie d'endormissement ---------- */
var STEPS=[0,15,30,45,60,90],mins=0,endAt=0,fading=false;
function label(){var t=!mins?'🌙 Minuterie : non':'🌙 Arrêt dans '+Math.max(1,Math.ceil((endAt-Date.now())/60000))+' min';txt('oTimer',t);txt('bTimer',t)}
function setTimer(m){mins=m;endAt=m?Date.now()+m*60000:0;if(fading){fading=false;vol(1)}label();clearInterval(mint);if(m)mint=setInterval(compte,1000)}
function nextTimer(){var i=STEPS.indexOf(mins);setTimer(STEPS[(i+1)%STEPS.length]);toast(mins?'Arrêt automatique dans '+mins+' minutes':'Minuterie désactivée')}
function vol(f){try{A.volume=f}catch(e){}if(YP&&YP.setVolume)try{YP.setVolume(Math.round(100*f))}catch(e){}}
var mint;function compte(){
 var left=endAt-Date.now();
 if(left<=0){sleep();return}
 if(left<40000&&playing()){fading=true;vol(Math.max(.05,left/40000))}
 label();
}
function sleep(){setTimer(0);save();stopAll();vol(1);cur=null;night('Bonne nuit. Appuie sur une touche pour rallumer.');history.replaceState(null,'',location.pathname);home()}
var nuit=false,nt;
function place(){var s=$('night').firstChild;s.style.left=(10+Math.random()*50)+'vw';s.style.top=(10+Math.random()*70)+'vh'}
/* écran noir : la page en dessous n'est plus dessinée du tout */
function night(t){nuit=true;$('night').firstChild.textContent=t||'';clearInterval(nt);if(t){place();nt=setInterval(place,60000)}show('night',true);document.body.className='nuit';$('night').focus()}
function jour(){nuit=false;clearInterval(nt);document.body.className='';show('night',false)}
function wake(){if(!nuit)return false;jour();if(cur){bar();tick()}else focusLast();return true}
var tt;function toast(t){$('toast').textContent=t;show('toast',true);clearTimeout(tt);tt=setTimeout(function(){show('toast',false)},2500)}

/* ---------- accueil ---------- */
var last=null,lists={},mxy='';
/* défilement sous un pointeur immobile : ne pas voler la sélection de la télécommande */
function pos(x,vt){return x.k==='m'||x.k==='c'?0:x.k==='v'?((vt||obj('meridiens-videos-temps'))[x.id]||0):(parseFloat(get('meridiens-'+x.n+'-pos','0'))||0)}
/* RG = rangées affichées. Tailles fixes, en vw, les mêmes que dans la feuille de style : aucune mesure à faire. */
var RG=[],sr=-1,si=0,LH=16.4,CW=20.7,haut=-1,joues=[];
/* au pixel entier, pour que le texte reste net */
function px(vw){return Math.round(vw*window.innerWidth/100)+'px'}
window.addEventListener('resize',function(){haut=-1;RG.forEach(function(o){o.x=-1});if(!cur&&sr>=0)montre(sr,si)});
function jauge(b,x,vt){
 var p=pos(x,vt),q=b.jauge;if(!(p>5&&x.s)){if(q){b.removeChild(q);b.jauge=null}return}
 if(!q){q=b.jauge=el('span','p');q.appendChild(el('i'));b.appendChild(q)}q.firstChild.style.width=Math.min(100,100*p/x.s)+'%'}
function card(o,x,i,vt){
 var b=el('button','card');b.style.backgroundColor=PAL[i%PAL.length];b.o=o;b.i=i;
 if(x.e)b.appendChild(el('span','e',x.e));b.appendChild(el('span','t',x.titre));if(x.duree)b.appendChild(el('span','d',(x.k==='a'?'🎧 ':'🎬 ')+x.duree));if(x.k==='c')b.className='card cat';
 b.setAttribute('aria-label',x.titre);jauge(b,x,vt);return b}
/* Vidéos : vignette de YouTube. Podcasts et modes du soir : photo de Wikimedia Commons (adresses et crédits dans images.js). */
var IMG=null;
function image(b,x){
 var im=new Image();im.alt='';b.im=true;
 if(x.k!=='v'){var v=IMG[cle(x)];if(v[2])im.style.objectPosition=v[2];im.onload=function(){b.insertBefore(im,b.firstChild);b.classList.add('ill')};im.src=v[0];return}
 im.onload=function(){if(im.naturalWidth>200){b.insertBefore(im,b.firstChild);b.classList.add('pic')}};
 im.src='https://i.ytimg.com/vi/'+x.id+'/mqdefault.jpg'}
function cle(x){return x.img||x.n}
function images(){var c=document.createElement('script');c.src='images.js';c.onload=function(){IMG=window.MER_IMG||null;if(sr>=0&&!cur)montre(sr,si);if(cur)illustre(cur)};document.head.appendChild(c)}
function rangee(k,t,vt){
 var L=lists[k];if(!L.length)return null;var o={k:k,L:L,d:el('div','row'),l:el('div','line'),c:[],x:0,w:Math.max(0,L.length*CW+6.8-100),vis:true};
 o.d.setAttribute('data-l',k);o.d.appendChild(el('h2','',t));
 for(var i=0;i<L.length;i++){var b=card(o,L[i],i,vt);o.c.push(b);o.l.appendChild(b)}o.d.appendChild(o.l);return o}
/* Amène la carte à l'écran : deux glissements faits par la puce graphique, sans redessiner la page. */
function montre(r,i){
 var o=RG[r],j,x=Math.min(o.w,Math.max(0,4+i*CW-30));
 if(haut!==r){haut=r;$('rows').style.transform='translate3d(0,'+px(-r*LH)+',0)';
  for(j=0;j<RG.length;j++){var v=j>=r&&j<r+3;if(RG[j].vis!==v){RG[j].vis=v;RG[j].d.style.visibility=v?'':'hidden'}}}
 if(o.x!==x){o.x=x;o.l.style.transform='translate3d('+px(-x)+',0,0)'}
 for(j=r;j<r+3&&j<RG.length;j++)vignettes(RG[j])}
function vignettes(o){var a=Math.max(0,Math.floor(o.x/CW)-1),z=Math.min(o.L.length,a+8);for(;a<z;a++)if(!o.c[a].im&&(o.L[a].k==='v'||IMG&&IMG[cle(o.L[a])]))image(o.c[a],o.L[a])}
/* Le texte du haut attend la fin d'un déplacement rapide. */
var ht,hq=0;function hero(x){
 clearTimeout(ht);function f(){txt('hk',x.sur);txt('ht',x.titre);txt('hd',x.txt)}
 var t=Date.now(),vite=t-hq<180;hq=t;if(vite)ht=setTimeout(f,140);else f()}
function foc(b){try{b.focus({preventScroll:true})}catch(e){b.focus()}}
function sel(r,i){var o=RG[r];i=Math.max(0,Math.min(o.c.length-1,i));sr=r;si=i;last=[o.k,i];montre(r,i);foc(o.c[i]);hero(o.L[i])}
function carte(e){var b=e.target;while(b&&!b.o)b=b.parentNode;return b&&b.o?b:null}
$('rows').addEventListener('focus',function(e){var b=carte(e);if(!b)return;var r=RG.indexOf(b.o);if(r!==sr||b.i!==si)sel(r,b.i)},true);
$('rows').addEventListener('mousemove',function(e){var z=e.clientX+','+e.clientY,b;if(z===mxy)return;var un=!mxy;mxy=z;if(un)return;b=carte(e);if(b&&document.activeElement!==b)sel(RG.indexOf(b.o),b.i)});
$('rows').addEventListener('click',function(e){var b=carte(e);if(b){last=[b.o.k,b.i];start(b.o.L[b.i],b.i,b.o.k)}});
var MODES=[
 {k:'m',img:'nuit',e:'🌙',titre:'S\'endormir avec l\'histoire',sur:'Pour la nuit',txt:'Les podcasts d\'histoire à la suite, écran noir, arrêt automatique au bout de 45 minutes.',liste:'qrc',min:45,dark:true},
 {k:'m',img:'terre',e:'🌍',titre:'S\'endormir avec la géographie',sur:'Pour la nuit',txt:'Les grands thèmes à la suite, écran noir, arrêt automatique au bout de 45 minutes.',liste:'themes',min:45,dark:true},
 {k:'m',img:'cinema',e:'🎬',titre:'Soirée documentaires',sur:'Pour la nuit',txt:'Les documentaires à la suite, arrêt automatique au bout de 60 minutes.',liste:'videos',min:60}
];
function reprise(vt){
 lists.suite=D.videos.concat(D.qrc,D.themes,D.hs).filter(function(x){return pos(x,vt)>20});
 if(RG.length&&RG[0].k==='suite')$('rows').removeChild(RG.shift().d);
 var o=rangee('suite','Reprendre',vt);if(o){RG.unshift(o);$('rows').insertBefore(o.d,$('rows').firstChild)}
 for(var j=0;j<RG.length;j++)RG[j].d.style.top=j*LH+'vw';haut=-1}
/* L'accueil est construit une seule fois ; au retour d'une lecture, seul ce qui a bougé est refait. */
function home(){
 var vt=obj('meridiens-videos-temps');show('play',false);show('home',true);
 if(!lists.modes){
  lists={modes:MODES,videos:D.videos,qrc:D.qrc,themes:D.themes,hs:D.hs};
  var par={},R=[['cats','Catégories'],['modes','Pour s\'endormir']];D.videos.concat(D.qrc,D.themes,D.hs).forEach(function(x){par[x.n||x.id]=x});
  lists.cats=D.cats.map(function(c){
   var L=lists[c.id]=c.l.map(function(k){return par[k]}),p=L.filter(function(x){return x.k==='a'}).length,v=L.length-p;R.push([c.id,c.titre]);
   return {k:'c',id:c.id,img:c.img,titre:c.court,sur:'Catégorie · '+[p?p+' podcast'+(p>1?'s':''):'',v?v+' documentaire'+(v>1?'s':''):''].filter(Boolean).join(' et '),txt:c.txt}});
  R.forEach(function(r){var o=rangee(r[0],r[1],vt);if(o){RG.push(o);$('rows').appendChild(o.d)}})}
 else RG.forEach(function(o){if(o.k!=='suite')joues.forEach(function(x){var i=o.L.indexOf(x);if(i>=0)jauge(o.c[i],x,vt)})});
 joues=[];reprise(vt);if(!nuit)focusLast()}
function rang(k){for(var j=0;j<RG.length;j++)if(RG[j].k===k)return j;return -1}
/* Retour sur l'accueil : d'une catégorie vers sa case, puis tout en haut ; faux quand on y est déjà (l'application se ferme). */
function remonte(){var c=rang('cats'),i;if(sr<0){focusLast();return true}if(sr>c)for(i=0;i<lists.cats.length;i++)if(lists.cats[i].id===RG[sr].k){sel(c,i);return true}if(sr>0){sel(0,0);return true}return false}
function focusLast(){var r=0,i=0;if(last)for(var j=0;j<RG.length;j++)if(RG[j].k===last[0]){r=j;i=last[1]}sel(r,i)}
var suite=get('meridiens-tv-suite','1')==='1';
function lab2(){txt('oNext','Lecture à la suite : '+(suite?'oui':'non'))}
$('oNext').onclick=function(){suite=!suite;set('meridiens-tv-suite',suite?'1':'0');lab2()};
$('oTimer').onclick=$('bTimer').onclick=function(){nextTimer()};

/* ---------- lecture ---------- */
var cur=null,queue=[],qi=0,YP=null,ytReady=false,lines=null,li=-1,hideT,force=false;
function start(x,i,list){
 if(x.k==='c'){sel(rang(x.id),0);return}
 if(x.k==='m'){queue=lists[x.liste];force=true;setTimer(x.min);
  var j=0;while(j<queue.length-1&&queue[j].k==='a'&&get('meridiens-'+queue[j].n+'-done','')==='1')j++;
  go(j);if(x.dark)setTimeout(function(){if(cur)night('')},6000);return}
 /* « Reprendre » : la suite est celle de la catégorie */
 if(list==='suite')D.cats.forEach(function(c){var j=lists[c.id].indexOf(x);if(j>=0){list=c.id;i=j}});
 queue=lists[list];force=false;go(i);
}
function go(i){
 qi=i;var x=queue[i];save();if(cur&&cur.k!==x.k)stopAll();var was=!!cur;cur=x;joues.push(x);
 show('home',false);show('play',true);show('aud',x.k==='a');show('stage',x.k==='v');show('bDark',x.k==='a');show('bNext',qi<queue.length-1);
 txt('t3','');txt('t2',x.titre);
 if(!was)history.pushState({p:1},'',location.pathname+'#lecture');
 bar();if(x.k==='a')audio(x);else video(x);if(!nuit)foc($('bPlay'));sauve=Date.now();tick();
}
function illustre(x){var v=x.k==='a'&&IMG&&IMG[x.n];show('ill',!!v);if(v){var m=$('ill').firstChild;m.style.objectPosition=v[2]||'';m.src=v[0].replace('/330px-','/500px-');txt('icr',v[1])}}
function audio(x){
 illustre(x);
 txt('ak',x.sur);txt('at',x.titre);lines=null;li=-1;for(var j=0;j<3;j++)ligne(j,'');
 A.src='../'+x.audio;var p=pos(x);A.onloadedmetadata=function(){if(p>5&&p<A.duration-20)A.currentTime=p};
 var r=A.play();if(r&&r['catch'])r['catch'](function(){txt('bPlay','Lecture')});
 var n=x.audio.replace(/^audio\//,'').replace(/\.mp3$/,'');
 function ok(){if(cur===x&&window.LYR&&window.LYR[n])lines=window.LYR[n]}
 if(window.LYR&&window.LYR[n])ok();else{var s=document.createElement('script');s.src='../lyrics/'+n+'.js';s.onload=ok;document.head.appendChild(s)}
}
A.onended=function(){if(!cur||cur.k!=='a')return;set('meridiens-'+cur.n+'-done','1');set('meridiens-'+cur.n+'-pos','0');next(true)};
A.onerror=function(){if(cur&&cur.k==='a'&&A.getAttribute('src'))toast('Ce podcast ne se charge pas')};
function api(cb,ko){if(ytReady)return cb();var s=document.createElement('script'),to=setTimeout(ko,15000);window.onYouTubeIframeAPIReady=function(){clearTimeout(to);ytReady=true;cb()};s.onerror=function(){clearTimeout(to);ko()};s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)}
function bad(x){if(cur!==x)return;YP=null;$('stage').innerHTML='';var d=el('div','','Cette vidéo ne se lance pas sur ta télé.');d.id='fail';$('stage').appendChild(d);bar(true)}
function video(x){
 var from=pos(x);
 if(YP&&YP.loadVideoById){YP.loadVideoById({videoId:x.id,startSeconds:from});return}
 $('stage').innerHTML='';$('stage').appendChild(el('div')).id='yt';
 api(function(){if(cur!==x)return;
  YP=new YT.Player('yt',{width:'100%',height:'100%',videoId:x.id,playerVars:{autoplay:1,playsinline:1,rel:0,hl:'fr',controls:0,disablekb:1,fs:0,iv_load_policy:3,start:Math.floor(from),origin:location.origin},events:{
   onReady:function(e){e.target.playVideo();$('bPlay').focus()},
   onError:function(){if(suite||force){toast('Vidéo indisponible, je passe à la suivante');next(true)}else bad(cur)},
   onStateChange:function(e){if(e.data===0){var o=obj('meridiens-videos-temps');delete o[cur.id];set('meridiens-videos-temps',JSON.stringify(o));var s=obj('meridiens-videos');s[cur.id]={vu:true,d:Date.now()};set('meridiens-videos',JSON.stringify(s));next(true)}else if(e.data===2)bar(true);else if(e.data===1)bar()}}});
 },function(){bad(x)});
}
function next(auto){
 var n=qi+1;if(nuit)while(n<queue.length&&queue[n].k!=='a')n++; /* écran noir : on saute les vidéos */
 if(auto&&!(suite||force)||n>=queue.length){save();stopAll();if(auto&&nuit){sleep();return}back();return}
 go(n);
}
function stopAll(){A.pause();A.removeAttribute('src');if(YP){try{YP.destroy()}catch(e){}YP=null}$('stage').innerHTML='';clearTimeout(hideT);clearTimeout(tk);eveille(false)}
function now(){return !cur?0:cur.k==='a'?A.currentTime||0:(YP&&YP.getCurrentTime?YP.getCurrentTime()||0:0)}
function len(){return !cur?0:cur.k==='a'?A.duration||0:(YP&&YP.getDuration?YP.getDuration()||0:0)}
function playing(){return !!cur&&(cur.k==='a'?!A.paused:!!(YP&&YP.getPlayerState&&YP.getPlayerState()===1))}
function seek(d){var t=Math.max(0,Math.min(now()+d,len()-2));if(cur.k==='a')A.currentTime=t;else if(YP&&YP.seekTo)YP.seekTo(t,true);bar();tick()}
function toggle(){var on=playing();if(cur.k==='a'){if(on)A.pause();else A.play()}else if(YP&&YP.playVideo){if(on)YP.pauseVideo();else YP.playVideo()}setTimeout(tick,60)}
function save(){if(!cur)return;var t=now(),d=len();if(t<3||!d)return;if(cur.k==='a'){if(t<d-5)set('meridiens-'+cur.n+'-pos',String(t))}else{var o=obj('meridiens-videos-temps');if(t>d-20)delete o[cur.id];else o[cur.id]=Math.floor(t);set('meridiens-videos-temps',JSON.stringify(o))}}
/* Une seule horloge, seulement pendant une lecture, et plus lente quand il n'y a rien à montrer. */
var tk,sauve=0,barre=true,eveil=false,P3=$('ly').children,PI=$('prog').firstChild;
function eveille(v){if(APP&&v!==eveil){eveil=v;APP.ecran(v)}}
function ligne(j,t){var p=P3[j];if(p.t!==t){p.t=t;p.textContent=t}}
function tick(){
 clearTimeout(tk);if(!cur)return;var on=playing();eveille(on);
 if(on&&Date.now()-sauve>10000){sauve=Date.now();save()}
 if(!nuit&&(barre||cur.k==='a')){
  var t=now(),d=len();txt('t1',mmss(t));txt('t3',d?mmss(d):'');txt('bPlay',on?'Pause':'Lecture');
  var w=d?Math.round(1000*t/d)/1000:0;if(PI.w!==w){PI.w=w;PI.style.transform='scaleX('+w+')'}
  if(cur.k==='a'&&lines){var i=li;if(i>=0&&lines[i][0]>t+.2)i=-1;while(i+1<lines.length&&lines[i+1][0]<=t+.2)i++;
   if(i!==li){li=i;for(var j=0;j<3;j++){var l=lines[i-1+j];ligne(j,l?l[1]:'')}}}}
 tk=setTimeout(tick,nuit?2000:cur.k==='a'&&lines&&on?400:barre?700:2000)}
function bar(stay){
 if(!cur)return;if(!barre){barre=true;$('play').classList.add('bar');tick()}
 if(!nuit&&!$('btns').contains(document.activeElement))foc($('bPlay'));
 clearTimeout(hideT);if(cur.k==='v'&&!stay)hideT=setTimeout(function(){if(cur&&cur.k==='v'&&playing()){barre=false;$('play').classList.remove('bar')}},6000)}
$('bPlay').onclick=toggle;$('bBack').onclick=function(){seek(-15)};$('bFwd').onclick=function(){seek(30)};$('bNext').onclick=function(){next(false)};
$('bDark').onclick=function(){night('')};$('bHome').onclick=function(){back()};$('night').onclick=wake;
/* si le retour en arrière du navigateur ne répond pas, on quitte la lecture quand même */
function back(){if(location.hash!=='#lecture'){leave();return}var x=cur;history.back();setTimeout(function(){if(cur&&cur===x&&location.hash==='#lecture'){history.replaceState(null,'',location.pathname);leave()}},600)}
function leave(){save();stopAll();cur=null;home()}
window.addEventListener('popstate',function(){if(nuit)jour();if(cur||VU.play)leave()});
window.addEventListener('pagehide',save);
if(APP){
 window.MER_TOUCHE=function(t){
  if(t==='dort'){save();if(cur&&cur.k==='v'&&YP&&YP.pauseVideo)YP.pauseVideo();return true}
  if(nuit){wake();return true}
  if(!cur)return t==='retour'&&remonte();
  if(t==='retour'||t==='arret')back();else if(t==='lecture'){toggle();bar()}else if(t==='avance')seek(30);else if(t==='recule')seek(-15);else if(t==='suivant'&&qi<queue.length-1)next(false);
  return true};
 /* état de l'enregistrement : affiché seulement sur l'accueil, et on arrête de demander une fois tout enregistré */
 var fini=0;(function etat(){if(!cur){var e=APP.etat().split('/'),n=+e[0],m=+e[1];fini=m&&n>=m?fini+1:0;
  txt('etat',!m?'':n>=m?'✓ '+m+' podcasts enregistrés sur la télé':e[2]==='place'?'Place insuffisante : '+n+' podcasts sur '+m+' enregistrés':'Enregistrement des podcasts : '+n+' sur '+m)}
  if(fini<12)setTimeout(etat,5000)})();
}
/* après un clic dans la vidéo, la télécommande revient à Méridiens */
window.addEventListener('blur',function(){setTimeout(function(){if(cur&&cur.k==='v'){window.focus();foc($('bPlay'))}},400)});

/* ---------- télécommande ---------- */
function libres(p){return Array.prototype.filter.call($(p).children,function(e){return VU[e.id]!==false})}
function move(dx,dy){
 var a=document.activeElement,B,i;
 if(cur||sr<0){B=libres(cur?'btns':'opts');i=B.indexOf(a);
  if(!cur&&i<0){focusLast();return}
  if(!cur&&dy>0){sel(0,Math.round(RG[0].x/CW));return}
  if(dx)i=Math.max(0,Math.min(B.length-1,i+dx));foc(B[i<0?0:i]);return}
 if(dx){if(RG[sr].c[si+dx])sel(sr,si+dx);return}
 var r=sr+dy;if(r>=RG.length)return;if(r<0){sr=-1;foc($('oTimer'));return}
 sel(r,Math.round((si*CW-RG[sr].x+RG[r].x)/CW))}
document.addEventListener('keydown',function(e){
 var k=e.keyCode,K=e.key;
 if(nuit){e.preventDefault();wake();return}
 var shown=barre;
 if(k>=37&&k<=40){e.preventDefault();if(cur&&!shown){bar();if(k===37)seek(-15);else if(k===39)seek(30);return}if(cur)bar(!playing());move(k===37?-1:k===39?1:0,k===38?-1:k===40?1:0);return}
 if(k===13&&cur&&!shown){e.preventDefault();toggle();bar(true);return}
 if(k===13&&cur){bar();return}
 if(k===27||k===8||k===461||k===10009||K==='GoBack'||K==='BrowserBack'){if(cur){e.preventDefault();back()}else if(remonte())e.preventDefault();return}
 if(!cur)return;
 if(k===415||k===19||k===10252||k===179||K==='MediaPlayPause'||K==='MediaPlay'||K==='MediaPause'){e.preventDefault();toggle();bar()}
 else if(k===413||K==='MediaStop'){back()}
 else if(k===417||K==='MediaFastForward')seek(30);
 else if(k===412||K==='MediaRewind')seek(-15);
 else if(K==='MediaTrackNext')next(false);
});
document.addEventListener('mousemove',function(){if(cur&&!barre)bar()});
if(location.hash)history.replaceState(null,'',location.pathname);
$('opts').addEventListener('focus',function(){sr=-1},true);
label();lab2();home();setTimeout(images,50);
})();
