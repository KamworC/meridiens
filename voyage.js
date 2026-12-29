/* Méridiens · voyage.js : « Voyageur du temps », jeu d'exploration (29/12/2026). Décors : voyage-decors.js, chargé avant.
   #voyage (accueil), #voyage-1789 (partie). Sauvegarde : meridiens-voyage {p:{1789:partie en cours}, h:[{d,e,p}]}.
   Un épisode = une entrée de EPI : lieux avec date, témoins (gens), objets (vrai:1 = d'époque, sinon intrus), faille (énigme).
   Énigmes : cadrans, trous, tri, texte. Le rapport final fait trier arguments, contexte et hors-sujet. */
(function(){
const X=window.EXO,A=window.VT_ART;if(!X||!X.H||!A)return;
const {S,esc,act,err,refHref,shuffle}=X.H,$=id=>document.getElementById(id),view=()=>$('exView');
const typo=t=>esc(t).replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0');
const pl=(n,m)=>n+' '+m+(n>1?'s':'');
const CLE='meridiens-voyage',MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dl=d=>d[0]+' '+MOIS[d[1]-1];
const NOIR={c:'#23262c',w:'#2c2f36',p:'#23262c',b:'#23262c'};

const EPI={1789:{ref:'b13',an:1789,titre:'1789, l\'année déréglée',
ordre:['Contrôleur, des fraudeurs du temps ont glissé des objets d\'autres époques dans l\'année 1789. L\'Histoire se déchire.','Ta mission, dans cinq lieux : interroger les témoins, saisir ce qui n\'est pas d\'époque et réparer la faille.','Attention, certains objets paraissent louches mais sont bien de 1789. Pour partir, règle ta montre sur la bonne date.'],
lieux:[
{id:'versailles',date:[5,5],lieu:'Versailles, salle des Menus-Plaisirs',titre:'Les États généraux',appel:'Louis XVI ouvre les États généraux, à Versailles.',
 arrivee:'La séance va commencer. Clergé à gauche, noblesse à droite, et le tiers état tout au fond, en noir.',
 fond:()=>A.D.versailles(),avant:()=>A.D.versaillesAv(),faille:[1085,330,.95],
 gens:[
 {id:'roi',nom:'Louis XVI',x:600,y:645,s:1.06,o:{c:'#c7a14a',w:'#f6efdc',p:'#c7a14a',or:1,cordon:'#4f8fd0',coif:'perr',ch:'plume',d:'hanche'},
  dit:['Les caisses de l\'État sont vides et la dette est énorme. Il me faut de nouveaux impôts.','J\'ai donc réuni les États généraux. Ils ne s\'étaient pas tenus depuis 1614 !'],note:['Pourquoi les États généraux ?','L\'État est au bord de la faillite. La réunion précédente datait de 1614.']},
 {id:'cure',nom:'Un curé de campagne',x:330,y:755,s:1.08,o:{sout:'#23222a',coif:'court',hr:'#8b6a4c',g:'plie'},
  dit:['Le clergé a environ 300 députés, la noblesse aussi. Mais nous, les simples curés, nous vivons comme nos paroissiens.','Voici le cahier de doléances de mon village. Le royaume en a rédigé près de 60 000 ! Donne-le à un député du tiers état.'],donne:'cahier',note:['Les deux ordres privilégiés','Clergé : environ 300 députés. Noblesse : environ 300 députés.']},
 {id:'depute',nom:'Un député du tiers état',x:905,y:760,s:1.08,o:{...NOIR,coif:'court',hr:'#5a4031',ch:'tri',d:'plie'},veut:'cahier',
  attend:['Nous représentons presque toute la nation, et on nous place au fond de la salle !','As-tu un cahier de doléances à me montrer ? Je veux savoir ce que demande le pays.'],
  dit:['« Que l\'impôt soit payé par tous. » Voilà ce que demande le pays !','Le tiers état, c\'est environ 98 % des Français et 600 députés, autant que les deux autres ordres réunis.','Mais si chaque ordre n\'a qu\'une voix, nous perdons toujours à 2 contre 1. Nous voulons le vote par tête : un député, une voix.'],note:['Le tiers état','Environ 98 % des Français, 600 députés. Il réclame le vote par tête et non par ordre.']}],
 objets:[
 {id:'tricolore',x:134,y:350,s:1,nom:'Un drapeau tricolore',d:'Bleu, blanc, rouge, accroché bien haut dans la salle du roi.',e:'La cocarde tricolore apparaît en juillet 1789, après la Bastille. Le drapeau, lui, date de 1794.'},
 {id:'napoleon',x:838,y:300,s:.95,nom:'Un portrait de Napoléon',d:'Il porte la couronne de laurier et le manteau du sacre.',e:'Le sacre a lieu le 2 décembre 1804. En mai 1789, Bonaparte a 19 ans et n\'est que lieutenant d\'artillerie.'},
 {id:'lys',x:366,y:300,s:1,vrai:1,nom:'Une bannière à fleurs de lys',d:'Des fleurs d\'or sur fond blanc.',e:'La fleur de lys est l\'emblème des rois de France. Rien à signaler.'},
 {id:'rapport',x:768,y:604,s:.72,vrai:1,nom:'Un gros rapport financier',d:'Signé Necker. Il parle de comptes et de déficit.',e:'Necker, le ministre des finances, lit un interminable rapport sur le déficit le 5 mai 1789. Le tiers état attendait qu\'on parle du vote.'}],
 enigme:{type:'cadrans',titre:'Le règlement de la séance est brouillé',aide:'Touche une case pour changer sa valeur.',votes:1,
  l:[['Députés du clergé',['environ 600','environ 100','environ 300'],2],['Députés de la noblesse',['environ 600','environ 300','environ 100'],1],['Députés du tiers état',['environ 100','environ 300','environ 600'],2],['Vote selon la tradition',['par tête','par ordre'],1],['Vote réclamé par le tiers état',['par ordre','par tête'],1]],
  fin:'Par ordre, les privilégiés gagnent à 2 contre 1. Par tête, c\'est 600 contre 600 : quelques curés suffisent à tout faire basculer. Voilà pourquoi mai et juin 1789 tournent au bras de fer.'}},
{id:'paume',date:[20,6],lieu:'Versailles, salle du Jeu de paume',titre:'Le serment',appel:'Le tiers état trouve porte close et prête serment au Jeu de paume.',
 arrivee:'Quel vacarme ! Les députés ont envahi une salle de sport. Tous lèvent le bras vers l\'homme debout sur la table.',
 fond:()=>A.D.paume(),avant:()=>A.D.paumeAv(),faille:[908,455,.9],
 gens:[
 {id:'bailly',nom:'Bailly, président de l\'Assemblée',x:606,y:642,s:.98,o:{...NOIR,c:'#1c1e24',coif:'perr',d:'leve',g:'plie'},
  dit:['Ce matin, notre salle était fermée et gardée par des soldats. Nous sommes donc venus ici, au Jeu de paume, à Versailles.','Je dois lire le serment, mais le texte est déchiré ! Retrouve ses trois morceaux dans la salle.'],note:['Le lieu du serment','Le Jeu de paume est à Versailles, pas à Paris.']},
 {id:'sieyes',nom:'L\'abbé Sieyès',x:372,y:752,s:1.08,o:{sout:'#2a2932',coif:'court',hr:'#b9b0a0',g:'tendu'},
  dit:['Il y a trois jours, le 17 juin, le tiers état s\'est proclamé Assemblée nationale.','Le pouvoir ne vient donc plus du roi, il vient de la nation. C\'est cela, la souveraineté nationale.'],note:['17 juin 1789','Le tiers état se proclame Assemblée nationale : naissance de la souveraineté nationale.']},
 {id:'dauch',nom:'Martin-Dauch, député',x:1000,y:760,s:1.08,o:{c:'#4a3f36',w:'#6b5a48',p:'#33291f',coif:'court',hr:'#4a3527',d:'hanche',g:'plie',triste:1},
  dit:['Moi, je refuse de jurer. Je n\'obéis qu\'aux décisions approuvées par le roi.','Je suis bien le seul, sur presque 600 députés. Et note-le : personne ici ne réclame la République.'],note:['Ce que veulent les députés','Une Constitution pour limiter le roi. Personne ne demande encore la République.']}],
 objets:[
 {id:'devise',x:200,y:372,s:.95,nom:'Une devise peinte sur le mur',d:'« Liberté, Égalité, Fraternité. »',e:'La devise n\'est proposée qu\'en 1790. Elle devient officielle avec la IIe République, en 1848.'},
 {id:'guillotine',x:1130,y:700,s:.95,nom:'Une maquette de guillotine',d:'Une lame, deux montants. Un modèle réduit très soigné.',e:'La guillotine sert pour la première fois en avril 1792.'},
 {id:'raquette',x:100,y:690,s:.95,vrai:1,nom:'Une raquette de tennis',d:'Un cadre en bois, un cordage, et une petite balle.',e:'Le jeu de paume est l\'ancêtre du tennis et se joue déjà à la raquette. Elle est chez elle ici !'},
 {id:'parapluie',x:912,y:182,s:.8,vrai:1,nom:'Un parapluie',d:'Un curieux le tient à la fenêtre, malmené par le vent.',e:'Le parapluie s\'utilise déjà à Paris au XVIIIe siècle. Surprenant, mais d\'époque.'}],
 morceaux:[[238,532],[700,728],[466,282]],
 enigme:{type:'trous',titre:'Le serment est en morceaux',aide:'Touche un mot pour le placer dans le premier vide.',
  t:['L\'',0,' jure de ne jamais ',1,' et de se rassembler partout où il le faudra, jusqu\'à ce que ',2,' du royaume soit établie.'],r:['Assemblée nationale','se séparer','la Constitution'],x:['la République','Convention nationale','payer l\'impôt'],
  fin:'Le roi finit par céder. Le 9 juillet, l\'Assemblée se dit « constituante » : elle va écrire la Constitution. La monarchie absolue a vécu.'}},
{id:'bastille',date:[14,7],lieu:'Paris, faubourg Saint-Antoine',titre:'La Bastille',appel:'Paris se soulève et marche sur la Bastille.',
 arrivee:'De la fumée, des cris, des canons. La foule est au pied de la forteresse et le pont-levis est levé.',
 fond:st=>A.D.bastille(st.k.eiffel?'':obj('eiffel'))+A.D.pont(st.k.chaine),avant:()=>A.D.bastilleAv(),faille:[672,545,.72],
 gens:[
 {id:'menuisier',nom:'Un menuisier du faubourg',x:290,y:758,s:1.1,o:{c:'#7a5a3c',w:'#d9cdb2',pant:'#5a6b7a',coif:'court',hr:'#3d2a1d',ch:'rond',chc:'#4a3a2a',tabl:'#b08a5a',d:'leve',barbe:'#3d2a1d'},
  dit:['Le 11 juillet, le roi a renvoyé Necker, le ministre aimé du peuple. Et des troupes entourent Paris. On craint un coup de force !','Ce matin, nous avons pris environ 30 000 fusils aux Invalides. Mais il nous manque la poudre, et elle est dans la Bastille.','Prends ma hache et coupe la chaîne du pont-levis !'],donne:'hache',note:['Pourquoi la Bastille ?','Necker renvoyé le 11 juillet, troupes autour de Paris. La foule a des fusils et cherche de la poudre.']},
 {id:'garde',nom:'Un garde-française',x:900,y:765,s:1.08,o:{c:'#2c4b8f',w:'#f4efe2',p:'#f4efe2',coif:'perr',ch:'tri',gal:'#f4efe2',band:'#f4efe2',epau:'#c23a30'},
  dit:['J\'étais soldat du roi. Aujourd\'hui, je passe du côté du peuple, avec nos canons.','Il n\'y a que sept prisonniers là-dedans ! Mais c\'est un symbole : le roi pouvait y enfermer quelqu\'un sans jugement.'],note:['Ce que symbolise la Bastille','L\'arbitraire royal : on y enfermait sans jugement. Il ne restait que 7 prisonniers.']},
 {id:'launay',nom:'De Launay, gouverneur de la Bastille',x:767,y:188,s:.55,z:[-72,-330,144,340],o:{c:'#8f8a80',w:'#b3262e',p:'#8f8a80',or:1,coif:'perr',ch:'tri',g:'tendu',triste:1},
  dit:['Je n\'ai que 82 soldats invalides et une trentaine de Suisses. Je ne tiendrai pas la journée.','Si Paris prend la Bastille, le roi devra éloigner ses troupes. L\'Assemblée sera sauvée.'],note:['La conséquence du 14 juillet','Le roi recule et éloigne ses troupes : Paris a sauvé l\'Assemblée.']}],
 objets:[
 {id:'eiffel',x:300,y:384,s:1.35,loin:1,nom:'Une grande tour de fer',d:'Elle dépasse des toits, là-bas, vers l\'ouest.',e:'La tour Eiffel est construite pour l\'Exposition universelle de 1889, le centenaire de la Révolution. Cent ans trop tôt !'},
 {id:'marseillaise',x:463,y:420,s:.8,nom:'Une partition clouée au mur',d:'« La Marseillaise », prête à être chantée.',e:'Rouget de Lisle la compose à Strasbourg en avril 1792, quand la France entre en guerre contre l\'Autriche.'},
 {id:'canon',x:1078,y:716,s:1,vrai:1,nom:'Un canon',d:'Ses servants portent l\'uniforme bleu.',e:'Les gardes-françaises ont rejoint le peuple avec leurs canons. C\'est ce qui décide de la victoire.'},
 {id:'cocarde',x:112,y:712,s:1,vrai:1,nom:'Une cocarde bleue et rouge',d:'Deux couleurs seulement. Il en manque une, non ?',e:'Le bleu et le rouge sont les couleurs de Paris. Le blanc s\'ajoute juste après, et la cocarde devient tricolore.'}],
 cible:{id:'chaine',x:744,y:560,veut:'hache',nom:'La chaîne du pont-levis',non:'La chaîne est solide. Il faudrait un outil bien tranchant.',oui:'La chaîne cède, le pont-levis s\'abat dans un fracas énorme. Derrière la porte, la faille !',but:'Pont-levis'},
 enigme:{type:'cadrans',titre:'Le registre de la Bastille est falsifié',aide:'Touche une case pour changer sa valeur.',
  l:[['La foule vient chercher',['du pain','de l\'or','de la poudre'],2],['Prisonniers libérés',['300','7','1 789'],1],['La Bastille symbolise',['la richesse de l\'Église','l\'arbitraire royal','la misère de Paris'],1],['Conséquence',['le roi est arrêté','la République est proclamée','l\'Assemblée est sauvée'],2]],
  fin:'Ce soir-là, Louis XVI note « Rien » dans son carnet : il parlait de sa chasse. La fête nationale du 14 juillet, elle, date de 1880.'}},
{id:'nuit',date:[4,8],lieu:'Versailles, l\'Assemblée en pleine nuit',titre:'La nuit des privilèges',appel:'En une nuit, l\'Assemblée abolit les privilèges.',
 arrivee:'Il est près de minuit. Les nobles se bousculent à la tribune pour renoncer à leurs droits. On pleure, on s\'embrasse.',
 fond:()=>A.D.nuit(),avant:()=>A.D.nuitAv(),faille:[900,392,.95],
 gens:[
 {id:'courrier',nom:'Un courrier venu de province',x:300,y:765,s:1.1,o:{c:'#6b5136',w:'#a8946e',p:'#4a3a2a',coif:'court',hr:'#2e211a',ch:'rond',chc:'#3a2d22',band:'#33291f',d:'tendu'},
  dit:['Je n\'ai pas dormi depuis trois jours. Dans les campagnes, c\'est la Grande Peur !','Les paysans s\'arment, attaquent les châteaux et brûlent les papiers des seigneurs.'],note:['La cause de la nuit du 4 août','La Grande Peur de juillet : les paysans attaquent les châteaux. L\'Assemblée veut ramener le calme.']},
 {id:'noailles',nom:'Le vicomte de Noailles',x:795,y:690,s:1.04,o:{c:'#7a2438',w:'#efe3c6',p:'#4a1623',or:1,coif:'perr',d:'leve',g:'hanche'},
  dit:['Je suis noble, et c\'est moi qui ai proposé de supprimer les droits féodaux.','Corvées, justice du seigneur, droit de chasse : cette nuit, tout y passe. C\'est la fin de la société d\'ordres.'],note:['4 août 1789','Fin des privilèges et de la société d\'ordres : les Français deviennent égaux devant la loi et l\'impôt.']},
 {id:'eveque',nom:'Un évêque',x:420,y:690,s:1.02,o:{sout:'#6b2a83',rochet:'#fbf7ec',mos:'#7d3798',croix:'#e3b341',ch:'calotte',chc:'#6b2a83',coif:'court',hr:'#d8d2c4',triste:1,g:'plie'},
  dit:['Le clergé perd la dîme, l\'impôt qu\'il prélevait sur les récoltes.','Et les charges publiques ne s\'achèteront plus : les emplois de l\'État s\'ouvrent à tous. Tu devrais apprécier, contrôleur !'],note:['Ce qui change pour l\'État','Fin de la dîme et de la vente des charges : les emplois publics s\'ouvrent à tous.']}],
 objets:[
 {id:'departements',x:250,y:400,s:.95,nom:'Une carte des départements',d:'La France y est découpée en morceaux à peu près égaux.',e:'Les départements sont créés en 1790. En août 1789, la France est encore faite de provinces.'},
 {id:'code',x:702,y:694,s:.66,nom:'Un Code civil relié de rouge',d:'Un livre de lois, posé sur le tas de parchemins.',e:'Le Code civil est promulgué par Bonaparte en mars 1804.'},
 {id:'terrier',x:985,y:745,s:.8,vrai:1,nom:'Un parchemin scellé',d:'La liste de tout ce que les paysans doivent à leur seigneur.',e:'C\'est un terrier, le registre des droits du seigneur. Ce sont ces papiers que les paysans brûlent pendant l\'été 1789.'},
 {id:'clochette',x:606,y:446,s:.6,vrai:1,nom:'Une clochette en bronze',d:'Elle est posée sur le bureau du président.',e:'Le président de l\'Assemblée l\'agite pour obtenir le silence. Elle a beaucoup servi cette nuit-là.'}],
 enigme:{type:'tri',titre:'La liste des abolitions est mélangée',aide:'Qu\'est-ce qui disparaît cette nuit-là ?',o:['Aboli cette nuit','Pas encore'],
  l:[['La dîme versée au clergé',0,'Aboli cette nuit-là.'],['L\'esclavage dans les colonies',1,'Aboli en 1794, rétabli en 1802, aboli définitivement en 1848.'],['La justice rendue par les seigneurs',0,'Aboli cette nuit-là.'],['La monarchie',1,'Elle tombe en 1792 : la République date de septembre 1792.'],['La vente des charges publiques',0,'Aboli cette nuit-là : place au mérite.'],['Le droit de chasse réservé aux nobles',0,'Aboli cette nuit-là.']],
  fin:'Une nuance pour ta copie : beaucoup de droits féodaux devaient d\'abord être rachetés par les paysans. Ils ne disparaissent sans indemnité qu\'en 1793.'}},
{id:'atelier',date:[26,8],lieu:'Paris, l\'atelier d\'une imprimeuse',titre:'La Déclaration',appel:'L\'Assemblée adopte la Déclaration des droits de l\'homme et du citoyen.',
 arrivee:'Une odeur d\'encre. Sur le chevalet, deux tablettes, comme les Tables de la Loi. Mais leur texte clignote.',
 fond:()=>A.D.atelier(),avant:()=>'',faille:[730,390,1.3],
 gens:[
 {id:'lafayette',nom:'La Fayette',x:1000,y:812,s:1.14,o:{c:'#2c4b8f',w:'#f4efe2',p:'#f4efe2',coif:'perr',epau:'#e3b341',or:1,d:'plie'},
  dit:['Je me suis battu en Amérique. Dès le 11 juillet, j\'ai proposé une déclaration des droits, inspirée de la leur.','La nôtre compte 17 articles. Elle parle à tous les hommes, pas seulement aux Français.'],note:['La Déclaration','17 articles, une portée universelle. Inspirée des Lumières et de l\'Amérique.']},
 {id:'imprimeuse',nom:'L\'imprimeuse',x:430,y:805,s:1.14,o:{robe:'#3f6f86',c:'#4c8199',tab:'#efe4cc',coif:'court',hr:'#8a4a2a',ch:'bonnet',d:'plie'},
  dit:['Quelqu\'un a changé un mot dans chacun de mes articles ! Je ne peux pas imprimer ça.','Je connais les droits de l\'article 2 par cœur : liberté, propriété, sûreté, résistance à l\'oppression. L\'égalité, elle, est dans l\'article 1.'],note:['Article 2','Quatre droits naturels : liberté, propriété, sûreté, résistance à l\'oppression.']}],
 objets:[
 {id:'assignat',x:112,y:616,s:.8,nom:'Un billet de mille livres',d:'Du papier-monnaie tout neuf, marqué « assignat ».',e:'Les assignats sont créés en décembre 1789, gagés sur les biens de l\'Église. À quatre mois près, c\'était d\'époque !'},
 {id:'femme',x:404,y:212,s:.82,nom:'Une feuille qui sèche',d:'« Déclaration des droits de la femme et de la citoyenne. »',e:'Olympe de Gouges l\'écrit en septembre 1791, parce que la Déclaration de 1789 a oublié les femmes.'},
 {id:'amerique',x:258,y:602,s:.78,vrai:1,nom:'Un texte en anglais',d:'Il est daté du 4 juillet 1776.',e:'La Déclaration d\'indépendance des États-Unis a treize ans. Elle a inspiré La Fayette.'},
 {id:'pique',x:312,y:510,s:1.05,vrai:1,nom:'Un bonnet rouge sur une pique',d:'Il sert de modèle au graveur.',e:'Le bonnet phrygien, symbole antique de la liberté, figure sur le célèbre tableau de la Déclaration, peint par Le Barbier.'}],
 enigme:{type:'texte',titre:'Un mot est faux dans chaque article',aide:'Touche le mot intrus, puis choisis le bon.',
  l:[['Article 1','Les hommes naissent et demeurent libres et égaux en |richesse|.',['en droits','en richesse','en devoirs'],0],['Article 2','Ces droits sont la liberté, la propriété, |la fraternité|, et la résistance à l\'oppression.',['le travail','la sûreté','la fraternité'],1],['Article 3','Le principe de toute souveraineté réside essentiellement dans |le roi|.',['le roi','l\'Église','la nation'],2],['Article 6','La loi est l\'expression de |la volonté divine|.',['la volonté générale','la volonté divine','la tradition'],0]],
  fin:'Louis XVI refuse d\'abord ce texte. Il cède en octobre, quand les Parisiennes marchent sur Versailles. Il a toujours valeur constitutionnelle aujourd\'hui.'}}],
rapport:{q:'En quoi 1789 est-elle une rupture ?',aide:'Garde les trois arguments qui répondent vraiment à la question. Les trois autres sont des pièges de copie.',
 l:[['Le pouvoir passe du roi à la nation (17 juin).',1,'C\'est la souveraineté nationale.'],['Les caisses de l\'État sont vides et le roi réunit les États généraux.',0,'C\'est du contexte : une cause, pour l\'introduction. Cela ne dit pas ce qui change.'],['La société d\'ordres disparaît avec les privilèges (4 août).',1,'C\'est l\'égalité devant la loi.'],['La République est proclamée.',0,'Hors du sujet : c\'est en septembre 1792.'],['Des droits sont reconnus à tous les hommes (26 août).',1,'C\'est la Déclaration des droits de l\'homme et du citoyen.'],['Louis XVI monte sur le trône et tente des réformes.',0,'C\'est avant : il règne depuis 1774.']]}}};
const OBJ={cahier:['Cahier de doléances'],hache:['Hache']};

/* ---------- styles ---------- */
const st0=document.createElement('style');st0.textContent=`
html:has(#exView:not([hidden]) .vt){overflow:hidden}
.vt{position:fixed;inset:0;z-index:55;background:#081a26;color:#f3f6f8;display:flex;flex-direction:column;font:16px/1.45 Inter,system-ui,sans-serif;color-scheme:dark;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
.vt button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;touch-action:manipulation}.vt :focus-visible{outline:3px solid #ffb199;outline-offset:2px}
.vt-h{display:flex;align-items:center;gap:10px;padding:calc(6px + env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) 6px max(8px,env(safe-area-inset-left,0px))}
.vt-h>div{flex:1;min-width:0}.vt-h b{display:block;font:800 17px/1.2 Plus Jakarta Sans,system-ui,sans-serif}.vt-h span{display:block;font-size:13px;color:#a9bfcc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vt-h button{flex:none;min-width:44px;height:44px;border-radius:14px;display:grid;place-items:center}.vt-h .cn{background:#16384b;padding:0 14px;font-weight:600;font-size:14px;display:flex;gap:6px;align-items:center}
.vt-b{display:flex;gap:6px;padding:2px 12px 8px;overflow-x:auto;scrollbar-width:none}.vt-b span{flex:none;background:#12303f;border-radius:999px;padding:5px 11px;font-size:13px;font-weight:600;color:#cfdee7}.vt-b .ok{background:#17633f;color:#fff}
.vt-s{flex:1;min-height:0;position:relative}.vt-d{position:absolute;inset:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior:contain;text-align:center}.vt-d::-webkit-scrollbar,.vt-b::-webkit-scrollbar{display:none}
.vt-d>svg{height:100%;width:auto;aspect-ratio:4/3;display:inline-block;vertical-align:top;max-width:none}
.vt .h{cursor:pointer;outline:0}.vt .h:focus-visible .z{stroke:#ffb199;stroke-width:4}.vt .z{fill:transparent}
.vt-lp .z{stroke:#ffe58a;stroke-width:4;stroke-opacity:0;animation:vtlp .7s 4 alternate}@keyframes vtlp{to{fill:rgba(255,229,138,.38);stroke-opacity:1}}/* pas de filter : Safari l'ignore à l'intérieur d'un SVG */
.vt-fa{animation:vtfa 1.6s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:center}@keyframes vtfa{from{transform:scale(.94);opacity:.8}to{transform:scale(1.06);opacity:1}}
.vt-fl{animation:vtfl .5s infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes vtfl{to{transform:scale(.86,1.12)}}.vt-lu{animation:vtlu 1.3s infinite alternate}@keyframes vtlu{to{opacity:.72}}
.vt-rid,.vt-flot{animation:vtri 3.2s infinite alternate ease-in-out;transform-box:fill-box;transform-origin:0 0}@keyframes vtri{from{transform:skewX(-2deg)}to{transform:skewX(5deg)}}
.vt-fum{animation:vtfu 7s infinite alternate ease-in-out}@keyframes vtfu{to{transform:translate(26px,-34px)}}
.vt-ag{transform-origin:600px 400px;animation:vtag 9s linear infinite}@keyframes vtag{to{transform:rotate(360deg)}}
.vt-f{position:absolute;left:0;right:0;bottom:0;padding:10px 12px calc(12px + env(safe-area-inset-bottom,0px));display:flex;gap:10px;align-items:flex-end;pointer-events:none}.vt-f>*{pointer-events:auto}
.vt-f .vt-it{width:64px;height:64px;border-radius:18px;background:#0e2a3af2;padding:5px;box-shadow:0 4px 16px #0007}.vt-f .vt-it[aria-pressed=true]{background:#ff7a55}.vt-f .vt-it svg{width:100%;height:100%;display:block}
.vt-f .lo{margin-left:auto;height:52px;padding:0 16px;border-radius:999px;background:#0e2a3af2;font-weight:600;font-size:15px;box-shadow:0 4px 16px #0007}
.vt-go,.vt .bt{min-height:52px;padding:10px 22px;border-radius:999px;background:#ff7a55;color:#2a0d04;font:700 16px/1.2 Inter,sans-serif}.vt-go{flex:1;box-shadow:0 4px 18px #0008}
.vt .bt.g{background:#1d4358;color:#fff}.vt .bt:disabled{opacity:.45;cursor:default}
.vt-t{position:absolute;left:50%;top:10px;transform:translateX(-50%);width:max-content;max-width:min(92%,440px);background:#0e2a3a;border-radius:16px;padding:10px 16px;font-weight:600;font-size:15px;text-align:center;box-shadow:0 6px 22px #0008;animation:vtup .25s}
.vt-o{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;z-index:3}.vt-o.vo{background:#04101899}
.vt-p{width:100%;max-width:620px;max-height:100%;overflow-y:auto;overscroll-behavior:contain;background:#0e2a3a;border-radius:24px 24px 0 0;padding:20px 18px 0;box-shadow:0 -8px 34px #0008;animation:vtup .28s cubic-bezier(.2,.9,.3,1);text-align:left}.nx .vt-p{animation:none}.vt-p>.vt-r{position:sticky;bottom:0;margin:4px -18px 0;padding:10px 18px calc(16px + env(safe-area-inset-bottom,0px));background:#0e2a3a}
@keyframes vtup{from{transform:translateY(24px);opacity:0}}.vt-t{animation-name:vtin}@keyframes vtin{from{opacity:0}}
@media(min-width:760px){.vt-o{align-items:center}.vt-o.ds{align-items:flex-end;padding-bottom:22px}.vt-p{border-radius:24px;max-height:94%}}
.vt-p h2{font:800 22px/1.2 Plus Jakarta Sans,system-ui,sans-serif;margin:0 0 6px;color:#fff}.vt-p p{margin:0 0 12px;max-width:none}.vt-p .m{color:#a9bfcc;font-size:15px}
.vt-dl{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:start;min-height:116px}.vt-dl svg{width:92px;height:100px;border-radius:18px;background:#1d4358;display:block}.vt-dl b{display:block;font:700 14px/1.3 Inter,sans-serif;color:#ffb199;margin-bottom:4px}.vt-dl p{font-size:17px;line-height:1.45;margin:0}
.vt-r{display:flex;gap:10px;margin-top:14px}.vt-r .bt{flex:1}
.vt-ob{display:block;width:100%;height:min(210px,28vh);border-radius:18px;background:#1d4358;margin-bottom:14px}
.vt-v{border-radius:16px;padding:12px 14px;margin:0 0 4px;background:#17633f}.vt-v.ko{background:#8a2f1d}.vt-v b{display:block;font-size:17px}
.vt-l{display:grid;gap:8px;margin:12px 0 0}.vt-l>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:10px;align-items:center;font-size:15px}.vt-l button{min-height:50px;border-radius:14px;background:#1d4358;font-weight:600;padding:6px 10px;line-height:1.25}.vt .ok{background:#17633f!important}.vt .ko{background:#8a2f1d!important}
.vt-vo{display:grid;gap:6px;background:#0a2130;border-radius:16px;padding:12px;font-size:14px}.vt-vo div{display:grid;grid-template-columns:78px minmax(0,1fr) auto;gap:10px;align-items:center}.vt-vo i{display:block;height:16px;border-radius:5px;background:#9b59c4}.vt-vo b{white-space:nowrap}
.vt-se{font:600 19px/2 Plus Jakarta Sans,system-ui,sans-serif;margin:8px 0 14px!important}.vt-se button{min-width:104px;min-height:38px;border-radius:10px;background:#0a2130;border-bottom:3px solid #ff7a55;padding:2px 10px;line-height:1.3;font:inherit;line-height:1.3}
.vt-c{display:flex;flex-wrap:wrap;gap:8px}.vt-c button{min-height:46px;padding:8px 14px;border-radius:14px;background:#1d4358;font-weight:600}.vt-c button:disabled{opacity:.3}
.vt-q{font:700 21px/1.3 Plus Jakarta Sans,system-ui,sans-serif;background:#0a2130;border-radius:18px;padding:26px 16px;text-align:center;margin:12px 0!important}
.vt-a{background:#0a2130;border-radius:16px;padding:12px 14px;margin-top:10px;line-height:1.6}.vt-a small{display:block;font:700 13px Inter,sans-serif;color:#ffb199}.vt-a .w{display:inline;border-radius:6px;padding:3px 0;text-align:left}.vt-a .w.ok{padding:3px 7px;font-weight:700}
.vt-w{position:relative;display:grid;grid-template-columns:96px 176px;justify-content:center;gap:10px;height:168px;margin:10px 0 6px}.vt-w div{overflow-y:auto;scroll-snap-type:y mandatory;scrollbar-width:none;overscroll-behavior:contain;padding:56px 0;border-radius:16px;background:#0a2130;-webkit-mask-image:linear-gradient(transparent,#000 38%,#000 62%,transparent);mask-image:linear-gradient(transparent,#000 38%,#000 62%,transparent)}.vt-w div::-webkit-scrollbar{display:none}.vt-w p{height:56px;margin:0;display:grid;place-items:center;scroll-snap-align:center;font:800 25px/1 Plus Jakarta Sans,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.vt-w::before{content:"";position:absolute;left:0;right:0;top:56px;height:56px;border-block:2px solid #ff7a55;pointer-events:none;z-index:1}
.vt-ck{display:grid;gap:8px;margin-top:12px}.vt-ck button{text-align:left;min-height:52px;border-radius:14px;background:#1d4358;padding:11px 14px;line-height:1.35;border:2px solid transparent}.vt-ck [aria-pressed=true]{border-color:#ffb199;background:#2b5a73}.vt-ck small{display:block;margin-top:4px;font-size:14px}
.vt-n{list-style:none;margin:8px 0 0;padding:0}.vt-n li{padding:10px 0;border-top:1px solid #234a5e}.vt-n b{display:block}
.vt-hero{display:block;border-radius:24px;overflow:hidden;text-decoration:none;color:#fff!important;background:#0c3a52;margin:18px 0;max-width:680px}.vt-hero svg{display:block;width:100%;height:auto}.vt-hero div{padding:16px 18px 20px}.vt-hero b{display:block;font:800 25px/1.15 Plus Jakarta Sans,system-ui,sans-serif;margin-bottom:6px}.vt-hero span{display:block;color:#d3e2ea}.vt-hero em{display:inline-block;margin-top:14px;font:700 16px Inter,sans-serif;background:#ff7a55;color:#2a0d04;border-radius:999px;padding:13px 22px}
@media(max-height:480px){.vt-d{overflow:auto}.vt-d>svg{height:620px}.vt-dl{min-height:0}.vt-ob{height:110px}.vt-b{display:none}}
@media(prefers-reduced-motion:reduce){.vt *{animation:none!important}}
`;document.head.appendChild(st0);

/* ---------- état ---------- */
let E=null,st=null,sc=null,arme=null,cle='',occ=null,toastT=0;
const lit=()=>{const m=S.get(CLE,{});m.p=m.p||{};m.h=m.h||[];return m};
const neuf=()=>({l:-1,k:{},f:0,sac:[],miss:[],notes:[]});
function sauve(){const m=lit();if(st)m.p[cle]=st;else delete m.p[cle];S.set(CLE,m)}
function faute(t){st.f++;if(t&&!st.miss.includes(t))st.miss.push(t);err(E.ref,false);sauve()}
const juste=()=>err(E.ref,true);
function obj(id){const o=sc.objets.find(x=>x.id===id);return hot('o-'+id,o.x,o.y,o.s,A.O[id](),o.loin?[-50,-125,100,150]:id==='devise'?[-106,-40,212,80]:[-52,-60,104,120],o.nom)}
/* zone sensible : rectangle transparent autour du dessin, jamais plus petit qu'un doigt */
const hot=(id,x,y,s,h,z,nom)=>`<g class="h" role="button" tabindex="0" data-h="${id}" aria-label="${esc(nom)}" transform="translate(${x} ${y}) scale(${s})"><rect class="z" x="${z[0]}" y="${z[1]}" width="${z[2]}" height="${z[3]}" rx="8"/>${h}</g>`;
const nG=()=>sc.gens.filter(g=>st.k['g-'+g.id]).length,INT=()=>sc.objets.filter(o=>!o.vrai),nI=()=>INT().filter(o=>st.k[o.id]).length,nM=()=>(sc.morceaux||[]).filter((_,i)=>st.k['m'+i]).length;
const ouvert=()=>(!sc.cible||st.k[sc.cible.id])&&nG()===sc.gens.length&&nM()===(sc.morceaux||[]).length;
const fini=()=>st.k.faille&&nI()===INT().length;

/* ---------- scène ---------- */
function dessin(){
 let h=A.defs+sc.fond(st);
 if(st.k.faille){h+=A.T(...sc.faille,A.REPAREE)}else if(!sc.cible||st.k[sc.cible.id])h+=hot('faille',...sc.faille,A.FAILLE,[-50,-95,100,190],'La faille');
 if(sc.cible&&!st.k[sc.cible.id])h+=hot('cible',sc.cible.x,sc.cible.y,1,A.O.chaine?'':A.D.chaine(),[-44,-125,100,240],sc.cible.nom);
 sc.objets.forEach(o=>{if(o.loin||(!o.vrai&&st.k[o.id]))return;h+=obj(o.id)});
 sc.gens.slice().sort((a,b)=>a.y-b.y).forEach(g=>{h+=hot('g-'+g.id,g.x,g.y,g.s,A.P(g.o)+(st.k['g-'+g.id]?'':A.C(0,-316,15,'#ff7a55')+A.C(-6,-316,2.6,'#fff')+A.C(0,-316,2.6,'#fff')+A.C(6,-316,2.6,'#fff')),g.z||[-52,-300,104,304],g.nom)});
 (sc.morceaux||[]).forEach((m,i)=>{if(!st.k['m'+i])h+=hot('m'+i,m[0],m[1],1,A.O.frag(),[-42,-40,84,80],'Un morceau de papier')});
 return `<svg viewBox="0 0 1200 900" xmlns="http://www.w3.org/2000/svg">${h}<g pointer-events="none">${sc.avant()}</g></svg>`}
function pastilles(){const p=(ok,t)=>`<span class="${ok?'ok':''}">${t}</span>`,g=nG(),i=nI(),I=INT().length;
 return p(g===sc.gens.length,`Témoins ${g}/${sc.gens.length}`)+(sc.morceaux?p(nM()===3,`Morceaux ${nM()}/3`):'')+(sc.cible?p(st.k[sc.cible.id],sc.cible.but):'')+p(i===I,`Intrus ${i}/${I}`)+p(st.k.faille,st.k.faille?'Faille réparée':'Faille')}
function pied(){return st.sac.map(i=>`<button type="button" class="vt-it" data-it="${i}" aria-pressed="${arme===i}" aria-label="Utiliser : ${esc(OBJ[i][0])}"><svg viewBox="-62 -66 124 132">${A.O[i]()}</svg></button>`).join('')+(fini()?`<button type="button" class="vt-go">${st.l===E.lieux.length-1?'Rédiger le rapport':'Régler la montre et repartir'}</button>`:'<button type="button" class="lo">Loupe</button>')}
function maj(){const v=$('vtD');if(!v)return;const x=v.scrollLeft;v.innerHTML=dessin();v.scrollLeft=x;$('vtB').innerHTML=pastilles();$('vtF').innerHTML=pied();pieds()}
function pieds(){const F=$('vtF');F.querySelectorAll(".vt-it").forEach(b=>b.onclick=()=>{arme=arme===b.dataset.it?null:b.dataset.it;b.setAttribute('aria-pressed',!!arme);if(arme)dit0(OBJ[arme][0]+' : touche l\'endroit ou la personne qui en a besoin.')});
 const l=F.querySelector('.lo');if(l)l.onclick=()=>{const d=$('vtD');d.classList.remove('vt-lp');void d.offsetWidth;d.classList.add('vt-lp');setTimeout(()=>d.classList.remove('vt-lp'),2200);dit0('Tout ce qui brille se touche. Fais glisser le décor pour voir le reste.')};
 const g=F.querySelector('.vt-go');if(g)g.onclick=()=>st.l===E.lieux.length-1?rapport():montre(st.l+1)}
function dit0(t){const s=$('vtS');if(!s)return;clearTimeout(toastT);s.querySelectorAll('.vt-t').forEach(e=>e.remove());const e=document.createElement('div');e.className='vt-t';e.setAttribute('role','status');e.innerHTML=typo(t);s.appendChild(e);toastT=setTimeout(()=>e.remove(),3400)}
function cadre(titre,sous,corps){view().innerHTML=`<div class="vt" role="application" aria-label="Voyageur du temps"><div class="vt-h"><button type="button" id="vtX" aria-label="Quitter le jeu"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div><b>${typo(titre)}</b><span>${typo(sous)}</span></div><button type="button" class="cn" id="vtN">Carnet</button></div>${corps}</div>`;
 $('vtX').onclick=()=>{location.hash='#voyage'};$('vtN').onclick=carnet}
function scene(neuve){sc=E.lieux[st.l];arme=null;cadre(dl(sc.date)+' '+E.an,sc.lieu,'<div class="vt-b" id="vtB"></div><div class="vt-s" id="vtS"><div class="vt-d" id="vtD" tabindex="-1"></div><div class="vt-f" id="vtF"></div></div>');maj();
 const d=$('vtD');d.onclick=e=>{const h=e.target.closest('.h');if(h)touche(h.dataset.h);else if(arme){arme=null;$('vtF').innerHTML=pied();pieds()}};
 d.onkeydown=e=>{const h=e.target.closest&&e.target.closest('.h');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();touche(h.dataset.h)}};
 d.onwheel=e=>{if(d.scrollWidth>d.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){d.scrollLeft+=e.deltaY;e.preventDefault()}};
 const m=(d.scrollWidth-d.clientWidth)/2;d.scrollLeft=m;
 /* à l'arrivée, le décor défile un peu : on comprend qu'il continue hors de l'écran */
 if(neuve&&m>20&&!matchMedia('(prefers-reduced-motion:reduce)').matches){d.scrollLeft=0;const t0=performance.now();const f=t=>{if(!d.isConnected||occ==='doigt')return;const x=Math.min(1,(t-t0)/1700),y=1-Math.pow(1-x,3);d.scrollLeft=m*y;if(x<1)requestAnimationFrame(f)};occ=null;d.addEventListener('pointerdown',()=>{occ='doigt'},{once:true});requestAnimationFrame(f)}
 if(neuve)dialogue([[null,sc.arrivee]])}

/* ---------- panneaux ---------- */
function panneau(h,cls,sel){const s=$('vtS'),nx=s.querySelector('.vt-o');s.querySelectorAll('.vt-o,.vt-t').forEach(e=>e.remove());const o=document.createElement('div');o.className='vt-o '+(cls==null?'vo':cls)+(nx?' nx':'');o.innerHTML=`<div class="vt-p" role="dialog" aria-modal="true">${h}</div>`;s.appendChild(o);const p=o.firstChild;const b=p.querySelector(sel||'.bt');if(b)b.focus({preventScroll:true});return p}
const ferme=()=>{const s=$('vtS');if(s)s.querySelectorAll('.vt-o').forEach(e=>e.remove())};
const MONTRE='<svg viewBox="-60 -65 120 130" aria-hidden="true"><circle r="40" fill="#d9ab45"/><circle r="33" fill="#fbf6ea"/><rect x="-7" y="-56" width="14" height="16" rx="4" fill="#a87820"/><path d="M0 0V-22M0 0L14 9" stroke="#1b2f3c" stroke-width="5" stroke-linecap="round"/><circle r="4" fill="#ff7a55"/></svg>';
function dialogue(L,fin){let i=0;const suite=()=>{if(i>=L.length){ferme();if(fin)fin();return}const [g,t]=L[i++];
 const p=panneau(`<div class="vt-dl">${g?`<svg viewBox="-58 -300 116 126" aria-hidden="true">${A.P(g.o)}</svg>`:MONTRE}<div><b>${typo(g?g.nom:'Ta montre')}</b><p>${typo(t)}</p></div></div><div class="vt-r"><button type="button" class="bt">${i<L.length?'Suite':'D\'accord'}</button></div>`,'ds');p.parentNode.onclick=suite};suite()}
function carnet(){if(!$('vtS'))return;const N=st.notes;panneau(`<h2>Ton carnet</h2>${N.length?`<ul class="vt-n">${N.map(n=>`<li><b>${typo(n[0])}</b>${typo(n[1])}</li>`).join('')}</ul>`:'<p>Il est vide. Chaque témoin que tu interroges y ajoute une information.</p>'}<div class="vt-r"><button type="button" class="bt">Fermer</button></div>`).querySelector('.bt').onclick=ferme}

/* ---------- ce qu'on touche ---------- */
function touche(id){
 if($('vtS').querySelector('.vt-o'))return;
 const a=arme;arme=null;if(a)$('vtF').querySelectorAll(".vt-it").forEach(b=>b.setAttribute('aria-pressed',false));
 if(id.startsWith('g-')){const g=sc.gens.find(x=>x.id===id.slice(2)),k=id;
  if(g.veut&&!st.k[k]&&a!==g.veut){dialogue(g.attend.map(t=>[g,t]).concat(st.sac.includes(g.veut)?[[null,'Tu as justement ce qu\'il cherche dans ton sac : touche l\'objet, puis touche le député.']]:[]));return}
  if(a&&a!==g.veut){dit0('Ce n\'est pas ce dont cette personne a besoin.');return}
  if(g.veut&&a===g.veut)st.sac=st.sac.filter(x=>x!==a);
  dialogue(g.dit.map(t=>[g,t]),()=>{if(!st.k[k]){st.k[k]=1;st.notes.push(g.note);if(g.donne)st.sac.push(g.donne);sauve();maj();dit0(g.donne?OBJ[g.donne][0]+' : c\'est dans ton sac.':'Noté dans ton carnet.')}});return}
 if(id==='cible'){const c=sc.cible;if(a===c.veut){st.k[c.id]=1;st.sac=st.sac.filter(x=>x!==a);sauve();maj();dialogue([[null,c.oui]])}else dialogue([[null,c.non+(st.sac.includes(c.veut)?' Touche la hache dans ton sac, puis la chaîne.':'')]]);return}
 if(/^m\d$/.test(id)){st.k[id]=1;sauve();maj();dit0(nM()===3?'Les trois morceaux sont réunis !':'Un morceau du serment. Il en reste '+(3-nM())+'.');return}
 if(id==='faille'){if(!ouvert()){const q=[];if(nG()<sc.gens.length)q.push('interroge d\'abord tous les témoins');if(sc.morceaux&&nM()<3)q.push('retrouve les trois morceaux de papier');dialogue([[null,'La faille est instable. Pour la réparer, '+q.join(' et ')+'.']]);return}enigme();return}
 if(id.startsWith('o-'))examine(sc.objets.find(x=>x.id===id.slice(2)))}
function examine(o){const vb=o.id==='devise'?'-112 -60 224 120':o.id==='eiffel'?'-90 -128 180 222':'-90 -100 180 200',im=`<svg class="vt-ob" viewBox="${vb}" aria-hidden="true">${A.O[o.id]()}</svg><h2>${typo(o.nom)}</h2>`;
 if(st.k[o.id]){panneau(im+`<p>${typo(o.e)}</p><div class="vt-r"><button type="button" class="bt">Fermer</button></div>`).querySelector('.bt').onclick=ferme;return}
 const p=panneau(im+`<p>${typo(o.d)}</p><p class="m">Est-ce bien d'époque, en ${MOIS[sc.date[1]-1]} ${E.an} ?</p><div class="vt-r"><button type="button" class="bt g" data-r="1">D'époque, je laisse</button><button type="button" class="bt" data-r="0">Intrus, je saisis</button></div>`,null,'h2');
 p.querySelectorAll('.bt').forEach(b=>b.onclick=()=>{const ok=(b.dataset.r==='1')===!!o.vrai;st.k[o.id]=1;ok?juste():faute(o.nom+' : '+o.e);sauve();maj();
  panneau(im+`<div class="vt-v ${ok?'':'ko'}"><b>${ok?(o.vrai?'Exact, il est d\'époque':'Bien vu, objet saisi'):(o.vrai?'Raté, il est d\'époque':'Raté, c\'était un intrus')}</b>${typo(o.e)}</div><div class="vt-r"><button type="button" class="bt">Continuer</button></div>`).querySelector('.bt').onclick=()=>{ferme();if(fini())dit0('Tout est en ordre ici. Tu peux repartir.')}})}

/* ---------- énigmes ---------- */
function gagne(){const q=sc.enigme;st.k.faille=1;sauve();maj();panneau(`<div class="vt-v"><b>Faille réparée</b>L'Histoire reprend son cours.</div><p style="margin-top:14px">${typo(q.fin)}</p><div class="vt-r"><button type="button" class="bt">Continuer</button></div>`).querySelector('.bt').onclick=()=>{ferme();dit0(fini()?'Tout est en ordre ici. Tu peux repartir.':'Il reste au moins un intrus dans le décor. Cherche encore !')}}
function enigme(){({cadrans,trous,tri,texte})[sc.enigme.type](sc.enigme)}
const tete=(q,x='')=>`<h2>${typo(q.titre)}</h2><p class="m">${typo(q.aide)}</p>${x}`;
const bas='<div class="vt-r"><button type="button" class="bt g" data-f>Plus tard</button><button type="button" class="bt" data-v>Vérifier</button></div>';
function cadrans(q){const V=q.l.map(()=>0),fait=q.l.map(()=>false);let premier=true;
 const p=panneau(tete(q,q.votes?'<div class="vt-vo" id="vtV"></div>':'')+`<div class="vt-l">${q.l.map((l,i)=>`<div><span>${typo(l[0])}</span><button type="button" data-i="${i}"></button></div>`).join('')}</div>`+bas,null,'[data-i]');
 const B=[...p.querySelectorAll('[data-i]')];
 const vis=()=>{if(!q.votes)return;const n=[0,1,2].map(i=>+q.l[i][1][V[i]].replace(/\D/g,'')),tete=q.l[4][1][V[4]]==='par tête';
  $('vtV').innerHTML=['Clergé','Noblesse','Tiers état'].map((t,i)=>`<div><span>${t}</span><i style="width:${tete?n[i]/6:33}%;background:${i<2?'#b06fd6':'#ff7a55'}"></i><b>${tete?n[i]+' voix':'1 voix'}</b></div>`).join('')+`<p style="margin:4px 0 0">${tete?`Par tête : privilégiés ${n[0]+n[1]}, tiers état ${n[2]}.`:'Par ordre : privilégiés 2, tiers état 1.'}</p>`};
 const m=()=>{B.forEach((b,i)=>{b.textContent=q.l[i][1][V[i]];b.className=fait[i]?'ok':'';b.disabled=fait[i]});vis()};m();
 B.forEach((b,i)=>b.onclick=()=>{V[i]=(V[i]+1)%q.l[i][1].length;b.classList.remove('ko');m()});p.querySelector('[data-f]').onclick=ferme;
 p.querySelector('[data-v]').onclick=()=>{let bad=0;q.l.forEach((l,i)=>{if(fait[i])return;if(V[i]===l[2]){fait[i]=true;if(premier)juste()}else{bad++;faute(l[0]+' : '+l[1][l[2]]+'.')}});premier=false;m();if(!bad){gagne();return}B.forEach((b,i)=>{if(!fait[i])b.className='ko'});dit0(pl(bad,'case')+' à corriger. Ton carnet peut t\'aider.')}}
function trous(q){const M=shuffle(q.r.concat(q.x)),P=q.r.map(()=>null);
 const p=panneau(tete(q)+'<p class="vt-se"></p><div class="vt-c"></div>'+bas,null,'h2');let ko=[];
 const m=()=>{p.querySelector('.vt-se').innerHTML=q.t.map(x=>typeof x==='number'?`<button type="button" data-p="${x}" class="${ko.includes(x)?'ko':''}" aria-label="Vide ${x+1}">${P[x]?typo(P[x]):'&nbsp;'}</button>`:typo(x)).join('');p.querySelector('.vt-c').innerHTML=M.map((w,i)=>`<button type="button" data-w="${i}" ${P.includes(w)?'disabled':''}>${typo(w)}</button>`).join('');
  p.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{P[+b.dataset.p]=null;ko=ko.filter(x=>x!==+b.dataset.p);m()});p.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const i=P.indexOf(null);if(i<0)return;P[i]=M[+b.dataset.w];m()});p.querySelector('[data-v]').disabled=P.includes(null)};m();
 p.querySelector('[data-f]').onclick=ferme;p.querySelector('[data-v]').onclick=()=>{ko=P.map((w,i)=>w===q.r[i]?-1:i).filter(i=>i>=0);if(!ko.length){juste();gagne();return}ko.forEach(i=>faute('Le serment du Jeu de paume : les députés jurent de donner une Constitution au royaume.'));m();dit0('Touche les cases rouges pour les vider, puis réessaie.')}}
function tri(q){let i=0;const L=shuffle(q.l);const pose=()=>{if(i>=L.length){gagne();return}const l=L[i];
 const p=panneau(tete(q,`<p class="m">${i+1} sur ${L.length}</p>`)+`<p class="vt-q">${typo(l[0])}</p><div class="vt-r">${q.o.map((o,j)=>`<button type="button" class="bt g" data-j="${j}">${typo(o)}</button>`).join('')}</div>`,null,'h2');
 p.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{const ok=+b.dataset.j===l[1];ok?juste():faute(l[0]+' : '+l[2]);i++;
  panneau(`<div class="vt-v ${ok?'':'ko'}"><b>${ok?'Exact':'Raté'}</b>${typo(l[0]+' : '+l[2][0].toLowerCase()+l[2].slice(1))}</div><div class="vt-r"><button type="button" class="bt">${i<L.length?'Suivant':'Terminer'}</button></div>`).querySelector('.bt').onclick=pose})};pose()}
function texte(q){const F=q.l.map(()=>0);let ch=null,rate=q.l.map(()=>false);
 const m=()=>{const p=panneau(tete(q)+q.l.map((l,i)=>{const T=l[1].split('|');const mots=(s,bon)=>s.split(' ').map(w=>w?`<button type="button" class="w" data-a="${i}">${typo(w)}</button>`:'').join(' ');
   return `<div class="vt-a"><small>${l[0]}</small>${F[i]?typo(T[0].replace(/ en $/,' '))+`<span class="w ok">${typo(l[2][l[3]])}</span>`+typo(T[2]):mots(T[0].replace(/ en $/,' '))+` <button type="button" class="w ${ch===i?'ko':''}" data-b="${i}">${typo((/ en $/.test(T[0])?'en ':'')+T[1])}</button>`+mots(T[2]).replace(/^ ?/,/^[.,]/.test(T[2])?'':' ')}${ch===i?`<div class="vt-c" style="margin-top:8px">${l[2].map((o,j)=>j===l[2].findIndex(z=>z.endsWith(T[1]))?'':`<button type="button" data-c="${j}">${typo(o)}</button>`).join('')}</div>`:''}</div>`}).join('')+'<div class="vt-r"><button type="button" class="bt g" data-f>Plus tard</button></div>',null,'h2');
  p.querySelector('[data-f]').onclick=ferme;p.scrollTop=m.y||0;p.onscroll=()=>{m.y=p.scrollTop};
  p.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const i=+b.dataset.a;if(!rate[i]){rate[i]=true;faute(q.l[i][0]+' : « '+bon(q.l[i])+' »')}dit0('Ce mot-là est authentique. Cherche encore.')});
  p.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{ch=+b.dataset.b;m()});
  p.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const l=q.l[ch];if(+b.dataset.c===l[3]){F[ch]=1;if(!rate[ch])juste();ch=null;if(F.every(Boolean)){gagne();return}m()}else{if(!rate[ch]){rate[ch]=true;faute(l[0]+' : « '+bon(l)+' »')}b.className='ko';b.disabled=true;dit0('Non, ce n\'est pas le texte de 1789.')}})};m.y=0;m()}
const bon=l=>{const T=l[1].split('|');return T[0].replace(/ en $/,' ')+l[2][l[3]]+T[2]};

/* ---------- la montre ---------- */
function montre(i){const L=E.lieux[i],de=i?E.lieux[i-1].date:[1,1];let n=0;
 const p=panneau(`<h2>Règle ta montre</h2><p>${typo(L.appel)}</p><p class="m">Fais tourner les deux roues, en ${E.an}.</p><div class="vt-w"><div tabindex="0" aria-label="Jour">${Array.from({length:31},(_,j)=>`<p>${j+1}</p>`).join('')}</div><div tabindex="0" aria-label="Mois">${MOIS.map(m=>`<p>${m}</p>`).join('')}</div></div><p class="m" id="vtI" role="status" style="min-height:44px;text-align:center">&nbsp;</p><div class="vt-r">${i?'<button type="button" class="bt g" data-f>Rester ici</button>':''}<button type="button" class="bt" data-v>Partir</button></div>`,null,'h2');
 const W=[...p.querySelectorAll('.vt-w>div')];W[0].scrollTop=(de[0]-1)*56;W[1].scrollTop=(de[1]-1)*56;
 W.forEach(w=>w.onclick=e=>{const c=[...w.children].indexOf(e.target.closest('p'));if(c>=0)w.scrollTo({top:c*56,behavior:'smooth'})});
 const f=p.querySelector('[data-f]');if(f)f.onclick=ferme;
 p.querySelector('[data-v]').onclick=()=>{const v=[Math.round(W[0].scrollTop/56)+1,Math.round(W[1].scrollTop/56)+1],a=v[1]*40+v[0],b=L.date[1]*40+L.date[0];
  if(a===b){if(!n)juste();st.l=i;st.k={};st.sac=[];sauve();scene(true);return}
  n++;if(n===1)faute(dl(L.date)+' '+E.an+' : '+L.appel);
  $('vtI').textContent=n>=3?'La montre se souvient : c\'était le '+dl(L.date)+'.':(a<b?'Trop tôt.':'Trop tard.')+(v[1]===L.date[1]?' Le mois est bon.':'')+(n===2?' Encore un essai avant que la montre te souffle la réponse.':'')}}

/* ---------- rapport et résultat ---------- */
function rapport(){const q=E.rapport,L=shuffle(q.l),V=L.map(()=>false);const p=panneau(`<h2>Ton rapport : ${typo(q.q[0].toLowerCase()+q.q.slice(1))}</h2><p class="m">${typo(q.aide)}</p><div class="vt-ck">${L.map((l,i)=>`<button type="button" data-i="${i}" aria-pressed="false">${typo(l[0])}</button>`).join('')}</div><div class="vt-r"><button type="button" class="bt" data-v disabled>Choisis trois arguments</button></div>`,null,'h2');
 const B=[...p.querySelectorAll('[data-i]')],v=p.querySelector('[data-v]');B.forEach((b,i)=>b.onclick=()=>{if(!V[i]&&V.filter(Boolean).length===3){dit0('Trois arguments au maximum. Retires-en un d\'abord.');return}V[i]=!V[i];b.setAttribute('aria-pressed',V[i]);const n=V.filter(Boolean).length;v.disabled=n<3;v.textContent=n<3?'Encore '+(3-n):'Rendre le rapport'});
 v.onclick=()=>{L.forEach((l,i)=>{const ok=V[i]===!!l[1];if(V[i])ok?juste():faute(l[0]+' '+l[2]);B[i].disabled=true;B[i].className=l[1]?'ok':V[i]?'ko':'';B[i].innerHTML=typo(l[0])+`<small>${typo(l[2])}</small>`});v.textContent='Voir mon résultat';v.onclick=resultat;p.scrollTop=0}}
function resultat(){const f=st.f,miss=st.miss,g=f<=3?['Contrôleur principal du Temps','Presque rien ne t\'a échappé.']:f<=10?['Contrôleur du Temps','Mission réussie, avec quelques fraudes passées sous ton nez.']:['Contrôleur stagiaire','L\'Histoire est réparée, mais elle a tremblé. Relis les points ci-dessous et repars.'];
 const m=lit(),av=m.h.filter(x=>x.e===cle).map(x=>x.p);m.h.push({d:Date.now(),e:cle,p:f});m.h=m.h.slice(-60);delete m.p[cle];S.set(CLE,m);act('voyage');
 const ep=E;st=null;cadre(ep.titre,'Mission terminée','<div class="vt-s" id="vtS" style="overflow-y:auto"></div>');$('vtN').remove();
 $('vtS').innerHTML=`<div style="max-width:620px;margin:0 auto;padding:10px 18px calc(30px + env(safe-area-inset-bottom,0px))" class="vt-p0"><h2 style="font:800 30px/1.12 Plus Jakarta Sans,system-ui,sans-serif;margin:8px 0;color:#fff">${g[0]}</h2><p>${g[1]} ${f?pl(f,'erreur')+' en tout'+(av.length?', ton record est de '+Math.min(...av)+'.':'.'):'Zéro erreur !'}</p>
 <h3 style="color:#ffb199;font-size:15px">Les cinq dates à garder</h3><ul class="vt-n">${ep.lieux.map(l=>`<li><b>${dl(l.date)} ${ep.an}</b>${typo(l.appel)}</li>`).join('')}</ul>
 ${miss.length?`<h3 style="color:#ffb199;font-size:15px">À revoir</h3><ul class="vt-n">${miss.map(t=>`<li>${typo(t)}</li>`).join('')}</ul>`:''}
 <div class="vt-r" style="flex-wrap:wrap"><button type="button" class="bt" data-n>Rejouer</button><button type="button" class="bt g" data-q>Relire la fiche</button></div></div>`;
 $('vtS').querySelector('[data-n]').onclick=()=>joue(cle,true);$('vtS').querySelector('[data-q]').onclick=()=>{location.hash=refHref(ep.ref)}}

/* ---------- entrée ---------- */
function joue(e,neuve){E=EPI[e];if(!E){location.hash='#voyage';return}cle=String(e);const m=lit();st=!neuve&&m.p[cle]||neuf();document.title='Voyageur du temps · Méridiens';
 if(st.l>=0&&E.lieux[st.l]){scene(false);return}
 sc={gens:[],objets:[],date:[1,1]};cadre('Bureau des fraudes du temps','Ordre de mission','<div class="vt-s" id="vtS"><div class="vt-d" id="vtD"></div></div>');$('vtN').remove();const d=$('vtD');d.innerHTML=`<svg viewBox="0 0 1200 900">${A.defs}${A.D.bureau()}</svg>`;d.scrollLeft=(d.scrollWidth-d.clientWidth)/2;
 dialogue(E.ordre.map(t=>[null,t]),()=>montre(0))}
function accueil(){document.title='Voyageur du temps · Méridiens';const m=lit(),p=m.p[1789],h=m.h.filter(x=>x.e==='1789');sc=EPI[1789].lieux[2];
 const g=sc.gens[0],svg=`<svg viewBox="0 150 1200 640" aria-hidden="true">${A.defs}${A.D.bastille(A.T(300,384,1.35,A.O.eiffel()))}${A.D.pont(0)}${A.T(g.x,g.y,g.s,A.P(g.o))}${A.T(900,765,1.08,A.P(sc.gens[1].o))}${A.T(672,545,.72,A.FAILLE)}</svg>`;
 view().innerHTML=`<div class="jx"><p class="meta"><b>Jouer</b></p><h1>Voyageur du temps</h1><p class="x-intro">Des objets d'autres époques se sont glissés dans l'Histoire. Interroge les témoins, repère les intrus et répare les erreurs.</p>
 <a class="vt-hero" href="#voyage-1789">${svg}<div><b>1789, l'année déréglée</b><span>Cinq lieux, du 5 mai au 26 août. Environ quinze minutes, et ta partie est gardée si tu t'arrêtes.</span><em>${p&&p.l>=0?'Reprendre : '+typo(EPI[1789].lieux[p.l].titre):h.length?'Rejouer':'Commencer'}</em></div></a>
 ${p&&p.l>=0?'<p><button type="button" class="x-btn alt" id="vtRe">Recommencer depuis le début</button></p>':''}${h.length?`<p class="x-muted">${pl(h.length,'mission')} terminée${h.length>1?'s':''}, record : ${pl(Math.min(...h.map(x=>x.p)),'erreur')}.</p>`:''}</div>`;
 const r=$('vtRe');if(r)r.onclick=()=>{const m=lit();delete m.p[1789];S.set(CLE,m);location.hash='#voyage-1789'}}
X.add(/^#voyage$/,'voyage',accueil);X.add(/^#voyage-(\d+)$/,'voyage',m=>joue(m[1]));
/* en quittant, on retire la partie de la page : elle bloque le défilement */
addEventListener('hashchange',()=>{if(!/^#voyage-/.test(location.hash)){const v=view();if(v&&v.querySelector('.vt'))v.innerHTML=''}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&/^#voyage-/.test(location.hash)&&$('vtX')){e.preventDefault();location.hash='#voyage'}});
window.MER_VOYAGE={n:Object.keys(EPI).length};
})();
