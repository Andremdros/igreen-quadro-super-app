let following=true,route=[],index=0,running=false,speed=1,elapsed=0,last=0,custom=false,pathName='',ended=false,historyIds=[],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const routes=[{},{'Guia rápido':['1.1a'],'Interesse em luz':['1.2a'],'Interesse em seguro':['1.2b'],'Club':['1.2c']},
{'Sem a conta em mãos':['2.4a','2.4b'],'Conta em aberto':['2.7b'],'Empresa':['2.7d'],'Com testemunha':['2.9a'],'Titular diferente':['2.7c'],'Conta antiga':['2.7a'],'Sem permissão':['2.5a','2.4a','2.4b'],'Consumo ilegível':['2.6b'],'Cartão automático':['2.10a'],'Não aprovado':['2.14b'],'Retomada':['2.4d','2.4e','2.4'],'Senha errada':['2.12a','2.12'],'Documento devolvido':['2.14a',...groups[2].slice(7,14)]},
{'Comparar associação':['3.2a'],'Carro não encontrado':['3.3a','3.3'],'Carro não aceito':['3.3b'],'Zero km':['3.3c'],'Basic':['3.5a'],'Parcial':['3.5b'],'Pacote completo':['3.8a'],'Extras individuais':['3.8b'],'Cartão':['3.9a'],'Boleto':['3.9b'],'Pagamento recusado':['3.11a','3.9','3.10','3.11'],'Sem vistoria':['3.12b'],'Proposta recusada':['3.12a'],'Desistência':['3.12c','3.12d'],'Pix':['3.11c'],'Refazer fotos':['3.14a','3.14'],'Retomar cotação':['3.3d','3.3'],'Sinistro':['3.17a']},T30.caminhos]
function build(p,key){
 if(p===4)return T30.caminhos[key||T30.nomes[0]].slice()
 let a=groups[p].slice(),b=routes[p][key]
 if(!b)return a
 let first=a.indexOf(nodes[b[0]].base),end=nodes[b.at(-1)],last=a.indexOf(end.next)
 let path=a.slice(0,first+1).concat(b,last>first?a.slice(last):[])
 for(let [name,after,k] of [['Com testemunha','2.13','2.13a'],['Zero km','3.16','3.16a'],['Boleto','3.11','3.11b']])if(key===name)path.splice(path.indexOf(after)+1,0,k)
 return path
}
const panel=$('aside'),question=$('#question')
function closePlay(){login.para();play=running=false;panel.hidden=question.hidden=$('#follow').hidden=true;document.body.classList.remove('play','paused');$('#dot')?.setAttribute('hidden','');$('.lit')?.classList.remove('lit')}
let doLogin=null
function start(key='',id,chain=false){
 if(id?!nodes[id].p:!prod)return id?login.ir(id):login.abre('primeiro')
 doLogin=null
 if(prod===4&&!key)key=(id&&T30.nomes.find(k=>T30.caminhos[k].includes(id)&&T30.caminhos[k].at(-1)!==id))||T30.nomes[0]
 mode=0;play=following=running=true;custom=ended=false;pathName=key;index=elapsed=0
 route=build(prod,key)
 if(chain&&prod===1)route.push(...groups[2])
 if(id){if(route.includes(id))index=route.indexOf(id);else{route=[id,...tail(id)];custom=true}}
 if(!id){Object.assign(store,{pending:false,noCar:false,plan:0,owner:'Leandro Alves',extra0:0,extra1:0,extra2:0,autoPay:0,light:0,luz:0,seg:0,vist:0,request:'Guincho'});save()}
 $('#follow').hidden=true;panel.hidden=false;document.body.classList.add('play');draw();enter()
}
function tail(id){if(nodes[id].p===4)return [];let n=nodes[id],a=groups[n.p],j=a.indexOf(n.alt?n.next:id);return j>=0?a.slice(j+(n.alt?0:1)):n.alt&&nodes[n.next]?[n.next,...(nodes[n.next].alt?[]:groups[nodes[n.next].p].slice(groups[nodes[n.next].p].indexOf(n.next)+1))]:[]}
function effects(id,from){
 if(from==='2.14d')store.pending=false; if(id==='3.3c'){store.zero=true;store.noCar=false};if(id==='2.11')store.luz=0;if(id==='3.10')store.seg=0;if(id==='3.15')store.vist=0; if(id==='2.7c')store.owner='Maria'
 if(id==='2.7d')store.owner='Representante legal'
 if(id==='2.10a')store.light=2
 if(id==='3.5a'||id==='3.5b')store.plan=id==='3.5a'?1:2
 if(id==='3.8a')Object.assign(store,{plan:0,extra0:1,extra1:1,extra2:1})
 if(id==='3.9a'||id==='3.9b')store.autoPay=id==='3.9a'?2:1
 if(id==='3.19')store.request=from==='3.17a'?['Batida','Roubo ou furto','Enchente'][store.claim||0]:['Guincho','Chaveiro','Pane seca'][store.help||0]
 save()
}
function updateNode(id){let el=$('[data-id="'+id+'"] .phone');if(el&&nodes[id].p!==4){el.outerHTML=phone(nodes[id]);compact()}}
function enter(){
 let id=route[index],n=nodes[id],veio=$('.live .t3')?.dataset.screen,altura=$('.live .t3 .content')?.scrollTop
 effects(id,route[index-1]);if(prod!==n.p){prod=n.p;draw()}
 elapsed=0;last=performance.now();question.hidden=true;$('#dot').hidden=true;$('.lit')?.classList.remove('lit')
 ended=index===route.length-1;if(ended)running=false
 updateNode(id);focusNode(id)
 const z=Math.min(.78,Math.max(.32,(innerHeight-495)/844))
 panel.innerHTML='<button style="float:right" data-c="close">✕</button><div class="muted">'+products[prod]+'</div><h3><b>'+prod+'</b> '+titles[prod]+'</h3><div class="live" style="height:'+844*z+'px;width:'+390*z+'px">'+phone(n,true)+'</div><div class="bar"><strong>'+id+' · '+n.title+'</strong><small>Tela '+(index+1)+' de '+route.length+'</small></div><div class="progress"><div style="width:'+100*(index+1)/route.length+'%"></div></div><div class="controls"><button title="Recomeçar" data-c="restart">↻</button><button title="Anterior" data-c="prev">‹</button><button class="green" data-c="toggle"></button><button title="Próxima" data-c="next">›</button><button data-c="minus">−</button><span id="speed">'+speed+'×</span><button data-c="plus">+</button></div><label>Caminho<select id="path">'+[...(prod===4?[]:['']),...Object.keys(routes[prod]),...(custom?['O caminho que você escolheu']:[])].map(k=>'<option '+(k===(custom?'O caminho que você escolheu':pathName)?'selected':'')+' value="'+k+'">'+(k||'Caminho principal')+'</option>').join('')+'</select></label><div class="muted">Nesta tela a pessoa também pode</div>'+options(n)+(n.p===4?T30.nota(n):'')
 $('.live .phone').style.transform='scale('+z+')';panel.scrollTop=0
 $('#path').onchange=e=>start(e.target.value)
 if(n.p===4)entrou30(id,veio,altura)
 refresh()
}
const systemStates=new Set('2.2a 2.2b 2.5a 2.6a 2.6b 2.6c 2.6d 2.7a 2.7b 2.7c 2.7d 2.7e 2.7f 2.7g 2.7h 2.8a 2.9a 2.12a 2.13a 2.14a 2.14b 2.14c 2.14d 2.14e 3.2b 3.3a 3.3b 3.4a 3.11a 3.11b 3.11c 3.12a 3.12b 3.13a 3.14a 3.15a 3.15b 3.16a'.split(' '))
function options(n){if(n.p===4)return T30.opcoes(n,route[index+1]);let items=exits(n).map((k,i)=>'<button data-to="'+k+'" class="exit '+(k===route[index+1]?'suggest ':'')+(nodes[k].error?'bad':'')+'">'+(i?nodes[k].title:n.cta)+'</button>');let sys=items.filter((_,i)=>systemStates.has(exits(n)[i]));return items.filter((_,i)=>!systemStates.has(exits(n)[i])).join('')+'<button class="exit" data-to="save">Agora não</button>'+(sys.length?'<div class="muted" style="margin-top:12px">O que pode acontecer</div>'+sys.join(''):'')}
function refresh(){let b=$('[data-c=toggle]');if(!b)return;b.textContent=ended?'↻':running?'Ⅱ':'▶';b.title=ended?'Repetir':running?'Pausar':'Tocar';document.body.classList.toggle('paused',!running&&!ended)}
function toggle(){if(login.ativo)return login.alterna();if(ended){index=0;running=true;enter();return}running=!running;last=performance.now();refresh()}
function move(d){if(login.ativo)return login.anda(d);if(d<0&&doLogin===index){doLogin=null;return login.deVolta()};if(index+d<0||index+d>=route.length)return;index+=d;enter()}
function choose(k){
 if(!nodes[k]?.p&&nodes[k])return login.ir(k)
 if(login.ativo){login.para();prod=nodes[k].p;return start('',k)}
 let n=nodes[selected]
 if(k==='back'){if(index)return move(-1);k=prod===4?T30.voltas[selected]||'4.1':prod===1?'1.2':prod+'.1'}
 if(k==='save'){store.resume=selected;save();k=prod===1?'1.2':prod+'.1'}
 if(k===route[index+1])return move(1)
 if(!nodes[k])return
 custom=true;route=route.slice(0,index+1).concat(k,tail(k));index++;enter()
}
function valid(){
 let field=$('.live [data-key=value]')
 if(field&&!/^\d{1,7}([,.]\d{1,2})?$/.test(field.value)||field&&!(Number(field.value.replace(',','.'))>0))return field.value?'2.2b':'2.2a'
 if(selected==='2.14'&&store.pending)return '2.14d'
 if(selected==='3.3'&&store.noCar)return '3.3a'
}
function frame(t){
 requestAnimationFrame(frame);if(!play||!running||ended)return
 elapsed+=Math.max(0,Math.min(100,t-last))*speed*(slow?.4:1);last=t
 const n=nodes[selected],next=route[index+1],dec=n.q&&n.children.length,wait=dec?3900:0,travel=1200,hold=n.p===4?2900:1900
 const path=document.getElementById('p'+selected+'_'+next),dot=$('#dot'),diamond=$('[data-d="'+selected+'"]')
 if(elapsed>hold&&elapsed<hold+wait){
 if(dec&&question.hidden){question.hidden=false;diamond?.classList.add('lit');question.innerHTML='<h3>'+n.q+'</h3><p>Escolha uma opção. Sem escolher, segue na marcada.</p>'+options(n)}
 if(dec){question.style.left=Math.max(10,Math.min(innerWidth-770,x+(n.x+682)*zoom-150))+'px';question.style.top=Math.max(85,Math.min(innerHeight-question.offsetHeight-96,y+(n.y+563)*zoom))+'px';question.style.setProperty('--fill',100*(elapsed-hold)/wait+'%')}
 }else{question.hidden=true;diamond?.classList.remove('lit')}
 if(path&&!reduced&&elapsed>=hold+wait){
 let a=Math.min(1,(elapsed-hold-wait)/travel),pt=path.getPointAtLength(a*path.getTotalLength())
 dot.hidden=false;dot.style.left=pt.x+'px';dot.style.top=pt.y+'px'
 if(following&&Math.abs(n.y-nodes[next].y)>800){y=innerHeight/2-pt.y*zoom;apply()}
 }
 if(elapsed>1000&&['2.11','3.10','3.15'].includes(selected)){
 const c=$('.live input[type=checkbox]');if(c&&!c.checked){c.checked=true;store[c.dataset.key]=1;updateNode(selected)}
 }
 if(elapsed>=hold+wait+(reduced?0:travel)){let err=valid();if(err){running=false;choose(err)}else{auto30=true;move(1);auto30=false}}
}
requestAnimationFrame(frame)
document.oninput=e=>{
 if(login.ativo)return
 if(e.target.closest('.live .t3')){running=false;return refresh()}
 let k=e.target.dataset.key;if(!k)return
 running=false;refresh()
 const v=e.target.value
 if(k==='question')return
 store[k]=e.target.type==='checkbox'?+e.target.checked:e.target.type==='radio'?Number(v):k==='value'?v.replace(/[^0-9.,]/g,''):safe(v)
 if(k==='lookup'){
 const i=[/byd|dolphin|rma2e41/i,/pulse|sqx4f82/i,/mobi/i].findIndex(re=>re.test(v))
 store.noCar=i<0
 if(i>=0)store.car=i
 $('.live .match').innerHTML=i<0?'<span class="err">Confira a placa ou selecione um modelo abaixo.</span>':carResult()
 }
 save()
 if(k==='value'&&$('.live .calc'))$('.live .calc').innerHTML=valid()?'Informe um valor válido.':bill()
 if($('.live .cost'))$('.live .cost').innerHTML=price()
 updateNode(selected)
}
// Telas de 30/12: rolagem, avisos e cópia dentro do celular vivo.
let rolar30=0,auto30=false
function aviso30(titulo,texto){$('.live .lg-aviso')?.remove();LoginQuadro.aviso($('.live'),titulo,texto)}
function entrou30(id,veio,altura){
 clearTimeout(rolar30);T30.rola($('.live'));const c=$('.live .t3 .content'),troca=veio+id
 if(troca==='4.14.1a'||troca==='4.1a4.1'){$('.live .t3').classList.add(id==='4.1a'?'troca-dir':'troca-esq');c.scrollTop=altura}
 if(id==='4.4a'&&['4.1','4.2','4.2a','4.4','4.9'].includes(route[index-1]))aviso30('Pagamento confirmado','A escolha do pagamento ainda não foi desenhada.')
 // tocando sozinho, a tela rola até o botão que leva à próxima; na última, até o fim
 const prox=route[index+1];if(!running&&!(auto30&&!prox))return
 rolar30=setTimeout(()=>{if(selected!==id||!play||login.ativo||prox&&!running||ended&&prox||!c.isConnected||c.scrollTop>5)return
  const b=prox&&!$('.live nav [data-to="'+prox+'"]')&&[...c.querySelectorAll('[data-to]')].find(b=>b.dataset.to===prox),z=c.getBoundingClientRect().height/c.offsetHeight
  const y=prox?(b?(b.getBoundingClientRect().bottom-c.getBoundingClientRect().top)/z-c.offsetHeight+150:0):c.scrollHeight
  if(y>0)c.scrollTo({top:y,behavior:reduced?'auto':'smooth'})},1100/speed)
}
function toque30(b,d){
 if('nd'in d||'copia'in d||b.matches('input')){running=false;refresh()}
 if('copia'in d){
  navigator.clipboard?.writeText(d.copia).catch(()=>{});if(b.matches('.bt')){b.textContent='Código copiado';b.classList.add('feito');setTimeout(()=>{b.textContent='Copiar código';b.classList.remove('feito')},2200)}
  aviso30('Código copiado','É um código de exemplo.');return true
 }
 if('nd'in d){aviso30('Esta tela ainda não foi desenhada',d.nd==='pagar'?'Veja a conta já paga em “O que pode acontecer”.':'');return true}
 if(d.obs){const t=d.obs;choose(d.to);running=false;refresh();aviso30('Conta vencida',t);return true}
}
// Login: o mesmo módulo da Versão A. Aqui só o que é próprio deste quadro.
const login=LoginQuadro.painel({
 titulo:'iGreen · Versão B',painel:()=>panel,escala:()=>Math.min(.78,Math.max(.32,(innerHeight-520)/844)),
 entra(){if(prod||mode){prod=0;mode=0;draw()}play=following=true;running=false;ended=false;doLogin=null;$('#follow').hidden=true;panel.hidden=false;document.body.classList.add('play');document.body.classList.remove('paused')},
 foco:id=>{if(prod||mode){prod=0;mode=0;draw()}focusNode(id)},segue(){following=true;$('#follow').hidden=true},
 fecha:()=>closePlay(),vel:()=>speed*(slow?.4:1),velocidade:()=>speed,mudaVel:f=>{speed=Math.min(16,Math.max(.5,speed*f))},
 acende:id=>$('[data-lg-d="'+id+'"]')?.classList.add('lit'),apaga:()=>$('.lit')?.classList.remove('lit'),
 pergunta(s){question.hidden=!s;if(!s)return $('.lit')?.classList.remove('lit');question.innerHTML=s;question.style.left=Math.max(10,innerWidth-770)+'px';question.style.top='90px'},
 enche:p=>question.style.setProperty('--fill',p+'%'),
 ponto(p){const d=$('#dot');if(!d)return;d.hidden=!p;if(p){d.style.left=p.x+'px';d.style.top=p.y+'px'}},
 casa({primeira,titulo,texto},tocando){const id=primeira?'1.1':'1.2';prod=1;start('',id,true);doLogin=index;if(!tocando){running=false;refresh()}LoginQuadro.aviso($('.live'),titulo,texto)}
})
document.onclick=e=>{
 if(login.clique(e))return
 const b=e.target.closest('button,[data-id],[data-jump],[data-start]');if(!b)return
 if(block&&b.closest('main')){block=false;return}
 let d=b.dataset
 if(d.lgRun){$('#results').innerHTML='';$('#find').value='';mode=0;prod=0;draw();return login.abre(d.lgRun)}
 if(d.lgIr){return play?login.ir(d.lgIr):jump(d.lgIr)}
 if('lgCasa'in d){closePlay();return jump(selected==='0.5'?'1.1':'1.2')}
 if(d.tab!=null){closePlay();mode=+d.tab;draw();home();return}
 if('start'in d||b.id==='run')return start('',null,b.classList.contains('pos'))
 if(d.t30)return start(T30.nomes[d.t30])
 if(d.replay){updateNode(d.replay);if(play&&selected===d.replay)enter();return}
 if(d.jump){$('#results').innerHTML='';$('#find').value='';jump(d.jump);return}
 if(b.closest('.live')){
 if(b.closest('.t3')&&toque30(b,d))return
 if(d.to===nodes[selected].next&&!b.closest('.modal-layer')){
 const c=$('.live .content input[type=checkbox]:not([role=switch])')
 if(c&&!c.checked&&!['2.12','2.12a','3.11','3.11a'].includes(selected)){running=false;refresh();$('.live .err').textContent='Leia os termos e marque a caixa para continuar.';c.scrollIntoView({block:'center'});return}
 }
 if('car'in d){let field=$('.live [data-key=lookup]');field.value=['RMA2E41','SQX4F82','Mobi'][d.car];field.dispatchEvent(new Event('input',{bubbles:true}));return}
 if('dismiss'in d){$('.live .modal-layer').innerHTML='';return}
 if(d.a==='seg'||d.a==='luz'){
 const dest=d.a==='seg'?'3.2':'2.2'
 if(d.a==='luz'&&selected==='3.1'){
 running=false;refresh();$('.live .painel').innerHTML=h('Quanto você pode economizar?')+txt('Sem CPF e sem conta Pay.')+calcField('')+action('Simular sem compromisso','2.2',true)
 all('.live [data-a]').forEach(el=>el.setAttribute('aria-selected',el.dataset.a==='luz'));return
 }
 return choose(dest)
}
 if(d.s==='club')return choose('1.2c')
 if(d.old==='p-sim')return choose('2.2')
 if(d.old==='p-serv')return choose('1.3')
 if(d.old==='rever')return choose('1.1a')
 if('help'in d||d.fora?.includes('Sol'))return choose('1.3c')
 if(d.pop||'pay'in d||d.a||d.s||d.fora){
 running=false;refresh()
 let label=d.pop||('pay'in d?'Conta Pay opcional':d.fora||'Próximo produto')
 let desc='pay'in d?'Pix, pagamentos, recebimentos e cartão usam a conta Pay. Conhecer os outros serviços não exige a abertura de conta.':d.pop?.includes('termo')||d.pop?.includes('condições')?'Texto integral a confirmar. O aceite é apenas ilustrativo. Nenhum contrato será assinado.':d.pop==='resposta simulada'?'Resposta local de exemplo. Consulte as dúvidas frequentes. Nada foi enviado.':d.pop?'Use somente os dados de exemplo desta simulação.':'Esta função não faz parte dos dois cadastros em demonstração.'
 $('.live .modal-layer').innerHTML=drawer(heading(label,desc)+(d.pop==='instalação'?field('unit','Instalação',store.unit||'7034 5521'):d.pop==='documento'?action('Refazer foto','2.8'):d.pop==='contato'?radio('contact',['WhatsApp final 4321','WhatsApp final 9012']):'')+'<button data-dismiss class="action">Concluir</button>');return
 }
}
if(d.to){if(selected==='2.7b')store.pending='defer'in d
 if(d.to==='save'||d.to==='back'||d.to==='1.3c')running=false;let err=d.to===nodes[selected].next?valid():null;if(err)running=false
 return choose(err||d.to)}
 if(d.c){
 if(d.c==='close')return closePlay()
 if(d.c==='toggle')return toggle()
 if(d.c==='restart'){if(doLogin!=null){doLogin=null;return login.recomeca()}following=true;$('#follow').hidden=true;index=0;running=true;return enter()}
 if(d.c==='prev'||d.c==='next')return move(d.c==='prev'?-1:1)
 speed=Math.min(16,Math.max(.5,speed*(d.c==='plus'?2:.5)));$('#speed').textContent=speed+'×';return
 }
 let id=b.closest('[data-id]')?.dataset.id
 if(id){if(play)choose(id);else if(mode===2)jump(id);else if(id===selected&&b.closest('.active'))start('',id);else focusNode(id)}
}
$('#follow').onclick=()=>{following=true;$('#follow').hidden=true;focusNode(selected)}
const abreQuadro=()=>{draw();home();onhashchange()},noLogin=/^(#[04]\..*)?$/.test(location.hash)
if(noLogin)abreQuadro() // o login não depende das telas de "Antes e depois"
Promise.all(Object.entries(codes).map(async([k,v])=>(await (await fetch(v+'.json')).json()).forEach((a,i)=>originals[k+i]=a))).then(()=>{if(!noLogin)abreQuadro();else if(mode===3)draw()})
