// O fluxo 5, Eletroposto, dentro da Versão C: telas do quadro, celular vivo e o que passa entre a Home e o Eletroposto.
// As telas e o motor ficam em eletroposto/ e só carregam quando aparecem.
const EletroC=(()=>{
const pasta='eletroposto/',{grupos,telas:T}=window.ELETRO_MAPA,ids=Object.keys(T),porNum={}
for(const id of ids)if(!T[id].x)porNum[T[id].n]=id
const num=id=>T[id].x||T[id].n
// os caminhos do "Executar fluxo". Cada um é uma lista de telas do módulo, ou de números da C
const CAMINHOS=window.ELETRO_CAMINHOS
// Um caminho pode ter o estado de partida e o que fazer antes de sair de uma tela: {estado,telas,antes:{Tela:[toque ou {campo,valor}]}}
const caminhos={},partida={},antes={}
for(const [k,q] of Object.entries(CAMINHOS)){const l=q.telas||q;caminhos[k]=Object.assign(l.map(x=>T[x]?num(x):x),{todo:1});partida[k]=q.estado;for(const t in q.antes||{})antes[t+'>'+l[l.indexOf(t)+1]]=q.antes[t]}
const principal=Object.keys(caminhos)[0]
// a pessoa do caminho: por exemplo, a conta nova da primeira recarga
function comeco(k){const e=partida[k||principal];if(!e)return null;const {nova,saldo,...el}=e,c=nova?'4.8':'4.15';return {...estadoBase(c),casa:c,...(nova?{nova}:{}),...(saldo==null?{}:{saldo}),el}}
// ---------- as telas viram telas do quadro ----------
const nos=ids.filter(id=>!T[id].x).map(id=>{const m=T[id],base=m.n.replace(/[a-z]$/,'');return {id:m.n,eid:id,title:m.t,ref:'-',desc:'',cta:'',q:'',p:5,base,alt:m.n!==base,next:null,type:m.v?'variação':/^(Erro|CodigoInvalido|QrInvalido|QrSem|QrOutra|NaoIniciou|Tempo|Interrompida|CaboDesc|CartaoErro|CartaoRecus|Reserva|PixExp|Manutencao|MapaSem|MapaBuscaVazia|EnergiaNao|Carregador|PostoLotado|VeiculoPlaca)/.test(id)?'erro':'padrão',error:false,anim:false,children:[],variacao:!!m.v}})
const saidas=n=>(T[n.eid].s||[]).filter(k=>nodes[k]).sort((a,b)=>(nodes[a].type==='erro')-(nodes[b].type==='erro')) // o caminho normal antes dos erros
// ---------- o motor só carrega quando alguém chega perto do fluxo 5 ----------
let motorP
const motor=()=>motorP??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=pasta+'eletro.js';s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>Eletro.pronto()).catch(e=>{motorP=null;throw e})
const COL=21,fundo=i=>`background:#eef0ef url(${pasta}mini.webp) ${-(i%COL)*390}px ${-Math.floor(i/COL)*843}px/${COL*390}px auto`
const fone=(n,vivo)=>vivo?'<div class="phone native el-fone" data-screen="'+n.id+'"><div class="content cs-mat el-vivo"></div><div class="modal-layer"></div></div>':`<div class="phone el" data-el="${n.eid}" style="${fundo(T[n.eid].i)}"></div>`
// ---------- o quadro ----------
const POR=12 // telas por linha; as linhas ficam em três colunas, para o quadro caber na tela
let visiveis=[],corte=[60]
function desenha(html,modo){
 const mapa=modo===2,dx=modo===3?900:mapa?440:560,alt=mapa?150:844,meio=mapa?80:422;let L=640,X0=60,y=490,fios='',w=0,H1=0,X2=0;visiveis=[]
 for(const n of nos)n.x=n.y=undefined
 const fio=(a,b,d,cor)=>{if(paths[a+'_'+b])return;paths[a+'_'+b]=d;fios+=`<path id="p${a}_${b}" d="${d}" stroke="${['#76df9b','#82b99c'][cor]}" stroke-width="${cor?3:4}" fill="none" ${cor?'stroke-dasharray="13 9"':''} marker-end="url(#end${cor})"/>`}
 const coluna=()=>{H1=Math.max(H1,y);X2=X2||X0+12*dx+(modo===3?-3400:900);X0+=12*dx+(modo===3?-3400:900);L=X0+580;y=490+(modo===0||mapa?70:0)},nota=q=>q?`<div class="el-nota">${['Antes','Depois','Motivo'].map((t,i)=>q[i]?`<b>${t}</b><p>${q[i]}</p>`:'').join('')}</div>`:''
 const linhasDe=t=>Math.ceil((t||'').length/44)*24+40
 const botoes=n=>{const l=saidas(n);return l.slice(0,5).map(k=>`<button class="short" data-jump="${k}">${nodes[k].p===5?'→':'➜'} ${k} · ${nodes[k].title}</button>`).join('')+(l.length>5?`<div class="el-mais">e mais ${l.length-5} saídas</div>`:'')}
 const fileira=(titulo,sub,l)=>{const topo=y+(mapa?70:150);let x=L,fim=topo+alt
  html+=box(X0,topo+(mapa?-10:100),'cs-fila','<h2>'+titulo+'</h2><p>'+sub+'</p>')
  let topo2=topo;for(const [i,n] of l.entries()){const topo=topo2+(i>=POR?alt+(mapa?40:120):0);if(i===POR)x=L;const m=T[n.eid];n.x=x;n.y=topo;x+=dx;const q=m.q,s=saidas(n).length
   html+=box(n.x,topo,'node',mapa?`<button class="map"><b>${n.id}</b> • ${n.title}<small>${n.type}</small></button>`:`<div class="caption el-nome"><b>${n.id}</b> • ${n.title}</div>`+fone(n)+(modo===3?'':botoes(n)+nota(q)),`data-id="${n.id}"`)+(modo===3?box(n.x+420,topo,'el-nota el-ao-lado',nota(q)):'')
   if(mapa&&i>=POR)fim=topo+alt;if(!mapa){visiveis.push([n.x,n.y,n.eid]);if(modo!==3)fim=Math.max(fim,topo+alt+28+(Math.min(5,s)+(s>5))*62+(q?q.reduce((h,t)=>h+linhasDe(t),50):0))}}
  w=Math.max(w,x);y=fim+(mapa?60:110)}
 const faixa=(t,s)=>{html+=box(X0,y,'el-faixa','<h2>'+t+'</h2><p>'+s+'</p>');y+=mapa?110:150}
 const porGrupo=(f,quebra)=>{for(const [i,g] of grupos.entries()){if(i===quebra)coluna();const l=nos.filter(n=>T[n.eid].g===i&&f(n));if(l.length)fileira(l[0].base+' · '+g.replace(/^Variações: ./,c=>c.at(-1).toUpperCase()).replace(/ \((Proposta V3|conjunto v2)\)/,''),l.length>1?l.length+' telas':'1 tela',l)}}
 if(modo!==1&&modo!==3){html+=box(X0,y-50,'el-caminhos',Object.keys(caminhos).map(k=>`<button class="green" data-el-caminho="${k}">▶　${k}</button>`).join(''));y+=70}
 if(modo===3){faixa('Antes e depois','O que mudou em relação ao material original do Eletroposto, e por quê.');porGrupo(n=>T[n.eid].q,11)}
 else{
  if(modo!==1){porGrupo(n=>!n.variacao,11);coluna()}
  faixa('Variações para escolher','Outros desenhos da mesma tela. Não fazem parte do caminho: servem para comparar e decidir.');porGrupo(n=>n.variacao)
  if(modo!==1){faixa('Já estão na Versão C','Entrada, cadastro e bônus vinham no material do Eletroposto. Aqui valem as telas do fluxo 0. Toque para abrir.')
   ids.filter(id=>T[id].x).forEach((id,i)=>{const m=T[id];html+=box(L+i%12*250,y+(mapa?Math.floor(i/12)*110:Math.floor(i/12)*560),'el-atalho',(mapa?'':`<span class="el-mini"><i style="${fundo(m.i)}"></i></span>`)+`<b>➜ ${m.x}</b><small>${LoginQuadro.nos[m.x].title}</small>`,`data-jump="${m.x}" role="button" title="${id}"`)});y+=mapa?360:1720;w=Math.max(w,L+3000)}
 }
 // setas: o caminho principal, inclusive de uma linha para outra; dentro da linha, as telas vizinhas ligadas por um botão
 let calha=0
 const seta=(a,b,cor)=>{const A=nodes[a],B=nodes[b];if(A?.p!==5||B?.p!==5||A.x==null||B.x==null||a===b)return;const ca=A.y+meio,cb=B.y+meio
  if(A.y===B.y&&B.x===A.x+dx)return fio(a,b,`M${A.x+390} ${ca} H${B.x-9}`,cor)
  if(A.y===B.y&&B.x>A.x)return fio(a,b,`M${A.x+390} ${ca} h40 V${A.y-(mapa?26:66)} H${B.x-50} V${cb} H${B.x-9}`,cor)
  const g=(B.x>=X0?X0+580:B.x>=X2?X2+580:640)-70-calha++%8*9;fio(a,b,`M${A.x+390} ${ca} h${52} V${A.y-(mapa?30:74)} H${g} V${B.y-(mapa?30:74)} H${B.x-50} V${cb} H${B.x-9}`,cor)}
 if(modo===0||mapa){const l=caminhos[principal];l.forEach((k,i)=>i&&seta(l[i-1],k,0));for(const n of nos)if(!n.variacao)for(const k of saidas(n)){const m=nodes[k];if(m.p===5&&m.y===n.y&&m.x===n.x+dx)seta(n.id,k,1)}}
 W=w+200;H=Math.max(H1,y)+100
 plane.innerHTML='<svg class="wires" width="1" height="1"><defs>'+['#76df9b','#82b99c'].map((c,i)=>`<marker id="end${i}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="${c}"/></marker>`).join('')+'</defs>'+fios+'</svg>'+html+'<div id="dot" class="pos" hidden></div>'
 plane.style.width=W+'px';plane.style.height=H+'px'
 corte=[60,X2,X0];const el={};for(const e of plane.querySelectorAll('[data-el]'))el[e.dataset.el]=e;for(const v of visiveis)v[3]=el[v[2]];viu()
}
// de longe, o retrato pequeno basta; de perto, a tela de verdade. O que sai da vista é retirado
let marcado=0
const viu=()=>{if(prod===5&&!marcado)marcado=requestAnimationFrame(olha)}
function olha(){marcado=0;if(prod!==5)return
 const m=200/zoom,x0=-x/zoom-m,x1=(innerWidth-x)/zoom+m,y0=-y/zoom-m,y1=(innerHeight-y)/zoom+m,perto=zoom>=.24,falta=[]
 for(const v of visiveis){const e=v[3],dentro=perto&&v[0]+390>x0&&v[0]<x1&&v[1]+844>y0&&v[1]<y1;if(!e)continue;if(!dentro){if(e.firstChild)e.replaceChildren()}else if(!e.firstChild)falta.push(v)}
 if(!falta.length)return
 if(!window.Eletro?.MAPA)return void motor().then(viu,()=>setTimeout(viu,1500))
 const cx=(x0+x1)/2,cy=(y0+y1)/2;falta.sort((a,b)=>Math.hypot(a[0]-cx,a[1]-cy)-Math.hypot(b[0]-cx,b[1]-cy))
 for(const v of falta.slice(0,3)){const t=document.createElement('eletro-tela');t.setAttribute('k',v[2]);if(T[v[2]].doc){t.setAttribute('inteira','');const c=document.createElement('div');c.className='el-doc';c.append(t);v[3].append(c)}else v[3].append(t);t.mostra().catch(()=>t.remove())}
 if(falta.length>3)viu()
}
// ---------- o celular vivo ----------
let nav=null,vez=0,dentro=false,passos=0,espera='',desde=0
// o que o Eletroposto precisa saber da pessoa
function estado(){const x=store.ctx,e=Economia.conta(x);const seguro=x.s.includes('seg')?{plano:'Completo',v:NUM.parcela,...x.el?.seguro,etapa:'ativo'}:x.el?.seguro||(x.analise==='seg'?{plano:'Completo',v:NUM.parcela,etapa:'analise'}:undefined);return {...x.el,seguro,saldo:saldoRec(x),nome:pessoa(),nova:!!x.nova&&!x.recarga,cashback:e.cashback/100,cash:Object.fromEntries(e.cash.map(([k,v])=>[k,v/100])),recarga:x.recarga}}
// e o que muda lá volta para a Home, os Serviços e a Carteira
function guarda(){if(!nav||!store.ctx)return;const x=store.ctx,s=nav.estado;x.el=JSON.parse(JSON.stringify(s));x.elHist=nav.historico;x.elIds=nav.ids;x.saldo=Math.round(s.saldo*100)/100
 if(s.recarga&&JSON.stringify(s.recarga)!==JSON.stringify(x.recarga)){x.recarga={...s.recarga};x.nova=false}
 if(s.seguro?.etapa==='analise'&&!x.analise&&!x.s.includes('seg'))x.analise='seg' // pedido feito no Eletroposto aparece na Home
 if((s.recarga||x.saldo>0)&&!x.s.includes('rec'))ganha(x,'rec')
 save()}
function mudou(id,ids){const v=nav.historico.length,voltou=v<passos;passos=v;espera='';guarda();const k=T[id].n
 if(k===selected)return
 dentro=true
 try{if(chegada){chegada=false;route=[...route];route[index]=k;return enter()}const j=voltou&&k!==route[index+1]?route.lastIndexOf(k,index-1):-1;if(j>=0)index=j;else if(k===route[index+1])index++;else{custom=true;route=[...route.slice(0,index+1),k,...tail(k)];index++}enter()}finally{dentro=false}}
let chegada=false,saindo=false // saída já decidida pela tela: o player não toca o botão de novo
function sair(d){saindo=true;espera='';try{sai1(d)}finally{saindo=false}}
function sai1(d){guarda();const x=store.ctx;if(d==='<'||d==='casa')return choose(x.origem&&nodes[x.origem]?x.origem:x.casa);d=ANTIGOS[d]||d;if(nodes[d])choose(d)}
// chamada por enter(): monta o celular ou leva o que já está aberto até a tela pedida
async function entra(n,volta){
 if(nav){if(!dentro&&nav.atual!==n.eid){const h=nav.historico.at(-1);if(volta&&h?.at(-1)===n.eid)nav.volta();else nav.abre(n.eid,{troca:volta})}return}
 const meu=++vez,cx=$('.live .el-vivo');cx.setAttribute('style',fundo(T[n.eid].i));cx.setAttribute('aria-busy','true')
 try{await motor()}catch{if(meu===vez){cx.innerHTML='<div class="el-falha" role="alert"><b>Não deu para abrir o Eletroposto</b><button type="button" class="cs-bt" data-el-denovo>Tentar de novo</button></div>'}return}
 if(meu!==vez||!cx.isConnected)return
 const x=store.ctx,h=x.elHist||[];let j=h.length-1;while(j>=0&&h[j].at(-1)!==n.eid)j--
 // de volta de outra parte do app: o histórico continua de onde estava
 const historico=x.elIds?.at(-1)===n.eid?h:j>=0?h.slice(0,j):[];delete x.elIds
 cx.removeAttribute('aria-busy')
 const est=estado(),inicio=n.id==='5.1'&&!historico.length&&Eletro.rumo?.(est,'casa')||n.eid;chegada=inicio!==n.eid // sem carro, com pendência ou recarregando, a Home é outra
 nav=Eletro.monta(cx,{inicio,estado:est,historico,sair,mudou,limpa:()=>document.querySelector('.cs-toast')?.remove(),avisa:t=>{if(!t.startsWith('Sai do'))avisa(t)}});passos=historico.length
 nav.pronto.then(()=>{if(meu===vez)cx.removeAttribute('style')})
 for(const t of ['pointerdown','keydown','input'])nav.host.addEventListener(t,e=>{if(running&&e.isTrusted)para()})
}
function sai(){vez++;if(!nav)return;guarda();const n=nav;nav=null;espera='';n.para();setTimeout(()=>n.desmonta(),900)}
// troca o que está em volta do celular sem tirar o celular do lugar: assim a animação e a rolagem continuam
function mantem(painel,html){const vivo=painel.querySelector('.live'),t=document.createElement('template');t.innerHTML=html;const novo=t.content.querySelector('.live'),antes=[],depois=[];let a=antes;for(const e of [...t.content.childNodes]){if(e===novo)a=depois;else a.push(e)}
 for(const e of [...painel.childNodes])if(e!==vivo)e.remove();vivo.before(...antes);vivo.after(...depois);vivo.querySelector('.phone').dataset.screen=selected}
// o botão desta tela que leva a k, para o dedo do player e para as opções do painel
const destino=a=>{if(Array.isArray(a))a=a[0];if(a&&typeof a==='object')a=a.vai;return typeof a==='string'?a.replace(/^[=^]/,''):''}
function botao(k){if(!nav?.host.lastElementChild)return null;const s=[...nav.host.children].filter(e=>e.shadowRoot&&!e.inert).pop()?.shadowRoot;if(!s)return null
 for(const e of s.querySelectorAll('*')){if(!e._b||!e.offsetWidth)continue;let a=Eletro.rota(nav.atual,e._b);if(typeof a==='function')try{a=a(JSON.parse(JSON.stringify(nav.estado)),e)}catch{continue}const d=destino(a);if(!d)continue;if(T[d]?num(d)===k:d===k||d==='casa'&&k===(store.ctx.origem||store.ctx.casa))return e}return null}
function toca(k){if(!nav||saindo)return false;if(espera===k){if(performance.now()-desde<1600)return true;espera='';return false}prepara(k);const b=botao(k);if(!b){let d=Eletro.ROTAS[nav.atual]?.depois?.[1];if(typeof d==='function')try{d=d(JSON.parse(JSON.stringify(nav.estado)))}catch{d=0}
 d=destino(d);if(!d||!T[d]||num(d)!==k)return false;espera=k;desde=performance.now();return nav.adianta()}
 espera=k;desde=performance.now();b.click();return true}
// o que a pessoa faria nesta tela antes de seguir: digitar a placa, marcar o motivo
const cena=()=>[...nav.host.children].filter(e=>e.shadowRoot&&!e.inert).pop()?.shadowRoot
function prepara(k){for(const a of antes[nav.atual+'>'+porNum[k]]||[])try{if(a==='+'){nav.adianta();continue}if(typeof a==='string'){nav.toca(a);continue}const i=[...cena().querySelectorAll('input,textarea')].find(e=>(e.getAttribute('aria-label')||e.placeholder||e.closest('label')?.textContent||'').includes(a.campo));if(i&&!i.value){i.value=a.valor;i.dispatchEvent(new Event('input',{bubbles:true,composed:true}))}}catch{}}
const dedo=k=>{const b=botao(k);if(b){const r=b.getBoundingClientRect(),c=$('.live').getBoundingClientRect();if(r.bottom>c.bottom||r.top<c.top)b.scrollIntoView({block:'center'})}return b}
const depois=id=>{for(const l of Object.values(caminhos)){const i=l.indexOf(id);if(i>=0)return l.slice(i+1)}return []}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-el-caminho],[data-el-denovo]');if(!b||block)return
 if('elDenovo'in b.dataset)return void entra(nodes[selected])
 e.stopPropagation();closePlay();prod=5;mode=0;const k=b.dataset.elCaminho;start(k===principal?'':k)},true)
// a luz do player segue pelos corredores quando não há seta desenhada
function linha(a,b){const A=nodes[a],B=nodes[b];if(A?.x==null||B?.x==null)return null;const m=mode===2?80:422,x=Math.max(...corte.filter(c=>c<=B.x))+510;return A.y===B.y&&B.x>A.x&&B.x-A.x<700?`M${A.x+390} ${A.y+m} H${B.x-9}`:`M${A.x+390} ${A.y+m} h52 V${A.y-70} H${A.y===B.y?B.x-50:x} V${B.y-70} H${B.x-50} V${B.y+m} H${B.x-9}`}
return {nos,T,comeco,linha,porNum,caminhos,principal,saidas,fone,desenha,viu,entra,sai,mantem,toca,dedo,botao,depois,motor,get nav(){return nav},get vivo(){return !!nav},get esperando(){return !!espera&&performance.now()-desde<1600}}
})()
