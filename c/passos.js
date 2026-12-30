// Seus primeiros passos (Versão C). Uma folha que sobe só na primeira entrada depois do login ou do cadastro.
// Entrada igual à do rascunho de casas.js: folhaComeco(estado) devolve o HTML da folha, sem mexer em nada.
// estado: {s:[serviços ativos], p:pedido não pago, analise:pedido pago em análise, casa:tela de volta, passos:{feitos,andamento,novos}}
(()=>{
const CHEGA='cubic-bezier(.22,1,.36,1)',SUAVE='cubic-bezier(.65,0,.35,1)',SALTA='cubic-bezier(.3,1.4,.5,1)' // as curvas de micro.js
const CHAVE=document.currentScript?.dataset.chave||'igreen-c-passos',ORDEM=['luz','cel','seg','rec','club']
const VALOR={luz:271.30,cel:119.80,seg:189.90},FALTA={luz:'Conta da Enel de outubro em aberto',cel:'Primeiro mês e entrega do chip',seg:'Primeira parcela do seguro'}
const PIC={luz:'dfedb3b93e',cel:'a75622b42d',seg:'9ef4bdc069',rec:'1f3ed103cf',club:'e45786ee38',conta:'530a9345d0',sol:'8f4d802833'}
// Quando a parte está dentro da C, usa o destino, a ordem e os valores de lá. Sozinha, usa os de cima.
const daC=(f,senao)=>{try{const v=f();return v??senao}catch{return senao}}
const cfg={
 alvo:(t,st)=>daC(()=>alvo(t,st),t),
 ordena:st=>daC(()=>ordena(st),ORDEM.filter(k=>st.s.includes(k))),
 pend:k=>daC(()=>({v:PEND[k].v,falta:PEND[k].falta,an:PEND[k].an}),{v:VALOR[k],falta:FALTA[k],an:{luz:'2.14',seg:'3.12'}[k]||''}),
 pic:k=>PIC[k]+'.webp',
 menu:'O menu de baixo leva às faturas, aos serviços e ao perfil.',
 nome:'Rafael',an:null}
const din=n=>'R$&nbsp;'+n.toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2})
const svg=(d,w=20,g=2)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d.split('|').map(p=>`<path d="${p}"/>`).join('')}</svg>`
const IC={x:'M18 6 6 18|m6 6 12 12',ok:'m5 12 5 5 9-10',vai:'m9 6 6 6-6 6',trava:'M7 11V8a5 5 0 0 1 10 0v3|M6 11h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z',menu:'M4 5h16v14H4Z|M4 15h16'}

// ---------- a memória: o que já foi feito, só da pessoa que está usando ----------
let mem={visto:false,feitos:[],andamento:'',novos:[]}
try{mem={...mem,...JSON.parse(localStorage.getItem(CHAVE)||'{}')}}catch{}
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(mem))}catch{}}
const memoria=()=>JSON.parse(JSON.stringify(mem))
const zera=(m={})=>{mem={visto:false,feitos:[],andamento:'',novos:[],...m};grava()} // zera() recomeça; zera({...}) põe num ponto certo
const viu=()=>{mem.visto=true;mem.novos=[];grava()}
const comecou=id=>{if(mem.feitos.includes(id))return;mem.andamento=id;grava()}
const concluiu=id=>{if(mem.andamento===id)mem.andamento='';if(!mem.feitos.includes(id)){mem.feitos.push(id);mem.novos.push(id)}grava()}

// ---------- a regra: a situação diz quais são os passos (de 3 a 4) ----------
const SERV={
 luz:['economia','Ver quanto você economizou','Na conta de luz deste mês','Ver economia'],
 cel:['uso','Ver a internet disponível','Quanto resta e quando renova','Ver internet'],
 seg:['apolice','Ver seu seguro','Próxima parcela e assistência','Ver seguro'],
 rec:['recargas','Ver seu saldo de recarga','E o carregador livre mais perto','Ver recargas'],
 club:['club','Ver descontos perto de você','Parceiros do Club para usar hoje','Ver descontos']}
function passosDe(st){
 st={s:[],...st};const m={feitos:[],andamento:'',novos:[],...st.passos},l=[],k=st.p||st.analise
 const poe=(id,t,s,cta,abre,pic,x={})=>l.push({id,t,s,cta,abre,pic,pronto:[id,abre],...x})
 const serv=q=>{const [id,t,s,cta]=SERV[q];poe(id,t,s,cta,cfg.alvo(id,st),q)}
 poe('acesso','Criar seu acesso','Você já entrou','','','',{feito:true})
 if(k){const p=cfg.pend(k)
  if(st.p==='luz')poe('pagar','Enviar o comprovante',p.falta,'Enviar comprovante','2.7b',k)
  else poe('pagar',st.p?'Pagar '+din(p.v):'Pagar o pedido',p.falta,'Pagar agora',st.p?cfg.alvo('quitar',st):'',k,{feito:!st.p})
  cfg.ordena(st).slice(0,1).forEach(serv)
  poe('acompanhar','Acompanhar seu pedido','Veja em que etapa ele está','Ver andamento',p.an||cfg.alvo('faturas',st),k,{trava:!!st.p})
 }else if(st.s.length){
  const o=cfg.ordena(st);o.slice(0,2).forEach(serv)
  if(st.s.some(q=>['luz','cel','seg'].includes(q)))poe('faturas','Conhecer sua carteira','O que vence e o que já foi pago','Ver carteira',cfg.alvo('faturas',st),'conta')
  else poe('servicos','Conhecer seus serviços','O que você tem e o que pode conhecer','Ver serviços',cfg.alvo('servicos',st),'sol')
 }else{
  poe('simular','Simular sua economia','Só com o valor da conta de luz','Simular agora','2.2','luz',{pronto:['simulou','2.3']})
  poe('servicos','Conhecer um serviço','Veja como funciona antes de decidir','Ver serviços',cfg.alvo('servicos',st),'sol')
 }
 for(const p of l){if(!('feito' in p))p.feito=!p.trava&&m.feitos.includes(p.id);p.novo=p.feito&&m.novos.includes(p.id);p.andamento=!p.feito&&!p.trava&&m.andamento===p.id}
 const atual=l.find(p=>p.andamento)||l.find(p=>!p.feito&&!p.trava);if(atual)atual.atual=true
 return l
}
const resumo=st=>{const l=passosDe(st),n=l.filter(p=>p.feito).length;return {l,n,total:l.length,tudo:n===l.length,atual:l.find(p=>p.atual)}}

// ---------- o desenho ----------
const marca=(p,i)=>`<b class="passos-marca">${p.feito?svg(IC.ok,16,3):p.trava?svg(IC.trava,15):i+1}</b>`
function linha(p,i,tudo){
 const cl=['passos-item',p.feito&&'passos-ok',p.atual&&'passos-atual',p.trava&&'passos-trava',p.novo&&'passos-novo'].filter(Boolean).join(' ')
 const abre=p.abre?`data-passos-abre="${p.id}" data-to="${p.abre}"`:''
 if(p.atual)return `<li class="${cl}" aria-current="step">${marca(p,i)}<div class="passos-cartao"><div class="passos-topo"><span class="passos-txt">${p.andamento?'<em class="passos-selo">Você parou aqui</em>':''}<strong>${p.t}</strong><small>${p.s}</small></span><img src="${cfg.pic(p.pic)}" alt=""></div><button class="passos-bt" ${abre}>${p.andamento&&p.id!=='pagar'?'Continuar':p.cta}</button></div></li>`
 const s=p.trava?'Libera depois desta etapa':p.feito&&p.id!=='acesso'?(p.novo?'Concluído agora':'Concluído'):p.s
 const dentro=`<span class="passos-txt"><strong>${p.t}</strong><small>${s}</small></span>`,toca=p.abre&&!p.trava
 return `<li class="${cl}">${marca(p,i)}${toca?`<button class="passos-linha" ${abre}>${dentro}${svg(IC.vai,18)}</button>`:`<div class="passos-linha">${dentro}</div>`}</li>`
}
function folhaComeco(st={}){
 st={s:[],casa:'1.2',...st};const {l,n,total,tudo}=resumo(st),volta=`data-passos-fecha data-to="${st.casa}"`
 const tit=tudo?'Tudo pronto, '+cfg.nome:'Seus primeiros passos'
 const sub=tudo?'Você concluiu seus primeiros passos.':st.p?'Falta só '+(st.p==='luz'?'o comprovante':'o pagamento')+' para seu pedido seguir.':st.analise?'Pagamento confirmado. Agora é acompanhar.':st.s.length?'Conheça o que já está disponível para você.':'Veja os valores antes de enviar documentos.'
 return `<button class="shade passos-fundo" ${volta} tabindex="-1" aria-hidden="true"></button><div class="drawer passos-folha ${tudo?'passos-tudo':''}" role="dialog" aria-modal="true" aria-label="${tit}" tabindex="-1">
<div class="passos-cabeca"><i class="passos-alca" aria-hidden="true"></i><div class="passos-titulo">${tudo?`<span class="passos-feito">${svg(IC.ok,26,3)}</span>`:''}<h2>${tit}</h2><button class="passos-x" aria-label="Fechar" ${volta}>${svg(IC.x,20)}</button></div><p>${sub}</p>
<div class="passos-prog" role="img" aria-label="${n} de ${total} passos concluídos">${l.map((_,i)=>`<i class="${i<n?'passos-cheio':''}"></i>`).join('')}<span>${n} de ${total}</span></div></div>
<div class="passos-corpo"><ol class="passos-lista">${l.map((p,i)=>linha(p,i,tudo)).join('')}</ol><p class="passos-dica">${svg(IC.menu,20)}<span>${cfg.menu}</span></p></div>
<div class="passos-pe"><button class="${tudo?'passos-bt':'passos-nao'}" ${volta}>${tudo?'Ir para o início':'Agora não'}</button></div></div>`
}
// O jeito discreto de retomar: uma linha fina na Home. Some quando a pessoa vê que concluiu tudo.
function retomar(st={}){
 const m={visto:false,novos:[],...st.passos},{n,total,tudo,atual}=resumo(st);if(!m.visto||(tudo&&!m.novos.length))return ''
 return `<button class="passos-retoma" data-passos-retoma data-to="${cfg.alvo('comeco',{casa:'1.2',...st})}"><svg class="passos-anel" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="12"/><circle cx="15" cy="15" r="12" pathLength="100" stroke-dasharray="${100*n/total} 100"/></svg><span class="passos-txt"><strong>${tudo?'Primeiros passos concluídos':'Continuar primeiros passos'}</strong><small>${tudo?'Toque para ver':atual?atual.t:'Toque para ver'}</small></span><span class="passos-conta">${n} de ${total}</span></button>`
}

// ---------- o movimento: o mesmo da folha da C (sobe em 520 ms, desce em 380 ms) ----------
const quieto=()=>matchMedia('(prefers-reduced-motion: reduce)').matches
const an=(e,k,ms,o={})=>!e||quieto()?null:cfg.an?cfg.an(e,k,ms,o):e.animate(k,{duration:ms,delay:o.d||0,easing:o.e||CHEGA,fill:o.fill||'backwards'})
const fim=(a,f)=>{let foi=false;const g=()=>{if(!foi){foi=true;f()}};if(!a)return g();a.addEventListener('finish',g);a.addEventListener('cancel',g)}
function assenta(folha,t0=200){ // o que acabou de ser concluído se marca na frente da pessoa
 const novos=[...folha.querySelectorAll('.passos-novo .passos-marca')]
 novos.forEach((m,i)=>{const d=t0+180+i*160,p=m.querySelector('path'),n=p.getTotalLength()+.1;an(m,[{scale:.55},{}],420,{d,e:SALTA});an(p,[{strokeDasharray:`0 ${n+9}`},{strokeDasharray:`${n} ${n+9}`}],360,{d:d+120,e:SUAVE})})
 const c=[...folha.querySelectorAll('.passos-cheio')];c.slice(novos.length?-novos.length:0).forEach((s,i)=>an(s,[{scale:'0 1',transformOrigin:'0 50%'},{scale:'1 1',transformOrigin:'0 50%'}],480,{d:t0+60+i*90}))
 const f=folha.querySelector('.passos-feito');if(f){an(f,[{scale:.6,opacity:0},{}],500,{d:t0,e:SALTA})}
}
let aberta=null,saindo=null
const viva=()=>aberta?.folha||[...document.querySelectorAll('.live .passos-folha')].find(e=>!e.closest('.mi-velho,.mi-sai,.passos-sai')&&e.offsetHeight)||null
// abrir(estado,{onde,aoFechar,aoIr}): sobe a folha por cima de "onde" (a tela do celular). Só uma por vez.
function abrir(st={},{onde=document.body,aoFechar,aoIr}={}){
 tiraJa();const passos=st.passos||memoria(),c=document.createElement('div');c.className='passos-camada';c.innerHTML=folhaComeco({...st,passos});onde.append(c)
 const folha=c.querySelector('.passos-folha'),inertes=[...onde.children].filter(e=>e!==c&&!e.inert);inertes.forEach(e=>e.inert=true)
 aberta={c,folha,aoFechar,aoIr,inertes,st,foco:document.activeElement?.closest?.('button,a,input')||null}
 an(c.querySelector('.shade'),[{opacity:0},{}],320,{e:'ease-out'});an(folha,[{translate:'0 102%'},{}],520)
 folha.querySelectorAll('h2,.passos-cabeca p').forEach((e,i)=>an(e,[{opacity:0,translate:'0 12px'},{}],400,{d:200+i*45}))
 folha.querySelectorAll('.passos-item').forEach((e,i)=>an(e,[{opacity:0,translate:'0 14px'},{}],380,{d:230+i*38}))
 entrou(c);return c
}
// entrou(raiz): para quando a própria C desenhou a folha. Põe o foco nela e anima o que foi concluído.
function entrou(raiz){const f=raiz?.querySelector?.('.passos-folha');if(!f)return;f.focus({preventScroll:true});mede(f);assenta(f)}
const mede=f=>{const b=f.querySelector('.passos-corpo');f.classList.toggle('passos-cabe',b.scrollHeight<=b.clientHeight+1)}
function solta(a){a.inertes.forEach(e=>e.inert=false)}
function tiraJa(){saindo?.remove();saindo=null;if(aberta){solta(aberta);aberta.c.remove();aberta=null}}
// fechar(motivo): serve para as duas formas. Se a folha é uma tela da C, segue o caminho do botão Fechar.
function fechar(motivo='botao'){
 const f=viva();if(!f)return false
 if(!aberta||aberta.folha!==f){viu();f.querySelector('.passos-x').click();return true}
 const a=aberta;aberta=null;saindo?.remove();saindo=a.c;viu();solta(a);a.c.inert=true;a.c.classList.add('passos-sai');a.c.setAttribute('aria-hidden','true')
 const s=a.c.querySelector('.shade');an(s,[{},{opacity:0}],380,{e:'ease-out',fill:'both'})
 fim(an(f,[{},{translate:'0 104%'}],380,{e:motivo==='arraste'?'ease-out':SUAVE,fill:'both'}),()=>{a.c.remove();if(saindo===a.c)saindo=null})
 a.aoFechar?.(motivo);const alvoFoco=a.foco?.isConnected?a.foco:a.c.parentElement?.querySelector('.passos-retoma');alvoFoco?.focus({preventScroll:true});return true
}
// Só na primeira entrada depois do login ou do cadastro. Quem já viu não vê de novo.
const primeira=()=>!mem.visto
// visitou(tela): a C avisa em que tela (id ou tipo) a pessoa está; o passo certo se conclui sozinho.
function visitou(tela,st={}){for(const p of passosDe({...st,passos:memoria()}))if(!p.feito&&!p.trava&&p.id!=='pagar'&&p.pronto.includes(tela)){concluiu(p.id);return p.id}return ''}

// ---------- toque, arraste e teclado ----------
let arr=null,arrastou=-1e9
addEventListener('click',e=>{
 if(e.isTrusted&&performance.now()-arrastou<60){e.preventDefault();e.stopImmediatePropagation();return}
 const f=e.target.closest?.('.passos-camada,.live');if(!f)return
 const x=e.target.closest('[data-passos-fecha]'),b=e.target.closest('[data-passos-abre]'),minha=aberta&&aberta.c.contains(e.target)
 if(x){if(minha){e.preventDefault();e.stopPropagation();fechar(x.matches('.shade')?'fora':'botao')}else viu();return}
 if(b){const id=b.dataset.passosAbre;comecou(id);if(minha){const a=aberta,p=passosDe({...a.st,passos:memoria()}).find(p=>p.id===id);mem.visto=true;mem.novos=[];grava();if(a.aoIr){e.preventDefault();e.stopPropagation();tiraJa();a.aoIr(p)}}else viu()}
},true)
addEventListener('pointerdown',e=>{
 const f=e.target.closest?.('.passos-folha');if(!f||f!==viva()||e.button)return
 const corpo=e.target.closest('.passos-corpo');if(corpo&&!f.classList.contains('passos-cabe'))return // ali o dedo rola a lista
 arr={f,y:e.clientY,z:f.getBoundingClientRect().width/f.offsetWidth||1,d:0,t:performance.now(),v:0,uy:e.clientY,id:e.pointerId,on:false}
},true)
addEventListener('pointermove',e=>{
 if(!arr||e.pointerId!==arr.id)return;const d=(e.clientY-arr.y)/arr.z,t=performance.now()
 if(!arr.on){if(d<6)return;arr.on=true;try{arr.f.setPointerCapture(arr.id)}catch{}arr.f.getAnimations().forEach(a=>a.finish())}
 if(t>arr.t)arr.v=.6*arr.v+.4*(e.clientY-arr.uy)/arr.z/(t-arr.t);arr.uy=e.clientY;arr.t=t;arr.d=Math.max(0,d)
 arr.f.style.translate='0 '+arr.d+'px';const s=arr.f.parentElement.querySelector('.shade');if(s)s.style.opacity=1-.8*Math.min(1,arr.d/arr.f.offsetHeight)
},true)
const larga=cancelou=>e=>{
 if(!arr||e.pointerId!==arr.id)return;const a=arr;arr=null;if(!a.on)return;arrastou=performance.now()
 const s=a.f.parentElement.querySelector('.shade'),parado=performance.now()-a.t>90
 if(!cancelou&&(a.d>Math.min(130,a.f.offsetHeight*.28)||(!parado&&a.v>.5&&a.d>24)))return fechar('arraste')
 a.f.style.translate='';if(s){const o=s.style.opacity;s.style.opacity='';an(s,[{opacity:o},{}],320)}an(a.f,[{translate:'0 '+a.d+'px'},{}],340)
}
addEventListener('pointerup',larga(false),true);addEventListener('pointercancel',larga(true),true)
addEventListener('keydown',e=>{
 const f=viva();if(!f)return
 if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();fechar('esc');return}
 if(e.key!=='Tab'||!(aberta||f.contains(document.activeElement)))return
 const l=[...f.querySelectorAll('button:not([disabled])')],i=l.indexOf(document.activeElement);if(!l.length)return
 if(e.shiftKey?i<=0:i===l.length-1||i<0){e.preventDefault();l[e.shiftKey?l.length-1:0].focus()}
},true)

window.Passos={folhaComeco,retomar,abrir,fechar,entrou,primeira,visitou,comecou,concluiu,memoria,zera,passosDe,usa:o=>Object.assign(cfg,o)}
if(!('folhaComeco' in window))window.folhaComeco=folhaComeco
})()
