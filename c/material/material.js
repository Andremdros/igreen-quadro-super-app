// Telas que já existiam no material do dono (recarga e plano de celular), dentro da Versão C.
// <tela-material k="posto"> desenha a tela de telas.js num shadow DOM, para os estilos não se misturarem.
// O que cada botão faz está em LIGA. Quem não tem tela responde com um aviso curto. Só age dentro do celular do painel.
(()=>{
const pasta='material/img/',norm=t=>(t||'').replace(/\u2011/g,'-').replace(/[\u00a0\s]+/g,' ').trim(),em=t=>'msg '+t
const logo=em('Em breve por aqui')
// destino: 'tipo' de tela (veja casas-dados.js), '=k' troca no mesmo lugar, '<' volta, 'casa' vai ao início, 'msg …' avisa, função decide
const ajuda=[[/^@(Ajuda|Central de ajuda)/,'1.3c']],voltar=[[/^@Voltar$/,'<']]
const valores=[30,40,50],pay={tpagpix:0,tpagbol:1,tpagcartao:2}
const LIGA={
 posto:[...voltar,...ajuda,[/^@Trocar veículo/,'veiculos'],[/^Adicionar$/,'addsaldo'],[/^(@Ver todos os serviços|Ver todos)$/,'=lista>mapa'],[/^Mapa$/,'mapa'],[/^QR Code$/,'=qr>carregador'],[/^Recargas$/,'recargas'],[/^Saldo$|^Saldo e pagamentos/,'faturas'],[/^Veículos$/,'veiculos'],[/^Carregar aqui$/,'carregador'],[/^@Traçar rota/,'rota'],[/^Como recarregar/,'comorec'],[/^Reportar um problema/,'1.3c'],[/^Estação Paulista/,'mapaposto']],
 carregador:[[/^@Fechar$/,'posto'],[/^Continuar com o C-01$/,'confira'],[/^Prefiro ler o QR/,'=qr'],[/^@Ver detalhes/,'mapaposto'],[/^C-01/,em('O C-01 já está escolhido')],[/^C-02/,em('O C-02 está em uso agora')],[/^C-03/,em('O C-03 é mais lento. O C-01 já está escolhido')],[/^C-04/,em('O C-04 não encaixa no seu carro')]],
 qr:[[/^@Fechar$/,'<'],[/^@Ligar lanterna/,em('Lanterna ligada')],[/^Escolher o carregador na lista/,'=carregador']],
 confira:[...voltar,[/^@Fechar$/,'posto'],[/^Editar$/,'=valor'],[/^Trocar$/,(b,i)=>i?em('Só o saldo da carteira paga a recarga por aqui'):'carregador'],[/^@Ver detalhes/,'mapaposto'],[/^Continuar$/,()=>saldo()<(ctx().val||50)?['addsaldo','Adicione saldo para carregar']:'confirma']],
 valor:[[/^@(Fechar|Voltar)$/,'=confira'],[/^@Mudar como carregar/,em('Por enquanto, só em reais')],...valores.map(v=>[new RegExp('^R\\$ '+v+'$'),()=>{ctx().val=v;return '=valor'}]),[/^Usar R\$/,'=confira'],[/^(Continuar|Editar|Trocar)$/,'=confira']],
 confirma:[...voltar,[/^@Fechar$/,'posto'],[/^@Ver detalhes/,'mapaposto'],[/^Alterar$/,'confira'],[/^Trocar$/,(b,i)=>['carregador','veiculos',em('Só o saldo da carteira paga a recarga por aqui')][i]||'carregador'],[/^Iniciar recarga$/,'conectar']],
 conectar:[[/^@Fechar$|^Cancelar sem custo$/,()=>['posto','Recarga cancelada. Nada foi cobrado']],[/^@Ajuda|^O conector/,'comorec']],
 carregando:[[/^@Minimizar$/,()=>['casa','Sua recarga continua. Avisamos quando terminar']],[/^@Mais opções|^Alterar$/,em('Para mudar o valor, encerre e comece outra recarga')],[/^@Avisar quando terminar/,em('Avisamos quando terminar')],[/^Detalhes da recarga/,em('Estação Paulista, carregador C-01, 60 kW')],[/^Encerrar recarga$/,'encerrar']],
 encerrar:[[/^@Fechar$|^Continuar carregando$/,'carregando'],[/^Encerrar agora$/,'concluida']],
 concluida:[[/^@Fechar$|^Concluir$/,'casa'],[/^Recibo$/,()=>'comp rec'],[/^Detalhamento/,em('O que sobrou já voltou para o seu saldo')]],
 mapa:[...voltar,[/^@Ver em lista$/,'=lista'],[/^@Buscar/,logo],[/^@Centralizar/,em('Você está no centro do mapa')],[/^@Favoritar/,em('Salvo nos favoritos')],[/^(Filtros|Recentes|Favoritos)/,logo],[/^Disponível agora$/,em('Já mostramos os livres primeiro')],[/^Ver posto e carregadores$/,'mapaposto'],[/^@Traçar rota/,'rota']],
 lista:[...voltar,[/^@Ver no mapa$/,'=mapa'],[/^@Buscar/,logo],[/^@Favoritar/,em('Salvo nos favoritos')],[/^@Remover dos favoritos/,em('Tirado dos favoritos')],[/^Próximos$/,em('A lista já está por distância')],[/^(2 ?)?Filtros|^(Recentes|Favoritos)$/,logo],[/^(Disponível agora|CCS2|Até 5 km)$/,em('Esse filtro já está ligado')],[/^Estação Paulista/,'mapaposto'],[/^Estação/,em('Esta estação aparece aqui em breve')]],
 mapaposto:[...voltar,[/^@Compartilhar/,em('Endereço copiado')],[/^@Remover dos favoritos/,em('Tirado dos favoritos')],[/^@Traçar rota/,'rota'],[/^@Trocar carro/,'veiculos'],[/^@Simular quanto/,'confira'],[/^Carregadores$/,em('Os carregadores estão logo abaixo')],[/^Sobre o local$/,em('Aberto 24 horas, com cafeteria')],[/^C-01/,em('O C-01 já está escolhido')],[/^C-02/,em('Avisamos quando o C-02 liberar')],[/^C-03/,em('O C-03 é mais lento. O C-01 já está escolhido')],[/^C-04/,em('O C-04 não encaixa no seu carro')],[/^Carregar no C-01$/,'confira']],
 rota:[...voltar,[/^@Inverter/,em('A rota começa de onde você está')],[/^@Centralizar/,em('Você está no centro do mapa')],[/^@Avisar se/,em('Avisamos se o posto lotar')],[/^Iniciar navegação$/,em('Abre o mapa do seu celular')],[/^Google Maps$/,em('Abre o Google Maps')],[/^Waze$/,em('Abre o Waze')]],
 veiculos:[...voltar,[/^@Opções do BYD/,em('Este é o seu carro principal')],[/^Cadastrar novo veículo$/,'0.6d'],[/^BYD Dolphin Mini/,em('Este é o seu carro principal')]],
 addsaldo:[...voltar,[/^@Diminuir/,()=>{ctx().dep=Math.max(10,(ctx().dep||100)-10);return '=addsaldo'}],[/^@Aumentar/,()=>{ctx().dep=Math.min(1000,(ctx().dep||100)+10);return '=addsaldo'}],...[50,100,200].map(v=>[new RegExp('^R\\$ '+v+'$'),()=>{ctx().dep=v;return '=addsaldo'}]),[/^Gerar código Pix$/,'=addpix']],
 addpix:[[/^@Fechar$/,'posto'],[/^Copiar$/,em('Código Pix copiado')],[/^Alterar valor$/,'=addsaldo']],
 comorec:[...voltar,[/^O que é a reserva/,'fala O que é a reserva e quando ela volta?|O valor fica separado enquanto o carro carrega. O que sobrar volta para o saldo na hora.'],[/^Posso parar/,'fala Posso parar antes do fim?|Sim. Toque em Encerrar recarga. Você paga só a energia recebida até ali.'],[/^E se o conector/,'fala E se o conector não encaixar?|Não force. Seu carro usa o plugue CCS2. Procure um carregador com esse plugue.'],[/^Falar com a gente$/,'1.3c']],
 tapres:[...voltar,...ajuda,[/^Ver os planos$/,'tplano']],
 tplano:[...voltar,...ajuda,[/^Escolher este plano$|^iGreen Total/,'=tplanook'],[/^Continuar$/,em('Escolha um plano para continuar')],[/^Planos tradicionais/,em('Os planos tradicionais chegam aqui em breve')]],
 tplanook:[...voltar,...ajuda,[/^Continuar$/,'tdados'],[/^iGreen Total/,em('O iGreen Total já está escolhido')],[/^Planos tradicionais/,em('Os planos tradicionais chegam aqui em breve')]],
 tdados:[...voltar,...ajuda,[/^Editar$/,em('Para mudar, abra Perfil')],[/^Está tudo certo$/,'tlinha']],
 tlinha:[...voltar,...ajuda,[/^@?Operadora atual/,'=toper'],[/^Trazer meu número/,em('Você já escolheu trazer seu número')],[/^Número novo/,'=tnovo'],[/^Trocar$/,em('Usamos o número do seu cadastro')],[/^Continuar$/,em('Escolha sua operadora para continuar')]],
 toper:[[/^@Fechar$/,'=tlinha'],[/^@Buscar operadora/,em('Toque na sua operadora na lista')],[/^(Vivo)$/,'=tlinhaok'],[/^(Claro|TIM|Algar Telecom|Brisanet|Outra operadora)$/,b=>{ctx().oper=norm(b.textContent);return '=tlinhaok'}],[/^Continuar$/,'=tlinha']],
 tlinhaok:[...voltar,...ajuda,[/^@?Operadora atual/,'=toper'],[/^Número novo/,'=tnovo'],[/^Trazer meu número/,em('Você já escolheu trazer seu número')],[/^Trocar$/,em('Usamos o número do seu cadastro')],[/^Continuar$/,()=>{ctx().novo=false;return 'tchip'}]],
 tnovo:[...voltar,...ajuda,[/^Trazer meu número/,'=tlinha'],[/^Número novo/,em('Número novo já está escolhido')],[/^DDD/,em('Usamos o DDD do seu endereço')],[/^Continuar$/,()=>{ctx().novo=true;return 'tchip'}]],
 tchip:[...voltar,...ajuda,[/^Receber em casa/,em('Receber em casa já está escolhido')],[/^eSIM/,em('O eSIM chega aqui em breve')],[/^Já tenho o chip/,em('Essa opção chega aqui em breve')],[/^Continuar$/,'tender']],
 tender:[...voltar,...ajuda,[/^Não sei meu CEP$|^Editar$/,em('Para mudar o endereço, abra Perfil')],[/^Continuar$/,'tpag']],
 tpag:[...voltar,...ajuda,[/^Pix ?Você/,'=tpagpix'],[/^Boleto ?Chega/,'=tpagbol'],[/^Adicionar cartão$|^Mastercard/,'=tpagcartao'],[/^Continuar$/,em('Escolha como você quer pagar')],[/^Continuar com/,(b,i,k)=>{store.light=pay[k];return 'tconf'}]],
 tconfpix:[...voltar,[/^Editar$/,(b,i)=>['tplano','tlinha','tchip','tpag'][i]],[/^Contrato do serviço$|^Política de uso$/,em('O documento completo chega aqui em breve')],[/^Li e aceito/,b=>{const c=caixa(b);c.on=!c.on;marca(c);return ''}],[/^(Gerar o|Pagar)/,(b,i,k)=>{if(caixa(b)&&!caixa(b).on){caixa(b).scrollIntoView({block:'center'});return em('Marque que leu e aceita para continuar')}return k==='tconfbol'?'boleto':k==='tconfcartao'?'senha':'pixconta'}]]
}
for(const k of ['tpagpix','tpagbol','tpagcartao'])LIGA[k]=LIGA.tpag
LIGA.tconfbol=LIGA.tconfcartao=LIGA.tconfpix
const ctx=()=>store.ctx||{},saldo=()=>saldoRec(ctx())
// a caixinha do contrato é um desenho no material; aqui ela liga e desliga
const caixa=b=>{const r=b.getRootNode();return [...r.querySelectorAll('[data-caixa]')][0]},marca=c=>{c.style.background=c.on?'#338449':'#fff';c.style.borderColor=c.on?'#338449':'#93a399';c.innerHTML=c.on?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>':'';c.setAttribute('aria-checked',!!c.on)}
// ---------- os números da recarga: R$ 1,89 por kWh, sem taxa nem cashback (a confirmar) ----------
const br=(n,c=1)=>n.toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c}),rs=n=>'R$ '+br(n,2)
function contaRecarga(v=50){const kwh=v/1.89,e=Math.round(v*.372*10)/10,c=Math.round(e*189)/100;return {v,kwh,e,c,r:v-c,m:Math.round(e*1.56)}}
const dados=(st={})=>{const x=contaRecarga(st.val||50),s=saldoRec(st),d=st.dep||100,[ci,cc]=br(x.c,2).split(',')
 return {s:rs(s),v:rs(x.v),vi:x.v,kwh:Math.round(x.kwh),mt:Math.round(x.kwh*1.56),e:br(x.e),m:x.m,c:rs(x.c),ci,cc,r:rs(x.r),f:Math.round((x.kwh-x.e)*1.56),p:20+Math.round(x.e/38*100),pm:Math.round(x.e/38*100),pf:20+Math.round(x.kwh/38*100),di:d,sd:rs(s+d)}}
const BASE=`:host{display:block;position:absolute;inset:0;overflow:hidden;color:#111513;font-family:Manrope,system-ui,sans-serif;letter-spacing:0}*{letter-spacing:inherit}button{font-family:inherit;cursor:pointer}a{cursor:pointer;text-decoration:none}[data-toca]{cursor:pointer}
#rol{position:absolute;inset:0;overflow-y:auto;overflow-x:hidden;scrollbar-width:none}#rol::-webkit-scrollbar{display:none}#corpo{position:relative;min-height:100%}#fixos{position:absolute;inset:0;pointer-events:none}#fixos>*{pointer-events:auto}
.fila-rola{overflow-x:auto!important;scrollbar-width:none}.toque-44::after{content:"";position:absolute;inset:var(--sobra) 0}
button:focus-visible,[data-toca]:focus-visible{outline:3px solid #111513;outline-offset:-3px}:host([parado]) *{animation:none!important}`
const cache={}
class Tela extends HTMLElement{
 connectedCallback(){if(!this.shadowRoot){this.attachShadow({mode:'open'});this.shadowRoot.addEventListener('click',e=>this.toque(e))}this.pinta()}
 pinta(k=this.getAttribute('k')){
  const q=MATERIAL[k],vivo=!!this.closest('.live'),st=vivo?ctx():JSON.parse(this.dataset.st||'{}'),d=dados(st),r=this.shadowRoot,y=r.getElementById('rol')?.scrollTop||0,mesmo=this.k===k;this.k=k
  let h=q.html.replace(/IMG\//g,pasta).replace(/\{\{(\w+)\}\}/g,(_,c)=>d[c]);if(st.oper&&/^tlinhaok|^tconf/.test(k))h=h.replace(/\bVivo\b/g,st.oper==='Outra operadora'?'outra operadora':st.oper);if(st.novo&&k.startsWith('tconf'))h=h.replace(/Trazer (<[^>]*>)*\(11\)[^<]*(<\/[^>]*>)*[^<]*da [^<]*/,'Número novo, DDD 11')
  r.innerHTML='<style>'+BASE+q.css.replace(/IMG\//g,pasta)+'</style><div id="rol"><div id="corpo" style="height:'+q.h+'px">'+h+'</div></div><div id="fixos"></div>'
  const corpo=r.getElementById('corpo'),raiz=corpo.querySelector('div')
  if(raiz&&k==='posto'){raiz.style.height='auto';corpo.style.height='auto'}
  if(q.h>844&&raiz)for(const f of [...raiz.children]){const s=f.getAttribute('style')||'';if(/position:\s*absolute/.test(s)&&/bottom:\s*-?\d/.test(s)&&!/top:\s*-?\d/.test(s))r.getElementById('fixos').append(f)}
  // o que se toca e não é botão no desenho (linhas, opções) ganha foco e papel de botão
  for(const e of r.querySelectorAll('a[href]'))e.removeAttribute('href'),e.setAttribute('role','button'),e.tabIndex=0
  for(const [re] of LIGA[k]||[]){if(re.source.startsWith('^@'))continue;for(const e of r.querySelectorAll('div,span,article,label')){if(e.dataset.toca||e.closest('button,a,[data-toca]')||e.querySelector('button,a,input,[data-toca]')||norm(e.textContent).length>150||!re.test(norm(e.textContent)))continue;e.dataset.toca=1;e.setAttribute('role','button');e.tabIndex=0}}
  if(k==='valor')for(const b of r.querySelectorAll('button')){const v=+norm(b.textContent).replace(/^R\$ /,'');if(valores.includes(v)){const on=v===(st.val||50);b.setAttribute('aria-pressed',on);Object.assign(b.style,{background:on?'#DDEFE3':'#fff',border:on?'1.5px solid #338449':'1px solid #DCE1DE',color:on?'#1F5F35':'#3E4541'})}}
  if(k==='addsaldo')for(const b of r.querySelectorAll('button')){const m=norm(b.textContent).match(/^R\$ (\d+)$/);if(m){const on=+m[1]===(st.dep||100);b.setAttribute('aria-pressed',on);Object.assign(b.style,{background:on?'#DDEFE3':'#fff',border:on?'1.5px solid #338449':'1px solid #DCE1DE',color:on?'#1F5F35':'#3E4541'})}}
  if(k.startsWith('tconf')){const t=[...r.querySelectorAll('*')].filter(e=>/^Li e aceito o/.test(norm(e.textContent))&&norm(e.textContent).length<90).pop();if(t){let c=t.previousElementSibling||t.parentElement.querySelector('span,div');while(t.contains(c)&&c)c=null;const n=document.createElement('span');n.dataset.caixa=1;n.setAttribute('role','checkbox');n.setAttribute('aria-label','Li e aceito o contrato');n.style.cssText='width:24px;height:24px;flex-shrink:0;border:2px solid #93a399;border-radius:7px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#fff';n.on=false;marca(n);c?c.replaceWith(n):t.before(n);const p=n.parentElement;p.dataset.toca=1;p.style.cursor='pointer';p.style.minHeight='44px'}}
  if(k==='lista')for(const e of r.querySelectorAll('#rol *'))if(getComputedStyle(e).textOverflow==='ellipsis')e.style.whiteSpace='normal'
  // fileiras que passam da largura rolam com o dedo; botões baixos respondem em 44 px
  for(const e of r.querySelectorAll('#rol div,#fixos div')){const c=getComputedStyle(e);if(c.display==='flex'&&c.flexDirection==='row'&&e.children.length>2&&e.scrollWidth>e.clientWidth+4&&!/auto|scroll/.test(c.overflowX)&&![...e.children].some(x=>getComputedStyle(x).position==='absolute'))e.classList.add('fila-rola')}
  for(const e of r.querySelectorAll('button,[data-toca]')){const h=e.offsetHeight;if(h&&h<44){if(getComputedStyle(e).position==='static')e.style.position='relative';e.classList.add('toque-44');e.style.setProperty('--sobra',Math.floor((h-44)/2)+'px')}}
  if(mesmo)r.getElementById('rol').scrollTop=y
  this.toggleAttribute('parado',!vivo)
 }
 // sobe do ponto tocado até achar um elemento com regra
 acha(cam){const regras=LIGA[this.k]||[];for(const e of cam){if(!e.getAttribute)break;const l=[e.getAttribute('aria-label')&&'@'+norm(e.getAttribute('aria-label')),norm(e.textContent)].filter(Boolean);for(const t of l){if(t.length>180)continue;const r=regras.find(([re])=>re.test(t));if(r)return [e,r[1]]}}}
 destino(e,para){if(typeof para!=='function')return para;const t=norm(e.textContent),i=[...this.shadowRoot.querySelectorAll('button')].filter(b=>norm(b.textContent)===t&&(this.k!=='confirma'&&this.k!=='confira'||!b.closest('[inert]'))).indexOf(e);return para(e,i,this.k)}
 toque(e){
  if(!this.closest('.live')){return}
  e.stopPropagation();const x=this.acha(e.composedPath());if(!x)return
  window.materialTocou(this,this.destino(...x))
 }
 // o botão desta tela que leva a um destino, para o dedo do player e para os testes
 botao(tipo){for(const e of this.shadowRoot.querySelectorAll('button,[data-toca],a')){const x=this.acha([e]);if(x&&x[1]===tipo)return e}for(const e of this.shadowRoot.querySelectorAll('button')){const t=norm(e.textContent);if(/^(Continuar|Gerar o|Pagar R)/.test(t))return e}return null}
}
customElements.define('tela-material',Tela)
window.materialBase=['posto'];window.contaRecarga=contaRecarga;window.materialLiga=LIGA
window.telaMaterial=(k,st={})=>`<tela-material k="${k}" data-st='${JSON.stringify({val:st.val,dep:st.dep,oper:st.oper,novo:st.novo,s:st.s,nova:st.nova,saldo:st.saldo})}'></tela-material>`
})()
