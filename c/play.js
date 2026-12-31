let following=true,route=[],index=0,running=false,speed=1,elapsed=0,last=0,custom=false,pathName='',ended=false,historyIds=[],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const routes=[{},{'Primeiros passos':Object.assign(['1.2','1.2d','1.2','1.3','1.3a','1.2'],{todo:1}),'Interesse em luz':Object.assign(['4.2','4.2b','1.2a','2.2'],{todo:1}),'Interesse em seguro':Object.assign(['4.2','4.2b','1.2b','3.2'],{todo:1}),'Club':Object.assign(['4.2','4.2b','1.2c','1.3'],{todo:1})},
{'Sem a conta em mãos':['2.4a','2.4b'],'Conta em aberto':['2.7b'],'Empresa':['2.7d'],'Com testemunha':['2.9a'],'Titular diferente':['2.7c'],'Conta antiga':['2.7a'],'Sem permissão':['2.5a','2.4a','2.4b'],'Consumo ilegível':['2.6b'],'Cartão automático':['2.10a'],'Não aprovado':['2.14b'],'Retomada':['2.4d','2.4e','2.4'],'Senha errada':['2.12a','2.12'],'Documento devolvido':['2.14a',...groups[2].slice(7,14)]},
{'Comparar associação':['3.2a'],'Carro não encontrado':['3.3a','3.3'],'Carro não aceito':['3.3b'],'Zero km':['3.3c'],'Basic':['3.5a'],'Parcial':['3.5b'],'Pacote completo':['3.8a'],'Extras individuais':['3.8b'],'Cartão':['3.9a'],'Boleto':['3.9b'],'Pagamento recusado':['3.11a','3.9','3.10','3.11'],'Sem vistoria':['3.12b'],'Proposta recusada':['3.12a'],'Desistência':['3.12c','3.12d'],'Pix':['3.11c'],'Refazer fotos':['3.14a','3.14'],'Retomar cotação':['3.3d','3.3'],'Sinistro':['3.17a']},{...Object.fromEntries(CASAS.slice(1).map(c=>[c.nome,Object.assign(rotaDaCasa(c),{todo:1})])),'Pagamento não concluído':Object.assign(['4.3','4.3a','4.3e','4.3a','4.3g','4.3b','4.3c'],{todo:1}),'Pagar a luz com boleto':Object.assign(['4.4','4.4b','4.4e','4.4c','4.4'],{todo:1}),'Pagar a luz com cartão':Object.assign(['4.4','4.4b','4.4f','4.4c','4.4'],{todo:1}),'Já paguei o Pix':Object.assign(['4.26','4.26a','4.26b','4.26c','4.26'],{todo:1}),'Cartão não aprovado, pagar com Pix':Object.assign(['4.27','4.27a','4.27b','4.27c','4.27e','4.27'],{todo:1}),'Nenhuma fatura em aberto':Object.assign(['4.25','4.25a','4.25d','4.25'],{todo:1}),'Conta da Enel em aberto':Object.assign(['4.3f','2.7b','2.8'],{todo:1})},EletroC.caminhos]
function build(p,key){
 let a=groups[p].slice(),b=routes[p][key]
 if(b?.todo)return [...b]
 if(p===5)return [...EletroC.caminhos[EletroC.principal]]
 if(!b)return p===4?rotaDaCasa(CASAS[0]):a
 let first=a.indexOf(nodes[b[0]].base),end=nodes[b.at(-1)],last=a.indexOf(end.next)
 let path=a.slice(0,first+1).concat(b,last>first?a.slice(last):[])
 for(let [name,after,k] of [['Com testemunha','2.13','2.13a'],['Zero km','3.16','3.16a'],['Boleto','3.11','3.11b']])if(key===name)path.splice(path.indexOf(after)+1,0,k)
 return path
}
const panel=$('aside'),question=$('#question')
function closePlay(){EletroC.sai();login.para();mi.fim();play=running=false;panel.hidden=question.hidden=$('#follow').hidden=true;document.body.classList.remove('play','paused');$('#dot')?.setAttribute('hidden','');$('.lit')?.classList.remove('lit')}
let doLogin=null,doMapa=null
function start(key='',id,chain=false,ctx=null){
 if(id?!nodes[id].p:!prod)return id?login.ir(id):login.abre('primeiro')
 EletroC.sai();doLogin=null;store.ctx=ctx||(prod===5&&!id?EletroC.comeco(key):null);store.aba=''
 mode=0;play=following=running=true;custom=ended=false;pathName=key;index=elapsed=0
 route=build(prod,key)
 if(chain&&prod===1)route.push(...(ctx||{s:[1]}).s.length?rotaDaCasa(casaPorId[ctx?.casa]||CASAS[0]):groups[2])
 if(id){if(route.includes(id))index=route.indexOf(id);else{route=[id,...tail(id)];custom=true}}
 if(!id){Object.assign(store,{pixchave:'',pixvalor:'',resume:'',livre:null,pending:false,noCar:false,plan:0,owner:'Rafael Moura',nome:'',value:'',extra0:0,extra1:0,extra2:0,autoPay:0,light:0,luz:0,seg:0,vist:0,request:'Guincho'});save()}
 $('#follow').hidden=true;panel.hidden=false;document.body.classList.add('play');draw();enter()
}
function tail(id){if(nodes[id].p===5)return EletroC.depois(id);const casa=store.ctx?.casa||(nodes[id].p===4?nodes[id].base:'1.2')
 if(nodes[id].p===4){const c=casaPorId[nodes[id].base],r=rotaDaCasa(c);if(casa===c.id&&r.includes(id))return r.slice(r.indexOf(id)+1);const t=tipoDe[id];if(t==='pagar'){const k=alvo(FORMA[+store.light||1],{...store.ctx||{casa},pagando:'luz'});return [k,...tail(k)]}if(c.soltas.includes(t))return SEGUE[t]==='fim'?[alvo(cobranca(store.ctx?.pagando||(c.no.pago?'luz':'cel')).fim,store.ctx||{casa}),casa]:nodes[segueDe(c,t)]?.p===4&&t==='falhou'?[segueDe(c,t),...tail(segueDe(c,t))]:t==='enel'?['2.7b','2.8']:[casa];const k=c.cadeias.find(k=>k.some(t=>c.no[t]===id));return k?[...k.slice(k.findIndex(t=>c.no[t]===id)+1).map(t=>casaPorId[casa]?.no[t]||c.no[t]),casa]:r.slice(1)}
 if(['1.2c','1.2d','1.2f','1.3','1.3a','1.3b','1.3c','1.3d','2.15','3.19'].includes(id))return [casa]
 if(id==='3.18')return ['3.19',casa]
 let n=nodes[id],a=groups[n.p],j=a.indexOf(n.alt?n.next:id);return j>=0?a.slice(j+(n.alt?0:1)):n.alt&&nodes[n.next]?[n.next,...(nodes[n.next].alt?[]:groups[nodes[n.next].p].slice(groups[nodes[n.next].p].indexOf(n.next)+1))]:[]}
// a situação da pessoa acompanha o caminho: muda quando ela contrata, paga ou troca de cliente
const casaIgual=s=>CASAS.find(c=>!c.p&&c.id!=='4.16'&&c.s.length===s.length&&c.s.every(k=>s.includes(k)))?.id
// um serviço novo entra e os outros ficam
function ganha(x,novo){if(!x.s.includes(novo))x.novos=[...(x.novos||[]),novo];x.s=SERVICOS.filter(k=>k===novo||x.s.includes(k));if(x.p===novo)x.p='';if(x.analise===novo)x.analise='';const y=casaIgual(x.s);if(y&&!x.p)x.casa=y;else{x.casa='4.16';store.livre={s:x.s,p:x.p}}}
function situacao(id,from){
 const n=nodes[id],t=tipoDe[id],raiz=n.p===4&&!n.alt||id==='1.2'||['2.1','3.1'].includes(id)&&!store.ctx,c=casaDe(n)
 if(!store.ctx||raiz&&store.ctx.casa!==c){store.ctx={...estadoBase(c),casa:c};store.aba=''}
 const x=store.ctx
 // Eletroposto: guarda de onde a pessoa veio, para o voltar levar para lá
 if(n.p===5){const o=nodes[from];if(o?.p!==5)x.origem=o?.p?from:x.casa;return}
 if(raiz)delete x.fat
 if(ehFatura(t))entraFatura(t,x,tipoDe[from])
 if(FORMA.includes(t)&&x.fs?.['luz-10']){const {['luz-10']:_,...r}=x.fs;x.fs=r}
 const cobra=k=>{x.pagando=k}
 if(t==='pagar'){cobra('luz');x.fora=x.lista?-1:{boleto:1,senha:2}[tipoDe[from]]??0;x.lista=false;if((+store.light||0)===x.fora)store.light=x.fora?0:1}if(t==='quitar')cobra(x.p||'cel');if(t==='tconf')cobra('cel')
 if(FORMA.includes(t)){if(!x.pagando||x.pagando==='luz'&&x.paga)x.pagando=['4.3','4.17'].includes(n.base)?'cel':'luz'
  const k=x.pagando;if(k==='cel'&&!x.s.includes('cel')&&x.analise!=='cel')x.p='cel' // pediu o chip e ainda não pagou
  if(t!=='senha')x.esp={...x.esp,[k]:t==='boleto'?'Boleto':'Pix'}}
 if(t==='pago'||t==='quitado'){const k=t==='pago'?'luz':x.pagando&&x.pagando!=='luz'?x.pagando:x.p||'cel',de=tipoDe[from]
  if(!(k==='luz'?x.paga:x.analise===k))x.como={...x.como,[k]:de==='senha'?'Cartão':x.esp?.[k]||'Pix'}
  if(x.esp)delete x.esp[k];if(x.avisou)delete x.avisou[k];x.pagando=k
  if(k==='luz')x.paga=true;else{x.analise=k;if(x.p===k)x.p='';if(k==='cel'&&store.resume==='4.17a')store.resume='';Passos.concluiu('pagar')}}
 if(t==='pixchave'&&!['pixvalor','pixconfere'].includes(tipoDe[from])){x.pixfeito=false;store.pixchave='';store.pixvalor=''}
 if(t==='pixok'&&!x.pixfeito){x.pixfeito=true;x.pix=pixDados();x.pay=Math.max(0,Math.round(((saldoPay(x)??NUM.pay)-x.pix.v)*100)/100)}
 // pedido novo em análise e pedido encerrado
 if(id==='2.13'&&!x.analise&&!x.s.includes('luz')){x.analise='luz';x.p=x.p==='luz'?'':x.p}
 if(id==='3.12'&&!x.analise&&!x.s.includes('seg'))x.analise='seg',x.como={...x.como,seg:['Pix','Boleto','Cartão'][store.autoPay||0]}
 if(['3.12a','3.12d'].includes(id)&&x.analise==='seg')x.analise='';if(id==='2.14b'&&x.analise==='luz')x.analise=''
 if(t==='enel'){x.p='luz';x.analise=''}
 if(id==='2.8'&&x.p==='luz'&&!store.pending)x.p='' // o comprovante foi enviado
 if(id==='1.2d'||t==='comeco')x.guia=true
 if(x.guia){const v={'1.3a':'faturas','1.3':'servicos'}[id]||t;if(v)Passos.visitou(v,x);Passos.visitou(id,x)}
 if(['2.14a','2.14d','3.15b'].includes(id))x.corrigir=id;if(['2.15','3.12','3.15','3.16'].includes(id))x.corrigir=''
 if(['3.16','3.17'].includes(id)&&x.el?.seguro)x.el={...x.el,seguro:{...x.el.seguro,etapa:'ativo'}};if(['3.12a','3.12d'].includes(id)&&x.el?.seguro){const {seguro:_,...r}=x.el;x.el=r} // o Eletroposto acompanha o pedido do seguro
 const novo={'2.15':'luz','3.17':'seg'}[id]
 if(novo&&!x.s.includes(novo))ganha(x,novo)
}
function effects(id,from){
 {const f=FORMA.indexOf(tipoDe[route[index+1]]);if(f>=0&&['pagar','quitar'].includes(tipoDe[id])&&route[index]===id)store.light=f} // a folha já abre na forma do caminho escolhido
 situacao(id,from)
 if(from==='2.14d')store.pending=false; if(id==='3.3c'){store.zero=true;store.noCar=false};if(id==='2.11')store.luz=0;if(id==='3.10')store.seg=0;if(id==='3.15')store.vist=0; if(id==='2.7c')store.owner='Maria'
 if(id==='2.7d')store.owner='Representante legal'
 if(id==='2.10a')store.light=2
 if(id==='3.5a'||id==='3.5b')store.plan=id==='3.5a'?1:2
 if(id==='3.8a')Object.assign(store,{plan:0,extra0:1,extra1:1,extra2:1})
 if(id==='3.9a'||id==='3.9b')store.autoPay=id==='3.9a'?2:1
 if(id==='3.19')store.request=from==='3.17a'?['Batida','Roubo ou furto','Enchente'][store.claim||0]:['Guincho','Chaveiro',semBateria()][store.help||0]
 save()
}
function updateNode(id){if(nodes[id].p===5)return;let el=$('[data-id="'+id+'"] .phone');if(el){el.outerHTML=phone(nodes[id]);compact()}}
// a pergunta reage à resposta e sai com calma
function somePergunta(){mi.saiPergunta(question);question.hidden=true}
let noAntes=0,dedoFoi=false,luzFoi=false
function enter(){
 let id=route[index],n=nodes[id]
 const clicou=Micro.agora(),alvo=Micro.mao?.closest?.('.exit'),mesmoEl=n.p===5&&EletroC.vivo,foto=mesmoEl?null:mi.guarda(),dir=index<noAntes?'<':'>';noAntes=index;dedoFoi=luzFoi=false
 if(clicou&&alvo&&panel.contains(alvo))mi.eco(alvo)
 effects(id,route[index-1]);if(prod!==n.p){prod=n.p;draw()}
 elapsed=0;last=performance.now();somePergunta();$('.lit')?.classList.remove('lit')
 ended=index===route.length-1;if(ended)running=false
 updateNode(id);focusNode(id)
 const z=Math.min(.78,Math.max(.32,(innerHeight-495)/844))
 if(n.p!==5)EletroC.sai()
 const html='<button style="float:right" data-c="close">✕</button><div class="muted">'+products[prod]+'</div><h3><b>'+prod+'</b> '+titles[prod]+'</h3><div class="live" style="height:'+844*z+'px;width:'+390*z+'px">'+phone(n,true)+'</div><div class="bar"><strong>'+id+' · '+n.title+'</strong><small>Tela '+(index+1)+' de '+route.length+'</small></div><div class="progress"><div style="width:'+100*(index+1)/route.length+'%"></div></div><div class="controls"><button title="Recomeçar" data-c="restart">↻</button><button title="Anterior" data-c="prev">‹</button><button class="green" data-c="toggle"></button><button title="Próxima" data-c="next">›</button><button data-c="minus">−</button><span id="speed">'+speed+'×</span><button data-c="plus">+</button></div><label>Caminho<select id="path">'+['',...Object.keys(routes[prod]).filter(k=>k!==EletroC.principal),...(custom?['O caminho que você escolheu']:[])].map(k=>'<option '+(k===(custom?'O caminho que você escolheu':pathName)?'selected':'')+' value="'+k+'">'+(k||'Caminho principal')+'</option>').join('')+'</select></label><div class="muted">Nesta tela a pessoa também pode</div>'+options(n)+(prod===4?seletor():'')
 if(mesmoEl)EletroC.mantem(panel,html);else panel.innerHTML=html
 $('.live .phone').style.transform='scale('+z+')';panel.scrollTop=0
 $('#path').onchange=e=>{const parado=!running&&!ended;start(e.target.value);if(parado){running=false;refresh()}}
 refresh()
 Passos.entrou($('.live'))
 if(n.p===5)EletroC.entra(n,dir==='<')
 if(!mesmoEl)mi.troca(foto,{dir,erro:n.error,atraso:clicou&&!Micro.mao?.closest?.('.live')?Math.min(420,mi.T*.35):0});mi.opcoes(panel)
}
// a cobrança do painel segue a conta que está sendo paga agora
const saidasAgora=n=>{let ex=exits(n);const x=store.ctx;if(x&&ehFatura(tipoDe[n.id]))return [...new Set([...(route[index+1]?[route[index+1]]:[]),...(saiDe[tipoDe[n.id]]||[]).filter(k=>Faturas.desvia(telaFatura(k),x)===telaFatura(k)&&!(k==='fconfere'&&Faturas.escolhida(x)?.grupo==='paga')).map(k=>alvo(k,x)),x.casa])].filter(k=>nodes[k]);if(x&&FORMA.includes(tipoDe[n.id])&&x.pagando){const f=alvo(cobranca(x.pagando).fim,x);ex=[f,...ex.filter(k=>!['pago','quitado'].includes(tipoDe[k]))]}return [...new Set(ex)]}
const systemStates=new Set('2.2a 2.2b 2.5a 2.6a 2.6b 2.6c 2.6d 2.7a 2.7b 2.7c 2.7d 2.7e 2.7f 2.7g 2.7h 2.8a 2.9a 2.12a 2.13a 2.14a 2.14b 2.14c 2.14d 2.14e 3.2b 3.3a 3.3b 3.4a 3.11a 3.11b 3.11c 3.12a 3.12b 3.13a 3.14a 3.15a 3.15b 3.16a 4.3e'.split(' '))
const simula=(n,k)=>{const t=tipoDe[n.id],d=tipoDe[k],fa={'fpix>fpago':'Pix pago','fpix>fpixfim':'o código venceu','fcartao>fpago':'cartão aprovado','fcartao>frecusado':'cartão não aprovado','fcartao>fbanco':'o banco pede confirmação','fcompensa>fpago':'o banco confirmou','fconfere>fpago':'pagamento localizado'}[t+'>'+d],pg=d==='pago'||d==='quitado';return fa?'Simular: '+fa:t==='pixconta'&&pg?'Simular: Pix pago':t==='boleto'&&pg?'Simular: boleto pago':t==='abrirpay'?'Simular: conta aprovada':/^3\.11[bc]$/.test(n.id)?'Simular: pagamento confirmado':d==='falhou'?'Simular: pagamento não concluído':''}
function options(n){const ex=saidasAgora(n);let items=ex.map((k,i)=>'<button data-to="'+k+'" class="exit '+(k===route[index+1]?'suggest ':'')+(nodes[k].error?'bad':'')+'">'+(simula(n,k)||(i||n.p>3?nodes[k].title:n.cta))+'</button>');let sys=items.filter((_,i)=>systemStates.has(ex[i]));return items.filter((_,i)=>!systemStates.has(ex[i])).join('')+(n.cta==='Agora não'||n.p>3?'':'<button class="exit" data-to="save">Agora não</button>')+(sys.length?'<div class="muted" style="margin-top:12px">O que pode acontecer</div>'+sys.join(''):'')}
function refresh(){let b=$('[data-c=toggle]');if(!b)return;b.textContent=ended?'↻':running?'Ⅱ':'▶';b.title=ended?'Repetir':running?'Pausar':'Tocar';document.body.classList.toggle('paused',!running&&!ended)} // a pausa para só o avanço; as animações da tela terminam
function toggle(){if(login.ativo)return login.alterna();if(ended){index=0;running=true;enter();return}running=!running;last=performance.now();refresh()}
function move(d){if(login.ativo)return login.anda(d);if(d<0&&doLogin===index){doLogin=null;return login.deVolta()};if(index+d<0||index+d>=route.length)return
 if(d>0&&nodes[route[index]].p===5&&EletroC.toca(route[index+1]))return // o botão da tela leva adiante, com o que ele muda
 index+=d;while(d<0&&index>0&&resolvida(route[index]))index--
 enter()}
// depois de pago, voltar não reabre a cobrança
const resolvida=id=>{const t=tipoDe[id],x=store.ctx||{};if(!t)return false
 if(ehFatura(t))return Faturas.resolvida(telaFatura(t),x)
 if(t==='pagar')return !!x.paga;if(t==='quitar')return !x.p&&!!x.analise
 if(FORMA.includes(t))return x.pagando==='luz'||nodes[id].base==='4.4'||nodes[id].base==='4.1'?!!x.paga:x.p!==x.pagando&&!!x.analise
 if(['tpag','tconf'].includes(t))return x.analise==='cel'
 if(/^pix(chave|valor|confere)$/.test(t))return !!x.pixfeito
 return false}
const FIM=['fpago','pago','quitado','pixok']
function choose(k){
 if(!nodes[k]?.p&&nodes[k]){if(play&&!login.ativo)doMapa=/^(0\.6|0\.10)/.test(k)&&store.ctx?{...store.ctx,volta:selected}:null;const parado=play&&!login.ativo&&!running;EletroC.sai();login.ir(k);if(parado)login.pausa();return}
 if(login.ativo){const parado=!login.tocando;login.para();prod=nodes[k].p;start('',k);if(parado){running=false;refresh()}return}
 let n=nodes[selected]
 if(k==='back'){if(index&&!FIM.includes(tipoDe[selected]))return move(-1);k=store.ctx.casa}
 if(k==='save'){if(prod===2||prod===3){if(ehCasa(selected)||['2.15','3.17','3.18','3.19'].includes(selected))k=store.ctx.casa;else{store.resume=selected;save();k=store.ctx.s.length?store.ctx.casa:prod+'.1'}}else k=store.ctx.casa}
 if(k===route[index+1])return move(1)
 if(n.p===5&&nodes[k]?.p===5&&EletroC.toca(k))return
 if(!nodes[k])return
 custom=true;route=route.slice(0,index+1).concat(k,tail(k));index++;enter()
}
function valid(){
 let field=ehCasa(selected)?null:$('.live [data-key=value]') // na Home o campo pode ficar vazio
 if(field&&!/^\d{1,7}([,.]\d{1,2})?$/.test(field.value)||field&&!(Number(field.value.replace(',','.'))>0))return field.value?'2.2b':'2.2a'
 if(selected==='2.14'&&store.pending)return '2.14d'
 if(selected==='3.3'&&store.noCar)return '3.3a'
}
function frame(t){
 requestAnimationFrame(frame);if(!play||!running||ended)return
 elapsed+=Math.max(0,Math.min(100,t-last))*speed*(slow?.4:1);last=t
 const n=nodes[selected],next=route[index+1],dec=n.q&&n.children.length,wait=dec?3900:0,travel=1200,hold=1900
 const diamond=$('[data-d="'+selected+'"]')
 if(elapsed>hold&&elapsed<hold+wait){
 if(dec&&question.hidden){question.hidden=false;mi.losango([n.x+682,n.y+422]);diamond?.classList.add('lit');question.innerHTML='<h3>'+n.q+'</h3><p>Escolha uma opção. Sem escolher, segue na marcada.</p>'+options(n)}
 if(dec){question.style.left=Math.max(10,Math.min(innerWidth-770,x+(n.x+682)*zoom-150))+'px';question.style.top=Math.max(85,Math.min(innerHeight-question.offsetHeight-96,y+(n.y+563)*zoom))+'px';question.style.setProperty('--fill',100*(elapsed-hold)/wait+'%')}
 }else if(!question.hidden){somePergunta();diamond?.classList.remove('lit')}
 const daAba=DE[tipoDe[next]]||(next==='5.1'?'rec':'');if(daAba&&elapsed>1000&&ehCasa(selected)&&$('.live [data-sv-painel]')&&$('.live [data-sv-painel]').dataset.svPainel!==daAba)abreAba(daAba)
 // o dedo toca no botão, a luz sai, e a tela troca quando a luz está no meio do caminho
 if(!reduced&&!dedoFoi&&elapsed>=hold+wait+60){dedoFoi=true;const l=all('.live [data-to="'+next+'"]').filter(e=>e.offsetWidth&&!e.closest('.mi-velho'));mi.dedo(l.find(e=>e.matches('.action,.passos-nao'))||l[0]||(n.p===5?EletroC.dedo(next):$('.live tela-material')?.botao(tipoDe[next])))}
 if(!reduced&&!luzFoi&&elapsed>=hold+wait+travel-600){luzFoi=true;const err=valid();if(!err||nodes[err]?.p===prod)mi.parte(selected,err||next,{T:1150})}
 if(elapsed>900&&['1.2a','2.2'].includes(selected)&&!temValor()){ // tocando sozinho, alguém precisa digitar o valor
 const i=$('.live [data-key=value]');if(i){i.value=store.value='320,00';save();$('.live .calc').innerHTML=calcMiolo();mi.an(i,{scale:[.98,1]},300);updateNode(selected)}
 }
 if(elapsed>1000&&['2.11','3.10','3.15'].includes(selected)){
 const c=$('.live input[type=checkbox]');if(c&&!c.checked){c.checked=true;mi.an(c,{scale:[.6,1]},300);store[c.dataset.key]=1;updateNode(selected)}
 }
 if(elapsed>=hold+wait+(reduced?0:travel)){let err=valid();if(err){running=false;choose(err)}else move(1)}
}
requestAnimationFrame(frame)
document.oninput=e=>{
 if(login.ativo)return
 if(e.target.dataset.fcartao){running=false;refresh();store.ctx.cartao=+e.target.dataset.fcartao;save();return}
 let k=e.target.dataset.key;if(!k)return
 running=false;refresh()
 const v=e.target.value
 if(k==='question'||k==='senhaapp'){e.target.closest('label')?.classList.remove('invalid');const x=e.target.closest('label')?.querySelector('.err');if(x)x.textContent='';return}
 if(k==='pixchave'||k==='pixvalor'){store[k]=v;const x=e.target.closest('label');x.classList.remove('invalid');x.querySelector('.err').textContent='';save();return}
 if(k==='light'){const b=$('.live [data-forma]');store.light=+v;save();if(b){const i=+v,k2=alvo(FORMA[i],{...store.ctx,pagando:tipoDe[selected]==='quitar'?store.ctx.p||'cel':'luz'});b.textContent=rotuloForma[i];b.dataset.to=k2;route=route.slice(0,index+1).concat(k2,tail(k2))}updateNode(selected);return}
 store[k]=e.target.type==='checkbox'?+e.target.checked:e.target.type==='radio'?Number(v):k==='value'?v.replace(/[^0-9.,]/g,''):safe(v)
 if(k==='lookup'){
 const i=[/byd|dolphin|rma2e41/i,/pulse|sqx4f82/i,/mobi/i].findIndex(re=>re.test(v))
 store.noCar=i<0
 if(i>=0)store.car=i
 $('.live .match').innerHTML=i<0?'<span class="err">Confira a placa ou selecione um modelo abaixo.</span>':carResult()
 }
 save()
 const conta=(s,v,h)=>{const e=$(s);if(!e)return;const era=mi.valorDe($(s+' '+v)?.textContent);e.innerHTML=h;if(era!=null)mi.corre($(s+' '+v),era,760)}
 if(k==='value'){const l=e.target.closest('label'),x=l?.querySelector('.err');l?.classList.remove('invalid');if(x)x.textContent='';const c=$('.live .calc');if(c?.closest('.eco'))c.innerHTML='';else conta('.live .calc','.amount',v&&!temValor()?'<p class="calc-vazio">Informe um valor válido.</p>':calcMiolo(c?.dataset.curto!=null));}
 if(e.target.type!=='text')conta('.live .cost','strong',price());else if($('.live .cost'))$('.live .cost').innerHTML=price()
 updateNode(selected)
}
// Login: o mesmo módulo da Versão A. Aqui só o que é próprio deste quadro.
const login=LoginQuadro.painel({
 titulo:'iGreen · Versão C',painel:()=>panel,escala:()=>Math.min(.78,Math.max(.32,(innerHeight-520)/844)),
 linhaPara:(a,b)=>mi.parte(a,b,{espera:true}),losango:id=>mi.losango(trilhosLogin?.centros[id]),congela:s=>mi.congela(s),eco:b=>mi.eco(b),opcoes:e=>mi.opcoes(e),
 entra(){EletroC.sai();if(prod||mode){prod=0;mode=0;draw()}play=following=true;running=false;ended=false;doLogin=null;$('#follow').hidden=true;panel.hidden=false;document.body.classList.add('play');document.body.classList.remove('paused')},
 foco:id=>{const m=login.original?1:modoDe(id);if(prod||mode!==m){prod=0;mode=m;draw()}focusNode(id)},segue(){following=true;$('#follow').hidden=true},
 fecha:()=>closePlay(),vel:()=>speed*(slow?.4:1),velocidade:()=>speed,mudaVel:f=>{speed=Math.min(16,Math.max(.5,speed*f))},
 acende:id=>$('[data-lg-d="'+id+'"]')?.classList.add('lit'),apaga:()=>$('.lit')?.classList.remove('lit'),
 pergunta(s){if(!s){somePergunta();return $('.lit')?.classList.remove('lit')}question.hidden=false;question.innerHTML=s;question.style.left=Math.max(10,innerWidth-770)+'px';question.style.top='90px'},
 enche:p=>question.style.setProperty('--fill',p+'%'),
 casa({primeira,titulo,texto,cliente,carro,interesse,destino,valor,nome,placa},tocando){
 if(nome||!doMapa)store.nome=safe(nome||'').slice(0,60);if(!doMapa){store.value=valor||'';if(!cliente&&!destino)destino={celular:'tapres',seguro:'3.2'}[interesse]} // a escolha da 0.15 já abre o começo do serviço
 const voltaEl=doMapa&&nodes[doMapa.volta]?.p===5?doMapa.volta:'';if(doMapa){delete doMapa.volta;if(/^0\.6/.test(login.tela)){if(!doMapa.s.includes('rec')){doMapa.nova=true;doMapa.saldo=0;ganha(doMapa,'rec')}titulo='Carro cadastrado';texto='A recarga já aparece na sua Home'}}
 // cliente entra com os serviços que tem; quem se cadastrou para carregar o carro tem só a recarga; quem criou a conta agora ainda não tem nenhum
 const c=doMapa?.casa||(cliente?'4.1':carro?'4.8':'4.2'),ctx=doMapa||{...estadoBase(c),casa:c,nova:!cliente,foco:{seguro:'seg',luz:'luz'}[interesse]||'',guia:!!primeira},id=voltaEl||c,veio=!!doMapa;doMapa=null;if(placa&&ctx.nova)ctx.el={...ctx.el,carros:[{id:1,m:'mini',p:placa,u:'Particular'}]} // o carro do cadastro é o carro do Eletroposto
 if(primeira&&!veio){Passos.zera({visto:true});if(valor)Passos.concluiu('simular')} // os primeiros passos ficam só na linha da Home
 prod=nodes[id].p;start('',id,false,ctx);doLogin=index;if(!tocando){running=false;refresh()}if(voltaEl)return;if(veio&&ctx.nova&&ctx.s.includes('rec')&&ordena(ctx).length>1&&!destino)abreAba('rec')
 if(destino){running=false;choose(nodes[destino]?destino:{qr:'5.4',lista:'5.2a'}[destino]||alvo(destino,store.ctx));running=false;refresh()}else{LoginQuadro.aviso($('.live'),titulo,texto);const i=$('.live .eco [data-key=value]');if(i&&!valor&&!tocando)i.focus({preventScroll:true})}},
 deCasa:()=>!!doMapa
})
// ---------- folhas, avisos curtos e conferências ----------
const camadaViva=()=>$('.live .phone>.modal-layer')
const para=()=>{running=false;refresh()}
const abreFolha=h=>{para();const c=camadaViva();c.innerHTML=h;mi.folhaAbre(c)}
const fecha=()=>{const c=camadaViva();mi.folhaFecha(c);c.innerHTML=''}
// tocar fora ou arrastar para baixo: fecha a folha e volta para onde a pessoa estava
const fechaPorFora=()=>{para();if(camadaViva()?.firstChild)return fecha();if(tipoDe[selected]==='fcomp')return choose(alvo('flista',store.ctx));choose($('.live .cs-folha')?store.ctx.casa:'back')}
let avisoT;function avisa(t){const f=$('.live .phone');if(!f||!t)return;f.querySelector('.cs-toast')?.remove();const a=document.createElement('div');a.className='cs-toast';a.setAttribute('role','status');a.textContent=t;f.append(a);clearTimeout(avisoT);avisoT=setTimeout(()=>a.remove(),2800)}
const erroNo=(i,t)=>{para();const l=i.closest('label'),e=l.querySelector('.err');e.textContent=t;l.classList.add('invalid');mi.treme(l);i.focus({preventScroll:true});return false}
function confere(k){const i=$('.live [data-key='+k+']');if(!i)return true;const v=i.value.trim()
 if(k==='pixchave')return !v?erroNo(i,'Digite a chave de quem vai receber.'):v.length<5?erroNo(i,'Confira a chave. Ela parece incompleta.'):true
 if(k==='pixvalor'){const n=Number(v.replace(/\./g,'').replace(',','.'));return !/^[\d.]+(,\d{1,2})?$/.test(v)||!(n>0)?erroNo(i,'Digite um valor maior que zero.'):n>saldoPay(store.ctx)?erroNo(i,'O valor é maior que o seu saldo.'):true}
 return !v?erroNo(i,'Digite sua senha para continuar.'):v.length<6?erroNo(i,'Senha incompleta. Confira e tente de novo.'):true}
const comPay=v=>{Object.assign(store.ctx,{pay:v,payAnalise:false});save()}
// o que os botões das telas do material pedem (material.js)
window.materialTocou=(el,ir)=>{let t='';if(Array.isArray(ir))[ir,t]=ir;if(!ir)return;para()
 if(ir.startsWith('msg '))return avisa(ir.slice(4))
 if(ir.startsWith('fala ')){const [q,r]=ir.slice(5).split('|');return abreFolha(drawer(heading(q,r)+fechaFolha()))}
 const x=store.ctx;x.mat||={}
 if(ir[0]==='='){const [k,tipo]=ir.slice(1).split('>');x.mat[tipo||tipoDe[selected]]=k;save();if(tipo)choose(alvo(tipo,x));else{const antes=el.k;el.pinta(k);if((k==='toper'||antes==='toper')&&k!==antes)mi.an(el,[{opacity:.4},{}],260)}return}
 if(ir==='<')choose('back');else if(ir==='casa')choose(x.casa);else choose(nodes[ir]?ir:alvo(ir,x))
 if(t)avisa(t)}
// o que a abertura da conta Pay avisa (pay-conta/index.html)
window.payContaAvisa=q=>{if(!play||login.ativo)return;para()
 if(q==='volta')return choose('back');if(q==='ajuda')return choose('1.3c')
 if(q==='pronta')comPay(0);else{store.ctx.payAnalise=true;save()}
 choose(store.ctx.casa);avisa(q==='pronta'?'Sua conta Pay está pronta':'Cadastro enviado. Você acompanha pela Home')}
let arr=null,arrastei=-1e9
addEventListener('pointerdown',e=>{const f=e.target.closest?.('.live .drawer');arr=f&&!e.button&&!e.target.closest('input,textarea')?{f,y:e.clientY,topo:f.scrollTop<=0,on:false,z:f.getBoundingClientRect().width/f.offsetWidth||1}:null})
addEventListener('pointermove',e=>{if(!arr?.topo)return;const d=(e.clientY-arr.y)/arr.z;if(!arr.on&&d>8)arr.on=true;if(arr.on){arr.d=Math.max(0,d);arr.f.style.translate='0 '+arr.d+'px'}})
const soltaFolha=()=>{if(!arr)return;const a=arr;arr=null;if(!a.on)return;arrastei=performance.now();if(a.d>90)fechaPorFora();else{a.f.style.translate='';mi.an(a.f,[{translate:'0 '+a.d+'px'},{}],260)}}
addEventListener('pointerup',soltaFolha);addEventListener('pointercancel',soltaFolha)
addEventListener('touchmove',e=>{if(arr?.topo&&arr.on)e.preventDefault()},{passive:false})
addEventListener('click',e=>{if(e.isTrusted&&performance.now()-arrastei<80){e.preventDefault();e.stopImmediatePropagation()}},true)
document.onclick=e=>{
 if(login.clique(e))return
 if(e.target.matches('.live .shade[data-fecha]'))return fechaPorFora()
 const b=e.target.closest('button,[data-id],[data-jump],[data-start]');if(!b)return
 if(block&&b.closest('main')){block=false;return}
 let d=b.dataset
 if(d.lgRun){$('#results').innerHTML='';$('#find').value='';mode=0;prod=0;draw();return login.abre(d.lgRun)}
 if(d.lgIr){return play?login.ir(d.lgIr):jump(d.lgIr)}
 if('lgCasa'in d){closePlay();return jump(d.lgCasa||'1.2')}
 if(d.rota){closePlay();prod=4;return start(d.rota==='4.1'?'':casaPorId[d.rota].nome)}
 if('sv'in d||'svp'in d)return montaHome(d)
 if(d.tab!=null){closePlay();mode=+d.tab;draw();home();return}
 // Executar fluxo começa pela tela do link
 if(b.id==='run'&&nodes[selected]?.p===prod&&selected!==groups[prod][0]){store.light=0;const c=prod===4&&casaPorId[nodes[selected].base];return start(c&&c.id!=='4.1'?tipoDe[selected]==='falhou'?'Pagamento não concluído':c.nome:'',selected)}
 if('start'in d||b.id==='run')return start('',null,b.classList.contains('pos'))
 if(d.replay){updateNode(d.replay);mi.repete($('[data-id="'+d.replay+'"] .phone'));if(play&&selected===d.replay)enter();return}
 if(d.jump){$('#results').innerHTML='';$('#find').value='';jump(d.jump);return}
 if(b.closest('.live')){
 if(d.aba){running=false;refresh();return abreAba(d.aba)}
 if(d.to===nodes[selected].next&&!b.closest('.modal-layer')){
 const c=$('.live .content input[type=checkbox]:not([role=switch])')
 if(c&&!c.checked&&!['2.12','2.12a','3.11','3.11a'].includes(selected)){running=false;refresh();{const e=$('.live .err');e.textContent='Leia os termos e marque a caixa para continuar.';mi.an(e,[{opacity:0,translate:'0 -6px'},{}],320);mi.treme(c.closest('.choice')||c)};c.scrollIntoView({block:'center'});return}
 }
 if('car'in d){let field=$('.live [data-key=lookup]');field.value=['RMA2E41','SQX4F82','Mobi'][d.car];field.dispatchEvent(new Event('input',{bubbles:true}));return}
 if('dismiss'in d)return tipoDe[selected]==='fcomp'&&!b.closest('.modal-layer')?choose(alvo('flista',store.ctx)):fecha()
 if(d.k)store.ctx.pagando=d.k
 if(store.ctx){const x=store.ctx
  if(d.fat){x.fat=d.fat;if('fdesfaz'in d)Faturas.marca(x,d.fat,'')}
  if('ffiltro'in d){x.filtro=d.ffiltro;save();if(!d.to){para();const y=$('.live .content').scrollTop;$('.live .fat').innerHTML=Faturas.todas(x);$('.live .content').scrollTop=y;return $('.live [data-ffiltro="'+d.ffiltro+'"]').focus({preventScroll:true})}}
  // quem já avisou que pagou não chega a outra cobrança da mesma conta, por nenhum caminho
  const t=tipoDe[d.to],luz=['pagar',...FORMA].includes(t)&&(t==='pagar'||x.pagando==='luz')
  if(luz&&Faturas.CONFIRMA.includes(Faturas.situacao(x,'luz-10'))){x.fat='luz-10';d={...d,to:alvo(Faturas.CONTINUA[Faturas.situacao(x,'luz-10')][0],x)}}
  else if(ehFatura(t)&&d.fat){const q=Faturas.desvia(telaFatura(t),x);if(q!==telaFatura(t))d={...d,to:alvo(q,x)}}}
 if('calcula'in d){const i=$('.live .eco [data-key=value]');para();if(!temValor())return erroNo(i,i.value?'Confira o valor. Use só números, como 320,00.':'Digite o valor da sua conta.')
  const c=$('.live .eco .calc');c.innerHTML=Economia.miolo();mi.an(c,[{opacity:0,translate:'0 8px'},{}],320);if(store.ctx?.guia)Passos.concluiu('simular');return}
 if(store.ctx&&tipoDe[d.to]==='pagar')store.ctx.lista=b.matches('.pay-vence,.barra-linha,.cs-aberta') // de uma lista de contas, a folha mostra as três formas
 if(d.aviso){para();return avisa(d.aviso)}
 if('japaguei'in d){para();const x=store.ctx;x.avisou=d.japaguei?{...x.avisou,[d.japaguei]:1}:{};save();enter();running=false;return refresh()} // avisar não é pagar: a conta espera o banco confirmar
 if(d.comp)return abreFolha(drawer(Barra.comprovante(d.comp,stBarra(store.ctx))))
 if(d.envia)return abreFolha(folhaEnvia(d.envia))
 if('idioma'in d)return abreFolha(folhaIdioma())
 if(d.breve)return abreFolha(drawer(heading(d.breve,'Em breve. Por enquanto, este serviço ainda não dá para contratar pelo app.')+fechaFolha()))
 if('sair'in d)return abreFolha(drawer(heading('Sair da conta?','Para entrar de novo, você vai usar seu CPF e sua senha.')+action('Sair da conta','0.1c',true)+fechaFolha('Continuar no app',false)))
 if('pessoa'in d)return abreFolha(drawer(heading('Falar com uma pessoa','O atendimento com uma pessoa por aqui chega em breve. Enquanto isso, veja as dúvidas mais comuns desta tela.')+fechaFolha()))
 if('pergunta'in d){const i=$('.live [data-key=question]');if(!i.value.trim())return erroNo(i,'Escreva sua dúvida antes de enviar.');return abreFolha(drawer(heading('Ainda não sei responder isso','Veja as dúvidas desta tela ou fale com uma pessoa.')+'<button class="action" data-pessoa>Falar com uma pessoa</button>'+fechaFolha('Voltar',false)))}
 if('outroboleto'in d)return abreFolha(saldoPay(store.ctx)==null?convitePay(store.ctx):drawer(heading('Pagar outro boleto','Digite o número que fica no boleto.')+`<label class="field">Número do boleto<input autocomplete="off" inputmode="numeric" maxlength="60" data-key="question" placeholder="Só números"><span class="err" role="alert"></span></label><button class="action" data-boleto>Continuar</button>`+fechaFolha('Agora não',false)))
 if('boleto'in d){const i=$('.live .modal-layer [data-key=question]');return i.value.replace(/\D/g,'').length<20?erroNo(i,'Confira o número. Ele parece incompleto.'):avisa('O pagamento de outros boletos chega aqui em breve')}
 if(d.ir){return choose(alvo(d.ir,store.ctx))}
 if(d.confere&&!confere(d.confere))return
 if(d.a==='seg'||d.a==='luz'){
 const dest=d.a==='seg'?'3.2':'2.2'
 if(d.a==='luz'&&selected==='3.1'){
 running=false;refresh();$('.live .painel')?.remove();$('.live .eco [data-key=value]')?.focus()
 all('.live [data-a]').forEach(el=>el.setAttribute('aria-selected',el.dataset.a==='luz'));return
 }
 return choose(dest)
}
 if(d.a==='cel')return choose(alvo('tapres',store.ctx))
 if(d.a==='posto')return choose('1.2f')
 if(d.s==='club')return choose('1.2c')
 if(d.old==='p-sim')return choose('2.2')
 if(d.old==='p-serv')return choose('1.3')
 if(d.old==='rever')return choose('1.2d')
 if('help'in d)return choose('1.3c')
 if('pay'in d){const x=store.ctx
  if(d.pay==='pagar uma conta')return abreFolha(folhaContas(x))
  if(saldoPay(x)==null)return abreFolha(convitePay(x))
  return d.pay==='fazer um Pix'?choose(alvo('pixchave',x)):abreFolha(folhaPay(d.pay,x))}
 if(d.pop){const termo=/termo|condições/.test(d.pop)
 return abreFolha(drawer(heading(d.pop[0].toUpperCase()+d.pop.slice(1),termo?'O documento completo chega aqui em breve. Confira o resumo desta tela antes de aceitar.':'Confira e corrija o que precisar.')+(d.pop==='instalação'?field('unit','Instalação',store.unit||'7034 5521'):d.pop==='documento'?action('Refazer foto','2.8'):d.pop==='contato'?radio('contact',['WhatsApp final 4321','WhatsApp final 9012']):'')+fechaFolha(termo?'Entendi':'Concluir')))
 }
}
if(d.to){
 const vivo=!!b.closest('.live')
 if(!vivo&&panel.contains(b)&&store.ctx){const t=tipoDe[selected],q=tipoDe[d.to];if(t==='abrirpay'&&!nodes[d.to].alt){comPay(0);choose(store.ctx.casa);return avisa('Sua conta Pay está pronta')}}
 if((vivo||panel.contains(b))&&store.ctx&&['1.2','2.1','3.1'].includes(d.to)||d.to==='4.4'&&selected==='2.15'||d.to==='4.6'&&selected==='3.19')d={...d,to:store.ctx.casa}
 if(selected==='2.7b')store.pending='defer'in d
 if(d.to==='save'||d.to==='back'||d.to==='1.3c')running=false;let err=d.to===nodes[selected].next?valid():null;if(err)running=false
 if(vivo&&err===selected){const i=$('.live [data-key=value]');if(i){mi.treme(i.closest('label')||i);i.focus({preventScroll:true});return}}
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
mi.vive(panel,'.live button,.live .choice,.live .plan,body>aside .exit,#question button')
const abreQuadro=()=>{draw();home();onhashchange()},noLogin=/^(#0\..*|#1\.1[bc]?)?$/.test(location.hash)
if(noLogin)abreQuadro() // o login não depende das telas de "Antes e depois"
Promise.all(Object.entries(codes).map(async([k,v])=>(await (await fetch(v+'.json')).json()).forEach((a,i)=>originals[k+i]=a))).then(()=>{if(!noLogin)abreQuadro();else if(mode===3)draw()})
