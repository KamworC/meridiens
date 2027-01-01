/* Méridiens · jeux.js (26/12/2026).
   #carte (carte muette), #frise (frise sans fin), #fil (faits et questions à faire défiler).
   Données : jeux-lieux.js (lieux), jeux-geo.js (fonds de carte), QBANK (dates et chiffres), épisodes et vidéos.
   Sauvegardes : meridiens-carte, meridiens-frise, meridiens-fil. */
(function(){
const X=window.EXO;if(!X||!X.H||!window.GEO||!window.LIEUX)return;
const {S,esc,act,err,refLab,refHref,refTitre,shuffle,distract,norm}=X.H,GEO=window.GEO,TH=window.LIEUX;
const $=id=>document.getElementById(id),view=()=>$('exView'),top0=()=>scrollTo(0,0);
const CALME=matchMedia('(prefers-reduced-motion:reduce)');
const typo=t=>esc(t).replace(/ ([?!:;»%])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0');
const pl=(n,m)=>n+' '+m+(n>1?'s':'');
const rnd=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
:root{--mer:light-dark(#d5e8f2,#0a2230);--terre:light-dark(#fff,#24404f);--cote:light-dark(#8fb0c1,#4d7387);--bon:#17a05d;--rate:#e5452b}
.jx{max-width:1080px;margin:0 auto;padding:30px max(5vw,16px,env(safe-area-inset-left,0px)) 130px}
.jx .x-intro{margin-bottom:18px}
/* choix d'une carte */
.jc-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;margin-top:20px}
.jc-t{display:flex;flex-direction:column;border-radius:18px;overflow:hidden;background:var(--soft);color:var(--ink);text-decoration:none;transition:transform .25s,box-shadow .25s}
.jc-t:hover{transform:translateY(-3px);box-shadow:0 12px 28px rgba(8,40,60,.16)}.jc-t:focus-visible{outline:3px solid var(--red);outline-offset:2px}
.jc-v{display:block;height:150px;background:var(--mer);overflow:hidden}.jc-v svg{display:block;width:100%;height:100%}
.jc-v use,.jf-map use{fill:var(--terre);stroke:var(--cote);stroke-width:.7;vector-effect:non-scaling-stroke}
.jc-v circle{fill:var(--red);stroke:#fff;stroke-width:1.5;vector-effect:non-scaling-stroke;transform-box:fill-box;transform-origin:center}
.jc-v circle.su{fill:var(--bon)}
.jc-t:hover circle{animation:jpop .5s calc(var(--i)*30ms) both}
@keyframes jpop{0%{transform:scale(.2)}60%{transform:scale(1.5)}100%{transform:none}}
.jc-b{padding:14px 16px 16px;display:flex;flex-direction:column;gap:4px}.jc-b b{font:700 18px/1.25 Plus Jakarta Sans,system-ui,sans-serif}.jc-b span{color:var(--muted);font-size:14.5px}
.jc-p{height:6px;border-radius:9px;background:var(--line);overflow:hidden;margin-top:8px}.jc-p i{display:block;height:100%;background:var(--bon);border-radius:9px}
/* partie */
.jx.jeu{max-width:1240px;padding-top:16px}
.jg-h{display:flex;align-items:center;gap:12px;font:600 14px Inter,sans-serif;color:var(--muted)}.jg-h a{color:inherit;text-decoration:none;min-height:40px;display:inline-flex;align-items:center}.jg-h a:hover{color:var(--ink)}
.jg-pt{display:flex;gap:4px;flex:1;justify-content:flex-end;min-width:0}.jg-pt i{flex:0 1 16px;height:6px;border-radius:9px;background:var(--line)}.jg-pt i.ok{background:var(--bon)}.jg-pt i.ko{background:var(--rate)}.jg-pt i.ic{background:var(--ink)}
.jg-q{margin:6px 0 12px;display:flex;align-items:baseline;gap:4px 14px;flex-wrap:wrap}.jg-q h1{font-size:clamp(24px,4.4vw,36px);line-height:1.15;margin:0}.jg-q span{color:var(--muted);font:600 14px Inter,sans-serif;flex-basis:100%}
.jm{position:relative;border-radius:18px;overflow:hidden;background:var(--mer);height:var(--h,56vh);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.jm svg{display:block;width:100%;height:100%;cursor:pointer}.jm.gl svg{cursor:grabbing}
.jm .py{fill:var(--terre);stroke:var(--cote);stroke-width:.8;vector-effect:non-scaling-stroke;transition:fill .25s}
@media(hover:hover){.jm.tp .py:hover{fill:light-dark(#ffe1d6,#3b5f73)}}
.jm .py.se{fill:#ffc27a}.jm .py.ok{fill:#5fcf97}.jm .py.ko{fill:#f3907c}.jm .py.ou{fill:#ffb347}.jm .py.ci{fill:#ff8a5c}
.jm .py.cl{animation:jcl .5s 4 alternate}@keyframes jcl{to{fill:#17a05d}}
.jm .dt circle{fill:#fff;stroke:var(--red);stroke-width:3.5;transition:r .2s,fill .2s,stroke .2s}
.jm .dt.ok circle{fill:var(--bon);stroke:#fff;stroke-width:2}.jm .dt.ko circle{fill:var(--rate);stroke:#fff;stroke-width:2}.jm .dt.ci circle{fill:var(--red);stroke:#fff;stroke-width:3}
@media(hover:hover){.jm .dt:hover circle:first-child{r:10}}
.jm circle.on{fill:none!important;stroke:var(--c,var(--red))!important;stroke-width:3!important;transform-box:fill-box;transform-origin:center;animation:jon 1.5s ease-out infinite;pointer-events:none}
@keyframes jon{from{transform:scale(1);opacity:.9}to{transform:scale(4.2);opacity:0}}
.jm .an{fill:none;stroke:var(--red);stroke-width:2.5;pointer-events:none}
.jm .tr{stroke:var(--ink);stroke-width:2.5;stroke-dasharray:3 7;stroke-linecap:round;fill:none;pointer-events:none}
.jm text{font:700 13px Inter,sans-serif;fill:var(--ink);paint-order:stroke;stroke:var(--mer);stroke-width:4px;stroke-linejoin:round;pointer-events:none;text-anchor:middle}
.jm-z{position:absolute;right:8px;bottom:5px;display:flex;flex-direction:row-reverse;gap:6px}
.jm-z button{width:44px;height:44px;border-radius:12px;border:0;background:var(--bg);color:var(--ink);font:600 22px/1 Inter,sans-serif;box-shadow:0 2px 10px rgba(0,20,40,.22);cursor:pointer}
.jm-m{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:var(--ink);color:var(--bg);font:600 14px/1.3 Inter,sans-serif;border-radius:999px;padding:9px 16px;pointer-events:none;opacity:0;transition:opacity .2s;max-width:88%;text-align:center}.jm-m.on{opacity:1}.jm-m.ko{background:var(--rate);color:#fff}.jm-m.ok{background:var(--bon);color:#fff}
.jg-p{scroll-margin-bottom:84px;min-height:112px;padding:14px 2px 0}
.jg-p .rep{display:flex;gap:16px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;animation:jup .3s both}@keyframes jup{from{opacity:0;transform:translateY(10px)}}
.jg-p .rep p{margin:0;max-width:64ch;flex:1 1 280px;line-height:1.5}.jg-p .rep p b{display:block;font:700 17px Plus Jakarta Sans,system-ui,sans-serif;margin-bottom:2px}.jg-p .rep.ok b{color:var(--ok)}.jg-p .rep.ko b{color:var(--red)}
.jg-p .rep a.f{color:var(--muted);font-size:14px;white-space:nowrap}
.jg-p .qz-next{margin:0}
.jg-o{display:grid;grid-template-columns:1fr 1fr;gap:10px}.jg-o .qz-opt{align-items:center;border-radius:12px;padding:10px 14px;font-weight:600}
.jg-a{display:flex;gap:12px;align-items:center;flex-wrap:wrap}.jg-a .x-muted{margin:0}
.jg-f{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:26px;align-items:start;margin-top:18px}
.jg-s{font:800 clamp(56px,10vw,92px)/1 Plus Jakarta Sans,system-ui,sans-serif;margin:0}.jg-s small{font-size:.4em;color:var(--muted)}
.jg-r{list-style:none;padding:0;margin:14px 0}.jg-r li{padding:11px 0;border-bottom:1px solid var(--line);line-height:1.45}.jg-r li b{display:block}
@media(max-width:820px){.jg-f{grid-template-columns:minmax(0,1fr)}.jx{padding-top:18px}.jx.jeu{padding-top:4px}.jg-p{min-height:150px}.jm{margin:0 calc(-1*max(5vw,16px));border-radius:0}}
/* frise sans fin */
.fz{max-width:720px}
.fz-c{position:sticky;top:10px;z-index:5;border-radius:20px;padding:16px 20px 18px;color:#fff;background:linear-gradient(120deg,#0c3a52,#17639a);box-shadow:0 14px 34px rgba(6,30,48,.28);margin:0 0 22px;min-height:112px}
.fz-c.ko{background:linear-gradient(120deg,#8f2f28,#e5452b)}.fz-c.ok{background:linear-gradient(120deg,#0f6b46,#17a05d)}
.fz-c .h{display:flex;justify-content:space-between;align-items:center;font:600 13.5px Inter,sans-serif;color:rgba(255,255,255,.86);margin-bottom:8px}.fz-c .v{letter-spacing:3px;font-size:16px}.fz-c .v s{text-decoration:none;opacity:.32}
.fz-c strong{display:block;font:800 clamp(20px,5vw,27px)/1.22 Plus Jakarta Sans,system-ui,sans-serif;text-wrap:balance}
.fz-c.nv strong{animation:fzn .38s cubic-bezier(.2,.9,.3,1.2) both}@keyframes fzn{from{transform:translateY(-16px) scale(.96);opacity:0}}
.fz-c.ko{animation:fzk .4s}@keyframes fzk{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.fz-l{list-style:none;margin:0;padding:0;position:relative}.fz-l::before{content:"";position:absolute;left:84px;top:8px;bottom:8px;width:4px;border-radius:9px;background:linear-gradient(#8b5cf6,#3b82f6,#17a05d,#ff6b4a)}
.fz-g{display:block;width:100%;height:46px;position:relative;border:0;background:none;padding:0;cursor:pointer;font:600 14px Inter,sans-serif;color:var(--muted);text-align:left}
.fz-g::before{content:"+";position:absolute;left:73px;top:10px;width:26px;height:26px;border-radius:50%;background:var(--bg);border:2px dashed var(--muted);box-sizing:border-box;font:600 18px/21px Inter,sans-serif;text-align:center;transition:.15s}
.fz-g span{position:absolute;left:116px;top:14px;opacity:.75}
.fz-g:hover::before,.fz-g:focus-visible::before{background:var(--red);border:2px solid var(--red);color:#fff;transform:scale(1.18)}.fz-g:focus-visible{outline:0}.fz-g:hover span{opacity:1;color:var(--ink)}
.fz-g:disabled{cursor:default;height:14px}.fz-g:disabled::before,.fz-g:disabled span{display:none}
.fz-e{display:grid;grid-template-columns:70px 32px minmax(0,1fr);align-items:center;position:relative}
.fz-e b{font:800 20px Plus Jakarta Sans,system-ui,sans-serif;text-align:right;font-variant-numeric:tabular-nums}
.fz-e i{width:14px;height:14px;border-radius:50%;background:var(--bg);border:4px solid var(--p);justify-self:center;margin-left:0;position:relative;left:0}
.fz-e span{background:var(--soft);border-radius:14px;padding:11px 15px;font-weight:600;line-height:1.35}.fz-e span small{display:block;font-weight:500;color:var(--muted);font-size:13px}
.fz-e.nv span{animation:fze .5s cubic-bezier(.2,.9,.3,1.15) both}@keyframes fze{from{transform:translateX(40px);opacity:0}}
.fz-e.ok span{background:light-dark(#dcf5e8,#153827)}.fz-e.ko span{background:light-dark(#ffe3dc,#46221b)}.fz-e.ko b{color:var(--red)}.fz-e.ok b{color:var(--ok)}
.fz-e.nv b{animation:fzb .6s both}@keyframes fzb{from{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}}
.fz-d{display:grid;grid-template-columns:auto 1fr;gap:6px 24px;align-items:center;margin:22px 0;padding:22px;border-radius:20px;background:var(--soft)}.fz-d>div:last-child{line-height:1.5}
@media(max-width:999px){.fz-c{top:6px}}
/* fil */
.fil{position:fixed;inset:0;z-index:55;background:#050d13;color:#fff;overflow:hidden}
@media(min-width:1000px){.fil{left:276px}}
body:has(#exView:not([hidden]) .fil){overflow:hidden}
.fil-s{position:absolute;inset:0;overflow-y:scroll;scroll-snap-type:y mandatory;overscroll-behavior:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch}.fil-s::-webkit-scrollbar{display:none}.fil-s:focus{outline:0}
.fil-c{position:relative;height:100%;scroll-snap-align:start;scroll-snap-stop:always;overflow:hidden;max-width:560px;margin:0 auto;isolation:isolate;background:linear-gradient(160deg,var(--a,#0c3a52),var(--b,#17639a))}
@media(min-width:700px){.fil-c{border-radius:0}}
.fil-c .bg{position:absolute;inset:0;z-index:-2;overflow:hidden}.fil-c .bg img{width:100%;height:100%;object-fit:cover}.fil-c.on .bg img{animation:fkb 14s ease-out both}@keyframes fkb{from{transform:scale(1.02)}to{transform:scale(1.16)}}
.fil-c .bg .vd-sc{background:none;top:14%;-webkit-mask-image:linear-gradient(transparent,#000 34%);mask-image:linear-gradient(transparent,#000 34%)}.fil-c:not(.on) .bg *{animation-play-state:paused!important}
.fil-c::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(4,14,22,.72) 0,rgba(4,14,22,.1) 26%,rgba(4,14,22,.42) 52%,rgba(4,14,22,.92) 100%)}
.fil-c.sc::before{background:linear-gradient(180deg,rgba(4,14,22,.55) 0,rgba(4,14,22,.3) 45%,rgba(4,14,22,.9) 100%)}
.fil-c.li::before{background:linear-gradient(180deg,rgba(4,14,22,.5) 0,transparent 15%,transparent 40%,rgba(4,14,22,.72) 60%,rgba(4,14,22,.94) 100%)}
.fil-i{position:absolute;left:20px;right:78px;bottom:calc(30px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:14px}
.fil-i.pl{right:20px;padding-right:0}
.fil-c .k{align-self:flex-start;font:700 13px Inter,sans-serif;background:rgba(255,255,255,.16);border-radius:999px;padding:6px 12px;backdrop-filter:blur(6px)}
.fil-c .n{font:800 clamp(52px,17vw,88px)/.95 Plus Jakarta Sans,system-ui,sans-serif;letter-spacing:-.035em;margin:0;text-wrap:balance}.fil-c .n.m{font-size:clamp(36px,11vw,56px)}
.fil-c .t{font:600 clamp(19px,5.2vw,24px)/1.35 Plus Jakarta Sans,system-ui,sans-serif;margin:0;text-wrap:pretty}
.fil-c .s{font:500 14px/1.45 Inter,sans-serif;color:rgba(255,255,255,.78);margin:0}
.fil-c.on .n{animation:fin .6s .08s cubic-bezier(.2,.9,.3,1.1) both}.fil-c.on .t{animation:fin .6s .16s both}@keyframes fin{from{transform:translateY(26px);opacity:0}}
.fil-b{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;min-height:46px;padding:0 20px;border-radius:999px;background:#fff;color:#0c3a52;font:700 15px Inter,sans-serif;text-decoration:none;border:0;cursor:pointer}
.fil-o{display:grid;gap:9px}.fil-o.g{grid-template-columns:1fr 1fr}
.fil-c.ec .t{font-size:clamp(20px,5.6vw,26px);line-height:1.25}.fil-c.ec .s{font-size:15.5px;line-height:1.42;color:#fff}.fil-c .ind,.fil-c .pq{margin:0;padding:0;list-style:none;display:grid;gap:9px;counter-reset:n}
.fil-c .ind li,.fil-c .pq li{counter-increment:n;position:relative;padding-left:34px;color:#fff;font:600 17px/1.36 Inter,sans-serif}.fil-c .pq li{font-weight:500}.fil-c .ind li[hidden],.fil-c .pq[hidden],.fil-c .su[hidden],.fil-l[hidden]{display:none}
.fil-c .ind li::before,.fil-c .pq li::before{content:counter(n);position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:#fff;color:#0c3a52;font:700 13px/24px Inter,sans-serif;text-align:center}
.fil-l{align-self:flex-start;min-height:44px;padding:0 4px;background:none;border:0;color:#fff;font:600 15px Inter,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.fil-o button{min-height:52px;border-radius:15px;border:1.5px solid rgba(255,255,255,.4);background:rgba(10,30,44,.55);backdrop-filter:blur(8px);color:#fff;font:600 16px/1.3 Inter,sans-serif;padding:9px 15px;text-align:left;cursor:pointer;transition:background .2s,transform .15s}
.fil-o button:active{transform:scale(.97)}.fil-o button:focus-visible,.fil-b:focus-visible,.fil-r button:focus-visible,.fil-r a:focus-visible,.fil-x a:focus-visible{outline:3px solid #ffb199;outline-offset:2px}
.fil-o button.ok{background:#17a05d;border-color:#7af0b5;animation:fok .45s}.fil-o button.ko{background:#c43a24;border-color:#ffb199}.fil-o button:disabled{cursor:default}.fil-o button:disabled:not(.ok):not(.ko){opacity:.5}
@keyframes fok{40%{transform:scale(1.04)}}
.fil-r{position:absolute;right:12px;bottom:calc(34px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:16px;align-items:center}
.fil-r a,.fil-r button{width:54px;border:0;background:none;color:#fff;font:600 12px/1.2 Inter,sans-serif;display:flex;flex-direction:column;align-items:center;gap:5px;text-decoration:none;cursor:pointer;padding:0;text-shadow:0 1px 4px rgba(0,0,0,.6)}
.fil-r svg{width:46px;height:46px;padding:11px;border-radius:50%;background:rgba(10,30,44,.6);backdrop-filter:blur(6px);fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;box-sizing:border-box}
.fil-r [hidden]{display:none}.fil-r [aria-pressed=true] svg{fill:#ff6b4a;stroke:#ff6b4a;animation:fok .45s}
.fil-x{position:absolute;left:0;right:0;top:0;max-width:560px;margin:0 auto;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 0;display:flex;align-items:center;gap:8px;z-index:3;pointer-events:none}.fil-x>*{pointer-events:auto}
.fil-x a.q{width:44px;height:44px;border-radius:50%;background:rgba(10,30,44,.6);color:#fff;display:flex;align-items:center;justify-content:center;text-decoration:none;font:600 18px Inter,sans-serif;flex:none}.fil-x a.q svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round}
.fil{touch-action:manipulation}.fil-co{position:fixed;z-index:4;width:110px;height:110px;margin:-55px;pointer-events:none;fill:#ff6b4a;filter:drop-shadow(0 8px 20px rgba(0,0,0,.4));animation:fco .8s ease-out both}@keyframes fco{0%{transform:scale(.3) rotate(-14deg);opacity:0}25%{transform:scale(1.15) rotate(-8deg);opacity:1}60%{transform:scale(1) rotate(-8deg);opacity:1}100%{transform:translateY(-70px) scale(1.1) rotate(-8deg);opacity:0}}
.fil-x .fl{display:flex;gap:2px;margin:0 auto;background:rgba(10,30,44,.6);border-radius:999px;padding:3px}.fil-x .fl button{border:0;background:none;color:rgba(255,255,255,.82);font:600 14px Inter,sans-serif;min-height:38px;padding:0 13px;border-radius:999px;cursor:pointer}.fil-x .fl button[aria-pressed=true]{background:#fff;color:#0c3a52}
.fil-x .sr{min-width:44px;height:44px;border-radius:999px;background:rgba(10,30,44,.6);display:flex;align-items:center;justify-content:center;font:700 15px Inter,sans-serif;padding:0 10px;flex:none;box-sizing:border-box}.fil-x .sr.up{animation:fok .45s;background:#ff6b4a}
.fil-n{position:absolute;right:calc(50% - 350px);top:50%;translate:0 -50%;display:none;flex-direction:column;gap:12px}.fil-n button{width:52px;height:52px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font:600 20px Inter,sans-serif;cursor:pointer}.fil-n button:hover{background:rgba(255,255,255,.28)}
@media(min-width:1060px){.fil-n{display:flex}}
.fil-h{position:absolute;left:50%;bottom:calc(8px + env(safe-area-inset-bottom,0px));translate:-50% 0;font:600 13px Inter,sans-serif;color:rgba(255,255,255,.85);animation:fhi 1.5s ease-in-out infinite;pointer-events:none;white-space:nowrap}@keyframes fhi{50%{transform:translateY(-6px)}}
.jf-map{position:absolute;inset:0;z-index:-2;background:var(--mer)}.jf-map svg{width:100%;height:100%;display:block}.jf-map .pt{fill:var(--red);stroke:#fff;stroke-width:3}.jf-map .on{fill:none;stroke:var(--red);stroke-width:3;transform-box:fill-box;transform-origin:center;animation:jon 1.5s ease-out infinite}
.jf-v{position:relative;display:block;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:rgba(0,0,0,.3);box-shadow:0 14px 40px rgba(0,0,0,.4)}.jf-v img{width:100%;height:100%;object-fit:cover}.jf-v .vd-sc{background:var(--a)}
.jf-v::after{content:"";position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 6l10 6-10 6z' fill='%23e5452b'/%3E%3C/svg%3E") center/40px no-repeat}
.jf-du{position:absolute;inset:0;display:grid;grid-template-rows:1fr 1fr}
.jf-du button{border:0;color:#fff;text-align:center;padding:74px 34px 26px;font:800 clamp(21px,6vw,28px)/1.25 Plus Jakarta Sans,system-ui,sans-serif;cursor:pointer;background:linear-gradient(150deg,#0c3a52,#17639a);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;transition:filter .3s}
.jf-du button+button{background:linear-gradient(150deg,#8f2f28,#d9793f);padding:40px 82px 74px}.jf-du b{font-size:44px;line-height:1}.jf-du button.ok{background:linear-gradient(150deg,#0f6b46,#17a05d)}.jf-du button.ko{filter:saturate(.35) brightness(.7)}.jf-du button:disabled{cursor:default}
.jf-du em{position:absolute;left:50%;top:50%;translate:-50% -50%;font:800 15px Inter,sans-serif;background:#fff;color:#0c3a52;padding:11px 18px;border-radius:999px;white-space:nowrap;pointer-events:none;box-shadow:0 6px 20px rgba(0,0,0,.3)}
.fil-c.du::before{display:none}.fil-c.du .fil-r{bottom:auto;top:calc(50% + 34px)}
.fk{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:20px}.fk div{background:var(--soft);border-radius:16px;padding:18px}.fk b{display:block;font:800 26px/1.15 Plus Jakarta Sans,system-ui,sans-serif;margin-bottom:6px}.fk a{color:var(--red);font-weight:600}.fk p{margin:0 0 10px;line-height:1.45}.fk button{border:0;background:none;color:var(--muted);font:600 14px Inter,sans-serif;padding:8px 0;cursor:pointer;text-decoration:underline}
/* vidéos courtes */
.fil-c.ct{background:#000}.fil-c.ct .bg{opacity:.55}.fil-c.ct::before{background:linear-gradient(180deg,rgba(4,14,22,.75) 0,rgba(4,14,22,.25) 40%,rgba(4,14,22,.9) 100%)}
.ct-v{position:absolute;left:0;right:0;top:calc(58px + env(safe-area-inset-top,0px));bottom:0;opacity:0;transition:opacity .35s}.ct-v.on{opacity:1}.ct-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.fil-c.yt .ct-v{top:24%;bottom:auto;aspect-ratio:16/9;background:#000;box-shadow:0 18px 50px rgba(0,0,0,.55)}
.ct-w{position:absolute;left:50%;top:42%;width:46px;height:46px;margin:-23px;border-radius:50%;border:4px solid rgba(255,255,255,.25);border-top-color:#fff;animation:ctw .9s linear infinite}.fil-c.yt .ct-w{top:37%}@keyframes ctw{to{transform:rotate(1turn)}}.ct-v.on~.ct-w,.fil-c:not(.on) .ct-w,.ct-m~.ct-w{display:none}
.ct-o{position:absolute;left:0;right:62px;top:calc(110px + env(safe-area-inset-top,0px));bottom:0;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.ct-o[hidden]{display:none}
/* sur YouTube aussi : sans voile, la molette et le doigt restent pris par le lecteur. Le coin bas droit reste libre (« Ignorer l'annonce ») */
.fil-c.yt .ct-o{top:24%;right:0;bottom:auto;aspect-ratio:16/9;clip-path:polygon(0 0,100% 0,100% 50%,62% 50%,62% 100%,0 100%)}.fil-c.yt .ct-o::after{left:50%;top:50%}
.ct-o::after{content:"";position:absolute;left:calc(50% + 31px);top:38%;width:84px;height:84px;margin:-42px;border-radius:50%;background:rgba(5,13,19,.62) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M9 6l10 6-10 6z' fill='%23fff'/%3E%3C/svg%3E") center/52px no-repeat;opacity:0;scale:.7;transition:.18s}.ct-o.pa::after{opacity:1;scale:1}
.ct-s{position:absolute;left:14px;top:calc(124px + env(safe-area-inset-top,0px));display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 17px 0 13px;border:0;border-radius:999px;background:#fff;color:#0c3a52;font:700 15px Inter,sans-serif;cursor:pointer;box-shadow:0 6px 22px rgba(0,0,0,.35);z-index:2}.ct-s[hidden]{display:none}.ct-s svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.fil-c.yt .ct-s{top:calc(24% - 58px)}
.ct-s.di{background:rgba(5,13,19,.82);color:#fff;pointer-events:none}
.fil-c.ct .fil-i{right:74px;left:14px;bottom:calc(38px + env(safe-area-inset-bottom,0px));gap:8px;pointer-events:none;text-shadow:0 1px 5px rgba(0,0,0,.75)}.app .fil .fil-c.ct .fil-i,.app .fil .fil-c.ex .fil-i{bottom:36px}.fil-c.ct .fil-r,.fil-c.ex .fil-r,.app .fil .fil-c.ct .fil-r,.app .fil .fil-c.ex .fil-r{bottom:calc(46px + env(safe-area-inset-bottom,0px))}.app .fil .fil-c.ct .fil-r,.app .fil .fil-c.ex .fil-r{bottom:42px}.fil-c.ct .fil-i>.ch{pointer-events:auto}
.fil-c.tt::after{content:"";position:absolute;left:0;right:0;bottom:0;height:230px;background:linear-gradient(transparent,rgba(3,9,14,.86) 62%);-webkit-mask-image:linear-gradient(90deg,#000 66%,transparent 88%);mask-image:linear-gradient(90deg,#000 66%,transparent 88%);pointer-events:none}.fil-c.ct .fil-i{z-index:1}
.fil-c.ct .t{font-size:18px;line-height:1.28}.fil-c.ct .s{font-size:13.5px;color:rgba(255,255,255,.86)}.fil-c.ct .s.re{font-size:15px;line-height:1.4;color:#fff}.fil-c.ct .s.re[hidden]{display:none}
.fil-c.yt .fil-i{right:84px;bottom:auto;top:calc(24% + min(100vw,560px)*.5625 + 22px);gap:12px}.fil-c.yt .t{font-size:clamp(20px,5.6vw,25px)}
.ch{display:flex;gap:7px;flex-wrap:wrap}.ch a,.ch button{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 13px;border:0;border-radius:999px;background:rgba(255,255,255,.2);backdrop-filter:blur(8px);color:#fff;font:600 13.5px Inter,sans-serif;text-decoration:none;cursor:pointer}.ch svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.ch [aria-pressed=true] svg{fill:#ff6b4a;stroke:#ff6b4a}.ch :focus-visible,.ct-s:focus-visible{outline:3px solid #ffb199;outline-offset:2px}
.ct-p{position:absolute;left:0;right:0;bottom:env(safe-area-inset-bottom,0px);height:34px;z-index:3;touch-action:none;cursor:pointer;outline:0;--x:0;-webkit-user-select:none;user-select:none}.app .ct-p{bottom:0}
.ct-p::before,.ct-p i{content:"";position:absolute;left:14px;right:14px;bottom:9px;height:4px;border-radius:4px;background:rgba(255,255,255,.32);transition:height .15s,bottom .15s}.ct-p i{background:#ff6b4a;transform-origin:0 50%;transform:scaleX(var(--x))}
.ct-p b{position:absolute;bottom:4px;left:calc(14px + (100% - 28px)*var(--x));width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.45);transition:scale .15s}
.ct-p u{position:absolute;left:0;right:0;bottom:44px;text-align:center;text-decoration:none;font:800 30px/1 Plus Jakarta Sans,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8);opacity:0;pointer-events:none}.ct-p u small{font-size:.62em;opacity:.75}
.ct-p.gl::before,.ct-p.gl i{height:9px;bottom:6px}.ct-p.gl b{scale:1.5}.ct-p.gl u{opacity:1}.fil-c:has(.ct-p.gl) .fil-i,.fil-c:has(.ct-p.gl) .fil-r{opacity:.12}.fil-i,.fil-r{transition:opacity .15s}.ct-p:focus-visible b{outline:3px solid #ffb199;outline-offset:2px}
/* extraits de podcasts */
.fil-c.ex::before{background:linear-gradient(180deg,rgba(4,14,22,.8) 0,rgba(4,14,22,.62) 45%,rgba(4,14,22,.94) 100%)}.fil-c.ex.on .bg img{animation:exz 40s ease-out both}@keyframes exz{from{transform:scale(1)}to{transform:scale(1.14)}}
.ex-l{position:absolute;left:20px;right:78px;top:calc(120px + env(safe-area-inset-top,0px));bottom:calc(238px + env(safe-area-inset-bottom,0px));overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 24%,#000 76%,transparent);mask-image:linear-gradient(transparent,#000 24%,#000 76%,transparent)}
.ex-l>div{position:absolute;left:0;right:0;top:50%;transition:transform .5s cubic-bezier(.3,.8,.3,1)}.ex-l p{margin:0;padding:7px 0;font:700 clamp(20px,5.7vw,25px)/1.28 Plus Jakarta Sans,system-ui,sans-serif;color:#fff;opacity:.38;transition:opacity .35s;text-wrap:pretty}.ex-l p.la{opacity:1}.ex-l p.av{opacity:.24}
.fil-c.ex .fil-i{gap:9px;pointer-events:none;z-index:1}.fil-c.ex .fil-i>.ch{pointer-events:auto;margin-top:3px}.fil-c.ex .t{font-size:19px;line-height:1.28}.fil-c.ex .s{font-size:13.5px}.fil-c.ex .s.re{font-size:15px;line-height:1.4;color:#fff}.fil-c.ex .s.re[hidden]{display:none}.fil-c.ex .k{display:inline-flex;align-items:center;gap:8px}
.ex .ct-o{right:78px;bottom:calc(190px + env(safe-area-inset-bottom,0px))}.ex .ct-o::after{left:calc(50% + 39px);top:50%}.ex .ct-s{top:calc(66px + env(safe-area-inset-top,0px));z-index:2}
.ex-o{display:inline-flex;align-items:center;gap:2.500px;height:14px}.ex-o b{width:3px;height:100%;border-radius:2px;background:#ff8a6b;transform:scaleY(.25);transform-origin:50% 50%}.ex.jo:not(.at) .ex-o b{animation:exo .9s ease-in-out infinite alternate}.ex-o b:nth-child(2){animation-delay:-.5s!important}.ex-o b:nth-child(3){animation-delay:-.2s!important}.ex-o b:nth-child(4){animation-delay:-.7s!important}@keyframes exo{to{transform:scaleY(1)}}.ex.at .ex-o{animation:exa .7s ease-in-out infinite alternate}@keyframes exa{to{opacity:.3}}
.ex .su{background:rgba(255,255,255,.2)}.ex.fi .su{background:#fff;color:#0c3a52}
.fil-x .fl{min-width:0;overflow-x:auto;scrollbar-width:none}.fil-x .fl::-webkit-scrollbar{display:none}.fil-x .fl button{flex:none}
.ct-m{position:absolute;left:24px;right:24px;top:34%;text-align:center;font:600 17px/1.45 Plus Jakarta Sans,system-ui,sans-serif}
@media(max-width:430px){.fil-x .fl button{padding:0 8.500px;font-size:13px}.fil-x{padding-left:10px;padding-right:10px;gap:5px}}
@media(prefers-reduced-motion:reduce){.jx *,.fil *{animation:none!important;transition:none!important}}
`;document.head.appendChild(st);

/* ---------- outils de carte ---------- */
/* fonds réutilisés (vignettes et fil) : un seul tracé par carte, appelé par <use> */
function fonds(){if($('jx-defs'))return;const d=document.createElement('div');d.id='jx-defs';d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.setAttribute('aria-hidden','true');
 d.innerHTML='<svg width="0" height="0"><defs>'+Object.keys(GEO).map(k=>`<path id="geo-${k}" d="${GEO[k].c.map(c=>c[2]).join('')}"/>`).join('')+'</defs></svg>';document.body.appendChild(d)}
const D=Math.PI/180;
function proj(G,lo,la){if(G.pr==='mil'){let l=lo-G.lon0;l=((l+540)%360)-180;return [1000+l*D*G.s,G.ty-1.25*Math.log(Math.tan(Math.PI/4+.4*la*D))*G.s]}
 const l=(lo-G.lon0)*D,p=la*D,p0=G.lat0*D,k=Math.sqrt(2/(1+Math.sin(p0)*Math.sin(p)+Math.cos(p0)*Math.cos(p)*Math.cos(l)));
 return [G.tx+G.s*k*Math.cos(p)*Math.sin(l),G.ty-G.s*k*(Math.cos(p0)*Math.sin(p)-Math.sin(p0)*Math.cos(p)*Math.cos(l))]}
function inv(G,x,y){if(G.pr==='mil'){let lo=(x-1000)/G.s/D+G.lon0;lo=((lo+540)%360)-180;return [lo,(Math.atan(Math.exp((G.ty-y)/G.s/1.25))-Math.PI/4)/.4/D]}
 const X=(x-G.tx)/G.s,Y=(G.ty-y)/G.s,r=Math.hypot(X,Y)||1e-9,c=2*Math.asin(Math.min(1,r/2)),p0=G.lat0*D;
 return [G.lon0+Math.atan2(X*Math.sin(c),r*Math.cos(p0)*Math.cos(c)-Y*Math.sin(p0)*Math.sin(c))/D,Math.asin(Math.cos(c)*Math.sin(p0)+Y*Math.sin(c)*Math.cos(p0)/r)/D]}
function km(a,b){const x=Math.sin((b[1]-a[1])*D/2)**2+Math.cos(a[1]*D)*Math.cos(b[1]*D)*Math.sin((b[0]-a[0])*D/2)**2;return 12742*Math.asin(Math.sqrt(x))}
const NOMP={};Object.values(GEO).forEach(G=>G.c.forEach(c=>{NOMP[c[0]]=c[1]}));
/* liste des lieux d'un thème sous une même forme */
function items(t){const G=GEO[t.carte];
 if(t.type==='points')return t.l.map(p=>{const q=proj(G,p[2],p[3]);return {id:p[0],nom:p[1],ll:[p[2],p[3]],x:q[0],y:q[1],ref:p[4],txt:p[5]}});
 if(t.type==='pays')return t.l.map(p=>{const c=G.c.find(c=>c[0]===p[0]);return {id:p[0],nom:c[1],x:c[3],y:c[4],ar:c[5],ref:p[1],txt:p[2]}});
 return t.l.map((g,i)=>({id:'g'+i,nom:g[0],ids:g[1],ref:g[2],txt:g[3]}))}

/* ---------- la carte : zoom, déplacement, toucher ---------- */
let LIVE=null;
function Carte(box,t,I,o){
 const G=GEO[t.carte];
 box.innerHTML=`<svg role="img" aria-label="Carte muette"><g class="m">${G.c.map(c=>`<path class="py" data-i="${c[0]}" d="${c[2]}"/>`).join('')}</g><g class="o"></g></svg><div class="jm-m" role="status"></div><div class="jm-z"><button type="button" aria-label="Zoomer">+</button><button type="button" aria-label="Dézoomer">−</button></div>`;
 const svg=box.firstChild,gm=svg.querySelector('.m'),go=svg.querySelector('.o'),msg=box.querySelector('.jm-m');
 let W=1,H=1,k0=1,k=1,tx=0,ty=0,anim=0,dirty=false,mk=[];const KM=t.carte==='monde'?26:14;
 const py=i=>gm.querySelector(`[data-i="${i}"]`);
 const sc=(x,y)=>[x*k+tx,y*k+ty];
 function borne(){const w=G.w*k,h=G.h*k;tx=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,tx));ty=h<=H?(H-h)/2:Math.min(0,Math.max(H-h,ty))}
 function pose(){if(dirty)return;dirty=true;requestAnimationFrame(()=>{dirty=false;gm.setAttribute('transform',`translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${k.toFixed(4)})`);
  for(const m of mk){const p=sc(m.x,m.y);if(m.maj)m.maj(p);else m.el.setAttribute('transform',`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`)}
  svg.style.touchAction=k<=k0*1.02?'pan-y':'none'})}
 function taille(){const r=box.getBoundingClientRect();if(!r.width)return;const c=[(W/2-tx)/k,(H/2-ty)/k],z=k/k0;W=r.width;H=r.height;k0=Math.min(W/G.w/(t.carte==='monde'?1.05:1),H/G.h);k=k0*z;tx=W/2-c[0]*k;ty=H/2-c[1]*k;borne();pose()}
 function zoom(f,x,y){const n=Math.max(k0,Math.min(k0*KM,k*f));tx=x-(x-tx)*n/k;ty=y-(y-ty)*n/k;k=n;borne();pose()}
 /* vol animé vers un point (coordonnées de la carte), à l'échelle z fois la vue d'ensemble */
 function vol(x,y,z,d=650){cancelAnimationFrame(anim);const k1=Math.max(k0,Math.min(k0*KM,k0*z)),a=[(W/2-tx)/k,(H/2-ty)/k,k];if(CALME.matches)d=0;const t0=performance.now();
  (function pas(n){const u=d?Math.min(1,(n-t0)/d):1,e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;k=a[2]*Math.pow(k1/a[2],e);const cx=a[0]+(x-a[0])*e,cy=a[1]+(y-a[1])*e;tx=W/2-cx*k;ty=H/2-cy*k;borne();pose();if(u<1)anim=requestAnimationFrame(pas)})(t0)}
 let mt=0;const dit=(h,c='',d=1900)=>{msg.textContent=h;msg.className='jm-m on '+c;clearTimeout(mt);if(d)mt=setTimeout(()=>msg.classList.remove('on'),d)};
 const NS='http://www.w3.org/2000/svg';
 function marque(x,y,cls,h,d){const el=document.createElementNS(NS,'g');el.setAttribute('class',cls);el.innerHTML=h;if(d)el.dataset.d=d;go.appendChild(el);const m={x,y,el};mk.push(m);pose();return m}
 function ote(cls){mk=mk.filter(m=>{if(m.el.classList.contains(cls)){m.el.remove();return false}return true})}
 const nom=(x,y,n,c='')=>marque(x,y,'nm '+c,`<text y="-15">${esc(n)}</text>`);
 function trait(a,b){const el=document.createElementNS(NS,'path');el.setAttribute('class','tr');go.insertBefore(el,go.firstChild);mk.push({x:a[0],y:a[1],el,maj(p){const q=sc(b[0],b[1]);el.setAttribute('d',`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`)}});pose()}
 /* gestes */
 const P=new Map();let bouge=0,e0=null,pin=0;
 const loc=e=>{const r=svg.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 svg.addEventListener('pointerdown',e=>{cancelAnimationFrame(anim);P.set(e.pointerId,loc(e));if(P.size===1){bouge=0;e0=loc(e)}else{bouge=99;const [a,b]=[...P.values()];pin=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 svg.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const p=loc(e),q=P.get(e.pointerId);
  if(P.size===1){bouge=Math.max(bouge,Math.hypot(p[0]-e0[0],p[1]-e0[1]));if(bouge>7){if(k>k0*1.02){tx+=p[0]-q[0];ty+=p[1]-q[1];borne();pose()}box.classList.add('gl');try{svg.setPointerCapture(e.pointerId)}catch(_){}}P.set(e.pointerId,p)}
  else{P.set(e.pointerId,p);const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pin)zoom(d/pin,m[0],m[1]);pin=d}});
 const fin=(e,ok)=>{if(!P.has(e.pointerId))return;const p=loc(e);P.delete(e.pointerId);if(!P.size){box.classList.remove('gl');if(ok&&bouge<=7)touche(p,e)}};
 svg.addEventListener('pointerup',e=>fin(e,true));svg.addEventListener('pointercancel',e=>fin(e,false));
 svg.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(anim);const p=loc(e);zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0022)),p[0],p[1])},{passive:false});
 const [zp,zm]=box.querySelectorAll('.jm-z button');zp.onclick=()=>{const c=[(W/2-tx)/k,(H/2-ty)/k];vol(c[0],c[1],k/k0*2,260)};zm.onclick=()=>{const c=[(W/2-tx)/k,(H/2-ty)/k];vol(c[0],c[1],k/k0/2,260)};
 const pays=(x,y)=>{const r=svg.getBoundingClientRect(),e=document.elementFromPoint(r.left+x,r.top+y);return e&&e.classList&&e.classList.contains('py')&&svg.contains(e)?e.dataset.i:null};
 function touche(p,e){if(!A.actif)return;const doigt=e.pointerType!=='mouse',R=doigt?30:16,ici=[(p[0]-tx)/k,(p[1]-ty)/k],plus=k<k0*KM*.7;
  if(A.libre){A.actif(null,ici);return}
  const pr=mk.filter(m=>m.el.dataset.d).map(m=>{const q=sc(m.x,m.y);return [Math.hypot(q[0]-p[0],q[1]-p[1]),m.el.dataset.d]}).filter(x=>x[0]<R).sort((a,b)=>a[0]-b[0]);
  if(t.type==='points'){if(!pr.length)return;
   if(pr.length>1&&pr[1][0]-pr[0][0]<(doigt?13:6)&&plus){vol(ici[0],ici[1],Math.min(KM,k/k0*3.2),420);dit('Je zoome, touche à nouveau');return}
   A.actif(pr[0][1],ici);return}
  /* pays : si plusieurs petits pays sont sous le doigt, on zoome au lieu de trancher */
  if(pr.length&&pr[0][0]<(doigt?16:9)){A.actif(pr[0][1],ici);return}
  const c=pays(p[0],p[1]);
  if(doigt&&plus){const V=new Set(c?[c]:[]);for(let a=0;a<8;a++){const v=pays(p[0]+11*Math.cos(a*.785),p[1]+11*Math.sin(a*.785));if(v)V.add(v)}if(V.size>=3||(!c&&V.size)){vol(ici[0],ici[1],Math.min(KM,k/k0*2.8),420);dit('Je zoome, touche à nouveau');return}}
  if(c)A.actif(c,ici)}
 const A={actif:null,libre:false,G,py,marque,ote,nom,trait,vol,dit,ensemble:d=>vol(G.w/2,G.h/2,1,d),taille,ech:()=>k/k0,muet:()=>msg.classList.remove('on'),
  ferme(){ro.disconnect();cancelAnimationFrame(anim)}};
 if(t.type!=='points'){/* un anneau sur les pays minuscules, pour qu'on puisse les toucher */
  const V=new Set(t.type==='pays'?I.map(x=>x.id):I.flatMap(x=>x.ids));V.forEach(i=>{const c=G.c.find(c=>c[0]===i);if(c&&c[5]<(t.carte==='monde'?14:20))marque(c[3],c[4],'pp','<circle r="9" class="an"/>',i)})}
 const ro=new ResizeObserver(taille);ro.observe(box);taille();LIVE=A;box.classList.toggle('tp',t.type!=='points');return A}
function haut(t){const G=GEO[t.carte],w=Math.min(innerWidth-(innerWidth>=1000?276:0),1240),tel=innerWidth<820;
 return Math.round(tel?Math.min(w*(t.carte==='monde'?.74:1),innerHeight*.43):Math.min(w*.86*G.h/G.w,innerHeight-330))}

/* ---------- carte muette : choix ---------- */
const CK='meridiens-carte',cs=()=>{const s=S.get(CK,{});s.i=s.i||{};s.h=s.h||[];return s};
const su=(s,t,id)=>((s.i[t]||{})[id]||[0,0,0])[2]>0;
let conc='all';
function carteListe(){
 fonds();const s=cs(),L=TH.filter(t=>conc==='all'||t.conc===conc||t.conc==='t');document.title='Carte muette · Méridiens';
 view().innerHTML=`<div class="jx"><p class="meta"><b>S'entraîner</b> · ${pl(TH.length,'carte')}</p><h1>Carte muette</h1><p class="x-intro">Touche le bon endroit. Dix questions par partie, et ce que tu rates revient plus souvent.</p>
 <div class="x-chips" role="group" aria-label="Choisir un concours">${[['all','Tout'],['b','DGFiP'],['j','Douanes']].map(o=>`<button class="x-chip" data-f="${o[0]}" aria-pressed="${conc===o[0]}">${o[1]}</button>`).join('')}</div>
 <div class="jc-l">${L.map(t=>{const I=items(t),G=GEO[t.carte],n=I.filter(x=>su(s,t.id,x.id)).length;let P=t.type==='groupes'?[...new Set(I.flatMap(x=>x.ids))].map(i=>{const c=G.c.find(c=>c[0]===i);return {x:c[3],y:c[4]}}):I;
  const v=t.carte==='monde'?'90 60 1820 800':t.carte==='europe'?'0 330 1200 640':'60 200 1080 580';const r=t.carte==='monde'?13:15;
  return `<a class="jc-t" href="#carte-${t.id}"><span class="jc-v"><svg viewBox="${v}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#geo-${t.carte}"/>${P.map((p,i)=>`<circle style="--i:${i}" class="${p.id&&su(s,t.id,p.id)?'su':''}" cx="${p.x|0}" cy="${p.y|0}" r="${r}"/>`).join('')}</svg></span><span class="jc-b"><b>${typo(t.titre)}</b><span>${typo(t.txt)}</span><span>${n?`${n} sur ${I.length} acquis`:pl(I.length,'question')}</span><span class="jc-p"><i style="width:${100*n/I.length}%"></i></span></span></a>`}).join('')}</div></div>`;
 view().querySelectorAll('.x-chip').forEach(b=>b.onclick=()=>{conc=b.dataset.f;carteListe()});top0()}

/* ---------- carte muette : partie ---------- */
let J=null;const modes=t=>t.type==='points'?[['place','Je place'],['nomme','Je nomme'],['libre','Sans repères']]:t.type==='pays'?[['place','Je place'],['nomme','Je nomme']]:[['groupe','Je retrouve']];
const MODE_TXT={place:'Un nom s\'affiche, tu touches le bon endroit.',nomme:'Un endroit s\'allume, tu choisis son nom.',libre:'Aucun point sur la carte : touche au plus près, la distance fait ton score.',groupe:'Touche tous les pays du groupe, puis valide.'};
function carteJeu(id,liste){
 const t=TH.find(x=>x.id===id);if(!t){location.hash='#carte';return}
 const I=items(t),s=cs(),M=modes(t);let mode=(s.m||{})[id];if(!M.some(m=>m[0]===mode))mode=M[0][0];
 const poids=x=>{const e=(s.i[id]||{})[x.id];return e?(e[2]>0?.35:2.2):1.2};
 let L=liste?I.filter(x=>liste.includes(x.id)):I.map(x=>[Math.pow(Math.random(),1/poids(x)),x]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(x=>x[1]);
 J={t,I,mode,L:shuffle(L),i:0,r:[],pts:0};document.title=t.titre+' · Méridiens';
 view().innerHTML=`<div class="jx jeu"><div class="jg-h"><a href="#carte">← ${typo(t.titre)}</a><span class="jg-pt" aria-hidden="true">${J.L.map(()=>'<i></i>').join('')}</span></div>
 ${M.length>1?`<div class="x-chips" role="group" aria-label="Façon de jouer" style="margin:4px 0 8px">${M.map(m=>`<button class="x-chip" data-m="${m[0]}" aria-pressed="${m[0]===mode}">${m[1]}</button>`).join('')}</div>`:''}
 <div class="jg-q"><span></span><h1></h1></div><div class="jm" style="--h:${haut(t)}px"></div><div class="jg-p" aria-live="polite"></div></div>`;
 view().querySelectorAll('.x-chip').forEach(b=>b.onclick=()=>{const s=cs();s.m=s.m||{};s.m[id]=b.dataset.m;S.set(CK,s);carteJeu(id,liste)});
 J.c=Carte(view().querySelector('.jm'),t,I);
 if(mode==='place'&&t.type==='points')I.forEach(x=>{J.c.marque(x.x,x.y,'dt','<circle r="8"/>',x.id)});
 J.c.libre=mode==='libre';top0();question()}
const pan=()=>view().querySelector('.jg-p');
function suivi(ok,part){const x=J.L[J.i],s=cs(),T=s.i[J.t.id]=s.i[J.t.id]||{},e=T[x.id]=T[x.id]||[0,0,0];ok?e[0]++:e[1]++;e[2]=ok?1:0;S.set(CK,s);err(x.ref,ok);J.r.push({x,ok});J.pts+=part==null?(ok?1:0):part;const p=view().querySelectorAll('.jg-pt i')[J.i];if(p)p.className=ok?'ok':'ko'}
function reponse(ok,titre){const x=J.L[J.i],der=J.i===J.L.length-1;J.c.actif=null;
 pan().innerHTML=`<div class="rep ${ok?'ok':'ko'}"><p><b>${typo(titre)}</b>${typo(x.txt)} <a class="f" href="${refHref(x.ref)}">${refLab(x.ref)}</a></p><button class="qz-next">${der?'Voir mon score':'Suivant'}</button></div>`;
 if(pan().getBoundingClientRect().bottom>innerHeight-70)pan().scrollIntoView({block:'end',behavior:CALME.matches?'auto':'smooth'});
 pan().querySelector('.qz-next').onclick=()=>{if(scrollY>0)scrollTo({top:0,behavior:CALME.matches?'auto':'smooth'});J.i++;J.i<J.L.length?question():bilan()}}
const dot=id=>view().querySelector(`.jm .dt[data-d="${id}"]`);
function question(){
 const x=J.L[J.i],c=J.c,q=view().querySelector('.jg-q'),h=q.querySelector('h1'),sp=q.querySelector('span');
 c.ote('tmp');c.muet();view().querySelectorAll('.jm .ci,.jm .cl,.jm .se,.jm .ou').forEach(e=>e.classList.remove('ci','cl','se','ou'));view().querySelectorAll('.jm .tr').forEach(e=>e.remove());
 if(J.t.type==='groupes')view().querySelectorAll('.jm .py').forEach(e=>e.classList.remove('ok','ko'));
 const pt=view().querySelectorAll('.jg-pt i')[J.i];if(pt)pt.className='ic';
 let essais=0;if(c.ech()>1.05)c.ensemble();
 if(J.mode==='nomme'){sp.textContent=J.t.type==='pays'?'Quel est ce pays ?':'Quel est ce lieu ?';h.textContent=J.t.type==='pays'?'Le pays en orange':'Le point qui clignote';
  if(J.t.type==='pays')c.py(x.id).classList.add('ci');
  c.marque(x.x,x.y,'tmp','<circle r="8" fill="#e5452b" stroke="#fff" stroke-width="3"/><circle r="8" class="on"/>');
  setTimeout(()=>{if(J&&J.c===c&&J.L[J.i]===x)c.vol(x.x,x.y,J.t.carte==='monde'?2.4:1.5,900)},500);
  const pr=J.I.filter(y=>y!==x).map(y=>[Math.hypot(y.x-x.x,y.y-x.y),y]).sort((a,b)=>a[0]-b[0]).slice(0,6).map(y=>y[1]);
  const O=shuffle([x,...shuffle(pr).slice(0,3)]);
  pan().innerHTML=`<div class="jg-o">${O.map((o,i)=>`<button class="qz-opt" data-k="${i}"><span class="l">${'ABCD'[i]}</span><span>${typo(o.nom)}</span></button>`).join('')}</div>`;
  pan().querySelectorAll('.qz-opt').forEach(b=>b.onclick=()=>{const y=O[+b.dataset.k],ok=y===x;if(J.t.type==='pays'){c.py(x.id).classList.remove('ci');c.py(x.id).classList.add(ok?'ok':'ko')}suivi(ok);c.ote('tmp');c.marque(x.x,x.y,'dt '+(ok?'ok':'ko'),'<circle r="7"/>');const n=c.nom(x.x,x.y,x.nom,'tmp');h.textContent=x.nom;sp.textContent='';reponse(ok,ok?'Oui, '+nomme(x.nom,J.t.type==='pays')+'.':'Non : c\'est '+nomme(x.nom,J.t.type==='pays')+', pas '+nomme(y.nom,J.t.type==='pays')+'.')});return}
 h.textContent=x.nom;
 if(J.mode==='libre'){sp.textContent='Touche au plus près';pan().innerHTML='<p class="x-muted">Tu peux zoomer avant de toucher.</p>';
  c.actif=(_,p)=>{const ll=inv(c.G,p[0],p[1]),d=km(ll,x.ll),R={monde:900,europe:350,france:130}[J.t.carte],pts=Math.exp(-d/R),ok=d<R*.45;
   c.marque(p[0],p[1],'tmp','<circle r="7" fill="#122230" stroke="#fff" stroke-width="3"/>');c.trait(p,[x.x,x.y]);c.marque(x.x,x.y,'tmp','<circle r="8" fill="#17a05d" stroke="#fff" stroke-width="3"/><circle r="8" class="on" style="--c:#17a05d"/>');c.nom(x.x,x.y,x.nom,'tmp');
   const e=Math.max(Math.abs(p[0]-x.x)/c.G.w,Math.abs(p[1]-x.y)/c.G.h,.05);c.vol((p[0]+x.x)/2,(p[1]+x.y)/2,Math.min(5,.62/e));
   suivi(ok,pts);reponse(ok,(d<10?'Pile dessus':'À '+(d<100?Math.round(d):Math.round(d/10)*10).toLocaleString('fr-FR')+' km')+(ok?', bravo.':'.'))};return}
 if(J.mode==='groupe'){const N=x.ids.length,se=new Set();sp.textContent='Touche les pays, puis valide';
  const maj=()=>{pan().innerHTML=`<div class="jg-a"><button class="qz-next" ${se.size?'':'disabled'}>Valider</button><p class="x-muted">${se.size} sur ${N} ${N>1?'touchés':'touché'}</p></div>`;pan().querySelector('button').onclick=()=>{
    const bons=[...se].filter(i=>x.ids.includes(i)).length,faux=[...se].filter(i=>!x.ids.includes(i)),ok=bons===N&&!faux.length;
    view().querySelectorAll('.jm .se').forEach(e=>e.classList.remove('se'));x.ids.forEach(i=>{const e=c.py(i);e.classList.add(se.has(i)?'ok':'ou')});faux.forEach(i=>c.py(i).classList.add('ko'));
    const P=x.ids.map(i=>c.G.c.find(q=>q[0]===i));P.forEach(p=>{const m=c.nom(p[3],p[4]+0,p[1],'tmp');m.el.firstChild.setAttribute('y',5)});cadre(c,P.map(p=>[p[3],p[4]]));
    suivi(ok,Math.max(0,(bons-faux.length)/N));const oubli=x.ids.filter(i=>!se.has(i)).map(i=>NOMP[i]);
    reponse(ok,ok?'Tout est bon.':[bons+' sur '+N,oubli.length?'il manquait '+liste(oubli.map(art)):'',faux.length?'en trop : '+liste(faux.map(i=>art(NOMP[i]))):''].filter(Boolean).join(', ')+'.')}};
  c.actif=i=>{const e=c.py(i);if(!e)return;if(se.has(i)){se.delete(i);e.classList.remove('se')}else{se.add(i);e.classList.add('se');c.dit(NOMP[i],'',1100)}maj()};maj();return}
 sp.textContent='Place sur la carte';pan().innerHTML='<p class="x-muted">Deux essais. Pince ou utilise + pour zoomer.</p>';
 c.actif=i=>{const ok=i===x.id;
  const classe=(i,k)=>{const e=J.t.type==='points'?dot(i):c.py(i);if(e){e.classList.remove('ok','ko');e.classList.add(k)}};
  if(ok){classe(x.id,essais?'ko':'ok');c.dit(essais?'Trouvé au deuxième essai':'Bien vu !','ok');c.ote('tmp');c.nom(x.x,x.y,x.nom,'tmp');suivi(!essais);reponse(!essais,essais?'Oui, au deuxième essai.':'Oui, c\'est là.');return}
  const y=J.I.find(z=>z.id===i),n=y?y.nom:NOMP[i];essais++;
  const N=nomme(n,J.t.type==='pays');if(essais<2){c.dit('Ici, c\'est '+N,'ko',2600);if(J.t.type!=='points'){const e=c.py(i);e.classList.add('ou');setTimeout(()=>e.classList.remove('ou'),900)}return}
  classe(x.id,'ko');c.dit('Ici, c\'est '+N,'ko',2600);c.ote('tmp');c.marque(x.x,x.y,'tmp','<circle r="9" class="on" style="--c:#17a05d"/><circle r="9" class="on" style="--c:#17a05d;animation-delay:.7s"/>');c.nom(x.x,x.y,x.nom,'tmp');if(J.t.type==='pays')c.py(x.id).classList.add('cl');
  c.vol(x.x,x.y,J.t.carte==='monde'?2.6:1.7);suivi(false);reponse(false,'C\'était ici.')}}
const bas=n=>/^(Le Havre|Le Pirée|La Réunion)/.test(n)?n:/^(Le|La|Les|L'|Un|Une) ?/.test(n)?n[0].toLowerCase()+n.slice(1):n;
/* « la Chine », « l'Inde », « Cuba » */
const PLU=/^(États|Pays-Bas|Émirats|Philippines|Îles|Bahamas|Maldives|Fidji|Seychelles|Comores|Terres)/,SANS=/^(Israël|Taïwan|Cuba|Chypre|Malte|Singapour|Djibouti|Bahreïn|Oman|Haïti|Madagascar|Maurice|Jersey|Porto|Sao|Kosovo$|Monaco|Guernesey)/,MASC=/^(Mexique|Cambodge|Mozambique|Zimbabwe|Belize|Suriname|Royaume-Uni|Timor)/;
const art=n=>PLU.test(n)?'les '+n:n==='Kosovo'?'le Kosovo':SANS.test(n)?n:/^[AEIOUÉÎÅHÂ]/.test(n)&&!/^Hon/.test(n)?"l'"+n:!MASC.test(n)&&/^Trinité|^Sierra|e(\s|$|-)/.test(n.split(' (')[0].split(' ')[0]+' ')?'la '+n:/^RD/.test(n)?'la '+n:'le '+n;
const nomme=(n,p)=>p?art(n):bas(n);
const liste=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
function cadre(c,P){const x=P.map(p=>p[0]),y=P.map(p=>p[1]),x0=Math.min(...x),x1=Math.max(...x),y0=Math.min(...y),y1=Math.max(...y);c.vol((x0+x1)/2,(y0+y1)/2,Math.max(1,Math.min(3,.6/Math.max((x1-x0)/c.G.w,(y1-y0)/c.G.h,.1))))}
function bilan(){
 const n=J.r.length,b=J.r.filter(r=>r.ok).length,libre=J.mode==='libre',sco=libre?Math.round(J.pts/n*1000):b,R=J.r.filter(r=>!r.ok),s=cs(),av=s.h.filter(h=>h.t===J.t.id&&h.m===J.mode&&h.n===n).map(h=>h.s);
 s.h.push({t:J.t.id,m:J.mode,s:sco,n,d:Date.now()});s.h=s.h.slice(-400);S.set(CK,s);act('carte');
 const rec=av.length&&sco>Math.max(...av);J.c.actif=null;
 const w=view().querySelector('.jeu'),t=J.t,acq=J.I.filter(x=>su(s,t.id,x.id)).length;
 J.c.ferme();w.classList.remove('jeu');
 w.innerHTML=`<div class="jg-h"><a href="#carte">← Toutes les cartes</a></div><div class="jg-f"><div><p class="meta"><b>${typo(t.titre)}</b> · ${modes(t).find(m=>m[0]===J.mode)[1]}</p><p class="jg-s">${sco}<small> / ${libre?1000:n}</small></p>
 <p>${rec?'Ton record sur cette carte. ':''}${acq===J.I.length?'Toute la carte est acquise, bravo.':`${acq} sur ${J.I.length} acquis sur cette carte.`}</p>
 <div class="x-row">${R.length?`<button class="x-btn" id="jr">Rejouer ${R.length>1?'mes '+R.length+' erreurs':'mon erreur'}</button>`:''}<button class="x-btn ${R.length?'alt':''}" id="jn">Nouvelle partie</button></div></div>
 <div>${R.length?`<h2 style="margin-top:0">À revoir</h2><ul class="jg-r">${R.map(r=>`<li><b>${typo(r.x.nom)}</b>${typo(r.x.txt)}</li>`).join('')}</ul>`:'<h2 style="margin-top:0">Sans faute</h2><p>Essaie une autre façon de jouer, ou une autre carte.</p>'}</div></div>`;
 const id=t.id,rat=R.map(r=>r.x.id);if(R.length)$('jr').onclick=()=>carteJeu(id,rat);$('jn').onclick=()=>carteJeu(id);top0()}

/* ---------- frise sans fin ---------- */
const FK='meridiens-frise';
/* libellés qui donneraient la date, ou doublons d'une autre fiche */
const REL={'Krach de 1929':'','Lois constitutionnelles de 1875':'Lois constitutionnelles de la IIIe République','Armistice de 1918':'Armistice de la Grande Guerre','Armistice de 1940':'Armistice demandé par Pétain','Plan France 2030':'','Repli des nationalistes à Taïwan':'Les nationalistes chinois se replient à Taïwan'};
const MOIS={janv:1,févr:2,fevr:2,mars:3,avril:4,mai:5,juin:6,juil:7,août:8,sept:9,oct:10,nov:11,déc:12};
let EVT=null;
function evts(){if(EVT)return EVT;const V=new Map();
 for(const e of X.build().events){let l=REL[e.lab]!==undefined?REL[e.lab]:e.lab;if(!l||/\b(1[4-9]|20)\d\d\b/.test(l))continue;const k=norm(l)+e.y;if(V.has(k)){V.get(k).refs.push(e.ref);continue}
  const m=/(?:(\d{1,2})(?:er)? )?([a-zéûô]+)\.?\s+\d{4}/i.exec(e.ans),mo=m&&MOIS[Object.keys(MOIS).find(q=>m[2].toLowerCase().startsWith(q))];
  V.set(k,{l,y:e.y,t:mo?mo+(m[1]?+m[1]/40:0):null,ans:e.ans,refs:[e.ref],k})}
 return EVT=[...V.values()]}
const ERE=[['tout','Tout'],['b','DGFiP'],['j','Douanes'],['e1','1789-1914',1789,1914],['e2','1914-1945',1914,1945],['e3','1945-1991',1945,1991],['e4','Depuis 1991',1991,2100]];
const dans=(e,m)=>{const E=ERE.find(x=>x[0]===m);return m==='tout'||(E&&E[2]?e.y>=E[2]&&e.y<=E[3]:e.refs.some(r=>r[0]===m))};
const coul=y=>y<1800?'#8b5cf6':y<1870?'#6d6af6':y<1914?'#3b82f6':y<1946?'#e5452b':y<1992?'#17a05d':'#ff8a3c';
let F=null,fmode='tout';
function friseIntro(){
 const h=S.get(FK,[]),rec=m=>Math.max(0,...h.filter(x=>x.m===m).map(x=>x.s));document.title='Frise sans fin · Méridiens';F=null;
 const n=evts().filter(e=>dans(e,fmode)).length,r=rec(fmode);
 view().innerHTML=`<div class="jx fz"><p class="meta"><b>S'entraîner</b> · ${pl(n,'événement')}</p><h1>Frise sans fin</h1><p class="x-intro">Un événement arrive, tu le places entre les autres. Plus la frise grandit, plus les écarts se resserrent. Trois erreurs et c'est fini.</p>
 <div class="x-chips" role="group" aria-label="Sur quoi">${ERE.map(o=>`<button class="x-chip" data-m="${o[0]}" aria-pressed="${fmode===o[0]}">${o[1]}</button>`).join('')}</div>
 <div class="fz-d"><p class="jg-s">${r||'–'}</p><div><b>${r?'Ton record':'Pas encore de record'}</b><br>${r?'événements placés sans te tromper trois fois.':'Lance une première partie pour te situer.'}</div></div>
 <button class="x-btn" id="fzgo">Jouer</button></div>`;
 view().querySelectorAll('.x-chip').forEach(b=>b.onclick=()=>{fmode=b.dataset.m;friseIntro()});$('fzgo').onclick=friseGo;top0()}
function tire(){/* au début des dates bien espacées, puis de plus en plus proches */
 const pris=new Set(F.L.map(e=>e.k).concat(F.vus)),R=F.E.filter(e=>!pris.has(e.k));if(!R.length)return null;
 const ec=e=>Math.min(...F.L.map(x=>Math.abs(x.y-e.y))),min=Math.max(1,34-F.s*3),max=F.s<6?999:Math.max(6,70-F.s*4);
 let C=R.filter(e=>{const d=ec(e);return d>=min&&d<=max});if(!C.length){const d=R.filter(e=>ec(e)>0);C=(d.length?d:R).sort((a,b)=>Math.abs(ec(a)-min)-Math.abs(ec(b)-min)).slice(0,8)}
 return rnd(C)}
function friseGo(){
 const E=evts().filter(e=>dans(e,fmode)),y=E.map(e=>e.y).sort((a,b)=>a-b)[E.length>>1],c=shuffle(E).sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y)).slice(0,14);
 F={E,L:[rnd(c)],s:0,v:3,vus:[],ko:[],att:false};F.c=tire();
 view().innerHTML=`<div class="jx fz"><div class="jg-h" style="margin-bottom:8px"><a href="#frise" id="fzq">← Frise sans fin</a></div><div class="fz-c" id="fzc" aria-live="polite"></div><ol class="fz-l" id="fzl"></ol></div>`;
 $('fzq').onclick=e=>{e.preventDefault();friseIntro()};carteF();rangs();top0()}
function carteF(cl='nv',txt){const d=$('fzc');if(!d)return;d.className='fz-c '+cl;void d.offsetWidth;d.innerHTML=`<div class="h"><span>${txt||'Où le places-tu ?'}</span><span>${pl(F.s,'placé')}</span><span class="v" aria-label="${pl(F.v,'vie')}">${'♥'.repeat(F.v)}<s>${'♥'.repeat(3-F.v)}</s></span></div><strong>${typo(F.c.l)}</strong>`}
function rangs(nv,cl){const n=F.L.length,fini=!F.v||!F.c,g=i=>`<li><button class="fz-g" data-g="${i}" ${fini?'disabled':''} aria-label="${i===0?'Avant '+F.L[0].y:i===n?'Après '+F.L[n-1].y:'Entre '+F.L[i-1].y+' et '+F.L[i].y}"><span>${i===0?'Avant':i===n?'Après':''}</span></button></li>`;
 $('fzl').innerHTML=g(0)+F.L.map((e,i)=>`<li class="fz-e ${e===nv?'nv '+cl:''}" style="--p:${coul(e.y)}"><b>${e.y}</b><i></i><span>${typo(e.l)}${e===nv&&e.t?`<small>${typo(e.ans)}</small>`:''}</span></li>${g(i+1)}`).join('');
 $('fzl').querySelectorAll('.fz-g').forEach(b=>b.onclick=()=>placeF(+b.dataset.g))}
function placeF(g){if(!F||F.att||!F.c||!F.v)return;const e=F.c,L=F.L,ok=(g===0||L[g-1].y<=e.y)&&(g===L.length||L[g].y>=e.y);
 let i=g;if(!ok){i=L.findIndex(x=>x.y>e.y);if(i<0)i=L.length}
 L.splice(i,0,e);/* même année : si les deux dates précises sont connues, on range dans le bon ordre */
 if(e.t){while(i>0&&L[i-1].y===e.y&&L[i-1].t&&L[i-1].t>e.t){[L[i-1],L[i]]=[L[i],L[i-1]];i--}while(i<L.length-1&&L[i+1].y===e.y&&L[i+1].t&&L[i+1].t<e.t){[L[i+1],L[i]]=[L[i],L[i+1]];i++}}
 e.refs.forEach(r=>err(r,ok));if(ok)F.s++;else{F.v--;F.ko.push(e)}F.vus.push(e.k);F.att=true;
 const suite=F.v?tire():null;carteF(ok?'ok':'ko',ok?'Bien placé : '+e.ans:'Non, c\'était en '+(e.t?e.ans:e.y));rangs(e,ok?'ok':'ko');
 const li=$('fzl').querySelector('.nv');if(li){const r=li.getBoundingClientRect(),h=$('fzc').getBoundingClientRect().bottom+30;if(r.top<h||r.bottom>innerHeight-110)scrollBy({top:r.top-(h+innerHeight-110)/2,behavior:CALME.matches?'auto':'smooth'})}
 const jeu=F;setTimeout(()=>{if(F!==jeu||!$('fzc'))return;F.att=false;if(!suite){finF();return}F.c=suite;carteF()},ok?950:2300)}
function finF(){
 const h=S.get(FK,[]),rec=Math.max(0,...h.filter(x=>x.m===fmode).map(x=>x.s));h.push({s:F.s,m:fmode,d:Date.now()});S.set(FK,h.slice(-400));act('frise');const plein=F.v>0;F.c=null;
 const d=$('fzc');d.className='fz-c nv';d.style.position='static';d.innerHTML=`<div class="h"><span>${plein?'Tu as tout placé':'Partie terminée'}</span></div><strong style="font-size:34px">${pl(F.s,'événement')} ${F.s>1?'placés':'placé'}</strong><p style="margin:8px 0 14px">${F.s>rec?(rec?`Nouveau record, l'ancien était de ${rec}.`:'Ton premier record.'):`Ton record : ${rec}.`}</p><button class="x-btn" id="fzre" style="background:#fff;color:#0c3a52">Rejouer</button>`;
 $('fzre').onclick=friseGo;rangs();
 if(F.ko.length)d.insertAdjacentHTML('afterend',`<h2>À retenir</h2><ul class="jg-r">${F.ko.map(e=>`<li><b>${typo(e.ans)}</b>${typo(e.l)} · <a href="${refHref(e.refs[0])}">${refLab(e.refs[0])}</a></li>`).join('')}</ul><h2>Ta frise</h2>`);
 scrollTo({top:0,behavior:CALME.matches?'auto':'smooth'})}

/* ---------- le fil ---------- */
const LK='meridiens-fil',ls=()=>{const s=S.get(LK,{});s.v=s.v||{};s.k=s.k||[];return s};
let L=null,avant='#accueil';
const APP=!!window.MER_APP;
const EPS=()=>(window.MER_EPS||[]).filter(e=>e.audio),IMG=window.POD_IMG||{},CATS=window.POD_CATS||{};
const refsEp=e=>{const r=[];(e.qb||[]).forEach(n=>r.push('b'+n));(e.qb?[]:e.fl||(e.fiches?(e.fiches[0]===e.fiches[1]?[e.fiches[0]]:e.q?[]:e.fiches):[])).forEach(n=>r.push('j'+n));return r};
const hEp=e=>e.q?'#podcast-qrc-'+e.q:e.hs?'#hors-serie-'+e.hs:'#episode-'+e.n;
let PARREF=null;function epDe(ref){if(!PARREF){PARREF={};EPS().forEach(e=>refsEp(e).forEach(r=>(PARREF[r]=PARREF[r]||[]).push(e)))}return PARREF[ref]||[]}
/* catégorie dessinée quand il n'y a pas de photo */
const CATB={b1:4,b2:4,b3:0,b4:0,b5:2,b6:1,b7:1,b8:1,b9:3,b10:0,b11:3,b12:1,b13:0,b14:1,b15:2,b16:3,b17:3,b18:0,b19:3,b20:3,b21:3,b22:6,b23:0,b24:3,b25:4,j1:5,j2:5,j3:5,j4:5,j5:5,j6:5,j7:6,j8:6,j9:4,j10:5,j11:5,j12:6,j13:4,j14:7,j15:7,j16:7,j17:5,j18:5,j19:7,j20:6,j21:5,j22:5};
let POOL=null;
/* cartes écrites à la main (fil-cartes.js, version GitHub) : vrai ou faux, qui suis-je, l'intrus, pourquoi */
function cartesEcrites(P){const K=window.CARTES;if(!K)return;const cle=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)},
 lit=(g,f)=>(K[g]||'').trim().split('\n').forEach(l=>{const a=l.split('|');if(a.length>3)f(a,g+cle(l))});
 lit('vf',(a,k)=>P.jeu.push({k,ty:'jeu',g:'vf',ref:a[0],q:{q:a[2],ans:a[1]==='V'?'Vrai':'Faux',no:['Vrai','Faux']},m:a[3]}));
 lit('int',(a,k)=>P.jeu.push({k,ty:'jeu',g:'int',ref:a[0],q:{q:a[1],ans:a[2],no:[a[2],...a[3].split(';')]},m:a[4]}));
 lit('qui',(a,k)=>P.jeu.push({k,ty:'jeu',g:'qui',ref:a[0],q:{q:'Qui suis-je ?',ans:a[1],no:[a[1],...a[2].split(';')]},ind:a.slice(3)}));
 lit('pq',(a,k)=>P.pq.push({k,ty:'pq',ref:a[0],n:a[1],pts:a.slice(2)}))}
function pool(){if(POOL)return POOL;const P={fait:[],qcm:[],duo:[],lieu:[],mot:[],film:[],court:[],pod:[],jeu:[],pq:[]},D=X.build();cartesEcrites(P);
 (window.MER_HORS&&window.COURTS||[]).forEach(v=>P.court.push({k:'c'+v.k,ty:'court',v,ref:v.ref}));
 (window.MER_HORS&&window.EXTRAITS||[]).forEach(v=>{const e=EPS().find(e=>e.n===v.n),R=e?refsEp(e):[];if(e&&e.audio)P.pod.push({k:v.k,ty:'pod',v,e,ref:R[0]||'',refs:R})});
 EPS().forEach(e=>{const r=refsEp(e)[0]||'';(e.figs||[]).forEach((f,i)=>P.fait.push({k:'f'+e.n+'-'+i,ty:'fait',n:f[0],t:f[1],e,ref:r}));(e.notions||[]).forEach((m,i)=>P.mot.push({k:'n'+e.n+'-'+i,ty:'mot',n:m[0],t:m[1],e,ref:r}))});
 D.trous.forEach(t=>P.qcm.push({k:t.key,ty:'qcm',q:t,ref:t.ref}));
 evts().forEach(e=>P.duo.push({k:'d'+e.k,ty:'duo',e1:e,ref:e.refs[0]}));
 TH.filter(t=>t.type==='points').forEach(t=>items(t).forEach(x=>P.lieu.push({k:'l'+t.id+x.id,ty:'lieu',th:t,x,ref:x.ref})));
 (window.VIDEOS||[]).forEach(v=>P.film.push({k:'v'+v.id,ty:'film',v,ref:v.refs[0]||'',refs:v.refs}));
 return POOL=P}
const SUITE=['fait','qcm','duo','fait','lieu','mot','qcm','fait','duo','film','qcm','lieu'],
 SUITEC=['court','fait','qcm','court','duo','lieu','court','mot','qcm','court','fait','duo','court','qcm','film'],/* avec les vidéos courtes : une carte sur trois */
 SUITEP=['court','fait','qcm','pod','court','duo','lieu','court','mot','pod','qcm','court','fait','duo','court','pod','qcm','film'],/* et les extraits de podcasts : une sur six */
 SUITEJ=['court','jeu','fait','pod','court','pq','qcm','court','jeu','duo','pod','court','jeu','lieu','court','mot','pq','pod','court','jeu','fait','court','qcm','film'],/* et les cartes écrites : une sur quatre */
 SEUL={v:['court'],p:['pod'],q:['jeu','jeu','pq']};
function nouvelle(){const P=pool(),s=L.s;const net=navigator.onLine!==false,U=P.jeu.length?SUITEJ:P.pod.length?SUITEP:P.court.length?SUITEC:SUITE,S1=SEUL[L.f],sl=S1&&S1[L.n%S1.length],seul=sl&&(net||sl!=='court')&&P[sl].length,f=sl?'all':L.f;let ty=seul?sl:U[L.n%U.length];L.n++;if((ty==='film'||ty==='court')&&!net)ty=P.jeu.length&&L.n%2?'jeu':'fait';
 if((!seul||sl!=='court'&&sl!=='pod')&&L.re.length&&L.re[0].a<=L.n)return {...L.re.shift().c,encore:true};
 let C=P[ty].filter(c=>!L.vu.has(c.k)&&(f==='all'||(c.refs||[c.ref]).some(r=>r[0]===f)));if(!C.length){P[ty].forEach(c=>L.vu.delete(c.k));C=P[ty].filter(c=>f==='all'||(c.refs||[c.ref]).some(r=>r[0]===f));if(!C.length)C=P.fait}
 if(ty==='pod'&&!net&&C.some(c=>EXT.surPlace(c)))C=C.filter(c=>EXT.surPlace(c));/* sans réseau : les épisodes téléchargés d'abord */
 const m=Math.min(...C.map(c=>s.v[c.k]||0)),c=rnd(C.filter(c=>(s.v[c.k]||0)===m));L.vu.add(c.k);return {...c}}
const IC={so:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500h4l5-4v13l-5-4H4zM16.500 9a4.300 4.300 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg>',li:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/></svg>',co:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.500 15.4 12 20 12 20z"/></svg>',fi:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5"/></svg>',ca:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14M12 5l-3 3M12 5l3 3M12 19l-3-3M12 19l3-3"/></svg>'};
function fond(c){const M=window.MER_CAT,e=c.e||rnd(epDe(c.ref)),cat=e&&CATS[e.n]?CATS[e.n][0]:CATB[c.ref]!=null?CATB[c.ref]:5,im=e&&IMG[e.n];
 c.cat=cat;c.sty=M?M.catPal(cat):'';
 if(window.MER_HORS&&im)return {cls:'',h:`<img src="${esc(im[0].replace(/\/330px-/,'/500px-'))}" alt="" style="object-position:${esc(im[2]||'50% 50%')}" onerror="this.parentNode.parentNode.classList.add('sc');this.remove()">`,cr:im[1]};
 return {cls:'sc',h:M?M.scene(cat,2):''}}
const garde=c=>L.s.k.some(k=>k.k===c.k);
function resume(c){return c.ty==='fait'?[c.n,c.t]:c.ty==='mot'?[c.n,c.t]:c.ty==='qcm'?[c.q.ans,c.q.q]:c.ty==='duo'?[c.e1.ans,c.e1.l]:c.ty==='lieu'?[c.x.nom,c.x.txt]:c.ty==='jeu'?(c.g==='vf'?[c.q.ans+' : '+c.q.q,c.m]:c.g==='qui'?[c.q.ans,c.ind.join(' ')]:[c.q.ans,c.q.q+'. '+c.m]):c.ty==='pq'?[c.n,c.pts.join(' ')]:c.ty==='court'||c.ty==='pod'?[c.v.t,c.v.m]:[c.v.titre,c.v.chaine]}
function colonne(c){return `<div class="fil-r"><button type="button" class="co" aria-pressed="${garde(c)}">${IC.co}Garder</button>${c.ref?`<a href="${refHref(c.ref)}">${IC.fi}Fiche</a>`:''}<a class="mk" href="#fil-gardes" ${L.s.k.length&&!APP?'':'hidden'}>${IC.li}Gardés</a></div>`}
const chapeau=(c,t)=>`<span class="k">${c.encore?'On y revient · ':''}${t}</span>`;
const lienEp=c=>{const e=c.e;return e?`<a class="fil-b" href="${hEp(e)}">▶ Écouter l'épisode</a>`:''};
function coeur(el,c){const co=el.querySelector('.co');co.onclick=()=>{const s=L.s,i=s.k.findIndex(k=>k.k===c.k);if(i>=0)s.k.splice(i,1);else{const r=resume(c);s.k.unshift({k:c.k,n:r[0],t:r[1],ref:c.ref,h:c.ty==='film'?'#video-'+c.v.id.replace(/[^A-Za-z0-9]/g,'-'):c.ty==='court'||c.ty==='pod'?'#fil-voir-'+c.v.k.replace(/[^A-Za-z0-9]/g,'_'):'',...(c.ty==='pod'?{l:'Écouter'}:{})})}S.set(LK,s);co.setAttribute('aria-pressed',i<0);view().querySelectorAll('.fil .mk').forEach(a=>{a.hidden=APP||!s.k.length})};}
function rend(el,c){
 let h='',cl='';
 if(c.ty==='court'){COURT.rend(el,c);return}
 if(c.ty==='pod'){EXT.rend(el,c);return}
 if(c.ty==='duo'){if(!c.e2){const P=evts().filter(e=>Math.abs(e.y-c.e1.y)>0&&e.refs[0][0]===c.e1.refs[0][0]).sort((a,b)=>Math.abs(a.y-c.e1.y)-Math.abs(b.y-c.e1.y));c.e2=rnd(P.slice(0,24));c.o=shuffle([c.e1,c.e2])}
  cl='du';h=`<div class="jf-du">${c.o.map((e,i)=>`<button type="button" data-i="${i}"><span>${typo(e.l)}</span></button>`).join('')}<em>${c.encore?'Encore : l':'L'}equel arrive en premier ?</em></div>`+colonne(c)}
 else if(c.ty==='lieu'){const G=GEO[c.th.carte],z=c.th.carte==='monde'?[620,1100]:c.th.carte==='europe'?[430,760]:[620,1100];
  if(!c.o){const pr=items(c.th).filter(y=>y.id!==c.x.id).sort((a,b)=>Math.hypot(a.x-c.x.x,a.y-c.x.y)-Math.hypot(b.x-c.x.x,b.y-c.x.y)).slice(0,5);c.o=shuffle([c.x,...shuffle(pr).slice(0,3)])}
  const r=z[0]/42;h=`<div class="jf-map"><svg viewBox="${c.x.x-z[0]/2} ${c.x.y-z[1]*.34} ${z[0]} ${z[1]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><use href="#geo-${c.th.carte}"/><circle class="on" cx="${c.x.x}" cy="${c.x.y}" r="${r}"/><circle class="pt" cx="${c.x.x}" cy="${c.x.y}" r="${r}" vector-effect="non-scaling-stroke"/></svg></div>
   <div class="fil-i">${chapeau(c,'Sur la carte')}<p class="t">Où sommes-nous ?</p><div class="fil-o">${c.o.map((o,i)=>`<button type="button" data-i="${i}">${typo(o.nom)}</button>`).join('')}</div><div class="su"></div></div>`+colonne(c)}
 else{const f=fond(c);cl=f.cls;h=`<div class="bg">${f.h}</div>`;
  if(c.ty==='fait')h+=`<div class="fil-i">${chapeau(c,typo(c.e.theme||'Le chiffre'))}<p class="n ${c.n.length>7?'m':''}">${typo(c.n)}</p><p class="t">${typo(c.t[0].toUpperCase()+c.t.slice(1))}</p>${lienEp(c)}<p class="s">${typo(c.e.titre)}${f.cr?' · '+esc(f.cr.replace(', Wikimedia Commons','')):''}</p></div>`;
  else if(c.ty==='mot')h+=`<div class="fil-i">${chapeau(c,'Le mot juste')}<p class="n m">${typo(c.n)}</p><p class="t">C'est quoi, déjà ?</p><div class="su"><button type="button" class="fil-b" data-v>Voir la réponse</button></div></div>`;
  else if(c.ty==='qcm'){if(!c.o)c.o=shuffle([c.q.ans,...distract(c.q,X.build().trous)]);const g=c.o.every(o=>o.length<17);
   h+=`<div class="fil-i">${chapeau(c,c.q.type==='date'?'Quelle date ?':'Quel chiffre ?')}<p class="t">${typo(c.q.q)}</p><div class="fil-o ${g?'g':''}">${c.o.map((o,i)=>`<button type="button" data-i="${i}">${typo(o)}</button>`).join('')}</div><div class="su"></div></div>`}
  else if(c.ty==='jeu'){if(!c.o)c.o=c.g==='vf'?c.q.no.slice():shuffle(c.q.no);const g=c.o.every(o=>o.length<19);if(c.g==='qui'&&!c.nb)c.nb=1;cl+=' ec';
   h+=`<div class="fil-i">${chapeau(c,{vf:'Vrai ou faux ?',int:'Cherche l\'intrus',qui:'Qui suis-je ?'}[c.g])}${c.g==='qui'?`<ol class="ind">${c.ind.map((t,i)=>`<li ${i<c.nb?'':'hidden'}>${typo(t)}</li>`).join('')}</ol><button type="button" class="fil-l" data-in ${c.nb>=c.ind.length?'hidden':''}>Un autre indice</button>`:`<p class="t">${typo(c.q.q)}</p>`}<div class="fil-o ${g?'g':''}">${c.o.map((o,i)=>`<button type="button" data-i="${i}">${typo(o)}</button>`).join('')}</div><div class="su" aria-live="polite"></div></div>`}
  else if(c.ty==='pq'){cl+=' ec';h+=`<div class="fil-i">${chapeau(c,'Réponds à la question')}<p class="t">${typo(c.n)}</p><ol class="pq" ${c.fait?'':'hidden'}>${c.pts.map(t=>`<li>${typo(t)}</li>`).join('')}</ol><div class="su" ${c.fait?'hidden':''}><p class="s">Cherche trois raisons dans ta tête, puis compare.</p><button type="button" class="fil-b" data-pq>Voir les trois raisons</button></div></div>`}
  else h+=`<div class="fil-i">${chapeau(c,'À regarder')}<a class="jf-v" href="#video-${esc(c.v.id.replace(/[^A-Za-z0-9]/g,'-'))}" aria-label="Regarder">${window.MER_HORS?`<img src="${c.v.img?esc(c.v.img.replace('__SIZE__','940x530')):`https://i.ytimg.com/vi/${esc(c.v.id)}/hqdefault.jpg`}" alt="" onerror="this.remove()">`:window.MER_CAT?window.MER_CAT.scene(c.v.cat,0):''}</a><p class="t">${typo(c.v.titre)}</p><p class="s">${typo(c.v.type+' · '+c.v.chaine+(c.v.duree?' · '+c.v.duree:''))}</p></div>`;
  h+=colonne(c)}
 if(c.ty==='lieu')cl='li';el.className='fil-c '+cl+(el.classList.contains('on')?' on':'');el.setAttribute('style',c.sty||'');el.innerHTML=h;
 coeur(el,c);
 const B=[...el.querySelectorAll('.fil-o button,.jf-du button')];if(B.length){B.forEach(b=>b.onclick=()=>rep(el,c,B,+b.dataset.i,true));if(c.fait!=null)rep(el,c,B,c.fait,false)}
 const ind=el.querySelector('[data-in]');if(ind)ind.onclick=()=>{c.nb++;el.querySelectorAll('.ind li').forEach((l,i)=>{l.hidden=i>=c.nb});ind.hidden=c.nb>=c.ind.length};
 const pq=el.querySelector('[data-pq]');if(pq)pq.onclick=()=>{c.fait=1;el.querySelector('.pq').hidden=false;pq.parentNode.hidden=true};
 const v=el.querySelector('[data-v]');if(v){const m=()=>{c.fait=1;el.querySelector('.t').textContent=c.t;el.querySelector('.t').innerHTML=typo(c.t);v.parentNode.innerHTML=lienEp(c)};v.onclick=m;if(c.fait)m()}}
/* ---------- barre de lecture : se glisse au doigt, comme sur TikTok ----------
   duree() en secondes ; va(x) est appelé au lâcher, x de 0 à 1. Pendant le geste (et juste après), la lecture ne la déplace pas. */
const BARRE='<div class="ct-p" role="slider" tabindex="0" aria-label="Position dans la lecture" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i><b></b><u aria-hidden="true"></u></div>';
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function avBarre(el,x,force){const p=el.querySelector('.ct-p');if(!p||(!force&&(p.classList.contains('gl')||performance.now()<(p.gele||0))))return;x=Math.max(0,Math.min(1,x||0));p.style.setProperty('--x',x.toFixed(4));p.x=x;p.setAttribute('aria-valuenow',Math.round(x*100))}
function barre(el,duree,va){const p=el.querySelector('.ct-p');let id=null;
 const pose=e=>{const r=p.getBoundingClientRect();avBarre(el,(e.clientX-r.left-14)/(r.width-28),true);p.querySelector('u').innerHTML=mmss(p.x*duree())+' <small>/ '+mmss(duree())+'</small>'};
 const fin=ok=>e=>{if(e.pointerId!==id)return;id=null;p.classList.remove('gl');if(ok){p.gele=performance.now()+900;va(p.x)}};
 p.addEventListener('pointerdown',e=>{if(e.button||id!==null)return;e.preventDefault();id=e.pointerId;try{p.setPointerCapture(id)}catch(_){}p.classList.add('gl');pose(e)});
 p.addEventListener('pointermove',e=>{if(e.pointerId===id)pose(e)});p.addEventListener('pointerup',fin(true));p.addEventListener('pointercancel',fin(false));
 /* iOS : sans cela, le fil peut défiler sous le doigt */
 p.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});p.addEventListener('pointerup',e=>e.stopPropagation());
 p.addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?5:e.key==='ArrowLeft'?-5:0;if(!d)return;e.preventDefault();avBarre(el,(p.x||0)+d/duree(),true);p.gele=performance.now()+900;va(p.x)})}
/* ---------- vidéos courtes : lecteurs officiels de TikTok et de YouTube, en cadre ----------
   Un seul lecteur joue, celui de la carte visible ; la carte suivante est préparée. Le son est voulu d'office.
   Android et ordinateur : il part avec la vidéo dès que la page a reçu une touche. iPhone : aucun son sans touche, donc départ muet immédiat,
   puis une touche n'importe où sur la carte le met ; ensuite on essaie avec le son (LIB), et on n'insiste pas si iOS refuse (REF).
   ds = dernier recours : la touche doit arriver dans le lecteur lui-même (constaté pendant cette ouverture seulement, DUR). */
const COURT=(()=>{
const HP={n:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500h4l5-4v13l-5-4H4zM17 9.500l5 5M22 9.500l-5 5"/></svg>'};
let CT=null;/* lecteurs présents : carte → état */
let LIB=false,REF=false,DUR=false;
const IOS=/iPhone|iPod|iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),touchee=()=>!!(navigator.userActivation&&navigator.userActivation.hasBeenActive);
const veutSon=()=>!podJoue()&&(DUR||(!REF&&(LIB||(!IOS&&touchee()))));
const refuse=t=>{REF=true;t.muet=true;dis(t,'mute');dis(t,'play');bouton(t)};
const podJoue=()=>{const a=$('audio');return !!(a&&!a.paused)};
function rendC(el,c){const v=c.v,yt=v.s==='yt',f=fond(c),plein=yt?(window.VIDEOS||[]).find(x=>x.id===v.id):null;
 el.className='fil-c ct '+v.s+' '+f.cls+(el.classList.contains('on')?' on':'');el.setAttribute('style',c.sty||'');
 const src=yt?(plein?plein.chaine:'YouTube'):v.src+' sur TikTok';
 const ch=`${yt?'':`<button type="button" class="co" aria-pressed="${garde(c)}">${IC.co}Garder</button>`}<button type="button" class="rp" aria-expanded="false">À retenir</button>${yt?(plein?`<a href="#video-${esc(v.id.replace(/[^A-Za-z0-9]/g,'-'))}">Voir en entier</a>`:''):`<a href="${refHref(c.ref)}">Fiche</a>`}`;
 el.innerHTML=`<div class="bg">${f.h}</div><div class="ct-v"></div><span class="ct-w"></span><button type="button" class="ct-o" aria-label="Pause ou lecture"></button><button type="button" class="ct-s" hidden>${HP.n}<span>Touche pour le son</span></button><div class="fil-i"><p class="t">${typo(v.t)}</p><p class="s re" hidden>${typo(v.m)}</p><p class="s">${typo(src+' · '+(v.d<60?v.d+' s':'1 min'+(v.d>60?' '+String(v.d-60).padStart(2,'0'):'')))}</p><div class="ch">${ch}</div></div>${yt?colonne(c):''}${BARRE}`;
 barre(el,()=>{const t=CT&&CT.get(c.k);return !yt&&t&&t.dur||v.d},x=>{const t=CT&&CT.get(c.k);if(t&&t.pret)dis(t,'seekTo',yt?v.a+x*v.d:x*(t.dur||v.d))});
 coeur(el,c);const rp=el.querySelector('.rp'),re=el.querySelector('.re');rp.onclick=()=>{re.hidden=!re.hidden;rp.setAttribute('aria-expanded',!re.hidden)};
 const o=el.querySelector('.ct-o');let der=0;if(o)o.onclick=()=>{const t=CT&&CT.get(c.k);if(!t)return;const m=Date.now(),deux=m-der<320;der=deux?0:m;
  if(deux){const b=el.querySelector('.co');if(b.getAttribute('aria-pressed')!=='true')b.click();if(t.pause){t.pause=false;o.classList.remove('pa');dis(t,'play')}return}/* deux touches : garder */
  if(t.muet&&!podJoue()){son(t);return}t.pause=!t.pause;o.classList.toggle('pa',t.pause);dis(t,t.pause?'pause':'play')};
 el.querySelector('.ct-s').onclick=()=>{const t=CT&&CT.get(c.k);if(t)son(t)}}
function dis(t,q,x){const w=t.fr&&t.fr.contentWindow;if(!w)return;if(t.yt)w.postMessage(JSON.stringify({event:'command',func:{play:'playVideo',pause:'pauseVideo',mute:'mute',unMute:'unMute',seekTo:'seekTo'}[q],args:q==='seekTo'?[x,true]:[]}),'https://www.youtube.com');
 else w.postMessage({'x-tiktok-player':true,type:q,value:x},'https://www.tiktok.com')}
function charge(el,c,joue){if(!el||c.ty!=='court')return;CT=CT||new Map();let t=CT.get(c.k);
 if(!t){const v=c.v,avec=veutSon();t={el,c,yt:v.s==='yt',muet:!avec,joue:false,pret:false,veut:false,ds:avec&&DUR};
  const fr=document.createElement('iframe');fr.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';fr.title=v.t;fr.referrerPolicy='strict-origin-when-cross-origin';
  fr.src=t.yt?`https://www.youtube.com/embed/${v.id}?start=${v.a}&end=${v.b}&autoplay=${joue?1:0}&mute=${avec?0:1}&controls=1&playsinline=1&rel=0&fs=0&enablejsapi=1&cc_load_policy=1&hl=fr&origin=${encodeURIComponent(location.origin)}`
   :`https://www.tiktok.com/player/v1/${v.id}?autoplay=1&muted=${avec?0:1}&loop=1&rel=0&description=0&music_info=0&native_context_menu=0&timestamp=0`;
  t.fr=fr;/* TikTok : avec autoplay=0 le lecteur ne répond jamais ; avec 1 il attend d'être à l'écran pour partir */t.aut=joue;const b=el.querySelector('.ct-v');b.textContent='';b.appendChild(fr);CT.set(c.k,t);
  fr.onload=()=>{t.charge=1;if(t.yt)t.fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:c.k,channel:'widget'}),'https://www.youtube.com')}}
 if(joue){t.veut=true;if(t.muet&&!t.ds&&!DUR&&veutSon()){t.muet=false;dis(t,'unMute')}/* préparée muette avant la première touche */if(t.pret&&!t.joue&&!t.pause)dis(t,'play');touche(t);bouton(t);
  /* rien ne démarre : on repasse en muet, puis on dit pourquoi */
  secours(t,2500)}}
const secours=(t,ms)=>{clearTimeout(t.att);t.att=setTimeout(()=>{if(CT&&CT.get(t.c.k)===t&&t.veut&&!t.joue&&!t.pause){if(!t.ds){if(!t.muet&&t.pret)refuse(t);else{if(!t.muet){t.muet=true;dis(t,'mute')}dis(t,'play');bouton(t)}}
    b2(t)}},ms)};
const b2=t=>{clearTimeout(t.att2);t.att2=setTimeout(()=>{if(CT&&CT.get(t.c.k)===t&&t.veut&&!t.pret)panne(t,navigator.onLine===false?'Pas de connexion : la vidéo attendra. Glisse pour continuer.':'La vidéo tarde à venir. Glisse pour continuer.')},6000)};
function panne(t,m){if(t.el.querySelector('.ct-m'))return;const p=document.createElement('p');p.className='ct-m';p.textContent=m;t.el.querySelector('.ct-v').after(p)}
/* mode « touche directe » : le voile qui sert à glisser s'efface jusqu'au son */
function touche(t){const o=t.el.querySelector('.ct-o'),s=t.el.querySelector('.ct-s');if(o)o.hidden=!!t.ds;s.classList.toggle('di',!!t.ds)}
function bouton(t){const s=t.el.querySelector('.ct-s');s.hidden=!t.muet&&!t.ds;s.querySelector('span').textContent=t.ds?'Touche la vidéo pour le son':podJoue()?'Couper le podcast, mettre le son':'Touche pour le son'}
function son(t){const a=$('audio');if(podJoue())a.pause();const jouait=t.joue;t.pause=false;const o=t.el.querySelector('.ct-o');if(o)o.classList.remove('pa');
 if(DUR){direct(t);return}
 dis(t,'unMute');dis(t,'play');t.muet=false;bouton(t);
 /* la même touche débloque aussi la vidéo suivante, déjà prête */
 CT.forEach(o=>{if(o!==t&&o.muet&&o.pret){o.muet=false;dis(o,'unMute')}});
 clearTimeout(t.ver);t.ver=setTimeout(()=>{if(!CT||CT.get(t.c.k)!==t||t.pause)return;if(t.joue&&!t.vm){LIB=true;return}
  /* le lecteur n'était pas prêt : ce n'est pas un refus, la touche suivante réessaiera */
  if(!jouait){t.muet=true;dis(t,'mute');dis(t,'play');bouton(t);return}DUR=true;direct(t)},1500)}
/* touche ailleurs dans la page (filtres, réponses, ouverture) : elle vaut aussi pour le son de la vidéo affichée */
document.addEventListener('click',e=>{if(!CT||DUR||podJoue()||e.target.closest('.ct-o,.ct-s,.ct-p,.fl,a'))return;const t=[...CT.values()].find(t=>t.veut);if(t&&t.muet&&t.joue&&!t.pause)son(t)},true);
function direct(t){const {el,c}=t;if(CT)[...CT.keys()].forEach(ote);/* la suivante aussi : préparée avec l'ancien réglage */charge(el,c,true)}
function ote(k){const t=CT&&CT.get(k);if(!t)return;[t.att,t.att2,t.ver].forEach(clearTimeout);CT.delete(k);const b=t.el.querySelector('.ct-v');if(b){b.textContent='';b.classList.remove('on')}const m=t.el.querySelector('.ct-m');if(m)m.remove();const o=t.el.querySelector('.ct-o');if(o)o.classList.remove('pa')}
/* carte n affichée : elle joue, la suivante se prépare, le reste s'arrête */
let pre=0;
function joueC(box,n){clearTimeout(pre);const g=new Set([n,n+1].map(j=>L.C[j]&&L.C[j].k));if(CT)[...CT].forEach(([k,t])=>{if(!g.has(k))ote(k);else if(k!==L.C[n].k&&t.veut){t.veut=false;t.aut=false;dis(t,'pause')}});
 const c=L.C[n];if(navigator.onLine===false){if(c.ty==='court'&&box.children[n].querySelector('.ct-v'))panne({el:box.children[n]},'Pas de connexion : la vidéo attendra. Glisse pour continuer.');return}
 if(c.ty==='court')charge(box.children[n],c,true);
 pre=setTimeout(()=>{const d=L&&L.C[n+1],v=box.children[n+1];if(L&&L.i===n&&d&&d.ty==='court'&&v&&v.firstChild&&!DUR)charge(v,d,false)},1400)}
const demande=t=>{if(!t.yt&&t.joue&&t.veut&&(t.ds||!t.muet)&&t.vm&&!t.dem){t.dem=1;dis(t,'unMute');secours(t,1500)}};
function etatC(t,e){const V=t.el.querySelector('.ct-v');
 if(e===1){t.joue=true;t.a1=1;clearTimeout(t.att2);const m=t.el.querySelector('.ct-m');if(m)m.remove();if(!t.veut){dis(t,'pause');return}V.classList.add('on');if(t.ds&&!t.vm){t.ds=false;t.muet=false;touche(t)}
  /* lancé avec le son mais le lecteur se dit muet : on le demande une fois */
  else demande(t);bouton(t)}
 else if(e===2||e===-1){t.joue=false}
 else if(e===0){t.joue=false;if(t.veut){if(t.yt)dis(t,'seekTo',t.c.v.a);dis(t,'play')}}}
const avance=(t,x)=>avBarre(t.el,x);
addEventListener('message',e=>{if(!CT)return;const tk=e.origin==='https://www.tiktok.com',yt=/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin);if(!tk&&!yt)return;
 const t=[...CT.values()].find(t=>t.fr.contentWindow===e.source);if(!t)return;let d=e.data;
 if(tk){if(!d||!d['x-tiktok-player'])return;const v=d.value;
  if(d.type==='onPlayerReady'){t.pret=true;t.el.querySelector('.ct-v').classList.add('on');if(t.veut&&!t.aut)dis(t,'play')}
  else if(d.type==='onStateChange')etatC(t,v);
  else if(d.type==='onMute'){t.vm=!!v;if(!v&&t.joue&&(t.ds||t.muet)){t.ds=false;t.muet=false;touche(t);bouton(t)}else if(v)demande(t)}/* selon les vidéos, « muet » arrive avant ou après « lecture » */
  else if(d.type==='onCurrentTime'&&v){if(v.duration)t.dur=v.duration;avance(t,v.currentTime/(v.duration||t.c.v.d))}
  else if(d.type==='onPlayerError'||d.type==='onError'){const k=v&&(v.errorCode||v.code)||v;if(+k===3002){if(!t.muet&&!t.ds)refuse(t)}else if(t.veut)panne(t,'Cette vidéo n\'est plus disponible. Glisse pour continuer.')}
  return}
 try{d=JSON.parse(d)}catch(_){return}const i=d.info;
 if(d.event==='onReady'||d.event==='initialDelivery'){t.pret=true;t.el.querySelector('.ct-v').classList.add('on');if(t.veut&&!t.aut)dis(t,'play')}
 if(d.event==='onError'&&t.veut)panne(t,'Cette vidéo n\'est plus disponible. Glisse pour continuer.');
 if(i&&typeof i==='object'){if(typeof i.muted==='boolean'){t.vm=i.muted;if(!i.muted&&t.joue&&(t.ds||t.muet)){t.ds=false;t.muet=false;touche(t);bouton(t);LIB=true}}
  if(typeof i.playerState==='number'&&i.playerState!==t.ye){t.ye=i.playerState;etatC(t,i.playerState)}
  if(typeof i.currentTime==='number'&&i.currentTime>=t.c.v.a){avance(t,(i.currentTime-t.c.v.a)/t.c.v.d);
   /* après un déplacement, YouTube oublie la fin de l'extrait : on reboucle nous-mêmes */
   if(i.currentTime>t.c.v.b+.4&&t.veut&&!t.pause&&performance.now()>(t.bou||0)){t.bou=performance.now()+1500;dis(t,'seekTo',t.c.v.a)}}}});
document.addEventListener('visibilitychange',()=>{if(!CT)return;CT.forEach(t=>{if(!t.veut||t.pause)return;dis(t,document.hidden?'pause':'play')})});
/* un podcast lancé pendant le fil garde la parole */
document.addEventListener('play',e=>{if(e.target.id==='audio'&&CT)CT.forEach(t=>{if(!t.muet){t.muet=true;dis(t,'mute');bouton(t)}})},true);
return {rend:rendC,joue:joueC,prepare(el,c){if(navigator.onLine!==false)charge(el,c,false)},fin(){clearTimeout(pre);CT=null}}})();
/* ---------- extraits de podcasts (extraits.js, version GitHub) ----------
   Un seul élément audio pour tout le fil : une fois lancé par une touche, iOS accepte que la page le relance seule d'une carte à l'autre.
   Sans son (avant la première touche, podcast en cours, pas de réseau), les sous-titres avancent quand même, à la minuterie. */
const EXT=(()=>{
const podJoue=()=>{const a=$('audio');return !!(a&&!a.paused)};
const MUET='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let au=null,E=null,libre=false,fich='',tic=0,der=0;/* E = carte en cours : el, c, x (position), son, pause, fini, att (son demandé, pas encore entendu) */
const srcDe=c=>(window.MER_SRC||String)(c.e.audio),surPlace=c=>srcDe(c)!==c.e.audio;
function outil(){if(au)return au;au=new Audio();au.preload='auto';
 au.addEventListener('loadedmetadata',()=>{if(E&&E.son&&Math.abs(au.currentTime-E.x)>.7)au.currentTime=E.x});
 au.addEventListener('pause',()=>{if(E&&E.son&&!E.att&&!E.pause&&!E.fini&&!E.cache){E.pause=true;etat()}});/* casque débranché, appel */
 au.addEventListener('error',()=>{if(E&&E.son&&fich){fich='';sourd(true)}});return au}
function rendE(el,c){const v=c.v,f=fond(c);el.className='fil-c ex '+f.cls+(el.classList.contains('on')?' on':'');el.setAttribute('style',c.sty||'');
 el.innerHTML=`<div class="bg">${f.h}</div><div class="ex-l" aria-live="off"><div>${v.l.map(l=>`<p>${typo(l[1])}</p>`).join('')}</div></div><button type="button" class="ct-o" aria-label="Pause ou lecture"></button><button type="button" class="ct-s" hidden>${IC.so}<span></span></button><div class="fil-i"><span class="k"><i class="ex-o" aria-hidden="true"><b></b><b></b><b></b><b></b></i>Extrait de podcast</span><p class="t">${typo(v.t)}</p><p class="s re" hidden>${typo(v.m)}</p><p class="s">${typo(c.e.titre)+' · '+v.d+'\u00a0s'}</p><div class="ch"><button type="button" class="su">Écouter la suite</button><button type="button" class="rp" aria-expanded="false">À retenir</button></div></div>${colonne(c)}${BARRE}`;
 barre(el,()=>v.b-v.a,x=>{if(!E||E.c!==c)return;const p=E.pause;E.x=Math.min(v.b-.3,v.a+x*(v.b-v.a));E.fini=false;lignes(el,c,E.x);if(E.son){if(p&&au.readyState)au.currentTime=E.x;else lance()}else etat()});
 coeur(el,c);const rp=el.querySelector('.rp'),re=el.querySelector('.re');rp.onclick=()=>{re.hidden=!re.hidden;rp.setAttribute('aria-expanded',!re.hidden);place(el,c)};
 el.querySelector('.su').onclick=()=>suite(c);el.querySelector('.ct-s').onclick=()=>{if(E&&E.c===c)son()};
 let d=0;el.querySelector('.ct-o').onclick=()=>{if(!E||E.c!==c)return;const m=Date.now(),deux=m-d<320;d=deux?0:m;
  if(deux){const b=el.querySelector('.co');if(b.getAttribute('aria-pressed')!=='true')b.click();if(E.pause)bascule();return}/* deux touches : garder */
  if(E.fini||(!E.son&&!E.panne))son();else bascule()};
 place(el,c)}
/* les sous-titres occupent la place laissée par le bas de la carte, variable selon le titre */
function place(el,c){const h=el.querySelector('.fil-i').offsetHeight+34,B=el.querySelector('.ex-l>div');B.parentNode.style.bottom=el.querySelector('.ct-o').style.bottom=`calc(${h}px + env(safe-area-inset-bottom,0px))`;delete B.dataset.i;lignes(el,c,E&&E.c===c?E.x:c.v.a)}
/* ligne en cours au centre, les autres en retrait */
function lignes(el,c,x){const B=el.querySelector('.ex-l>div');if(!B)return;const l=c.v.l,t=x-c.v.a+.12;let i=0;while(i+1<l.length&&l[i+1][0]<=t)i++;
 if(+B.dataset.i!==i||!B.style.transform){B.dataset.i=i;[...B.children].forEach((p,j)=>{p.className=j===i?'la':j<i?'av':''});const p=B.children[i];B.style.transform=`translateY(${-(p.offsetTop+p.offsetHeight/2)}px)`}
 avBarre(el,(x-c.v.a)/(c.v.b-c.v.a))}
function etat(){if(!E)return;const {el}=E,s=el.querySelector('.ct-s'),o=el.querySelector('.ct-o');if(!s)return;
 el.classList.toggle('jo',!E.pause&&!E.fini);el.classList.toggle('at',!!E.att);el.classList.toggle('fi',!!E.fini);o.classList.toggle('pa',!!(E.pause||E.fini));
 s.hidden=E.son||E.fini;s.classList.toggle('di',!!E.panne);s.querySelector('span').textContent=E.panne?'Pas de connexion : à lire':podJoue()?'Couper le podcast, écouter l\'extrait':'Écouter l\'extrait'}
function sourd(panne){if(!E)return;clearTimeout(E.min);E.son=false;E.att=false;E.panne=!!panne;if(au&&!au.paused)au.pause();etat()}
function lance(){const e=E,s=srcDe(e.c);outil();e.son=true;e.att=true;e.pause=false;e.panne=false;
 if(fich!==s||au.error){fich=s;au.src=s+'#t='+e.x.toFixed(2)}else au.currentTime=e.x;
 clearTimeout(e.min);e.min=setTimeout(()=>{if(E===e&&e.att)sourd(!surPlace(e.c)&&navigator.onLine===false)},9000);
 const p=au.play();if(p)p.then(()=>{libre=true;if(E!==e||e.pause||e.cache)au.pause()}).catch(x=>{if(E===e&&e.son&&x.name!=='AbortError')sourd(x.name!=='NotAllowedError'&&navigator.onLine===false)});etat()}
/* demandé par une touche */
function son(){if(podJoue())$('audio').pause();if(E.fini){E.fini=false;E.x=E.c.v.a}lance()}
function bascule(){E.pause=!E.pause;if(E.son){if(E.pause)au.pause();else{lance();return}}etat()}
function arret(){if(!E)return;const e=E;E=null;clearTimeout(e.min);clearInterval(tic);tic=0;if(au&&!au.paused)au.pause();e.el.classList.remove('jo','at','fi')}
function pas(){if(!E)return;const n=performance.now(),dt=Math.min(1,(n-der)/1000);der=n;if(E.pause||E.fini||E.cache)return;const {a,b}=E.c.v;
 if(E.son){if(au.paused||au.seeking||au.readyState<2)return;const x=au.currentTime;if(x<a-.8||x>b+3)return;if(E.att){E.att=false;clearTimeout(E.min);etat()}E.x=x}else E.x+=dt;
 if(E.x>=b){E.x=b;E.fini=true;if(E.son)au.pause();etat()}
 lignes(E.el,E.c,E.x)}
/* carte affichée : l'extrait part du début */
function joueE(box,n){const c=L.C[n],el=box.children[n];if(E&&E.c===c&&E.el===el)return;arret();if(!c||c.ty!=='pod'||!el.querySelector('.ex-l'))return;
 E={el,c,x:c.v.a};der=performance.now();tic=setInterval(pas,100);el.querySelector('.ct-o').classList.remove('pa');lignes(el,c,E.x);if(!podJoue())lance();else etat()}
/* l'épisode entier reprend là où l'extrait en est */
function suite(c){const e=c.e,x=E&&E.c===c?(E.fini?c.v.b:E.x):c.v.a,a=$('audio'),M=window.MER_POD;arret();S.set('meridiens-'+e.n+'-pos',Math.round(x*10)/10);
 if(M&&a){const o=M.cur();if(o&&o.n===e.n){if(a.readyState)a.currentTime=x;if(a.paused)M.joue(e.n)}else M.joue(e.n)}location.hash=hEp(e)}
/* n'importe quelle touche dans le fil prépare l'élément : l'extrait suivant partira seul */
function prepare(){if(libre||E||podJoue()||(L&&L.C[L.i]&&L.C[L.i].ty==='court'))return;outil();fich='';au.src=MUET;const p=au.play();if(p)p.then(()=>{libre=true}).catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(!E||E.pause||E.fini)return;if(document.hidden){E.cache=true;if(E.son)au.pause()}else{E.cache=false;der=performance.now();if(E.son)lance()}});
document.addEventListener('play',e=>{if(e.target.id==='audio'&&E)sourd()},true);
document.addEventListener('pause',e=>{if(e.target.id==='audio'&&E&&!E.son)setTimeout(etat)},true);
return {rend:rendE,joue:joueE,fin:arret,prepare,surPlace}})();
function filVoir(k){const c=[...pool().court,...pool().pod].find(c=>c.v.k.replace(/[^A-Za-z0-9]/g,'_')===k);history.replaceState(null,'','#fil');hier='#fil';if(c){L=null;DEB={...c}}fil()}
let DEB=null;
function rep(el,c,B,i,neuf){
 let bon;if(c.ind)c.nbv=c.nb;if(c.ty==='duo')bon=c.o.indexOf(c.o[0].y<c.o[1].y?c.o[0]:c.o[1]);else if(c.ty==='lieu')bon=c.o.findIndex(o=>o.id===c.x.id);else bon=c.o.indexOf(c.q.ans);
 const ok=i===bon;B.forEach((b,j)=>{b.disabled=true;if(j===bon)b.classList.add('ok');else if(j===i||c.ty==='duo')b.classList.add('ko')});
 if(c.ty==='duo'){B.forEach((b,j)=>b.insertAdjacentHTML('afterbegin',`<b>${c.o[j].y}</b>`));el.querySelector('em').textContent=ok?'Bien vu':'Raté, c\'est l\'autre'}
 else if(c.ty==='lieu')el.querySelector('.su').innerHTML=`<p class="s" style="font-size:15.5px">${typo(c.x.txt)}</p>`;
 else if(c.ty==='jeu'){if(c.ind){c.nb=c.ind.length;el.querySelectorAll('.ind li').forEach(l=>{l.hidden=false});el.querySelector('[data-in]').hidden=true}if(c.m||neuf)el.querySelector('.su').innerHTML=`<p class="s ex">${c.m?typo(c.m):ok?(c.nbv===1?'Trouvé au premier indice !':'Bien vu.'):'C\'était '+typo(c.q.ans)+'.'}</p>`}
 if(!neuf)return;c.fait=i;err(c.ref,ok);L.serie=ok?L.serie+1:0;L.s.b=Math.max(L.s.b||0,L.serie);S.set(LK,L.s);score(ok);
 if(!ok)L.re.push({a:L.n+3,c:{...c,fait:null,o:null,e2:c.e2?c.e2:null,...(c.ty==='duo'?{o:shuffle(c.o)}:{})}});
 if(ok&&navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}
function score(up){const d=view().querySelector('.fil .sr');if(!d)return;d.textContent='🔥 '+L.serie;d.setAttribute('aria-label',pl(L.serie,'bonne réponse')+' de suite');d.classList.remove('up');if(up){void d.offsetWidth;d.classList.add('up')}}
let obF=null;
function fil(){
 fonds();document.title='Le fil · Méridiens';const s=ls();
 if(!L)L={f:s.f||'all',C:[],i:0,n:Math.floor(Math.random()*3)*3,vu:new Set(),re:[],serie:0};L.s=s;
 view().innerHTML=`<div class="fil" role="region" aria-label="Le fil"><div class="fil-s" tabindex="0"></div><div class="fil-x">${APP?`<a class="q" href="#fil-gardes" aria-label="Mes cartes gardées">${IC.co}</a>`:`<a class="q" href="${avant}" aria-label="Fermer le fil">✕</a>`}<div class="fl" role="group" aria-label="Choisir ce qui défile">${[['all','Tout'],...(pool().court.length?[['v','Vidéos']]:[]),...(pool().pod.length?[['p','Podcasts']]:[]),...(pool().jeu.length?[['q','Quiz']]:[]),['b','DGFiP'],['j','Douanes']].map(o=>`<button type="button" data-f="${o[0]}" aria-pressed="${L.f===o[0]}">${o[1]}</button>`).join('')}</div><span class="sr"></span></div><div class="fil-n"><button type="button" aria-label="Précédent">↑</button><button type="button" aria-label="Suivant">↓</button></div></div>`;
 const box=view().querySelector('.fil-s');score();
 if(obF)obF.disconnect();
 const voir=(el,on)=>{const c=L.C[+el.dataset.n];if(on&&!el.firstChild)rend(el,c);el.classList.toggle('on',on)};
 obF=new IntersectionObserver(E=>E.forEach(e=>{const el=e.target,n=+el.dataset.n;if(!e.isIntersecting||e.intersectionRatio<.6){if(e.intersectionRatio<.4)el.classList.remove('on');return}
  L.i=n;voir(el,true);[n-1,n+1].forEach(j=>{const v=box.children[j];if(v&&!v.firstChild)rend(v,L.C[j])});
  [...box.children].forEach((v,j)=>{if(Math.abs(j-n)>3&&v.firstChild)v.innerHTML=''});
  /* pendant l'ouverture de l'application, la carte se prépare ; elle part quand l'animation s'efface */
  if(window.MER_OUVRE){COURT.prepare(box.children[n],L.C[n]);window.MER_OUVRE.push(()=>{if(L&&L.i===n&&box.isConnected){COURT.joue(box,n);EXT.joue(box,n)}})}else{COURT.joue(box,n);EXT.joue(box,n)}
  const c=L.C[n];if(!c.vue){c.vue=1;L.s.v[c.k]=(L.s.v[c.k]||0)+1;L.s.n=(L.s.n||0)+1;if(L.s.n%10===0)act('fil');S.set(LK,L.s)}
  if(n>=L.C.length-4)ajoute(6)}),{root:box,threshold:[.35,.6,.9]});
 const mets=c=>{const el=document.createElement('section');el.className='fil-c';el.dataset.n=box.children.length;el.setAttribute('style',c.sty||'');box.appendChild(el);obF.observe(el)};
 const ajoute=n=>{while(n--){const c=nouvelle();L.C.push(c);mets(c)}};
 COURT.fin();EXT.fin();if(DEB&&!L.C.length){L.vu.add(DEB.k);L.C.push(DEB);mets(DEB);DEB=null}
 if(L.C.length>1)L.C.forEach(mets);else ajoute(6);
 if(!s.n)box.parentNode.insertAdjacentHTML('beforeend','<div class="fil-h">Glisse vers le haut ↑</div>');
 const va=d=>box.scrollBy({top:d*box.clientHeight,behavior:CALME.matches?'auto':'smooth'});L.va=va;
 box.addEventListener('scroll',()=>{const h=view().querySelector('.fil-h');if(h)h.remove()},{once:true});
 /* deux touches rapprochées sur l'image : garder la carte */
 let tp=null;box.addEventListener('pointerup',e=>{if(e.target.closest('button,a,.ct-p')){tp=null;return}const t={x:e.clientX,y:e.clientY,d:e.timeStamp};
  if(tp&&t.d-tp.d<320&&Math.hypot(t.x-tp.x,t.y-tp.y)<40){tp=null;const el=box.children[L.i],b=el&&el.querySelector('.co');if(!b)return;if(b.getAttribute('aria-pressed')!=='true')b.click();
   const h=new DOMParser().parseFromString(IC.co,'text/html').querySelector('svg');h.setAttribute('class','fil-co');h.style.left=t.x+'px';h.style.top=t.y+'px';document.querySelector('.fil').appendChild(h);setTimeout(()=>h.remove(),850)}
  else tp=t});box.addEventListener('pointercancel',()=>{tp=null});
 /* molette : un geste = une carte. Sans cela, un cran ne dépasse pas la demi-carte et l'aimantation ramène en arrière.
    Pavé tactile : l'élan envoie une longue suite d'événements, on attend un silence avant de repartir. */
 let wf=0,wd=0,arme=true;box.addEventListener('wheel',e=>{if(e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;e.preventDefault();
  const t=e.timeStamp,cran=e.deltaMode!==0||Math.abs(e.deltaY)>=100;if(t-wd>150)arme=true;wd=t;
  if(t<wf||!(arme||cran)||Math.abs(e.deltaY)<4)return;arme=false;wf=t+650;va(e.deltaY>0?1:-1)},{passive:false});
 box.addEventListener('click',()=>EXT.prepare());const fl=view().querySelector('.fl'),fa=fl.querySelector('[aria-pressed=true]');if(fa)fl.scrollLeft=fa.offsetLeft-(fl.clientWidth-fa.offsetWidth)/2;
 const N=view().querySelectorAll('.fil-n button');N[0].onclick=()=>va(-1);N[1].onclick=()=>va(1);
 view().querySelectorAll('.fl button').forEach(b=>b.onclick=()=>{const s=ls();s.f=b.dataset.f;S.set(LK,s);L=null;fil()});
 box.scrollTop=L.i*box.clientHeight;if(!box.children[L.i].firstChild)rend(box.children[L.i],L.C[L.i]);box.children[L.i].classList.add('on');box.focus({preventScroll:true})}
document.addEventListener('keydown',e=>{if(location.hash!=='#fil'||!L||!L.va||e.metaKey||e.ctrlKey||e.altKey||e.target.closest('input,textarea,select'))return;const ov=document.querySelector('.p-ov');if(ov&&!ov.hidden)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'||(e.code==='Space'&&!e.target.closest('button,a'))){e.preventDefault();e.stopPropagation();L.va(e.key==='ArrowUp'?-1:1);return}
 if(e.key==='Escape'){location.hash=avant;return}
 const i='1234'.indexOf(e.key),el=view().querySelectorAll('.fil-c')[L.i];if(i>=0&&el){const B=[...el.querySelectorAll('.fil-o button,.jf-du button')].filter(b=>!b.disabled);if(B[i])B[i].click()}},true);
let hier=location.hash;addEventListener('hashchange',()=>{if(hier!=='#fil'&&!/^#(fil|fiche-|qrc-|video-|podcast-|episode|hors)/.test(hier))avant=hier||'#accueil';hier=location.hash;if(hier!=='#fil'&&obF){obF.disconnect();obF=null;COURT.fin();EXT.fin();const f=view().querySelector('.fil');if(f)view().innerHTML=''}
 if(!/^#carte-/.test(hier)&&LIVE){LIVE.ferme();LIVE=null;J=null}});
function gardes(){const s=ls();document.title='Mes cartes gardées · Méridiens';
 view().innerHTML=`<div class="jx"><p class="meta"><b>Le fil</b></p><h1>Ce que j'ai gardé</h1>${s.k.length?`<p class="x-intro">${pl(s.k.length,'carte')} mise${s.k.length>1?'s':''} de côté.</p><div class="fk">${s.k.map((k,i)=>`<div><b>${typo(k.n)}</b><p>${typo(k.t)}</p>${k.h?`<a href="${k.h}">${k.l||'Regarder'}</a>`:k.ref?`<a href="${refHref(k.ref)}">${refLab(k.ref)}</a>`:''}<br><button type="button" data-i="${i}">Retirer</button></div>`).join('')}</div>`:'<p class="x-intro">Rien pour l\'instant. Dans le fil, touche le cœur pour mettre une carte de côté.</p>'}<p style="margin-top:24px"><a class="x-btn" href="#fil">Ouvrir le fil</a></p></div>`;
 view().querySelectorAll('.fk button').forEach(b=>b.onclick=()=>{const s=ls();s.k.splice(+b.dataset.i,1);S.set(LK,s);gardes()})}

/* ---------- routes ---------- */
X.add(/^#carte$/,'carte',carteListe);X.add(/^#carte-([a-z0-9-]+)$/,'carte',m=>carteJeu(m[1]));
X.add(/^#frise$/,'frise',friseIntro);X.add(/^#fil$/,'fil',fil);X.add(/^#fil-gardes$/,'fil',gardes);X.add(/^#fil-voir-(\w+)$/,'fil',m=>filVoir(m[1]));
window.MER_JEUX={carte:()=>TH.reduce((n,t)=>n+t.l.length,0),evts:()=>evts().length,gardes:()=>ls().k.length};
})();
