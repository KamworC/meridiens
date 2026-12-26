/* Méridiens · transfert.js : passer sa progression d'un Méridiens à l'autre (copier ici, coller là-bas). */
(function(){
if(!window.EXO||!window.EXO.H||!window.EXO.H.fusion)return;
const X=window.EXO,H=X.H,esc=H.esc,$=id=>document.getElementById(id);
const HORS=!!window.MER_HORS;
const dump=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&/^(meridiens|ad)-/.test(k))o[k]=localStorage.getItem(k)}return JSON.stringify({app:'meridiens',v:1,date:new Date().toISOString(),data:o})};
function page(){
 document.title='Transférer ma progression · Méridiens';
 $('exView').innerHTML=`<div class="x-wrap"><p class="meta"><b>Mon suivi</b></p><h1>Transférer ma progression</h1>
 <p class="x-intro">Cartes, scores, notes et brouillons passent d'un Méridiens à l'autre par un copier-coller. Rien n'est effacé : les deux historiques sont réunis.</p>
 <div class="p-sv" style="max-width:760px"><h2 style="margin-top:0">1. Là où se trouve ta progression</h2><p>Ouvre cette page (« Transférer ma progression ») et touche ce bouton.${window.MER_APP?' Depuis un ordinateur, envoie-toi ensuite le texte copié par mail.':''}</p>
 <button class="x-btn${HORS?' alt':''}" id="tcopy">Copier ma progression</button><div id="tmsg1" aria-live="polite" class="x-muted" style="margin-top:8px"></div></div>
 <div class="p-sv" style="max-width:760px;margin-top:16px"><h2 style="margin-top:0">2. Là où tu veux la retrouver</h2><p>Colle le texte dans la case, puis valide.</p>
 <textarea id="tin" class="vd-note" style="min-height:90px" placeholder="Colle ici" aria-label="Progression à coller"></textarea>
 <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px">${HORS&&navigator.clipboard&&navigator.clipboard.readText?'<button class="x-btn" id="tcol">Coller et ajouter</button>':''}<button class="x-btn alt" id="tok">Ajouter à ce Méridiens</button></div><div id="tmsg2" aria-live="polite" class="x-muted" style="margin-top:8px"></div></div></div>`;
 $('tcopy').onclick=()=>{const t=dump(),n=Object.keys(JSON.parse(t).data).length;
  const main=()=>{$('tmsg1').innerHTML='<p>Sélectionne tout ce texte et copie-le :</p><textarea readonly style="width:100%;min-height:90px"></textarea>';const a=$('tmsg1').querySelector('textarea');a.value=t;a.focus();a.select()};
  try{navigator.clipboard.writeText(t).then(()=>{$('tmsg1').innerHTML='Copié ('+n+' éléments). '+(HORS?'Passe à l\'étape 2 sur l\'autre Méridiens.':'<a href="https://kamworc.github.io/meridiens/#transfert" target="_blank" rel="noopener">Ouvre le nouveau Méridiens</a> et colle-le à l\'étape 2.')},main)}catch(_){main()}};
 const col=$('tcol');if(col)col.onclick=()=>navigator.clipboard.readText().then(t=>{$('tin').value=t;$('tok').click()},()=>{$('tmsg2').textContent='Appuie longuement dans la case, puis choisis Coller.'});
 $('tok').onclick=()=>{let o;try{o=JSON.parse($('tin').value.trim())}catch(_){}
  if(!o||o.app!=='meridiens'||!o.data){$('tmsg2').textContent='Ce texte n\'est pas une progression Méridiens complète. Recopie-le depuis l\'étape 1.';return}
  const n=H.fusion(o);$('tin').value='';$('tmsg2').innerHTML='C\'est fait : '+n+' éléments ajoutés. <a href="#historique">Voir mon historique</a>'};
}
X.add(/^#transfert$/,'historique',page);
/* Première visite sur la version avec lecteur : proposer de récupérer sa progression. */
function hint(){if(!HORS||window.MER_APP||$('thint'))return;let has=false;for(let i=0;i<localStorage.length;i++)if(/^meridiens-(cartes|act|qcm|err)$/.test(localStorage.key(i)))has=true;if(has)return;
 const h=$('home');if(!h)return;const p=document.createElement('p');p.id='thint';p.className='vd-tip';p.style.margin='18px auto';p.innerHTML='<b>Première visite ici ?</b> <a href="#transfert">Récupère ta progression</a> de l\'ancien Méridiens.';const s=h.querySelector('.hero');s?s.insertAdjacentElement('afterend',p):h.prepend(p)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hint);else hint();
})();
