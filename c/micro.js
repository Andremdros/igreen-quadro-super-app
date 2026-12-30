// Movimento do quadro, igual nas Versões A e B. Durações e curvas medidas no canvas 2.0 do iGreen Pay.
// Duas partes: a viagem no canvas (luz, câmera e pergunta) e o celular do painel (troca de tela, toque, peças).
// Regra: o estado parado é sempre a tela original. Nada aqui fica no desenho depois de terminar.
window.Micro=(()=>{
const CHEGA='cubic-bezier(.22,1,.36,1)',SUAVE='cubic-bezier(.65,0,.35,1)',SAI='cubic-bezier(.5,0,.9,.4)',SALTA='cubic-bezier(.3,1.4,.5,1)'
const mq=matchMedia('(prefers-reduced-motion: reduce)'),quieto=()=>mq.matches
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,macio=k=>.5-Math.cos(Math.PI*k)/2,sm=k=>{k=lim(k);return k*k*(3-2*k)},chega=k=>1-Math.pow(1-lim(k),4)
const NS='http://www.w3.org/2000/svg',st=e=>getComputedStyle(e),svg=e=>e instanceof SVGElement
const norm=t=>(t||'').replace(/\s+/g,' ').trim().toLowerCase()
let mao=null,maoEm=-1e9 // o último botão tocado de verdade
for(const t of ['pointerdown','click','keydown'])addEventListener(t,e=>{if(t==='keydown'?!e.isTrusted:e.type==='click'&&!e.isTrusted&&!e.target.closest?.('button'))return;mao=t==='keydown'?null:e.target;if(e.isTrusted)maoEm=performance.now();else if(t==='click')mao=e.target},true)

// q: como a versão funciona. vel(), le(), poe(x,y,z), eixo(), segue(), mundo(), luz(), celular()
function cria(q){
 // ================= 1. a viagem no canvas =================
 let v=null,cam=null,pos=null,frio=false,laco=0,antes=0,quem=null,dec=null,some=0,ultimaVel=1
 const ro=()=>{if(!laco){antes=performance.now();laco=requestAnimationFrame(passo)}}
 const traco=d=>{const p=document.createElementNS(NS,'path');p.setAttribute('d',d);return p}
 // a linha desenhada tem um vão no losango: a luz atravessa em linha reta. Começa no ponto mais perto de onde a luz já está
 function caminho(d,volta){
  let p=traco(d.replace(/(?!^)\s*M/g,' L')),L=p.getTotalLength(),ini=0
  const le=s=>p.getPointAtLength(volta?L-s:s)
  if(pos){let m=1e9;for(let i=0;i<=90;i++){const a=le(L*i/90*.75),e=Math.hypot(a.x-pos[0],a.y-pos[1]);if(e<m-1){m=e;ini=L*i/90*.75}}
   for(let i=-40,c=ini;i<=40;i++){const s=lim(c+L/90*i/10,0,L),a=le(s),e=Math.hypot(a.x-pos[0],a.y-pos[1]);if(e<m){m=e;ini=s}}
   if(m>3){const a=le(ini),pre=Math.min(m,1e5);return {L:pre+L-ini,em:s=>{if(s<pre){const t=s/pre;return [mix(pos0[0],a.x,t),mix(pos0[1],a.y,t)]}const b=le(ini+s-pre);return [b.x,b.y]}}}}
  return {L:L-ini,em:s=>{const b=le(ini+s);return [b.x,b.y]}}
 }
 let pos0=[0,0]
 const curva=(a,b)=>{const dx=Math.max(120,Math.abs(b[0]-a[0])*.42);return `M${a[0]} ${a[1]} C${a[0]+dx} ${a[1]} ${b[0]-dx} ${b[1]} ${b[0]} ${b[1]}`}
 function rastro(c){const w=q.mundo(),s=document.createElementNS(NS,'svg');s.setAttribute('class','pos mi-rastro');s.setAttribute('width',1);s.setAttribute('height',1)
  let d='';const n=Math.min(160,Math.max(24,Math.round(c.L/26)));for(let i=0;i<=n;i++){const p=c.em(c.L*i/n);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}
  s.innerHTML=`<path class="aura" d="${d}"/><path d="${d}"/>`;for(const p of s.children)p.style.strokeDasharray='0 '+(c.L+99);w.append(s);return s}
 function largaRastro(t){if(!t)return;const a=t.animate({opacity:0},{duration:380/vel(),fill:'forwards'});a.onfinish=()=>t.remove()}
 const vel=()=>Math.max(.05,q.vel())
 const noDe=id=>id==null?null:q.no(id)
 // parte de uma tela para outra. espera: a luz anda até o meio e só chega quando chegou() for chamado
 function parte(de,para,{T,espera=false,destino}={}){
  if(quieto())return
  if(v&&v.para===para&&v.de===de)return
  if(v)largaRastro(v.r);noDe(quem)?.classList.remove('mi-indo')
  frio=false;const m=q.caixa(para),l=para==null?null:q.linha(de,para)
  if(!pos){const a=de!=null&&de!==para&&q.caixa(de);pos=a&&l?null:a?q.saida(de):m?[m.x-180,m.y+m.h/2]:null}
  pos0=pos;let c
  if(l)c=caminho(l.d,l.volta)
  else{const b=m?q.entrada(para):null;if(!b||!pos){apaga();return}c=caminho(curva(pos,b))}
  if(!c.L){apaga();return}
  pos=c.em(0);const z=q.le().z,px=c.L*z
  v={de,para,c,t:0,s:0,s0:0,px,T:T?Math.max(T,Math.min(1350,440+px*.22)):lim(440+px*.22,650,1350),espera,r:rastro(c)}
  if(espera)v.T=700
  noDe(para)?.classList.add('mi-indo');some=0;quem=para
  if(cam||q.segue())cam=novaCam(destino||q.repouso(para),true)
  ro()
 }
 // a câmera é uma mola solta, sem balanço (a do Pay): segue a luz e pousa na tela
 function novaCam(d,luz){
  const e=q.eixo(),a=q.le(),c=cam||{v:[0,0],vz:0};if(!cam){q.mundo().style.willChange='transform'}
  c.e=e;c.c=cam?c.c:[(e[0]-a.x)/a.z,(e[1]-a.y)/a.z];c.z=cam?c.z:Math.log(a.z);c.d=d;c.f=[(e[0]-d.x)/d.z,(e[1]-d.y)/d.z];c.o=c.c.slice();c.oz=c.z;c.luz=luz;c.t=0;return c
 }
 function foca(d,de,para,{animado=true,seguindo=true}={}){ // o quadro avisa: a tela agora é esta, e a câmera descansa em d
  if(!animado||quieto()){fimCam();pos=null;if(v){largaRastro(v.r);v=null}noDe(quem)?.classList.remove('mi-indo');luzFora();if(seguindo)q.poe(d.x,d.y,d.z);return}
  if(v&&v.para===para){if(v.espera){v.espera=false;v.s0=v.s;v.t=0;v.T=Math.min(620,lim(440+v.px*.22,650,1350))}if(seguindo){cam=novaCamMesma(d)}ro();return}
  if(q.jogando()&&para!=null&&de!==para)parte(de,para,{destino:d})
  if(!seguindo){if(cam)fimCam()}
  else if(!v||v.para!==para)cam=novaCam(d,false)
  ro()
 }
 const novaCamMesma=d=>{if(!cam)return novaCam(d,true);const e=q.eixo();cam.d=d;cam.f=[(e[0]-d.x)/d.z,(e[1]-d.y)/d.z];if(e[0]!==cam.e[0]||e[1]!==cam.e[1]){const a=q.le();cam.e=e;cam.c=[(e[0]-a.x)/a.z,(e[1]-a.y)/a.z]}return cam}
 function fimCam(){if(cam){cam=null;q.mundo().style.willChange=''}}
 function losango(p){ // a luz vai até a decisão e espera a resposta
  if(quieto()||!p)return;if(!pos)pos=q.saida(q.atual())||p;if(v){largaRastro(v.r);v=null}
  frio=false;some=0;dec={a:pos.slice(),b:p,t:0};ro()
 }
 function luzFora(){const l=q.luz();if(l){l.hidden=true;l.style.opacity=l.style.scale=''}}
 function apaga(){some=1;ro()}
 function pousa(){const n=noDe(v.para);largaRastro(v.r);if(n){n.classList.remove('mi-indo');const c=n.querySelector('.phone,.vphone,.lgt,.map,.lg-mapa')||n
   an(c,[{boxShadow:'0 0 0 6px rgba(97,238,154,.75),0 12px 36px #0004'},{boxShadow:'0 0 0 46px rgba(97,238,154,0),0 12px 36px #0004'}],780,{e:'ease-out'})}
  v=null;some=1;}
 function passo(t){
  laco=0;const dt=Math.min(.05,Math.max(0,(t-antes)/1000)),k=vel();antes=t;ultimaVel=k
  if(!frio){
   if(dec){dec.t+=dt*1000*k;const e=macio(lim(dec.t/560));pos=[mix(dec.a[0],dec.b[0],e),mix(dec.a[1],dec.b[1],e)];if(dec.t>=560)dec=null}
   if(v){v.t+=dt*1000*k
    v.s=v.espera?.55*(1-Math.exp(-v.t/v.T)):v.s0+(1-v.s0)*macio(lim(v.t/v.T))
    pos=v.c.em(v.c.L*v.s);const n=v.c.L;for(const p of v.r.children)p.style.strokeDasharray=n*v.s+' '+(n+99)
    if(!v.espera&&v.t>=v.T)pousa()}
   if(some&&!v&&!dec){some-=dt*k*4;if(some<=0){some=0;pos=null}}
  }
  const l=q.luz();if(l){if(pos&&q.jogando()){l.hidden=false;l.style.left=pos[0].toFixed(1)+'px';l.style.top=pos[1].toFixed(1)+'px';l.style.opacity=some&&!v&&!dec?some:'';l.style.scale=some&&!v&&!dec?1+(1-some)*.8:''}else if(!l.hidden)luzFora()}
  if(cam){
   const c=cam;let a=c.f,zz=Math.log(c.d.z)
   if(v&&c.luz){const s=v.espera?v.s:(v.s);const L=pos;const i=sm(s/.4),f=sm((s-.5)/.5);a=[0,1].map(j=>mix(mix(c.o[j],mix(mix(c.o[j],c.f[j],s),L[j],q.peso[j]),i),c.f[j],f))
    const dip=v.px>1100?Math.min(.42,(v.px-1100)/9000):0;zz=mix(c.oz,zz,sm(s))+Math.log(1-dip*Math.sin(Math.PI*lim(s))**2)}
   const W=(frio?14:9.5)*Math.pow(k,.75),mola=(x,alvo,vv,w)=>{const d=x-alvo,g=(vv+w*d)*dt,e=Math.exp(-w*dt);return [alvo+(d+g)*e,(vv-w*g)*e]}
   for(const j of [0,1])[c.c[j],c.v[j]]=mola(c.c[j],a[j],c.v[j],W);[c.z,c.vz]=mola(c.z,zz,c.vz,W)
   const z=Math.exp(c.z)
   if(!v&&Math.hypot(c.c[0]-c.f[0],c.c[1]-c.f[1])*z<.35&&Math.hypot(...c.v)*z<6&&Math.abs(z-c.d.z)<.0006){const d=c.d;fimCam();q.poe(d.x,d.y,d.z)}
   else q.poe(c.e[0]-c.c[0]*z,c.e[1]-c.c[1]*z,z)
  }
  if(cam||(!frio&&(v||dec||some>0)))ro()
 }
 function mundo(novo){ // outro produto é outro quadro: o velho some enquanto o novo já chega
  if(quieto())return;const w=q.mundo();if(v){v.r.remove();v=null}dec=null;pos=null
  const g=w.cloneNode(false);g.classList.add('mi-mundo');g.style.willChange='opacity';g.append(...w.childNodes);w.after(g);const z=1/vel();g.animate({opacity:0},{duration:200*z,easing:'ease-in',fill:'forwards'}).onfinish=()=>g.remove();setTimeout(()=>g.remove(),260*z)
  w.animate([{opacity:0},{opacity:1}],{duration:340*z,delay:90*z,easing:'ease-out',fill:'backwards'})
  trocou=true
 }
 let trocou=false
 const chegaMundo=d=>{if(!trocou)return false;trocou=false;if(quieto())return false;fimCam();q.poe(d.x+300*d.z,d.y,d.z*.94);pos=null;return true} // já perto, a 300 px do pouso

 // ================= a pergunta e as respostas =================
 function eco(b){ // a resposta clicada acende na hora e sai com calma, mesmo que a lista já tenha mudado
  if(quieto()||!b?.isConnected)return;const r=b.getBoundingClientRect();if(!r.width)return;const c=b.cloneNode(true);tira(c);c.classList.add('mi-eco');c.setAttribute('aria-hidden','true')
  const s=st(b);c.style.cssText=`position:fixed;z-index:30;margin:0;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;min-height:0;font:${s.font};text-align:${s.textAlign};padding:${s.padding};border-radius:${s.borderRadius};border:1px solid #5cd394;pointer-events:none;line-height:${s.lineHeight}`
  document.body.append(c);const z=1/vel();c.animate([{scale:1,opacity:1},{scale:.97,opacity:1,offset:.22},{scale:1,opacity:1,offset:.5},{scale:1,opacity:0}],{duration:460*z,easing:'ease-out',fill:'both'}).onfinish=()=>c.remove()
 }
 function saiPergunta(el){
  if(!el||el.hidden||quieto()||!el.innerHTML||!el.offsetWidth)return
  const b=mao?.closest?.('button'),meu=b&&el.contains(b)&&performance.now()-maoEm<400?b:el.querySelector('.suggest'),i=[...el.querySelectorAll('button')].indexOf(meu),r=el.getBoundingClientRect(),c=el.cloneNode(true),z=1/vel()
  tira(c);c.className='mi-perg';c.setAttribute('aria-hidden','true');c.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`;document.body.append(c)
  ;[...c.querySelectorAll('button')].forEach((n,k)=>{if(k===i){n.classList.add('foi');n.animate({scale:[1,.97,1]},{duration:260*z,easing:'ease-out'})}else n.animate({opacity:0},{duration:150*z,fill:'forwards'})})
  c.animate([{opacity:1,scale:1,translate:'0 0'},{opacity:1,scale:1,translate:'0 0',offset:.42},{opacity:0,scale:.96,translate:'0 10px'}],{duration:400*z,easing:'ease-in-out',fill:'both'}).onfinish=()=>c.remove()
 }
 const opcoes=(p,s='.exit')=>{if(quieto()||!p)return;p.querySelectorAll(s).forEach((b,i)=>an(b,[{opacity:0,translate:'0 8px'},{}],320,{d:120+Math.min(i,8)*28}))}

 // ================= 2. o celular do painel =================
 const vivas=new Set()
 function an(e,k,ms,{d=0,e:ease=CHEGA,n=1,p,fill='backwards',solta}={}){
  if(!e||quieto())return null
  const a=e.animate(k,{duration:ms,delay:d,easing:ease,iterations:n,fill,...(p?{pseudoElement:p}:{})});a.playbackRate=vel();if(!solta){vivas.add(a);a.onfinish=a.oncancel=()=>vivas.delete(a)};liga();return a
 }
 let tic=0;const liga=()=>{if(!tic)tic=requestAnimationFrame(ritmo)} // velocidade e câmera lenta valem no meio do movimento
 function ritmo(){tic=0;const k=vel();for(const a of vivas)if(a.playState!=='finished'&&Math.abs(a.playbackRate-k)>.001)a.playbackRate=k;if(vivas.size)liga()}
 const relogio=(ms,fn,d=0)=>{const a=an(document.body,[{},{}],ms,{d});if(!a)return null;const f=()=>{if(a.playState==='idle')return;const p=a.effect.getComputedTiming().progress;fn(p??0,p==null&&a.playState!=='finished');if(a.playState!=='finished')requestAnimationFrame(f)};a.addEventListener('finish',()=>fn(1));requestAnimationFrame(f);return a}
 let velho=null,limpar=[]
 function limpa(){for(const a of [...vivas])a.cancel();vivas.clear();for(const f of limpar.splice(0))f();velho?.remove();velho=null}
 const tira=n=>{for(const e of [n,...n.querySelectorAll('*')]){for(const a of [...e.attributes])if(a.name==='id'||a.name==='name'||(a.name.startsWith('data-')&&!(a.name==='data-vgo'&&a.value==='locked')))e.removeAttribute(a.name);if(e.matches('button,input,select'))e.tabIndex=-1}}
 const FONE='.phone,.vphone'
 function guarda(){ // a foto da tela que vai sair, antes de o painel ser refeito
  const cx=q.celular();if(!cx||quieto())return null
  if(velho?.espera)return {el:velho.firstElementChild,top:0,pronto:true,h:velho.h,rol:velho.rol} // cliques seguidos: a que ainda estava à vista
  const f=cx.querySelector(FONE);if(!f)return null
  const el=q.casca(f),rol=[...f.querySelectorAll('*'),f].filter(e=>e.scrollTop).map(e=>[e,e.scrollTop]);return {el,top:cx.scrollTop,rol}
 }
 const temFundo=e=>{const c=st(e);return c.backgroundImage!=='none'||!/, 0\)$|transparent/.test(c.backgroundColor)}
 const solto=x=>[...x.childNodes].some(n=>n.nodeType===3&&n.data.trim()) // tem texto próprio: anda inteiro ou não anda
 const FOLHA='.drawer',folhaDe=f=>[...f.querySelectorAll(FOLHA)].find(e=>!e.closest('.modal-layer'))
 function chave(e){
  if(e.tagName==='IMG')return 'img:'+e.src;if(e.matches('nav,.vn'))return 'nav';if(e.matches('.track'))return 'barra'
  if(e.tagName==='BUTTON'&&e.ariaLabel&&!e.closest('.capture'))return 'b:'+e.ariaLabel;if(e.matches('.foot .action'))return 'cta'
  const t=norm(e.textContent),im=[...e.querySelectorAll('img')].map(i=>i.src.slice(-16)).join();return t.length>=4||im?'t:'+t+'|'+im:!e.children.length&&e.className?'v:'+e.className:''
 }
 function troca(foi,{dir='>',erro=false,atraso=0,dedo}={}){ // dir: > avança, < volta. A folha sobe e desce sozinha
  const cx=q.celular(),novo=cx?.querySelector(FONE);limpa();if(!novo||quieto())return
  const z=novo.getBoundingClientRect().width/390||1,R=new Map(),base=cx.getBoundingClientRect(),rect=(e)=>{if(!R.has(e)){const r=e.getBoundingClientRect();R.set(e,{x:(r.left-base.left)/z,y:(r.top-base.top)/z,w:r.width/z,h:r.height/z})}return R.get(e)}
  let A=null,g=null
  if(foi){g=velho=document.createElement('div');g.className='mi-velho';g.setAttribute('aria-hidden','true');g.inert=true;g.rol=foi.rol
   tira(foi.el);g.append(foi.el);cx.append(g);if(foi.top){foi.el.style.marginTop=-foi.top+'px'}foi.rol?.forEach(([e,t])=>{e.scrollTop=t});A=g.querySelector(FONE)}
  const fA=A&&folhaDe(A),fB=folhaDe(novo),bl=(raiz,presos,fora)=>{const L=[];(function sep(e){for(const x of e.children){if(presos.has(x)||fora.includes(x)||x.matches('.modal-layer'))continue;const r=rect(x);if(!r.w&&!r.h)continue
    const tem=!svg(x)&&[...presos].some(p=>x.contains(p)),grande=r.h>430&&r.w>380&&x.children.length&&!x.matches('.camera');if(!tem&&(svg(x)||r.h<=260||!x.children.length||(temFundo(x)&&!grande)))L.push({e:x,r});else sep(x)}})(raiz)
   return L.filter(b=>b.r.y<870&&b.r.y+b.r.h>-20).sort((a,b)=>a.r.y-b.r.y)}
  const vA=A?.querySelector('.shade'),vB=novo.querySelector('.shade'),tit=f=>norm(f?.querySelector('h2,.vheading,.vhead')?.textContent)
  const solta=ms=>{const w=an(g||cx,[{},{}],ms);if(w){const h=()=>{novo.classList.remove('mi-cima');if(velho===g&&g){g.remove();velho=null}};w.addEventListener('finish',h)}}
  if(!A){an(novo,[{opacity:0},{}],260,{e:'ease-out'});if(fB){an(vB,[{opacity:0},{}],320,{e:'ease-out'});an(fB,[{translate:'0 102%'},{}],520)}else bl(novo,new Set(),[]).forEach(({e},i)=>an(e,[{opacity:0,translate:'24px 0'},{}],400,{d:130+Math.min(i,8)*28}));pecas(novo,{rect,t0:220});return}
  if(atraso){g.espera=true;const w=an(g,[{},{}],atraso);w?.addEventListener('finish',()=>{g.espera=false})}
  const D=atraso
  if(fB&&!fA){ // a folha sobe por cima da mesma tela
   novo.classList.add('mi-cima');limpar.push(()=>novo.classList.remove('mi-cima'));an(novo,[{opacity:0},{}],130,{d:D,e:'linear'});an(vB,[{opacity:0},{}],320,{d:D,e:'ease-out'});an(fB,[{translate:'0 102%'},{}],520,{d:D});solta(D+620);return pecas(novo,{rect,folha:fB,t0:D+170})}
  if(fA&&fB){
   if(tit(fA)===tit(fB)){novo.classList.add('mi-cima');limpar.push(()=>novo.classList.remove('mi-cima'));an(novo,[{opacity:0},{opacity:1}],1,{d:D,e:'linear'});const h=rect(fB).h-rect(fA).h;if(Math.abs(h)>1)an(fB,[{translate:'0 '+h+'px'},{}],340,{d:D}) // a mesma folha: só cresce ou encolhe
    const ca=fA.querySelector('.action'),cb=fB.querySelector('.action');if(ca&&cb&&norm(ca.textContent)!==norm(cb.textContent))an(cb,[{color:'rgba(255,255,255,0)'},{}],320,{d:D+60,e:'ease-out'})
    solta(D+20);return pecas(novo,{rect,folha:fB,t0:D+120,erro,mesma:true,d:D})}
   A.style.background='none';for(const x of A.querySelectorAll('*'))if(!x.contains(fA)&&!fA.contains(x))x.style.visibility='hidden'
   an(fA,[{},{translate:'0 104%'}],260,{d:D,e:SAI,fill:'both'});an(fB,[{translate:'0 102%'},{}],460,{d:D+210});solta(D+300);return pecas(novo,{rect,folha:fB,t0:D+380})
  }
  let E=D
  if(fA){an(fA,[{},{translate:'0 104%'}],300,{d:D,e:SAI,fill:'both'});an(vA,[{},{opacity:0}],300,{d:D,e:'ease-in',fill:'both'});E=D+200}
  // o que é igual nas duas telas fica ou viaja; o resto sai para um lado e entra pelo outro
  const mapa=new Map(),usados=[],pares=[],anda=(e,f)=>{for(const x of e.children){if(svg(x)||x===fA||x===vA||x.matches('.modal-layer'))continue;if(f(x)!==false&&!solto(x)&&!(temFundo(x)&&x.offsetHeight<600&&!x.matches('.stage')))anda(x,f)}}
  anda(A,x=>{const k=chave(x);if(k)(mapa.get(k)||mapa.set(k,[]).get(k)).push(x)})
  anda(novo,x=>{const k=chave(x);if(!k||!x.offsetHeight||x.offsetHeight>430)return;const b=rect(x);if(b.y>860)return
   const a=(mapa.get(k)||[]).find(e=>{if(usados.some(u=>u===e||u.contains(e)||e.contains(u)))return false;const r=rect(e);return Math.abs(r.w-b.w)<(k==='cta'||k==='barra'?90:2)&&Math.abs(r.h-b.h)<(k==='cta'?60:2)&&Math.hypot(r.x-b.x,r.y-b.y)<(k[0]==='t'?190:k[0]==='v'?2:460)&&r.y<860&&r.y+r.h>-20})
   if(!a)return;usados.push(a);pares.push([a,x,k]);return false})
  const mesma=tit(A)===tit(novo)&&tit(novo),esq=!!A.querySelector('.skel,.skeleton'),barra=pares.some(p=>p[2]==='barra'),dx=mesma&&!barra||esq?0:dir==='<'?-24:24,b0=E+(esq?20:130)
  const sa=bl(A,new Set(pares.map(p=>p[0])),[fA,vA].filter(Boolean)),sb=bl(novo,new Set(pares.map(p=>p[1])),[]),guardaFundo=A.style.background
  // o chão da tela que sai fica até a hora de sair; depois, a nova já está por baixo
  const chao=()=>{A.style.background='none';A.style.boxShadow='none';for(const [a] of pares)a.style.visibility='hidden'};for(const x of A.querySelectorAll('.content,.page,.greeting'))if(x.offsetHeight>600&&x!==A&&!sa.some(b=>b.e===x)&&temFundo(x))x.dataset.chao=1
  const limpaChao=()=>{chao();A.querySelectorAll('[data-chao]').forEach(x=>x.style.background='none')}
  if(E>0&&D>0){const w=an(cx,[{},{}],D);w?.addEventListener('finish',limpaChao)}else limpaChao()
  for(const {e} of sa)an(e,[{},{opacity:0,translate:-dx*.7+'px 0'}],esq?340:170,{d:E+(esq?120:0),e:esq?'ease-in-out':'ease-in',fill:'both'})
  const F=new Set()
  for(const [a,b,k] of pares){F.add(b);const ra=rect(a),rb=rect(b),mx=ra.x-rb.x,my=ra.y-rb.y
   if(Math.abs(mx)+Math.abs(my)>.8)an(b,[{translate:mx+'px '+my+'px'},{}],560,{d:E})
   if(k==='cta'&&norm(a.textContent)!==norm(b.textContent))an(b,[{color:'rgba(255,255,255,0)'},{}],320,{d:E+80,e:'ease-out'})
   if(k==='barra'){const n=a.querySelectorAll('.past').length;[...b.querySelectorAll('.past')].slice(n).forEach((s,i)=>an(s,[{scale:'0 1',transformOrigin:'0 50%'},{scale:'1 1',transformOrigin:'0 50%'}],480,{d:E+60+i*90}));if(norm(a.textContent)!==norm(b.textContent))an(b.querySelector('span'),[{opacity:0},{}],260,{d:E+80,e:'ease-out'});continue}
   const p=[a,...a.querySelectorAll('*')],n=[b,...b.querySelectorAll('*')];if(p.length===n.length&&p.length<=260)n.forEach((y,i)=>{if(svg(y))return;const u=st(p[i]),w=st(y),f={};for(const c of ['backgroundColor','color','borderColor','boxShadow'])if(u[c]!==w[c])f[c]=u[c];if(Object.keys(f).length)an(y,[f,{}],300,{d:E+60,e:'ease-out'})})
  }
  sb.forEach(({e,r},i)=>an(e,[{opacity:0,translate:r.w>=380&&r.h>200?'0 0':dx?dx+'px 0':'0 8px'},{}],400,{d:b0+Math.min(i,8)*28}))
  solta(E+(esq?480:190)+(fA?120:0))
  pecas(novo,{rect,blocos:sb,b0,F,dx,erro,t0:E+200})
 }
 function risca(s,d,ms=420){[...s.querySelectorAll('path,circle,rect,line')].filter(p=>st(p).stroke!=='none').slice(0,6).forEach((p,i)=>{const n=p.getTotalLength()+.1;an(p,[{strokeDasharray:`0 ${n+9}`,opacity:0},{opacity:1,offset:.15},{strokeDasharray:`${n} ${n+9}`,opacity:1}],ms,{d:d+i*60,e:SUAVE})})}
 const NUM=/\d[\d.]*(,\d+)?/
 function corre(el,de,ms,d=0){ // o valor corre até o final, sempre com a mesma quantidade de casas
  if(!el||quieto())return;const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode())&&!NUM.test(t.data));if(!t)return
  const fim=t.data,m=fim.match(NUM),casas=(m[1]||'').length?m[1].length-1:0,n=+m[0].replace(/\./g,'').replace(',','.'),ini=de==null?Math.max(n>=10?10**(String(Math.floor(n)).length-1):0,n*.4):de;if(!isFinite(ini)||ini===n)return
  const s=el.getAttribute('style'),so=!el.children.length // o texto de verdade não muda: o número que corre é só um desenho por cima
  if(so)el.style.setProperty('--mi-cor',st(el).color);el.style.fontVariantNumeric='tabular-nums';const volta=()=>{so?el.removeAttribute('data-mi-n'):t.data=fim;el.getAttribute('style');s==null?el.removeAttribute('style'):el.setAttribute('style',s)};let ok=false;const pousa=()=>{if(!ok){ok=true;volta()}};limpar.push(pousa)
  const poe=p=>{const x=fim.replace(NUM,mix(ini,n,chega(p)).toLocaleString('pt-BR',{minimumFractionDigits:casas,maximumFractionDigits:casas}));so?el.setAttribute('data-mi-n',x):t.data=x};poe(0);const a=relogio(ms,p=>{if(ok)return;p>=1?pousa():poe(p)},d);if(a)a.addEventListener('cancel',pousa);else pousa()
 }
 const valorDe=t=>{const m=(t||'').match(NUM);return m?+m[0].replace(/\./g,'').replace(',','.'):null}
 const treme=(e,d=0)=>{an(e,{translate:['0 0','-9px 0','8px 0','-6px 0','4px 0','-2px 0','0 0']},440,{d,e:'ease-out'})}
 function pecas(f,{rect,blocos=[],b0=130,F=new Set(),dx=0,erro=false,t0=200,folha,mesma,d=0}){ // cada peça se assenta do seu jeito
  const raiz=folha||f,id=f.dataset.screen||f.dataset.screen29,Q=s=>[...raiz.querySelectorAll(s)].filter(e=>{const r=rect(e);return r.w&&r.y<850&&r.y+r.h>0&&!e.closest('.modal-layer')&&![...F].some(x=>x.contains(e)&&x!==e||x===e)}),B=new Map(blocos.map(({e},i)=>[e,b0+Math.min(i,8)*28+90])),quando=e=>{for(let x=e;x&&x!==f;x=x.parentElement)if(B.has(x))return B.get(x);return t0},vem=folha?'0 14px':dx?Math.sign(dx)*14+'px 0':'0 10px'
  if(f.querySelector('.skel,.skeleton'))return
  if(mesma){if(erro){for(const p of Q('.pin')){treme(p,d+80);[...p.children].forEach(s=>an(s,[{borderColor:'#57976a'},{borderColor:'#c0392b',boxShadow:'0 0 0 3px rgba(192,57,43,.18)',offset:.2},{borderColor:'#c0392b',boxShadow:'0 0 0 3px rgba(192,57,43,.18)',offset:.75},{}],1250,{d:d+80,e:'ease-out'}))}for(const e of Q('.err'))an(e,[{opacity:0,translate:'0 -6px'},{}],320,{d:d+120})}return}
  // andamento: o círculo abre, o sinal se desenha e a linha desce até o próximo
  let j=0;const tl=Q('.timeline');for(const it of tl){const b=it.querySelector('.round'),t=Math.max(60,quando(it)-50)+j++*180;an(b,[{scale:.55,opacity:0},{}],320,{d:t});risca(b.firstElementChild,t+150,280);an(it.lastElementChild,[{opacity:0,translate:'0 6px'},{}],340,{d:t+60});an(it,[{scale:'1 0',transformOrigin:'50% 0'},{scale:'1 1',transformOrigin:'50% 0'}],240,{d:t+170,e:SUAVE,p:'::before'})}
  // o sinal grande de resultado: abre, e o traço se desenha
  for(const s of Q('.stamp,.big,.success29>.vd')){const t=quando(s);an(s,[{scale:.6,opacity:0},{}],500,{d:t-30,e:SALTA});if(s.matches('.stamp'))an(s,[{boxShadow:'0 0 0 0 #33844900,0 0 0 0 #33844900'},{}],620,{d:t+220});if(s.firstElementChild)risca(s.firstElementChild,t+200,550)}
  // os valores que são resultado para ler (nunca o que a pessoa digitou ou vai pagar)
  for(const e of Q('.promo .vm,.success29 .vm,.saved .vheading'))corre(e,null,820,quando(e)+30);if(['2.2','2.7'].includes(id)&&f.matches('.phone'))for(const e of Q('.amount').slice(0,1))corre(e,null,820,quando(e)+30)
  // linhas de um cartão, uma depois da outra; peças iguais lado a lado
  const L=Q('.row,.vr,.vi,.choice,.inline,.steps29>.vf,.features>.vf,.method,.payrow').filter((e,i,a)=>!B.has(e)&&!e.closest('.timeline')&&!a.some(x=>x!==e&&x.contains(e))),n=new Map();for(const e of L){const p=e.parentElement,i=n.get(p)||0;n.set(p,i+1);an(e,[{opacity:0,translate:vem},{}],380,{d:Math.max(60,quando(e)-55)+Math.min(i,9)*38})}
  const G=new Map();for(const e of Q('.gallery>div,.vs>button,.alvos>button,.quatro>button,.samples>button')){if(B.has(e))continue;const p=e.parentElement,i=G.get(p)||0;G.set(p,i+1);an(e,[{opacity:0,scale:.9},{}],400,{d:Math.max(60,quando(e)-45)+Math.min(i,9)*40})}
  for(const e of Q('.flag,.tag'))if(!B.has(e))an(e,[{opacity:0,scale:.86},{}],340,{d:quando(e)+60})
  for(const e of Q('.barra i'))an(e,[{width:'0%'},{}],860,{d:quando(e)+70,p:'::after'})
  for(const e of Q('.lens'))an(e,{scale:[1.06,1.015,1.03,1]},1100,{d:t0-60,e:SUAVE})
  // os seis dígitos entram um a um
  for(const p of Q('.pin'))[...p.children].forEach((s,i)=>an(s,[{color:'transparent',scale:1},{color:'transparent',scale:1.08,offset:.3},{}],200,{d:t0+400+i*135,e:'ease-out'}))
  // erro: o motivo abre e o campo responde que não
  for(const e of Q('.err,.warn'))if(e.textContent.trim())an(e,[{opacity:0,translate:'0 -6px'},{}],320,{d:quando(e)});for(const e of Q('.invalid input'))treme(e,quando(e)+60)
  if(folha)for(const [i,e] of Q('h2,.drawer>p,.drawer>div>p').slice(0,4).entries())an(e,[{opacity:0,translate:'0 12px'},{}],400,{d:t0+30+i*45})
 }
 function repete(f){if(!f||quieto())return;limpa();const n=f.closest('.node');n?.classList.add('mi-toca');setTimeout(()=>n?.classList.remove('mi-toca'),3000);const b=f.getBoundingClientRect(),z=b.width/390;pecas(f,{t0:120,rect:e=>{const r=e.getBoundingClientRect();return {x:(r.left-b.left)/z,y:(r.top-b.top)/z,w:r.width/z,h:r.height/z}}})}
 // ---------- o dedo: no automático, toca no botão que leva adiante
 function dedo(e){ // devolve quanto esperou para rolar a tela
  const cx=q.celular();if(!e||!cx||quieto())return;const z=cx.querySelector(FONE).getBoundingClientRect().width/390,rol=e.closest('.content')?.scrollHeight>e.closest('.content')?.clientHeight+2?e.closest('.content'):cx.scrollHeight>cx.clientHeight+2?cx:null
  const b=cx.getBoundingClientRect(),alto=cx.clientHeight,y=()=>{const r=e.getBoundingClientRect();return r.top-b.top+r.height/2};let d=0
  if(rol&&(y()>alto-60*z||y()<60*z)){const f=rol===cx?1:z,s0=rol.scrollTop,s1=lim(s0+(y()-alto*.72)/f,0,rol.scrollHeight-rol.clientHeight);if(Math.abs(s1-s0)>4){d=620;relogio(620,p=>{rol.scrollTop=mix(s0,s1,macio(p))})}}
  const toca=()=>{if(!e.isConnected)return;const r=e.getBoundingClientRect(),p=document.createElement('i');if(r.top+r.height/2>b.bottom||r.top+r.height/2<b.top)return;p.className='mi-toque';p.style.cssText=`left:${r.left-b.left+(r.width>200*z?r.width*.62:r.width/2)}px;top:${r.top-b.top+r.height/2+cx.scrollTop}px;zoom:1;--z:${z}`;cx.append(p);limpar.push(()=>p.remove())
   an(p,[{scale:1.7,opacity:0},{scale:1,opacity:1}],260,{fill:'both'});an(e,{scale:[1,.97,1]},260,{d:300,e:'ease-out'});const a=an(p,[{scale:1,opacity:1},{scale:.78,opacity:1,offset:.45},{scale:1.5,opacity:0}],420,{d:300,e:'ease-out',fill:'forwards'});a?.addEventListener('finish',()=>p.remove())}
  if(d){const w=an(cx,[{},{}],d+20);w?.addEventListener('finish',toca)}else{const w=an(cx,[{},{}],300);w?.addEventListener('finish',toca)}
 }
 // ---------- a pessoa mexe na tela: aperto, escolha, chave, folha
 function vive(cx,s){
  document.addEventListener('pointerdown',e=>{const b=e.target.closest?.(s);if(b&&!b.disabled)an(b,{scale:[1,.97,1]},260,{e:'ease-out',solta:true})},true)
  if(!cx)return
  cx.addEventListener('change',e=>{const i=e.target;if(!i.closest('.live')||quieto())return
   if(i.type==='radio'){const l=i.closest('label'),g=l?.parentElement;if(g?.matches('.segment')){const era=g.__sel??[...g.querySelectorAll('input')].findIndex(x=>x.defaultChecked),L=[...g.children].filter(x=>x.matches('label')),n=L.indexOf(l);g.__sel=n;if(era>=0&&era!==n&&L[era])desliza(g,L[era],l)}else an(i,{scale:[.6,1]},300)}
   else if(i.type==='checkbox'&&!i.matches('[role=switch]'))an(i,{scale:[.6,1]},300)})
 }
 function desliza(g,de,para){g.querySelector('.mi-aba')?.remove();const p=document.createElement('i'),s=st(para);p.className='mi-aba';p.setAttribute('aria-hidden','true');p.style.cssText=`left:${para.offsetLeft}px;top:${para.offsetTop}px;width:${para.offsetWidth}px;height:${para.offsetHeight}px;border-radius:${s.borderRadius}`;g.classList.add('mi-corre');g.prepend(p)
  const fim=()=>{p.remove();if(!g.querySelector('.mi-aba'))g.classList.remove('mi-corre')};limpar.push(fim);const a=an(p,[{translate:de.offsetLeft-para.offsetLeft+'px 0'},{}],380);a?a.addEventListener('finish',fim):fim()}
 function folhaAbre(c){const s=c?.querySelector('.shade'),d=c?.querySelector(FOLHA);an(s,[{opacity:0},{}],320,{e:'ease-out'});an(d,[{translate:'0 102%'},{}],520);d?.querySelectorAll('h2,p').forEach((e,i)=>an(e,[{opacity:0,translate:'0 12px'},{}],400,{d:200+i*45}))}
 function folhaFecha(c){if(!c?.firstChild||quieto())return;const g=document.createElement('div');g.className='modal-layer mi-sai';g.inert=true;g.setAttribute('aria-hidden','true');g.append(...c.childNodes);tira(g);c.after(g);limpar.push(()=>g.remove());an(g.querySelector('.shade'),[{},{opacity:0}],380,{e:'ease-out',fill:'both'});const a=an(g.querySelector(FOLHA),[{},{translate:'0 104%'}],380,{e:SUAVE,fill:'both'});a?a.addEventListener('finish',()=>g.remove()):g.remove()}

 return {repete,parte,foca,losango,mundo,chegaMundo,apaga,eco,saiPergunta,opcoes,guarda,troca,dedo,vive,corre,valorDe,treme,folhaAbre,folhaFecha,an,
  get viajando(){return !!v},get T(){return v?.T||0},
  mexeu(){fimCam()}, // a pessoa pegou o quadro com a mão: a câmera é dela
  congela(sim){frio=sim;for(const a of vivas)if(sim){if(a.playState==='running')a.pause()}else if(a.playState==='paused')a.play();antes=performance.now();if(!sim)ro();liga()},
  fim(){fimCam();if(v){v.r.remove();noDe(v.para)?.classList.remove('mi-indo')}v=dec=null;pos=null;some=0;frio=false;noDe(quem)?.classList.remove('mi-indo');luzFora();limpa()}}
}
const agora=()=>performance.now()-maoEm<120 // a pessoa acabou de clicar ou teclar
return {cria,quieto,agora,get mao(){return mao}}
})()
