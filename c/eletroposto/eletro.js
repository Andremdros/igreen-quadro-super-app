// Motor das telas do Eletroposto para a Versão C. Contrato e exemplo em CONTRATO.md. Serve no navegador e no node (audita.cjs).
(raiz=>{
const TELAS={},ROTAS={},DONO={},espera={},noNav=typeof document!=='undefined'
const pasta=noNav&&document.currentScript?document.currentScript.src.replace(/[^/]*$/,''):''
const plano=s=>(s||'').replace(/\u2011/g,'-').replace(/[\u00a0\s]+/g,' ').trim()
const br=(n,c=2)=>n.toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c}),rs=n=>'R$\u00a0'+br(n)
// ---------- números: R$ 1,89 por kWh, bateria de 38 kWh que começa em 20%, sem taxa de início nem cashback por recarga ----------
const PRECO=1.89,BATERIA=38,cent=n=>Math.round(n*100)/100
const PADRAO={saldo:92,val:50,dep:100,alvo:80}
// Eletro.mais('a',(st,d)=>({…})): valores a mais de cada dono, por cima dos daqui
const MAIS={}
function dados(st={}){const x={...PADRAO,...st},d=numeros(x);for(const k in MAIS)Object.assign(d,MAIS[k](x,d));return d}
function numeros(st={}){const x={...PADRAO,...st},B=x.bateria||BATERIA,v=x.val,kwh=v/PRECO,e=Math.round(v*.372*10)/10,c=cent(e*PRECO),le=Math.floor(kwh*100)/100,lv=cent(le*PRECO),[ci,cc]=br(c).split(','),[li,lc]=br(lv).split(','),si=x.saldo<v?x.saldo:Math.max(0,cent(v-13.6)),falta=cent(v-si),bat=k=>Math.min(100,20+Math.round(k/B*100))
 return {s:rs(x.saldo),sg:br(x.saldo).split(',')[0],sc:br(x.saldo).split(',')[1],v:rs(v),vi:br(v,Number.isInteger(v)?0:2),kwh:Math.round(kwh),mt:Math.round(kwh*1.56),fica:rs(x.saldo-v),e:br(e,1),m:Math.round(e*1.56),c:rs(c),ci,cc,r:rs(cent(v-c)),f:Math.round((kwh-e)*1.56),p:bat(e),pm:bat(e)-20,pf:bat(kwh),
 le:br(le),lv:rs(lv),li,lc,lr:rs(cent(v-lv)),lm:Math.round(le*1.56),d:rs(x.dep),di:br(x.dep,0),sd:rs(x.saldo+x.dep),si:rs(si),falta:rs(falta),alvo:x.alvo,cb:rs(x.cashback??1683)}}
// ---------- rotas ----------
// regra em texto: 'Continuar' (texto exato), '@Fechar' (rótulo), 'Estação Paulista*' (começa com), 'Trocar#2' (o segundo igual). Também aceita RegExp
function casa(regra,b){const alvos=[b.r&&'@'+plano(b.r),plano(b.t)].filter(Boolean);if(regra instanceof RegExp)return alvos.some(a=>regra.test(a))
 let s=plano(regra),n=0;const m=s.match(/^(.*)#(\d+)$/);if(m){s=m[1];n=+m[2]}if(n&&n!==(b.n||1))return false
 return alvos.some(a=>s.endsWith('*')?a.startsWith(s.slice(0,-1)):a===s)}
const COMUM=[['@Voltar','<'],['@Fechar','x']]
// o que o motor já resolve sozinho: chaves liga/desliga, opções de escolha única e teclas de número
const sozinho=b=>b.tecla?'tecla':b.p==='switch'?'liga':b.p==='radio'?'escolhe':null
function rota(id,b){for(const [r,a] of ROTAS[id]?.toques||[])if(casa(r,b))return a;for(const [r,a] of COMUM)if(casa(r,b))return a;return sozinho(b)}
const Eletro=raiz.Eletro={tela(id,o){TELAS[id]=o},rotas(dono,l){for(const id in l){if(ROTAS[id]&&DONO[id]!==dono)console.warn('Eletro: '+id+' tem rota em '+DONO[id]+' e em '+dono);ROTAS[id]=l[id];DONO[id]=dono}},mais(dono,f){MAIS[dono]=f},casa,rota,dados,ROTAS,DONO,TELAS,COMUM,sozinho}
if(!noNav){if(typeof module!=='undefined')module.exports=Eletro;return}
// ---------- carga: cada tela é um arquivo, pedido só quando aparece, até 3 vezes ----------
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();no(Error('não chegou: '+u))};document.head.append(s)})
const pede=async(u,ok,v=0)=>{try{await script(pasta+u+(v?'?de-novo='+Date.now():''));if(ok())return}catch(e){if(v>1)throw e}if(v>1)throw Error('vazio: '+u);await new Promise(r=>setTimeout(r,250*(v+1)));return pede(u,ok,v+1)}
Eletro.carrega=id=>TELAS[id]?Promise.resolve(TELAS[id]):espera[id]??=pede('telas/'+id+'.js',()=>TELAS[id]).then(()=>TELAS[id]).finally(()=>delete espera[id])
let mapaP;Eletro.mapa=()=>mapaP??=fetch(pasta+'mapa.json').then(r=>r.json()).then(m=>Eletro.MAPA=m)
const prontos={};Eletro.pronto=(donos='abc')=>prontos[donos]??=Promise.all([Eletro.mapa(),...[...donos].map(k=>script(pasta+'rotas-'+k+'.js').catch(()=>{}))]).then(()=>Eletro)
// ---------- desenho ----------
const BASE=`:host{display:block;position:absolute;inset:0;overflow:hidden;color:#111513;font-family:Manrope,system-ui,sans-serif;letter-spacing:0;text-align:left;font-size:16px;line-height:normal}button{font-family:inherit;cursor:pointer;padding:0}input{font-family:inherit}a,[data-toca],[data-tecla]{cursor:pointer}a{text-decoration:none;color:inherit}
#rol{position:absolute;inset:0;overflow:hidden auto;scrollbar-width:none;background:#EEF0EF}#rol::-webkit-scrollbar{display:none}#corpo{position:relative;min-height:100%}#fixos,#folha{position:absolute;inset:0;pointer-events:none}#fixos>*,#folha>*{pointer-events:auto}#folha>div{height:100%!important;background:none!important;overflow:visible!important}#fundo{position:absolute;inset:0;overflow:hidden}
[data-gira]{overflow-x:auto!important;scrollbar-width:none}button:focus-visible,[data-toca]:focus-visible,[data-tecla]:focus-visible,a:focus-visible{outline:3px solid #111513;outline-offset:-3px}:host([parado]) *{animation:none!important}.t44::after{content:"";position:absolute;inset:var(--sobra) var(--lado,0)}`
const CHEGA='cubic-bezier(.22,1,.36,1)',SUAVE='cubic-bezier(.65,0,.35,1)',quieto=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
const an=(e,k,ms,o={})=>e&&!quieto()?e.animate(k,{duration:ms,easing:CHEGA,fill:'backwards',...o}):null
const veu=e=>/rgba\(17, ?21, ?19, ?0?\.\d/.test(e.style.background)&&e.style.inset!==''
const SEL='button,a,input,textarea,[role=button],[role=switch],[role=radio],[role=tab],[role=option],[data-toca],[data-tecla]'
Eletro.lista=r=>{const c={};return [...r.querySelectorAll(SEL)].filter(e=>!e.closest('[aria-hidden=true],[data-atras]')&&!e.parentElement.closest('button')).map(e=>{const b={t:plano(e.textContent),r:e.getAttribute('aria-label')||(e.matches('input,textarea')?e.placeholder||e.value||'campo':undefined),p:e.getAttribute('role')||e.tagName.toLowerCase(),tecla:e.dataset.tecla},k=b.t||'@'+b.r;b.n=c[k]=(c[k]||0)+1;e._b=b;return b})}
// o que a C sabe da pessoa: nome, cashback em conta (cash = de onde veio) e conta nova. Sem isso, vale o exemplo do Rafael
function daPessoa(r,st,id){
 const nos=()=>{const w=document.createTreeWalker(r,4),l=[];let t;while(t=w.nextNode())if(t.parentElement?.tagName!=='STYLE')l.push(t);return l},tira=(re,ate)=>{const e=[...r.querySelectorAll('*')].filter(e=>re.test(plano(e.textContent))&&e.tagName!=='STYLE').pop();const x=e&&ate(e);if(x)x.style.display='none'}
 if(st.nome&&st.nome!=='Rafael Moura'){const p=st.nome.trim().split(/\s+/),ini=(p[0][0]+(p.length>1?p.at(-1)[0]:'')).toUpperCase();for(const t of nos()){if(/^\s*RM\s*$/.test(t.data))t.data=ini;else if(/Rafael/.test(t.data))t.data=t.data.replace(/Rafael (M\. )?Moura/g,()=>st.nome).replace(/Rafael(?=!)/g,()=>p[0])}for(const i of r.querySelectorAll('input'))if(/^Rafael (M\. )?Moura$/i.test(i.value))i.value=st.nome}
 if(st.cashback!=null&&st.cashback!==1683){const tem=st.cashback>0
  if(tem)for(const t of nos())if(/1\.683,00/.test(t.data))t.data=t.data.replace(/R\$\s1\.683,00/g,rs(st.cashback))
  if(id==='CarteiraHome'){if(!tem)tira(/^Cashback em conta$/,e=>{while(e.parentElement&&e.parentElement.tagName!=='SECTION')e=e.parentElement;return e});else for(const t of nos()){const l=[['luz','da luz'],['cel','do celular'],['rec','das recargas']].filter(([k])=>st.cash?.[k]).map(x=>x[1]);if(/^Da luz, do celular/.test(t.data.trim())&&l.length){const s=l.length>1?l.slice(0,-1).join(', ')+' e '+l.at(-1):l[0];t.data=s[0].toUpperCase()+s.slice(1)}}}
  if(id==='CarteiraHome'&&tem&&st.cash&&!st.cash.luz)tira(/vieram da luz$/,e=>e.parentElement)
  if(id==='CarteiraExtrato'&&!tem)tira(/^Cashback R\$/,e=>e)
  if(id==='EncerrarConta'&&!tem)tira(/^Use antes o cashback/,e=>e.parentElement)
  if(id==='CarteiraPagamentos'&&!tem)for(const t of nos())t.data=t.data.replace(/\s*\+\s*R\$\s1\.683,00 de cashback/,'')
  if(id==='CarteiraCashback'&&st.cash)for(const [k,re,v] of [['luz',/^R\$ 680,00$/],['cel',/^R\$ 403,00$/],['rec',/^R\$ 600,00$/]]){const e=[...r.querySelectorAll('span')].filter(e=>re.test(plano(e.textContent))).pop(),l=e?.parentElement.parentElement;if(!l)continue;if(!st.cash[k])l.style.display='none';else{e.textContent=rs(st.cash[k]);l.lastElementChild.textContent=Math.round(st.cash[k]/st.cashback*100)+'%'}}}
 if(st.nova&&!st.recarga){if(/^Home/.test(id))tira(/^Meu resumo$/,e=>e.closest('section'));if(id==='CarteiraHome')for(const re of [/^Minhas recargas$/,/^Últimas movimentações$/])tira(re,e=>e.closest('section'))}
}
// desenha uma tela num elemento. inteira = no tamanho todo, para o quadro e as conferências
function pinta(el,id,st,{inteira,vivo,vai=null}={}){
 const q=TELAS[id],d=dados(st),r=el.shadowRoot||el.attachShadow({mode:'open'}),y=r.getElementById('rol')?.scrollTop||0,folha=Eletro.MAPA?.[id]?.folha
 const cheio=s=>s.replace(/IMG\//g,pasta+'img/').replace(/\{\{(\w+)\}\}/g,(_,k)=>d[k])
 r.innerHTML='<style>'+BASE+cheio(q.css||'')+'</style>'+(folha?'<div id="folha">'+cheio(q.html)+'</div>':'<div id="rol"><div id="corpo" style="height:'+q.h+'px">'+cheio(q.html)+'</div></div><div id="fixos"></div>')
 for(const f of [()=>ROTAS[id]?.aoPintar?.(r,st||{},{vivo,inteira,d}),()=>ROTAS[id]?.pinta?.(r,st||{},d,vai),()=>Eletro.carro?.(r,st||{},id),()=>daPessoa(r,st||{},id)])try{f()}catch(e){console.error('Eletro: '+id+' ('+(DONO[id]||'-')+'): '+e.message)} // erro num ajuste não derruba a tela
 const corpo=r.getElementById('corpo'),R=corpo?.querySelector(':scope>div')
 if(R&&!inteira&&q.h>844)for(const f of [...R.children])if(f.style.position==='absolute'&&f.style.bottom&&!f.style.top)r.getElementById('fixos').append(f)
 if(R&&q.h>844&&/^Home/.test(id)){R.style.height=corpo.style.height=inteira?q.h+'px':'auto'}
 for(const a of r.querySelectorAll('a[href]')){a.removeAttribute('href');a.setAttribute('role','button');a.tabIndex=0}
 if(vivo){ // linha que não é botão no desenho, mas tem rota, passa a ser tocável
  for(const [re] of ROTAS[id]?.toques||[]){if(typeof re==='string'&&re[0]==='@')continue;for(const e of r.querySelectorAll('div,span,article,label')){if(e.closest(SEL)||e.querySelector(SEL)||plano(e.textContent).length>160||!casa(typeof re==='string'?re.replace(/#\d+$/,''):re,{t:e.textContent}))continue;e.dataset.toca=1;e.setAttribute('role','button');e.tabIndex=0}}}
 for(const k of r.querySelectorAll('[data-tecla]')){k.closest('[aria-hidden=true]')?.removeAttribute('aria-hidden');if(k.tagName!=='BUTTON'){k.setAttribute('role','button');k.tabIndex=0}} // no desenho o teclado é só figura
 Eletro.lista(r)
 for(const e of r.querySelectorAll('div,span')){const c=e.style;if(c.display==='flex'&&c.flexDirection!=='column'&&e.children.length>1&&!/auto|scroll/.test(c.overflowX)&&e.scrollWidth>e.clientWidth+4&&![...e.children].some(x=>x.style.position==='absolute'))e.dataset.gira=1}
 for(const e of r.querySelectorAll('span,div,b,p'))if(e.style.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1&&!/^\d{9}/.test(e.textContent))e.style.whiteSpace='normal' // em 360 px o texto quebra em vez de cortar
 for(const e of r.querySelectorAll('button,[data-toca]')){const h=e.offsetHeight,w=e.offsetWidth;if(h&&(h<44||w<44)){if(getComputedStyle(e).position==='static')e.style.position='relative';e.classList.add('t44');e.style.setProperty('--sobra',Math.min(0,Math.floor((e.clientHeight-44)/2))+'px');if(w<44)e.style.setProperty('--lado',Math.floor((e.clientWidth-44)/2)+'px')}}
 if(id==='PropV3Valor')marca(r,b=>+(b.match(/^R\$ (\d+)$/)||[])[1],{...PADRAO,...st}.val);if(id==='PropV3Bateria')marca(r,b=>+(b.match(/^(\d+)%$/)||[])[1],{...PADRAO,...st}.alvo);if(id==='CarteiraAdicionar')marca(r,b=>+(b.match(/^R\$ (\d+)$/)||[])[1],{...PADRAO,...st}.dep)
 if(st?.cod!=null)for(const c of r.querySelectorAll('[data-caixa]')){const i=+c.dataset.caixa,x=st.cod[i]||'';c.textContent=x;const on=i===Math.min(5,st.cod.length);c.style.border=on?'1.5px solid #338449':'1px solid #E1E5E2';c.style.boxShadow=on?'0 0 0 4px rgba(51,132,73,0.12)':''}
 for(const m of st?.marcas?.[id]||[])aplica(r,m)
 const rol=r.getElementById('rol');if(rol)rol.scrollTop=y
}
function marca(r,valor,atual){for(const b of r.querySelectorAll('button:not([aria-label])')){const v=valor(plano(b.textContent));if(!v)continue;const on=v===atual;b.setAttribute('aria-pressed',on);Object.assign(b.style,{background:on?'#338449':'#fff',border:on?'0':'1px solid #E1E5E2',color:on?'#fff':'#111513'})}}
const itens=r=>[...r.querySelectorAll(SEL)]
function aplica(r,[tipo,i]){const e=itens(r)[i];if(e)tipo==='liga'?liga(e):escolhe(e)}
function liga(e){const s=e.matches('[role=switch]')?e:e.querySelector('[role=switch]')||e,on=s.getAttribute('aria-checked')!=='true';s.setAttribute('aria-checked',on);const t=s.tagName==='BUTTON'?s.querySelector('span'):s,p=t?.querySelector('span')||t?.firstElementChild;if(!p)return;const x=p.getBoundingClientRect().left;t.style.background=on?'#338449':'#D5DAD7';if(p.style.left)p.style.left=on?(t.offsetWidth-p.offsetWidth-3)+'px':'3px';else t.style.justifyContent=on?'flex-end':'flex-start';const k=x-p.getBoundingClientRect().left;if(k)an(p,[{translate:k+'px 0'},{}],300)}
// escolha única: o item tocado recebe o desenho do que estava marcado
function escolhe(e){const g=e.closest('[role=radiogroup],[role=tablist],[role=listbox]')||e.parentElement,at=e.matches('[role=radio]')?'aria-checked':'aria-selected',v=[...g.querySelectorAll('['+at+'=true]')][0];if(!v||v===e)return
 const troca=(a,b)=>{const s=a.getAttribute('style'),z=b.getAttribute('style');s==null?b.removeAttribute('style'):b.setAttribute('style',s);z==null?a.removeAttribute('style'):a.setAttribute('style',z)
  const A=[...a.children],B=[...b.children],txt=x=>plano(x.textContent);if(A.length===B.length&&A.every((x,i)=>x.tagName===B[i].tagName))A.forEach((x,i)=>{if(!/^(IMG|svg)$/.test(x.tagName))troca(x,B[i])});else if(!txt(a)&&!txt(b)){const h=a.innerHTML;a.innerHTML=b.innerHTML;b.innerHTML=h}}
 const borda=[v.style.borderTop,e.style.borderTop];troca(v,e);v.style.borderTop=borda[0];e.style.borderTop=borda[1];v.setAttribute(at,'false');e.setAttribute(at,'true')}
// ---------- <eletro-tela k="id">: desenho parado, para o quadro. Carrega quando chega perto da vista ----------
class Quadro extends HTMLElement{connectedCallback(){if(this._o)return;this._o=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){this._o.disconnect();this.mostra().catch(e=>console.error(e.message))}},{rootMargin:'600px'});this._o.observe(this)}
 mostra(){if(this.pronto)return this.pronto;const id=this.getAttribute('k'),st=JSON.parse(this.dataset.st||'{}');this.pronto=(async()=>{await Eletro.pronto();const ids=cadeia(id),r=this.attachShadow({mode:'open'});r.innerHTML='<style>:host{display:block;position:absolute;inset:0;overflow:hidden}div{position:absolute;inset:0}</style>';await Promise.all(ids.map(Eletro.carrega));for(const [i,x] of ids.entries()){if(i<ids.length-1&&TELAS[ids[i+1]].fundo)continue;if(TELAS[x].fundo){const f=document.createElement('div');r.append(f);const s=f.attachShadow({mode:'open'});s.innerHTML='<style>'+BASE+'</style><div style="position:absolute;inset:0;overflow:hidden">'+TELAS[x].fundo.replace(/IMG\//g,pasta+'img/').replace(/\{\{(\w+)\}\}/g,(_,k)=>dados(st)[k])+'</div>'}const e=document.createElement('div');e.toggleAttribute('parado',true);r.append(e);pinta(e,x,st,{inteira:this.hasAttribute('inteira')})}this.toggleAttribute('feito',true)})();return this.pronto}}
// de que telas uma folha precisa atrás dela quando abre sozinha
function cadeia(id){const m=Eletro.MAPA[id];return m?.sobre?[...(TELAS[id]?.fundo?[]:cadeia(m.sobre)),id]:[id]}
const PASSO=/^PropV3(Chegou|DoisPostos|Carregador|Confira|QRPasso|PrimeiraVez|SaldoInsuf|Confirmacao)$|^Bomba/
// telas de uma recarga em andamento: depois que ela termina, o voltar não reabre nenhuma
const ANDANDO=/^(PropV3Conectar|ConectorNaoEncaixa|Iniciando|PagCarregando|CarregandoAC|CarregandoOffline|EncerrarSheet|HomeAtiva(SemFoto)?)$/
// ---------- navegação viva dentro do celular ----------
// Eletro.monta(elemento,{inicio,estado,historico,sair(destino),mudou(id,ids),avisa(texto)}) → {abre,volta,fecha,estado,muda,atual,ids,botao,desmonta}
Eletro.monta=(alvo,o={})=>{
 const host=document.createElement('div');host.className='eletro-app';host.style.cssText='position:absolute;inset:0;overflow:hidden;background:#EEF0EF';alvo.append(host)
 const st={...PADRAO,...o.estado};let ids=[],pilha=o.historico?.map(x=>[...x])||[],vez=0,relogio,cam=new Map()
 const nova=id=>{const m=Eletro.MAPA[id];if(!m)throw Error('Eletro: não existe '+id);if(!m.folha)return[id];const i=ids.indexOf(m.sobre),j=ids.indexOf(id);if(j>=0)return ids.slice(0,j+1);if(i>=0)return[...ids.slice(0,i+1),id];if(!ids.length)return cadeia(id);if(PASSO.test(id))return[ids[0],id];const f=ids.at(-1),mf=Eletro.MAPA[f];if(ids.length>1&&mf.folha&&mf.sobre===m.sobre)return[...ids.slice(0,-1),id];return[...ids,id]}
 // redesenha guardando o foco; tela que já estava aberta só é refeita se o estado mudou, para não cortar a animação
 const pin=(e,x)=>{const j=JSON.stringify(st);if(e._st===j)return;const f=e.shadowRoot?.activeElement,i=f?itens(e.shadowRoot).indexOf(f):-1;e._st=j;pinta(e,x,st,{vivo:true,vai:faz});e._st=JSON.stringify(st);if(f){const n=i<0?e.shadowRoot.querySelector('h1,h2,button'):itens(e.shadowRoot)[i];if(n){if(n.tabIndex<0)n.tabIndex=-1;n.focus({preventScroll:true})}}}
 const mesma=(a,b)=>a.join()===b.join()
 // recarga nova: começa pela forma de pagamento e pelo modo salvos em Configurações; a troca feita na hora vale só para aquela recarga
 let usado
 const padroes=id=>{if(st.ini!=null||!/^(Home|Mapa(Posto|Lista)|PropV3(Carregador|QR)$)/.test(id))return;const k=JSON.stringify([st.pagaPadrao,st.modoPadrao,st.recarga]);if(usado===undefined&&!st.pagaPadrao&&!st.modoPadrao)usado=k;if(usado===k)return;usado=k
  st.pag=/^Mastercard/.test(st.pagaPadrao)?'cartao':st.pagaPadrao==='Pix'?'pix':undefined;const m=/^Porcentagem/.test(st.modoPadrao)?'bat':undefined;if(st.modo!==m){st.val=PADRAO.val;st.modo=m}}
 async function vai(para,volta){padroes(para.at(-1));const eu=++vez;host.querySelector('.eletro-aviso')?.remove();o.limpa?.();await Promise.all(para.map(Eletro.carrega));if(eu!==vez)return false
  // chega(st,volta): acerto que vale por qualquer entrada na tela (botão, tempo, painel da C). Tem de poder rodar de novo sem mudar nada
  const R0=ROTAS[para.at(-1)];if(R0?.chega){R0.chega(st,!!volta);if(st.ini==null&&!st.reserva&&!st.preso)pilha=pilha.filter(x=>!x.some(i=>ANDANDO.test(i)))}
  const antes=ids,dx=volta?-24:24;ids=para
  const novas=para.filter(x=>!cam.has(x)),velhas=antes.filter(x=>!para.includes(x)),troca=velhas[0]&&!Eletro.MAPA[velhas[0]].folha,passo=velhas.length===1&&novas.length===1&&PASSO.test(velhas[0])&&PASSO.test(novas[0])
  for(const x of velhas){const e=cam.get(x);cam.delete(x);e.inert=true;const f=Eletro.MAPA[x].folha,R=e.shadowRoot;let a
   if(f&&!troca&&!passo){const l=[...R.querySelectorAll('#folha>div>*')];for(const p of l)a=veu(p)?an(p,[{},{opacity:0}],380,{fill:'both'}):an(p,[{},{translate:'0 104%'}],380,{easing:SUAVE,fill:'both'})||a}else a=an(e,passo?[{},{opacity:0}]:[{},{opacity:0,translate:-dx*.7+'px 0'}],passo?200:170,{easing:'ease-in',fill:'both'})
   a?a.onfinish=()=>e.remove():e.remove();setTimeout(()=>e.remove(),700)}
  para.forEach((x,i)=>{let e=cam.get(x);if(!e){e=document.createElement('div');e.style.cssText='position:absolute;inset:0';e._id=x;cam.set(x,e);host.append(e);pin(e,x)
    if(antes.length){const f=Eletro.MAPA[x].folha,R=e.shadowRoot;if(f&&!troca&&!passo){for(const p of R.querySelectorAll('#folha>div>*'))veu(p)?an(p,[{opacity:0},{}],320,{easing:'ease-out'}):an(p,[{translate:'0 102%'},{}],520)}else if(passo){const g=R.querySelectorAll('#folha [role=dialog]>*');g.forEach(p=>an(p,[{opacity:0,translate:dx+'px 0'},{}],400))}else an(e,[{opacity:0,translate:dx+'px 0'},{}],400)}}
   else pin(e,x)
   e.style.zIndex=i;const topo=i===para.length-1;e.inert=!topo})
  host.dataset.tela=para.at(-1);const topo=cam.get(para.at(-1));if(antes.length){const t=topo.shadowRoot.querySelector('h1,h2,button');if(t){t.tabIndex=t.tabIndex<0?-1:t.tabIndex;t.focus({preventScroll:true})}}
  clearTimeout(relogio);const dep=ROTAS[para.at(-1)]?.depois;if(dep)relogio=setTimeout(()=>{if(eu===vez)faz(dep[1])},dep[0])
  o.mudou?.(para.at(-1),[...para]);return true}
 const nav={estado:st,host,get atual(){return ids.at(-1)},get ids(){return[...ids]},get historico(){return pilha.map(x=>[...x])},
  async abre(id,{troca}={}){if(st.nova&&!st.recarga)id={CarteiraRecargas:'RecargasVazio',CarteiraExtrato:'ExtratoVazio'}[id]||id;const p=nova(id);if(mesma(p,ids))return repinta();const a=ids,guarda=a.length&&!troca;if(guarda)pilha.push(a);if(!await vai(p)&&guarda)pilha=pilha.filter(x=>x!==a)},
  // termina um caminho: volta até a tela, se ela já passou, ou abre e esvazia o histórico
  async termina(id){let i=pilha.length-1;while(i>=0&&pilha[i].at(-1)!==id)i--;if(nav.atual===id)return repinta();if(i>=0){const p=pilha[i];pilha.length=i;await vai(p,true)}else{await Eletro.carrega(id);const p=cadeia(id),um=/^Home/.test(id)?[]:pilha.slice(0,1).filter(x=>x.at(-1)!==id);pilha=um;await vai(p)}},
  async volta(){const p=pilha.pop();if(!p)return ids.length>1?nav.fecha():o.sair?.('<');await vai(p,true)},
  async fecha(){if(ids.length<2)return nav.volta();const p=ids.slice(0,-1);let i=pilha.length-1;while(i>=0&&!mesma(pilha[i],p))i--;if(i>=0)pilha.length=i;await vai(p,true)},
  muda(x){Object.assign(st,x);repinta()},
  avisa(t){if(o.avisa)return o.avisa(t);host.querySelector('.eletro-aviso')?.remove();const a=document.createElement('div');a.className='eletro-aviso';a.setAttribute('role','status');a.textContent=t;a.style.cssText='position:absolute;z-index:99;left:16px;right:16px;top:104px;pointer-events:none;padding:14px 18px;border-radius:18px;background:#111513;color:#fff;font:600 14px/20px Manrope,system-ui,sans-serif;text-align:center;box-shadow:0 10px 30px rgba(17,21,19,.3)';host.append(a);an(a,[{opacity:0,translate:'0 8px'},{}],260);setTimeout(()=>a.remove(),2800)},
  botao(texto){return itens(cam.get(ids.at(-1)).shadowRoot).find(e=>e._b&&casa(texto,e._b))},
  toca(texto){const b=nav.botao(texto);if(!b)throw Error('Eletro: '+nav.atual+' não tem '+texto);b.click()},
  para(){vez++;clearTimeout(relogio)},
  // faz agora o que a tela faria sozinha daqui a pouco (player da Versão C)
  adianta(){const d=ROTAS[nav.atual]?.depois;if(!d)return false;clearTimeout(relogio);faz(d[1]);return true},
  desmonta(){vez++;clearTimeout(relogio);host.remove()}}
 function repinta(){for(const [x,e] of cam)pin(e,x);o.mudou?.(ids.at(-1),[...ids])}
 function faz(a,e){if(typeof a==='function')a=a(st,e);if(!a)return;let msg;if(Array.isArray(a))[a,msg]=a
  if(typeof a==='object'){if(a.set){Object.assign(st,typeof a.set==='function'?a.set(st):a.set);if(!a.vai)repinta()}msg=a.msg||msg;a=a.vai}
  if(msg){const v=vez+1;setTimeout(()=>{if(vez<=v)nav.avisa(msg)},a?300:0)};if(!a)return
  if(a==='<')return nav.volta();if(a==='x')return nav.fecha();if(a.startsWith('msg '))return nav.avisa(a.slice(4))
  if(a==='liga'||a==='escolhe'){const id=ids.at(-1);((st.marcas??={})[id]??=[]).push([a,itens(e.getRootNode()).indexOf(e)]);return a==='liga'?liga(e):escolhe(e)}
  if(a==='tecla')return tecla(e.dataset.tecla)
  const t=a[0]==='=',id=/^[=^]/.test(a)?a.slice(1):a;if(a[0]==='^'&&Eletro.MAPA[id]&&!Eletro.MAPA[id].existe)return nav.termina(id);if(Eletro.MAPA[id]&&!Eletro.MAPA[id].existe)return nav.abre(id,{troca:t});o.sair?o.sair(id):nav.avisa('Sai do Eletroposto: '+id)}
 function tecla(k){const id=ids.at(-1),num=(n,max)=>{const novo=st._dig===id,s=k==='<'?String(n).slice(0,-1):(novo?String(n):'')+k;st._dig=id;return Math.min(max,+s||0)}
  if(id==='PropV3Valor')nav.muda({val:num(st.val,57)});else if(id==='PropV3Bateria')nav.muda({alvo:num(st.alvo,100)});else if(/^Codigo/.test(id)){const c=st.cod??(id==='CodigoDigitar'?'298':'298731');nav.muda({cod:k==='<'?c.slice(0,-1):(c+k).slice(0,6)})}}
 host.addEventListener('click',ev=>{const c=ev.composedPath(),id=ids.at(-1);for(const e of c){if(e===host)break;if(e._b||e.dataset?.toca){const a=rota(id,e._b||{t:e.textContent});if(a!=null){ev.stopPropagation();return faz(a,e)}if(e._b)return host.dispatchEvent(new CustomEvent('eletro-mudo',{bubbles:true,detail:{id,...e._b}}))}
   if(e.style&&veu(e)&&ids.length>1)return nav.fecha()}})
 host.addEventListener('keydown',ev=>{const e=ev.composedPath()[0];if(ev.key==='Escape'&&ids.length>1){ev.preventDefault();ev.stopPropagation();nav.fecha()}if((ev.key==='Enter'||ev.key===' ')&&e.matches?.('[role=button]:not(button)')){ev.preventDefault();e.click()}})
 nav.pronto=o.inicio?nav.abre(o.inicio):Promise.resolve();return nav}
Eletro.pinta=pinta;Eletro.cadeia=cadeia
customElements.define('eletro-tela',Quadro)
})(globalThis)
