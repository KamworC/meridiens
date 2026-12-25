/* Méridiens TV : écrit en JavaScript ancien (ES5) exprès, car les navigateurs de télé ont plusieurs années de retard. */
(function(){
function $(i){return document.getElementById(i)}
function get(k,d){try{var v=localStorage.getItem(k);return v===null?d:v}catch(e){return d}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function obj(k){try{return JSON.parse(get(k,'{}'))||{}}catch(e){return {}}}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e}
function show(i,v){$(i).classList[v?'remove':'add']('hide')}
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
var PAL=[['#0b3954','#1d6fa5'],['#7c2d12','#d9562b'],['#3b0764','#7c3aed'],['#064e3b','#0b9a6d'],['#831843','#db2777'],['#1e3a8a','#0891b2']];

/* ---------- minuterie d'endormissement ---------- */
var STEPS=[0,15,30,45,60,90],mins=0,endAt=0,fading=false;
function label(){var t=!mins?'🌙 Minuterie : non':'🌙 Arrêt dans '+Math.max(1,Math.ceil((endAt-Date.now())/60000))+' min';$('oTimer').textContent=t;$('bTimer').textContent=t}
function setTimer(m){mins=m;endAt=m?Date.now()+m*60000:0;if(fading){fading=false;vol(1)}label()}
function nextTimer(){var i=STEPS.indexOf(mins);setTimer(STEPS[(i+1)%STEPS.length]);toast(mins?'Arrêt automatique dans '+mins+' minutes':'Minuterie désactivée')}
function vol(f){try{A.volume=f}catch(e){}if(YP&&YP.setVolume)try{YP.setVolume(Math.round(100*f))}catch(e){}}
setInterval(function(){
 if(!mins)return;var left=endAt-Date.now();
 if(left<=0){sleep();return}
 if(left<40000&&playing()){fading=true;vol(Math.max(.05,left/40000))}
 label();
},1000);
function sleep(){setTimer(0);save();stopAll();vol(1);cur=null;night('Bonne nuit. Appuie sur une touche pour rallumer.');history.replaceState(null,'',location.pathname);home()}
function night(t){var s=$('night').firstChild;s.textContent=t||'';s.style.left=(10+Math.random()*50)+'vw';s.style.top=(10+Math.random()*70)+'vh';show('night',true);$('night').focus()}
function wake(){if($('night').classList.contains('hide'))return false;show('night',false);if(cur)bar();else focusLast();return true}
setInterval(function(){if(!$('night').classList.contains('hide')){var s=$('night').firstChild;s.style.left=(10+Math.random()*50)+'vw';s.style.top=(10+Math.random()*70)+'vh'}},60000);
var tt;function toast(t){$('toast').textContent=t;show('toast',true);clearTimeout(tt);tt=setTimeout(function(){show('toast',false)},2500)}

/* ---------- accueil ---------- */
var last=null,lists={},mxy='';
/* défilement sous un pointeur immobile : ne pas voler la sélection de la télécommande */
document.addEventListener('mousemove',function(e){mxy=mxy||(e.clientX+','+e.clientY)},true);
function pos(x){return x.k==='v'?(obj('meridiens-videos-temps')[x.id]||0):(parseFloat(get('meridiens-'+x.n+'-pos','0'))||0)}
function secs(d){var p=String(d).split(':'),s=0;for(var i=0;i<p.length;i++)s=s*60+(+p[i]||0);return s}
function card(x,i,list){
 var b=el('button','card'),c=PAL[i%PAL.length];b.style.background='linear-gradient(135deg,'+c[0]+','+c[1]+')';
 if(x.k==='v'){var im=new Image();im.onerror=function(){if(im.parentNode)im.parentNode.removeChild(im)};im.onload=function(){if(im.naturalWidth>200)b.classList.add('pic')};im.src='https://i.ytimg.com/vi/'+x.id+'/hqdefault.jpg';im.alt='';b.appendChild(im)}
 b.appendChild(el('span','sh'));if(x.e)b.appendChild(el('span','e',x.e));
 b.appendChild(el('span','t',x.titre));if(x.duree)b.appendChild(el('span','d',x.duree));
 var p=x.k==='m'?0:pos(x);if(p>5&&x.s){var q=el('span','p');q.style.width=Math.min(100,100*p/x.s)+'%';b.appendChild(q)}
 b.onfocus=function(){last=[list,i];$('hk').textContent=x.sur;$('ht').textContent=x.titre;$('hd').textContent=x.txt;reveal(b)};
 b.onmousemove=function(e){var z=e.clientX+','+e.clientY;if(z===mxy)return;mxy=z;if(document.activeElement!==b)b.focus()};b.setAttribute('aria-label',x.titre);
 b.onclick=function(){start(x,i,list)};
 return b;
}
function reveal(b){var l=b.parentNode,r=l.parentNode,R=$('rows');l.scrollLeft=Math.max(0,b.offsetLeft-window.innerWidth*.3);R.scrollTop=Math.max(0,r.offsetTop)}
var MODES=[
 {k:'m',e:'🌙',titre:'S\'endormir avec l\'histoire',sur:'Pour la nuit',txt:'Les podcasts d\'histoire à la suite, écran noir, arrêt automatique au bout de 45 minutes.',liste:'qrc',min:45,dark:true},
 {k:'m',e:'🌍',titre:'S\'endormir avec la géographie',sur:'Pour la nuit',txt:'Les grands thèmes à la suite, écran noir, arrêt automatique au bout de 45 minutes.',liste:'themes',min:45,dark:true},
 {k:'m',e:'🎬',titre:'Soirée documentaires',sur:'Pour la nuit',txt:'Les documentaires à la suite, arrêt automatique au bout de 60 minutes.',liste:'videos',min:60}
];
function home(){
 show('play',false);show('home',true);lists={modes:MODES,videos:D.videos,qrc:D.qrc,themes:D.themes,hs:D.hs};
 var all=D.videos.concat(D.qrc,D.themes,D.hs);lists.suite=all.filter(function(x){return pos(x)>20});
 var R=$('rows');R.innerHTML='';
 [['suite','Reprendre'],['modes','Pour s\'endormir'],['videos','Documentaires'],['qrc','Podcasts histoire et territoires'],['themes','Podcasts grands thèmes'],['hs','Hors-séries']].forEach(function(r){
  var L=lists[r[0]];if(!L.length)return;var d=el('div','row'),l=el('div','line');d.setAttribute('data-l',r[0]);d.appendChild(el('h2','',r[1]));L.forEach(function(x,i){l.appendChild(card(x,i,r[0]))});d.appendChild(l);R.appendChild(d)});
 R.appendChild(el('div','row'));R.lastChild.style.height='40vh';
 focusLast();
}
function focusLast(){var q=last&&document.querySelector('[data-l="'+last[0]+'"]');var c=q?q.querySelectorAll('.card')[last[1]]:null;(c||document.querySelector('.card')).focus()}
var suite=get('meridiens-tv-suite','1')==='1';
function lab2(){$('oNext').textContent='Lecture à la suite : '+(suite?'oui':'non')}
$('oNext').onclick=function(){suite=!suite;set('meridiens-tv-suite',suite?'1':'0');lab2()};
$('oTimer').onclick=$('bTimer').onclick=function(){nextTimer()};

/* ---------- lecture ---------- */
var cur=null,queue=[],qi=0,YP=null,ytReady=false,lines=null,li=-1,hideT,force=false;
function start(x,i,list){
 if(x.k==='m'){queue=lists[x.liste];force=true;setTimer(x.min);
  var j=0;while(j<queue.length-1&&queue[j].k==='a'&&get('meridiens-'+queue[j].n+'-done','')==='1')j++;
  go(j);if(x.dark)setTimeout(function(){if(cur)night('')},6000);return}
 /* « Reprendre » : la suite est celle de la série d'origine */
 if(list==='suite')['videos','qrc','themes','hs'].forEach(function(l){var j=lists[l].indexOf(x);if(j>=0){list=l;i=j}});
 queue=lists[list];force=false;go(i);
}
function go(i){
 qi=i;var x=queue[i];save();if(cur&&cur.k!==x.k)stopAll();var was=!!cur;cur=x;
 show('home',false);show('play',true);show('aud',x.k==='a');show('stage',x.k==='v');show('bDark',x.k==='a');show('bNext',qi<queue.length-1);
 $('t3').textContent='';$('t2').textContent=x.titre;
 if(!was)history.pushState({p:1},'',location.pathname+'#lecture');
 bar();if(x.k==='a')audio(x);else video(x);$('bPlay').focus();
}
function audio(x){
 $('ak').textContent=x.sur;$('at').textContent=x.titre;$('ly').innerHTML='';lines=null;li=-1;
 A.src='../'+x.audio;var p=pos(x);A.onloadedmetadata=function(){if(p>5&&p<A.duration-20)A.currentTime=p};
 var r=A.play();if(r&&r['catch'])r['catch'](function(){$('bPlay').textContent='Lecture'});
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
  YP=new YT.Player('yt',{width:'100%',height:'100%',videoId:x.id,playerVars:{autoplay:1,playsinline:1,rel:0,hl:'fr',start:Math.floor(from),origin:location.origin},events:{
   onReady:function(e){e.target.playVideo();$('bPlay').focus()},
   onError:function(){if(suite||force){toast('Vidéo indisponible, je passe à la suivante');next(true)}else bad(cur)},
   onStateChange:function(e){if(e.data===0){var o=obj('meridiens-videos-temps');delete o[cur.id];set('meridiens-videos-temps',JSON.stringify(o));var s=obj('meridiens-videos');s[cur.id]={vu:true,d:Date.now()};set('meridiens-videos',JSON.stringify(s));next(true)}else if(e.data===2)bar(true);else if(e.data===1)bar()}}});
 },function(){bad(x)});
}
function next(auto){
 if(auto&&!(suite||force)||qi>=queue.length-1){save();stopAll();if(auto&&!$('night').classList.contains('hide')){sleep();return}back();return}
 var dark=!$('night').classList.contains('hide');go(qi+1);if(dark)$('night').focus();
}
function stopAll(){A.pause();A.removeAttribute('src');if(YP){try{YP.destroy()}catch(e){}YP=null}$('stage').innerHTML='';clearTimeout(hideT)}
function now(){return !cur?0:cur.k==='a'?A.currentTime||0:(YP&&YP.getCurrentTime?YP.getCurrentTime()||0:0)}
function len(){return !cur?0:cur.k==='a'?A.duration||0:(YP&&YP.getDuration?YP.getDuration()||0:0)}
function playing(){return !!cur&&(cur.k==='a'?!A.paused:!!(YP&&YP.getPlayerState&&YP.getPlayerState()===1))}
function seek(d){var t=Math.max(0,Math.min(now()+d,len()-2));if(cur.k==='a')A.currentTime=t;else if(YP&&YP.seekTo)YP.seekTo(t,true);bar()}
function toggle(){var on=playing();if(cur.k==='a'){if(on)A.pause();else A.play()}else if(YP&&YP.playVideo){if(on)YP.pauseVideo();else YP.playVideo()}}
function save(){if(!cur)return;var t=now(),d=len();if(t<3||!d)return;if(cur.k==='a'){if(t<d-5)set('meridiens-'+cur.n+'-pos',String(t))}else{var o=obj('meridiens-videos-temps');if(t>d-20)delete o[cur.id];else o[cur.id]=Math.floor(t);set('meridiens-videos-temps',JSON.stringify(o))}}
var n=0;
setInterval(function(){
 if(!cur)return;var t=now(),d=len();$('t1').textContent=mmss(t);$('t3').textContent=d?mmss(d):'';$('prog').firstChild.style.width=(d?100*t/d:0)+'%';
 $('bPlay').textContent=playing()?'Pause':'Lecture';if(++n%10===0&&playing())save();
 if(cur.k==='a'&&lines){var i=-1;for(var j=0;j<lines.length;j++){if(lines[j][0]<=t+.2)i=j;else break}
  if(i!==li){li=i;var L=$('ly');L.innerHTML='';[i-1,i,i+1].forEach(function(j){if(j>=0&&lines[j])L.appendChild(el('p',j===i?'on':'',lines[j][1]))})}}
},500);
function bar(stay){if(!cur)return;$('play').classList.add('bar');if(!$('btns').contains(document.activeElement)&&$('night').classList.contains('hide'))$('bPlay').focus();clearTimeout(hideT);if(cur.k==='v'&&!stay)hideT=setTimeout(function(){if(cur&&cur.k==='v'&&playing())$('play').classList.remove('bar')},6000)}
$('bPlay').onclick=toggle;$('bBack').onclick=function(){seek(-15)};$('bFwd').onclick=function(){seek(30)};$('bNext').onclick=function(){next(false)};
$('bDark').onclick=function(){night('')};$('bHome').onclick=function(){back()};$('night').onclick=wake;
function back(){if(location.hash==='#lecture')history.back();else leave()}
function leave(){save();stopAll();cur=null;home()}
window.addEventListener('popstate',function(){show('night',false);if(cur||!$('play').classList.contains('hide'))leave()});
window.addEventListener('pagehide',save);
if(APP){
 window.MER_TOUCHE=function(t){
  if(t==='dort'){save();if(cur&&cur.k==='v'&&YP&&YP.pauseVideo)YP.pauseVideo();return true}
  if(!$('night').classList.contains('hide')){wake();return true}
  if(!cur)return false;
  if(t==='retour'||t==='arret')back();else if(t==='lecture'){toggle();bar()}else if(t==='avance')seek(30);else if(t==='recule')seek(-15);else if(t==='suivant'&&qi<queue.length-1)next(false);
  return true};
 var eveil=null;setInterval(function(){var p=playing();if(p!==eveil){eveil=p;APP.ecran(p)}
  var e=APP.etat().split('/'),n=+e[0],m=+e[1];$('etat').textContent=!m?'':n>=m?'✓ '+m+' podcasts enregistrés sur la télé':e[2]==='place'?'Place insuffisante : '+n+' podcasts sur '+m+' enregistrés':'Enregistrement des podcasts : '+n+' sur '+m},1000);
}
/* après un clic dans la vidéo, la télécommande revient à Méridiens */
window.addEventListener('blur',function(){setTimeout(function(){if(cur&&cur.k==='v'){window.focus();$('bPlay').focus()}},400)});

/* ---------- télécommande ---------- */
function vis(L){return Array.prototype.filter.call(L,function(e){return e.offsetParent!==null})}
function move(dx,dy){
 var a=document.activeElement;
 if(cur){var B=vis($('btns').querySelectorAll('.pill')),i=B.indexOf(a);if(dx)i=Math.max(0,Math.min(B.length-1,i+dx));B[i<0?0:i].focus();return}
 var rows=[vis($('opts').querySelectorAll('.pill'))];Array.prototype.forEach.call(document.querySelectorAll('.line'),function(l){rows.push(l.querySelectorAll('.card'))});
 var r=-1,c=0;for(var y=0;y<rows.length;y++)for(var x=0;x<rows[y].length;x++)if(rows[y][x]===a){r=y;c=x}
 if(r<0){focusLast();return}
 if(dx){var t=rows[r][c+dx];if(t)t.focus();return}
 var R=rows[r+dy];if(!R)return;
 if(r===0||r+dy===0){R[0].focus();return}
 var ax=a.getBoundingClientRect().left,best=R[0],bd=1e9;Array.prototype.forEach.call(R,function(e){var z=Math.abs(e.getBoundingClientRect().left-ax);if(z<bd){bd=z;best=e}});best.focus();
}
document.addEventListener('keydown',function(e){
 var k=e.keyCode,K=e.key;
 if(!$('night').classList.contains('hide')){e.preventDefault();wake();return}
 var shown=$('play').classList.contains('bar');
 if(k>=37&&k<=40){e.preventDefault();if(cur&&!shown){bar();if(k===37)seek(-15);else if(k===39)seek(30);return}if(cur)bar(!playing());move(k===37?-1:k===39?1:0,k===38?-1:k===40?1:0);return}
 if(k===13&&cur&&!shown){e.preventDefault();toggle();bar(true);return}
 if(k===13&&cur){bar();return}
 if(k===27||k===8||k===461||k===10009||K==='GoBack'||K==='BrowserBack'){if(cur){e.preventDefault();back()}return}
 if(!cur)return;
 if(k===415||k===19||k===10252||k===179||K==='MediaPlayPause'||K==='MediaPlay'||K==='MediaPause'){e.preventDefault();toggle();bar()}
 else if(k===413||K==='MediaStop'){back()}
 else if(k===417||K==='MediaFastForward')seek(30);
 else if(k===412||K==='MediaRewind')seek(-15);
 else if(K==='MediaTrackNext')next(false);
});
document.addEventListener('mousemove',function(){if(cur&&!$('play').classList.contains('bar'))bar()});
if(location.hash)history.replaceState(null,'',location.pathname);
label();lab2();home();
})();
