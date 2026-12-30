// Login no quadro: uma única fonte para as Versões A e B.
// desenha() monta as fileiras do fluxo; painel() controla o celular vivo (um só iframe, criado ao executar).
window.LoginQuadro=(()=>{
const pasta=document.currentScript.src.replace(/[^/]*$/,''),CEN=window.LOGIN_CENARIOS,porId=Object.fromEntries(CEN.map(c=>[c.id,c]))
const nos={}
for(const l of `0.1|Entrar ou criar conta
0.1b|Já tem conta neste celular|outro
0.1c|Saiu da conta|outro
0.2|Qual é o seu CPF?
0.2a|CPF inválido|erro
0.2b|Mais de um e-mail no CPF|outro
0.2c|Cadastrar outro e-mail|outro
0.2d|Senha|outro
0.2e|Senha incorreta|erro
0.2f|Acesso pausado|bloqueio
0.3|Para onde enviamos o código
0.4|Código de 6 dígitos
0.5|Crie sua senha
0.6|Quer recarregar seu carro?|login original
0.6a|O que a 1ª recarga libera|login original
0.6b|Seus dados para recarregar|login original
0.6c|E-mail e celular já usados|login original
0.6d|Seu carro pela placa|outro
0.6e|Carro encontrado|outro
0.6f|Eletroposto pede a localização|login original
0.6g|Mapa sem localização|login original
0.6h|Recarga pede as notificações|login original
0.6i|Bônus de recarga abre sozinho|outro
0.6j|Lembrete dos bônus|outro
0.6k|Bônus em análise|outro
0.6l|Bônus conquistado|sucesso
0.6m|Lembrete com R$ 50 de 100|outro
0.7|Abertura com a digital
0.7a|Digital não reconhecida|erro
0.7b|Senha depois de 5 erros|bloqueio
0.7c|Senha no lugar da digital|outro
0.7d|Abertura só com a marca|outro
0.7e|Senha com opção de ligar a digital|outro
0.7f|Senha para religar a digital|outro
0.7g|Senha sem biometria no celular|outro
0.7h|Abertura com o Face ID|outro
0.7i|Rosto não reconhecido|erro
0.7j|Senha no lugar do Face ID|outro
0.7k|Senha com opção de ligar o Face ID|outro
0.7l|Permitir o Face ID|outro
0.8|Google: escolher a conta
0.8a|Google: permitir o login|outro
0.8b|Falta só o seu CPF|outro
0.8c|Já tem conta: vincular com a senha|outro
0.8d|O Google oferece a conta|outro
0.8e|Adicionar uma conta Google|outro
0.8f|Não deu para entrar|erro
0.8g|Sua conta entra com o Google|outro
0.9|Apple: nome e e-mail
0.9a|CPF no iPhone: Apple e Google|outro
0.9b|Face ID confirma|outro
0.9c|O iPhone oferece a Conta Apple|outro
0.9d|Apple explica o recurso|outro
0.9e|iPhone sem Conta Apple|bloqueio
0.9f|Conta da Apple num Android|outro
0.10|Como podemos te ajudar?
0.10a|Bloquear os pagamentos|outro
0.10b|Pagamentos bloqueados|bloqueio
0.10c|Confirmar a identidade|outro
0.11|Criar conta: qual é o seu CPF?
0.11a|Simular a economia sem cadastro|outro
0.12|Você ainda não tem cadastro|fora do caminho
0.13|Seus dados
0.13a|E-mail e celular já usados|erro
0.14|Crie sua senha
0.15|O que você quer resolver primeiro?`.split('\n')){
 const [id,title,type]=l.split('|'),base=id.replace(/[a-z]$/,''),alt=id!==base
 nos[id]={id,title,base,alt,original:type==='login original'||type==='fora do caminho',p:0,type:type||'padrão',error:/erro|bloqueio|vazio/.test(type||''),children:[]}
 if(alt)nos[base].children.push(id)
}
const ids=Object.keys(nos),bases=ids.filter(id=>!nos[id].alt)
const decisao={'0.1':{t:'Tem conta neste celular?',ops:[['Não','0.1'],['Sim','0.7']]},'0.2':{t:'Já é cliente?',ops:[['Sim','0.3'],['Não','0.13']]},'0.7':{t:'Digital reconhecida?',ops:[['Sim','casa'],['Não','0.7a']]},'0.11':{t:'CPF já tem cadastro?',ops:[['Sim','0.3'],['Não','0.13']]},'0.15':{t:'O que a pessoa escolheu?',ops:[['Conta de luz','casa'],['Celular','4.17a'],['Seguro','3.2'],['Carregar o carro','0.6d']]}}
// para onde cada tela leva: vem dos próprios cenários
const saidas=Object.fromEntries(ids.map(id=>[id,[]])),liga=(a,b)=>{if(a!==b&&!saidas[a].includes(b))saidas[a].push(b)}
liga('0.2','0.3');liga('0.2','0.13');liga('0.7','casa')
for(const c of CEN)c.rota.forEach((r,i)=>{const n=c.rota[i+1];if((c.original||c.fora)&&!(nos[r.no].original&&(c.fora||nos[n?.no]?.original)))return;if(n)liga(r.no,n.no);else if(c.casa)liga(r.no,'casa')})
liga('0.11','0.3');liga('0.15','0.6d');liga('0.15','casa');liga('0.2','0.2d');liga('0.3','0.10c');liga('0.2d','0.3')
const fileiras=[
 ['Primeira vez no app','0.1 0.2 0.3 0.4 0.5'],
 ['Ainda não tem cadastro: a mesma conta para tudo','0.13 0.14 0.15','0.2'],
 ['Tocou em Criar conta','0.11','0.1'],
 ['Conhecer antes: ver quanto economiza','0.11a','0.1'],
 ['E-mail ou celular já usados','0.13a','0.13'],
 ['Escolheu carregar o carro','0.6d 0.6e','0.15'],
 ['Bônus de recarga','0.6i 0.6j 0.6k 0.6l 0.6m','0.6e'],
 ['Já tem conta neste celular','0.7 0.7a 0.7b 0.7c 0.7d 0.7e 0.7f 0.7g'],
 ['Já tem conta neste iPhone','0.7h 0.7i 0.7j 0.7k 0.7l'],
 ['Trocou de celular, saiu da conta ou errou o CPF','0.2a 0.2b 0.2c 0.2d 0.2e 0.2f','0.2'],
 ['Entrar com o Google (Android)','0.8 0.8a 0.8b 0.8c 0.8d 0.8e 0.8f 0.8g','0.2'],
 ['Entrar com a Apple (iPhone)','0.9a 0.9 0.9b 0.9c 0.9d 0.9e 0.9f','0.2'],
 ['Ajuda','0.10 0.10a 0.10b 0.10c','0.2'],
 ['Fechou o pedido da digital ou do rosto','0.1b','0.7'],
 ['Saiu da conta','0.1c','0.1']
].map(([t,l,de],i)=>({t,l:l.split(' '),de,n:i+1}))
const REGRA='<b>Regra a confirmar com a iGreen:</b> no login original, os outros serviços só são liberados depois da primeira recarga.'
fileiras[1].nota=REGRA
const selo='<i class="lg-prop">login original</i>'
// "Estados": as telas do login original, fora do caminho, ficam na própria fileira
const estados=bases.flatMap(b=>b==='0.6'?[{t:'0.6 · Carregar o carro e bônus',l:nos[b].children.filter(k=>!nos[k].original)},{t:'Login original, só de Eletroposto: fora do caminho',l:ids.filter(k=>nos[k].original&&k!=='0.12'),nota:REGRA}]:[{t:b+' · '+nos[b].title,l:[b,...nos[b].children]}])
const cores=['#91a69b','#82b99c','#ee927f'],LX=640
const caixa=(x,y,cl,s,at='')=>`<div class="pos ${cl}" style="left:${x}px;top:${y}px" ${at}>${s}</div>`
const destino=k=>k==='casa'?'<button class="lg-btn" data-lg-casa>➜ Home desta versão</button>':`<button class="lg-btn ${nos[k].error?'ruim':''}" data-lg-ir="${k}">→ ${k} · ${nos[k].title}</button>`
let trilhos={},pos={},centros={},folhas=0
// modo: 0 fluxos, 1 estados, 2 mapa. atributo: como a versão reconhece uma tela (data-id na B)
function desenha({x0=0,y0=0,modo=0,no=(id)=>`data-lg="${id}"`,classe=''}={}){
 trilhos={};pos={};centros={};const lg='lgp'+(++folhas)+'-'
 const mapa=modo===2,alt=mapa?150:844,meio=alt/2;let html='',fios='',y=y0,w=0
 const linhas=modo===1?estados:fileiras
 const fio=(a,b,d,cor=0)=>{trilhos[a+'_'+b]=d;fios+=`<path d="${d}" stroke="${cores[cor]}" stroke-width="3" fill="none" ${cor?'stroke-dasharray="13 9"':''} marker-end="url(#${lg}${cor})"/>`}
 linhas.forEach((f,i)=>{
  f.y=y;const topo=y+(mapa?118:215);let x=x0+LX
  f.l.forEach((id,j)=>{const n=pos[id]={x,y:topo,h:alt};x+=390+(modo===1?110:id==='0.7'?760:/^0\.(2|11)$/.test(id)?540:200);w=Math.max(w,n.x+(decisao[id]?900:760)-x0)})
  html+=caixa(x0+LX,y,'','<h2>'+(modo===1?'':'<b>'+f.n+'.</b> ')+f.t+'</h2>','data-lg-fileira');if(f.nota)html+=caixa(x0+LX+1230,y-10,'lg-nota',f.nota)
  const maior=mapa?0:Math.max(...f.l.map(id=>saidas[id].length));f.fim=topo+alt+(mapa?0:28+maior*56);y=f.fim+(mapa?(decisao[f.l.at(-1)]&&f.l[0]!=='0.7'?230:130):190)
 })
 const losango=(x,cy,id)=>(centros[id]=[x+88,cy],0)||caixa(x,cy-88,'lg-losango',`<span>${decisao[id].t}</span>`,`data-lg-d="${id}"`),rot=(x,y,s,c='')=>caixa(x,y,'lg-rotulo '+c,s)
 for(const f of linhas)f.l.forEach((id,j)=>{
  const n=nos[id],p=pos[id],cy=p.y+meio,prox=f.l[j+1]
  html+=caixa(p.x,p.y,'lgn '+classe,mapa?`<button class="lg-mapa ${n.error?'ruim':''}" data-lg-ir="${id}"><b>${id}</b> · ${n.title}<small>${n.type}</small></button>`:`<div class="lg-nome"><b>${id}</b> · ${n.title}${id==='0.12'?'<i class="lg-prop">fora do caminho</i>':n.original?selo:''}</div><div class="lgt" data-lgt="${id}"></div><div class="lg-saidas">${saidas[id].map(k=>k==='casa'&&(id==='0.15'||id==='0.6e')?destino(k).replace('data-lg-casa',`data-lg-casa="${id==='0.15'?'4.2':'4.8'}"`):destino(k)).join('')}</div>`,no(id))
  if(modo===1){html+=rot(p.x,p.y-98,n.type,n.error?'ruim':'');return}
  if(id==='0.2'||id==='0.7'){html+=losango(p.x+390+85,cy,id);fio(id,'d',`M${p.x+390} ${cy} H${p.x+390+42}`)}
  if(id==='0.2'){fio(id,prox,`M${p.x+390} ${cy} H${p.x+432} M${p.x+390+300} ${cy} H${pos[prox].x-9}`);html+=rot(p.x+390+345,cy-46,'Sim')}
  else if(id==='0.7'){fio(id,'casa',`M${p.x+390} ${cy} H${p.x+432} M${p.x+690} ${cy} H${p.x+735}`);html+=caixa(p.x+746,cy-34,'lg-pilula','Sim ➜ Home','data-lg-casa');const q=pos[prox];fio(id,prox,`M${p.x+563} ${cy+125} V${cy+(mapa?145:240)} H${q.x-60} V${cy+(mapa?45:120)} H${q.x-9}`,2);html+=rot(p.x+590,cy+(mapa?112:180),'Não','ruim')}
  else if(id==='0.11'||id==='0.15'){const um=id==='0.11',outros=um?[]:[['4.17a','Celular','Plano de celular'],['3.2','Seguro','Comparar seguro']],alvo=um?'0.3':'0.6d',cx=p.x+390+173,yq=cy+(mapa?190:270)
   html+=losango(p.x+390+85,cy,id)+(um?rot(p.x+390+345,cy-46,'Não'):'')+rot(cx+22,cy+(mapa?120:170),um?'Sim':'Carregar o carro')+caixa(cx-130,yq,'lg-pilula','➜ '+alvo+' · '+nos[alvo].title,`data-lg-ir="${alvo}"`)
   fio(id,'d',`M${p.x+390} ${cy} H${p.x+390+42}`);fio(id,alvo,`M${p.x+390} ${cy} H${p.x+432} M${cx} ${cy+125} V${yq-9}`,1)
   if(um){fio(id,'0.13',`M${p.x+390} ${cy} H${p.x+432} M${p.x+690} ${cy} H${p.x+795}`);html+=caixa(p.x+806,cy-34,'lg-pilula','➜ 0.13 · '+nos['0.13'].title,'data-lg-ir="0.13"')}else{fio(id,'casa',`M${p.x+390} ${cy} H${p.x+432} M${p.x+690} ${cy} H${p.x+795}`);html+=caixa(p.x+806,cy-34,'lg-pilula','Conta de luz ➜ Home com o simulador no alto','data-lg-casa="4.2"');outros.forEach(([k,r,t],i)=>{html+=caixa(p.x+806,cy+(mapa?34:60)+i*(mapa?74:94),'lg-pilula',r+' ➜ '+k+' · '+t,`data-jump="${k}"`)})}}
  else if(prox&&saidas[id].includes(prox))fio(id,prox,`M${p.x+390} ${cy} H${pos[prox].x-9}`,nos[prox].error?2:nos[prox].alt?1:0)
  if(!prox&&id!=='0.15'&&saidas[id].includes('casa')){fio(id,'casa',`M${p.x+390} ${cy} H${p.x+440}`);html+=caixa(p.x+450,cy-34,'lg-pilula',id==='0.6e'?'➜ Home de recarga':'➜ Home',id==='0.6e'?'data-lg-casa="4.8"':'data-lg-casa')}
 })
 if(modo!==1){
  // início e as decisões que trocam de fileira
  const a=pos['0.1'],cy=a.y+meio,q=pos['0.7'],n=pos['0.13'],d2=pos['0.2'].x+563,m=x0+30,yq=q.y+meio,corredor=linhas[1].y-(mapa?38:70)
  html+=caixa(x0+LX-600,cy-34,'lg-pilula','Início • Abrir app')+losango(x0+LX-290,cy,'0.1')+rot(x0+LX-66,cy-46,'Não')
  fios+=`<path d="M${x0+LX-360} ${cy} H${x0+LX-336}" stroke="${cores[0]}" stroke-width="3" marker-end="url(#lgp0)"/>`
  fio('d','0.1',`M${x0+LX-77} ${cy} H${a.x-9}`)
  fio('0.1','0.7',`M${x0+LX-202} ${cy+125} V${cy+(mapa?145:210)} H${m} V${yq} H${q.x-9}`,1);html+=rot(x0+LX-180,cy+(mapa?112:155),'Sim')
  fio('0.2','0.13',`M${d2} ${cy+125} V${corredor} H${n.x-60} V${n.y+meio} H${n.x-9}`,1);html+=rot(d2+22,cy+(mapa?112:155),'Não')
  const s1=pos['0.13'],s3=pos['0.15'],ys=s1.y-(mapa?22:112);fio('0.13','0.15',`M${s1.x+360} ${s1.y-(mapa?0:14)} V${ys} H${s3.x+30} V${s3.y-(mapa?9:58)}`,1);html+=rot(pos['0.14'].x+20,ys-20,'Google ou Apple: sem senha')
  linhas.forEach((f,i)=>{if(f.de&&i>1){const p=pos[f.l[0]],c=p.y+meio;html+=caixa(x0+LX-420,c-34,'lg-pilula','Vem de '+f.de,`data-lg-ir="${f.de}"`);fio(f.de,f.l[0],`M${x0+LX-170} ${c} H${p.x-9}`,nos[f.l[0]].error?2:1)}})
 }
 if(mapa){
  html+=caixa(x0+56,y,'','<h2>Os caminhos do login</h2>');y+=90
  let g='',l=[];const joga=()=>{if(l.length){html+=caixa(x0+56,y,'lg-cens',`<b>${g}</b>`+l.map(c=>`<button class="lg-btn" data-lg-run="${c.id}">▶ ${c.t}</button>`).join(''));y+=100}l=[]}
  CEN.filter(c=>!c.oculto).forEach(c=>{if(c.g!==g){joga();g=c.g}l.push(c)});joga()
 }
 html=`<svg class="pos lg-fios" width="1" height="1"><defs>${cores.map((c,i)=>`<marker id="${lg}${i}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="${c}"/></marker>`).join('')}</defs>${fios}</svg>`+html
 return {html,w,fim:y,pos,trilhos,centros}
}
// o caminho da luz entre duas telas do login, no quadro que desenhou q
const linha=(a,b,q)=>{if(!q)return null;const d=q.trilhos[a+'_'+b],A=q.pos[a],B=q.pos[b];if(d||!A||!B)return d||null;const y1=A.y+A.h/2,y2=B.y+B.h/2;return y1===y2&&B.x>A.x?`M${A.x+390} ${y1} H${B.x-9}`:`M${A.x+390} ${y1} h60 V${y2-A.h/2-150} H${B.x-60} V${y2} H${B.x-9}`}
// ---------- retratos: HTML do próprio motor, só quando a tela chega perto da janela ----------
let telas,folha,fontes=false
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})
const materiais=()=>telas||=Promise.all([script(pasta+'telas.js'),Promise.all(['login.css','porta.css'].map(f=>fetch(pasta+f).then(r=>r.text()))).then(l=>l.join('\n'))]).then(([,css])=>{
 folha=new CSSStyleSheet();folha.replaceSync(css.replace(/url\((['"]?)img\//g,`url($1${pasta}img/`)+`
:host{all:initial;display:block}.solta{position:relative;width:390px!important;height:844px!important;overflow:hidden;border-radius:44px;font-family:Manrope,system-ui,sans-serif;color:var(--tinta);cursor:pointer}
.solta *{animation:none!important;pointer-events:none!important;caret-color:transparent}.solta .rola{overflow:hidden}.solta:has(.porta),.solta:has(.porta) .raiz{background:#0b2617}`)
 if(!fontes){fontes=true;const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Roboto:wght@400;500&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24,400,0..1,0&display=block';document.head.append(l)}
 return window.LOGIN_TELAS})
const pinta=el=>{if(el.shadowRoot)return;const s=el.attachShadow({mode:'open'});materiais().then(t=>{
 s.adoptedStyleSheets=[folha];s.innerHTML=t[el.dataset.lgt].replace(/(["'(;])img\//g,`$1${pasta}img/`).replace(/&quot;img\//g,'&quot;'+pasta+'img/')
 s.querySelectorAll('[data-rola]').forEach(n=>{n.scrollTop=+n.dataset.rola})
 el.classList.add('pronta')
})}
const olho=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){olho.unobserve(e.target);pinta(e.target)}}),{rootMargin:'300px'})
const hidrata=raiz=>raiz.querySelectorAll('.lgt').forEach(e=>olho.observe(e))

// ---------- painel com o celular vivo ----------
const espera={'0.1':2600,'0.1b':2200,'0.1c':2200,'0.7':3400,'0.7d':200,'0.7h':200,'0.9b':200,'0.6f':2300,'0.6h':2300,'0.6i':2600,'0.6l':2600,'0.8d':2400,'0.9c':2400}
const pausa='Ⅱ',toca='▶'
const cenarioDe=id=>CEN.find(c=>!c.oculto&&c.rota.some(r=>r.no===id))||CEN.find(c=>c.rota.some(r=>r.no===id))
// h: o que muda de uma versão para a outra (veja no fim de play.js e de v29/board.js)
function painel(h){
 let ativo=false,L=null,cen,rota=[],i=0,no='',livre=false,rodando=false,fim=false,t=0,fase='',visto='',vezes=0,desde=0,visor='',vez=0,ultimo=null,q$=null,partiu=0,manual=false,chegando=0
 const el=()=>h.painel(),$=s=>el().querySelector(s),nomeado=()=>livre||cen.oculto
 const monta=()=>{
  const g=[];CEN.filter(c=>!c.oculto).forEach(c=>{const u=g.at(-1);u&&u.g===c.g?u.l.push(c):g.push({g:c.g,l:[c]})})
  let n=0;const z=h.escala()
  el().innerHTML=`<button style="float:right" title="Fechar" data-l="fecha">✕</button><div class="muted">${h.titulo}</div><h3><b>0.</b> Login</h3>
<div class="lg-vivo" style="width:${390*z}px;height:${844*z}px"><div class="lg-carrega">Abrindo o login…</div><iframe title="Celular do login" src="${pasta}index.html" style="transform:scale(${z})"></iframe></div>
<div class="bar"><strong data-n></strong><small data-c1></small></div><div class="progress"><div></div></div>
<div class="controls"><button title="Recomeçar" data-l="recomeca">↻</button><button title="Anterior" data-l="volta">‹</button><button class="green" data-l="toca"></button><button title="Próxima" data-l="avanca">›</button><button title="Mais devagar" data-l="menos">−</button><span data-v></span><button title="Mais rápido" data-l="mais">+</button></div>
<label>Caminho<select data-l-cam>${g.map(x=>`<optgroup label="${x.g}">${x.l.map(c=>`<option value="${c.id}">${++n}. ${c.t}</option>`).join('')}</optgroup>`).join('')}<option value="" hidden>O caminho que você escolheu</option></select></label><p class="muted" data-r></p><div data-o></div>`
  const f=$('iframe'),meu=++vez;L=null
  f.onload=async()=>{const w=f.contentWindow;await w.LOGIN.pronto;if(meu!==vez||!ativo)return
   L=w.LOGIN;L.liga({entrar:chegou,tocar:()=>{manual=true;if(rodando){rodando=false;botoes()}h.pergunta(null)},fechar:()=>h.fecha(),deCasa:()=>!!h.deCasa?.()});L.ritmo(h.vel());$('.lg-carrega').remove();salta(i)}
 }
 const botoes=()=>{const b=$('[data-l=toca]');if(!b)return;b.textContent=fim?'↻':rodando?pausa:toca;b.title=fim?'Repetir':rodando?'Pausar':'Tocar';$('[data-v]').textContent=h.velocidade()+'×'}
 const opcoes=()=>{
  if(!L)return
  const s=L.simular(),b=L.toques(),nova=no+JSON.stringify([s.map(x=>x.t),b.map(x=>x.t),!!rota[i+1]]);if(nova===visor)return;visor=nova
  const home=/^0\.6[fghijm]$/.test(no),casa=home?'<button class="exit" data-l="casa">Ir para a Home desta versão</button>':''
  $('[data-o]').innerHTML=(b.length||casa?`<div class="muted">Nesta tela a pessoa também pode</div>${b.map((x,k)=>`<button class="exit" data-l-b="${k}"></button>`).join('')}${casa}`:'')+(s.length?`<div class="muted" style="margin-top:12px">O que pode acontecer</div>${s.map((x,k)=>`<button class="exit ${x.destaque?'suggest':''} ${/errad|inválid|não reconhecida|já usados|nascimento/.test(x.t)?'bad danger29':''}" data-l-s="${k}">${x.t}</button>`).join('')}`:'')
  el().querySelectorAll('[data-l-b]').forEach((n,k)=>{n.textContent=b[k].t})
 }
 const mostra=()=>{
  $('[data-n]').textContent=no+' · '+nos[no].title;$('[data-c1]').textContent=`Tela ${i+1} de ${rota.length}`;$('.progress div').style.width=100*(i+1)/rota.length+'%'
  $('[data-l-cam]').value=nomeado()?'':cen.id;$('[data-r]').textContent=nomeado()&&!cen.original&&!cen.fora?'':cen.r;$('.lg-vivo').classList.toggle('ios',!!cen.ios)
  visor='';opcoes();h.opcoes($('[data-o]'));botoes();h.foco(no);h.pergunta(null);t=0;fase='';desde=performance.now()
 }
 // vai direto a uma tela, como clicar na lista de telas do original
 const salta=async j=>{
  i=Math.max(0,Math.min(rota.length-1,j));const r=rota[i];cen=porId[r.c]||cen;no=visto=r.no;vezes=0;fim=false;manual=false
  if(L){L.trava(false);L.ritmo(h.vel());L.ir(cen.id,r.k);L.trava(!rodando)}
  mostra();partiu=chegando=performance.now()
 }
 const rotaDe=c=>c.rota.map(r=>({...r,c:c.id}))
 const abre=(id,k=0,{tocar=true,no:alvo}={})=>{
  const novo=!ativo;cen=porId[id];rota=rotaDe(cen);livre=false;rodando=tocar;ativo=true
  if(alvo)k=Math.max(0,rota.findIndex(r=>r.no===alvo))
  h.entra();if(novo||!$('iframe')){i=k;no=rota[k].no;monta();mostra()}else salta(k)
 }
 const chegou=x=>{ultimo={id:cen.id,i,rota,livre};const m=x||{};para();h.casa(m,rodando&&!manual)}
 // a tela do celular mudou de verdade: acha onde isso está no caminho
 const mudou=n=>{
  let j=rota.findIndex((r,k)=>k>i&&r.no===n)
  if(j<0)for(let k=i-1;k>=0&&j<0;k--)if(rota[k].no===n)j=k
  if(j<0){
   const ios=!!cen.ios,acha=(c,par)=>c.rota.findIndex((r,k)=>r.no===n&&(!par||k&&c.rota[k-1].no===no))
   const lista=[[c=>!!c.ios===ios,true],[c=>!!c.ios===ios,false],[()=>true,false]];let c,k=-1,mesmo
   for(const [quais,par] of lista){c=CEN.find(c=>quais(c)&&(k=acha(c,par))>=0);if(c){mesmo=!!c.ios===ios;break}}
   if(mesmo&&k>0&&c.rota[k-1].no===no){cen=c;rota=rotaDe(c);livre=false;j=k}
   else{rota=[...rota.slice(0,i+1),...rotaDe(c).slice(k)];j=i+1;livre=true;cen=c}
   L.caminho(c.id)
  }
  i=j;no=n;fim=false;mostra()
 }
 const pergunta=()=>{const d=decisao[no];if(!d||livre)return null;const pr=rota[i+1]?.no
  if(no==='0.1')return cen.ios?null:{...d,certa:0}
  if(no==='0.11')return pr==='0.13'?{...d,certa:1}:pr==='0.3'?{...d,certa:0}:null
  if(no==='0.15')return {...d,certa:pr==='0.6d'?3:0}
  if(no==='0.2')return pr==='0.3'||pr==='0.2b'||pr==='0.2d'?{...d,certa:0}:pr==='0.13'?{...d,certa:1}:null
  return cen.id==='bio-desativada'||pr==='0.1b'?null:{...d,certa:pr==='0.7a'?1:0}}
 const responde=k=>{const q=q$;if(!q)return;h.pergunta(null);manual=false
  if(k===q.certa){t=1e6;if(!rodando){rodando=true;botoes()}return}
  const alvo=q.ops[k][1];rodando=true
  if(no==='0.1')return abre('bio-ok')
  if(no==='0.11'&&alvo==='0.3'){cen=porId.primeiro;const r=rotaDe(cen);rota=[...rota.slice(0,i+1),...r.slice(r.findIndex(x=>x.no==='0.3'))];livre=true;L.caminho(cen.id);mostra();t=1e6;return}
  if(nos[alvo]===undefined&&alvo!=='casa'){t=0;manual=true;L.trava(false);L.agir(no,alvo);return} // celular e seguro: o toque abre o começo do serviço
  const c=porId[no==='0.11'?'criar-conta':no==='0.15'?(alvo==='casa'?'nao-cliente':'quer-carro'):no==='0.7'?(alvo==='casa'?'bio-ok':'bio-bloqueada'):alvo==='0.13'?'nao-cliente':'primeiro'],m=no
  livre=false;cen=c;rota=rotaDe(c);i=rota.findIndex(r=>r.no===m);if(alvo==='0.13')rota=rota.filter(r=>r.no!=='0.2a')
  L.caminho(c.id);mostra();t=1e6}
 const quadro=agora=>{requestAnimationFrame(quadro);const dt=Math.max(0,Math.min(100,agora-antes));antes=agora
  if(!ativo||!L)return
  if(agora-sonda>40){sonda=agora;const n=L.tela(),v=h.vel()
   if(n===visto)vezes+=40*v;else{visto=n;vezes=0}
   if(chegando){if(n===no||agora-chegando>4500)chegando=0} // a tela pedida ainda está abrindo
   else if(n&&n!==no&&vezes>=(fase==='vai'&&!manual&&n!==rota[i+1]?.no?4000:160))mudou(n) // de passagem não conta
   opcoes()}
  L.trava(!rodando&&!manual&&!fim&&!chegando);L.ritmo(h.vel())
  if(!rodando||fim||chegando)return
  t+=dt*h.vel()
  const hold=espera[no]||1900,q=pergunta(),wq=q?3900:0,pr=rota[i+1]?.no
  if(q&&t>(no==='0.1'?700:hold)&&t<(no==='0.1'?700:hold)+wq){if(!q$){q$=q;h.acende(no);if(no!=='0.1')h.losango(no);h.pergunta(`<h3>${q.t}</h3><p>Escolha uma opção. Sem escolher, segue na marcada.</p>`+q.ops.map((o,k)=>`<button class="${k===q.certa?'suggest':''}" data-l-q="${k}">${o[0]}</button>`).join(''))}h.enche(100*(t-(no==='0.1'?700:hold))/wq)}
  const sai=no==='0.1'?Math.max(hold,700+wq):hold+wq
  if(t<sai)return
  if(q$){q$=null;h.pergunta(null);h.apaga()}
  if(fase!=='vai'){
   if(!pr&&!cen.casa){fim=true;rodando=false;botoes();return}
   fase='vai';partiu=agora;const de=i,c=cen.id;h.linhaPara(no,pr||'casa')
   Promise.resolve(L.agir(no,pr||'casa')).then(ok=>{if(ok===false&&ativo&&i===de&&cen.id===c&&fase==='vai'){if(pr)setTimeout(()=>ativo&&rodando&&i===de&&salta(de+1),900/h.vel());else L.casa()}})
  }
  // se o toque não levou a lugar nenhum, segue pelo atalho da lista do original
  if(agora-partiu>5000+6000/h.vel()){if(pr)salta(i+1);else L.casa()}
 }
 let antes=performance.now(),sonda=0;requestAnimationFrame(quadro)
 const para=()=>{if(!ativo)return;ativo=false;L=null;vez++;q$=null;h.pergunta(null);h.apaga();el().innerHTML=''}
 const alterna=()=>{if(fim){rodando=true;return salta(0)}rodando=!rodando;manual=false;if(rodando&&fase==='vai')partiu=performance.now();if(!rodando){q$=null;h.pergunta(null);h.apaga()}botoes()}
 const anda=d=>{if(d<0&&!i)return;if(d>0&&i===rota.length-1){if(cen.casa&&L){manual=false;L.casa()}return}salta(i+d)}
 const clique=e=>{ // cliques do painel e da pergunta; devolve true se já resolveu
  if(!ativo)return false
  const b=e.target.closest('[data-l],[data-l-b],[data-l-s],[data-l-q]');if(!b)return el().contains(e.target)
  const d=b.dataset
  if(d.lQ)responde(+d.lQ)
  else if(d.lB||d.lS){if(!L)return true;h.eco(b);h.congela(false);rodando=false;manual=true;L.trava(false);botoes();h.pergunta(null);if(d.lB){const a=L.toques()[+d.lB];a&&a.b.click()}else L.simular()[+d.lS]?.f()}
  else if(d.l==='fecha')h.fecha()
  else if(d.l==='toca')alterna()
  else if(d.l==='recomeca'){rodando=true;h.segue();salta(0)}
  else if(d.l==='volta')anda(-1)
  else if(d.l==='avanca')anda(1)
  else if(d.l==='casa'){manual=false;L&&L.casa()}
  else if(d.l==='mais'||d.l==='menos'){h.mudaVel(d.l==='mais'?2:.5);botoes()}
  return true
 }
 document.addEventListener('change',e=>{if(ativo&&e.target.matches('[data-l-cam]')&&el().contains(e.target)){e.stopImmediatePropagation();e.target.blur();h.segue();abre(e.target.value,0,{tocar:rodando||fim})}},true)
 return {pausa:()=>{rodando=false;botoes()},get ativo(){return ativo},get tela(){return no},get tocando(){return rodando},get fim(){return fim},get cenario(){return cen?.id},get original(){return !!cen?.original},abre,para,alterna,anda,clique,
  ir:id=>{const k=ativo?rota.findIndex(r=>r.no===id):-1;if(k>=0)return salta(k);const c=cenarioDe(id);abre(c.id,0,{no:id,tocar:ativo?rodando:true})},
  deVolta:()=>{const u=ultimo;abre(u.id,0,{tocar:false});rota=u.rota;livre=u.livre;i=u.i;cen=porId[rota[i].c];no=rota[i].no;mostra()},
  recomeca:()=>abre(ultimo?.livre?'primeiro':ultimo?.id||'primeiro')}
}
const aviso=(onde,titulo,texto='')=>{if(!onde||!titulo)return;const a=document.createElement('div');a.className='lg-aviso';a.setAttribute('role','status');a.innerHTML=`<b>${titulo}</b>${texto?`<span>${texto}</span>`:''}`;const topo=onde.querySelector('.content .greet');if(topo){a.classList.add('dentro');topo.append(a)}else onde.append(a);setTimeout(()=>a.remove(),4600)}
const busca=q=>CEN.filter(c=>!c.oculto&&q(c.t)).map(c=>`<button data-lg-run="${c.id}">▶ Login: ${c.t}</button>`).join('')
return {nos,ids,bases,saidas,linha,desenha,hidrata,painel,aviso,busca,cenarios:CEN}
})()
