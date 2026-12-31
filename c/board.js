const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],plane=$('#plane'),nodes={},groups=[[],[],[],[],[],[]],tabs=['Fluxos','Estados','Mapa','Antes e depois']
let prod=0,mode=0,selected='0.1',zoom=.65,x=0,y=0,W,H,paths={},play=false,slow=false
const store=JSON.parse(sessionStorage.getItem('qc')||'{}'),save=()=>sessionStorage.setItem('qc',JSON.stringify(store))
for(const line of (raw+'\n'+auto+'\n'+rawCasas).split('\n')){
 let [id,title,ref,desc,cta,q,type,why,keep]=line.split('|'),base=id.replace(/[a-z]$/,''),p=+id[0],alt=id!==base
 let n=nodes[id]={id,title,ref,desc,cta,p,base,alt,q:alt?'':q,next:alt?q:null,type:alt?type:/Lendo|Buscando preços|Em análise/.test(title)?'carregando':/ativo|ativa|assinado|aprovado|registrado/.test(title)?'sucesso':/lida|Revisão|pessoais|Simular/.test(title)?'preenchido':'padrão',problem:alt?'':type,why,keep,children:[]}
 n.error=/bloqueio|erro|sem conexão|vazio/.test(n.type)
 n.anim=/carregando|sucesso/.test(n.type)||/Foto da conta|Fotos da vistoria/.test(title)
 if(['2.8','3.13','3.15a','2.14c'].includes(id))n.anim=true; if(alt)nodes[base].children.push(id);else groups[p].push(id)
}
for(let p=1;p<=3;p++)groups[p].forEach((id,i,a)=>nodes[id].next=a[i+1]||(p===1?'1.2':p===2?'4.4':'4.6'))
for(const c of CASAS){const n=nodes[c.id],um=c.cadeias[0]?.[0];n.next=um?c.no[um]:'5.1';n.cta=um?PASSOS[um][0]:'Encontrar carregador'}
for(const n of EletroC.nos){nodes[n.id]=n;groups[5].push(n.id)}
nodes['4.3b'].type='sucesso';for(const id in tipoDe)if(['pago','fpago'].includes(tipoDe[id]))Object.assign(nodes[id],{type:'sucesso',anim:true})
for(const id of LoginQuadro.ids){const n=nodes[id]={...LoginQuadro.nos[id],ref:'-',desc:'',cta:'',q:'',problem:'',next:null};if(!n.alt)groups[0].push(id)}
const saiDe={economia:['pagar','1.3a'],pagar:['boleto','senha','4.3e'],quitar:['boleto','senha','4.3e'],tconf:['boleto','senha'],pixconta:['pagar','4.3e'],boleto:['4.3e'],senha:['4.3e'],apolice:['3.18','3.17a','3.17'],cashback:['1.3a'],servicos:['1.2a','1.2b','1.2c','1.2f','4.17a'],comeco:['2.2'],pago:['1.3a'],quitado:['1.3a'],pixok:['1.3a'],fdetalhe:['fpix','fboleto','fcartao','fconfere'],fdia:['fpix','fboleto','fcartao'],fpix:['fpago','fpixfim','fconfere'],fpixfim:['fpix','fconfere'],fconfere:['fpago'],fcartao:['fpago','frecusado','fbanco'],frecusado:['fcartao','fpix'],fbanco:['fpago','fpix'],fboleto:['fcompensa'],fcompensa:['fpago'],flista:['fpix','fdetalhe','fdia','fcomp','fnada'],fcomp:['flista']}
// 'boleto' e 'senha' ficam na própria linha quando ela tem; senão, na linha da conta de luz ou do pedido
const saiCasa=n=>(saiDe[tipoDe[n.id]]||[]).map(k=>nodes[k]?k:casaPorId[n.base].no[k]||(k[0]==='f'&&k!=='falhou')?casaPorId[n.base].no[k]:(tipoDe[n.id]==='quitar'?casaPorId['4.3']:casaPorId['4.4']).no[k]).filter(k=>k&&k!==n.id)
const exits=n=>n.p===5?EletroC.saidas(n):!n.p?LoginQuadro.saidas[n.id].filter(k=>k!=='casa'):n.p===4?[...new Set([n.next,...(n.alt?saiCasa(n):[...casaPorId[n.id].cadeias.map(c=>casaPorId[n.id].no[c[0]]),...(casaPorId[n.id].no.pagar?[casaPorId[n.id].no.pagar]:[]),...(casaPorId[n.id].s.includes('rec')?['5.1']:[]),...(n.id==='4.2'?['2.2','3.2','1.2f']:n.id==='4.3'?['4.3f']:[])])])].filter(k=>nodes[k]):[n.next,...n.children,...({'1.2':['4.17a','4.19a'],'1.2c':['4.17a'],'1.3':['1.2a','1.2b','1.2c','1.2f','4.17a'],'1.3b':['1.2d','1.3c','0.10a'],'2.15':['4.4a'],'2.4a':['2.4c'],'2.7a':['2.5'],'2.6b':['2.5'],'2.11':['2.10'],'3.10':['3.5'],'3.17a':['3.17'],'3.12c':['3.12d']}[n.id]||[])]
const cars=['BYD Dolphin Mini • RMA2E41','Fiat Pulse flex • SQX4F82','Fiat Mobi flex • MOB1A23'],plans=['Premium','Basic','Parcial'],money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const row=(a,b='')=>'<div class="row">'+a+'<strong>'+b+'</strong></div>'
function choice(k,label,items){return '<label>'+label+'<select data-key="'+k+'">'+items.map((v,i)=>'<option value="'+i+'" '+((store[k]||0)==i?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'}
const pay=['Pix','Boleto','Cartão'],extras=['Vidros completos','Reserva por 15 dias','Terceiros até R$ 150 mil'],fees=[12.9,9.9,4.9]
function bill(){
 let v=Math.round(Number((store.value||'320').replace(',','.'))*100)||32000,d=Math.round(v/8),t=v-d,a=Math.round(t/5)
 return '<div class="amount">'+money(d/100)+' por mês</div>'+row('Enel',money(a/100))+row('iGreen',money((t-a)/100))+row('Total das duas contas',money(t/100))+row('Economia em 12 meses de desconto',money(12*d/100))+'<p>Economia de 12,5%. Valores estimados.</p>'
}
function price(){
 let i=+store.plan||0,fee=fees.reduce((s,v,j)=>s+(+store['extra'+j]?v:0),0)
 return row(plans[i],i===1?'R$ 85 a 95':i===2?'R$ 140 a 160':money(189.9+fee))+(i?'':row('Franquia em batidas','R$ 4.800')+row('Terceiros',+store.extra2?'Até R$ 150 mil':'Até R$ 100 mil')+row('Fidelidade','Nenhuma'))+'<p>Por mês no Pix ou boleto.'+(i?'':fee===0?' No cartão, R$ 166,20.':fee>27?' No cartão, R$ 190,40.':'')+'</p>'
}
const car=()=>cars[store.car||0]
const action=(label,target,main=false)=>'<button class="'+(main?'action':'alt')+'" data-to="'+target+'">'+label+'</button>'
function box(x,y,cl,s,attrs=''){return '<div class="pos '+cl+'" style="left:'+x+'px;top:'+y+'px" '+attrs+'>'+s+'</div>'}
const list=()=>Object.values(nodes).filter(n=>n.p===prod&&(!n.original||mode===1))
// as telas do login original só aparecem em "Estados"
const modoDe=id=>nodes[id].original?1:0
// telas de fatura mostram antes, depois e motivo
const antesDe=n=>PASSOS[tipoDe[n.id]]?.[5]||(casaPorId[n.id]?.venc.length?'A Home só conhecia a conta a vencer. Uma conta vencida não aparecia.':'')
const legends=['⟶ A pessoa segue','⇢ Outro estado','⇢ Deu errado','↶ Volta','◇ Decisão','➜ Outro fluxo']
const codes={G:'index',S:'seguro',V:'seguro-v2'}
let originals={}
function before(n){
 let orig=originals[n.ref],src=orig?.[0]
 return box(n.x-920,n.y,'old',src?'<img loading="lazy" src="orig/'+src+'.jpg" alt="'+src+'">':'<div class="tile">Novo • sem equivalente direto neste cadastro.</div>')+box(n.x-920,n.y-56,'caption','Original • '+(src||'Novo'))+box(n.x-470,n.y,'why','<b>Problema</b><p>'+(n.problem||notes[n.id][0])+'</p><b>Mudança</b><p>'+n.title+' • '+n.desc+'</p><b>Motivo</b><p>'+(n.why||notes[n.id][1])+'</p><b>Mantido</b><p>'+(n.keep||(src?orig[1]:'Estilo e navegação da Home B'))+'</p>')
}
// Movimento: o que o micro.js precisa saber deste quadro
let trilhosLogin=null,desenhado='',visto=''
const repouso=n=>{const z=mode===2?.76:mode===3?.77:Math.min(.86,(innerHeight-205)/920);return {z,x:(innerWidth-(play?450:0))/2-(n.x+(mode===3?(n.ref==="-"?395:-260):play?340:195))*z,y:innerHeight/2-(n.y+(mode===2?80:422))*z}}
const daqui=id=>nodes[id]&&nodes[id].p===prod,meioDe=()=>mode===2?(prod?80:75):422
const mi=Micro.cria({
 vel:()=>speed*(slow?.4:1),le:()=>({x,y,z:zoom}),poe(a,b,c){x=a;y=b;zoom=c;apply()},eixo:()=>[(innerWidth-(play?450:0))/2,innerHeight/2],
 peso:[1,1],segue:()=>play&&following,jogando:()=>play,mundo:()=>plane,luz:()=>$('#dot'),celular:()=>$('.live'),casca:f=>f,atual:()=>selected,no:id=>daqui(id)?$('#plane [data-id="'+id+'"]'):null,
 caixa:id=>daqui(id)?{x:nodes[id].x,y:nodes[id].y,h:2*meioDe()}:null,saida:id=>daqui(id)?[nodes[id].x+390,nodes[id].y+meioDe()]:null,entrada:id=>[nodes[id].x-9,nodes[id].y+meioDe()],
 repouso(id){if(daqui(id))return repouso(nodes[id]);const r=repouso(nodes[selected]);r.x-=300*r.z;return r}, // o destino está em outro fluxo: só acompanha a saída
 linha(a,b){if(!prod){const d=LoginQuadro.linha(a,b,trilhosLogin);return d&&{d}}const v=document.getElementById('p'+a+'_'+b);if(v)return {d:v.getAttribute('d')};const w=daqui(b)&&document.getElementById('p'+b+'_'+a);if(w)return {d:w.getAttribute('d'),volta:true};const e=prod===5&&EletroC.linha(a,b);return e&&{d:e}}
})
function draw(){
 if(play&&desenhado&&desenhado!==prod+'/'+mode)mi.mundo();desenhado=prod+'/'+mode
 paths={};let html='',wires='',a=groups[prod],map=mode===2,states=mode===1,diff=mode===3,dy=map?305:1460,dx=1140,top=map?796:490
 $('#product').value=prod;$('#tabs').innerHTML=tabs.map((t,i)=>'<button data-tab="'+i+'" class="'+(i===mode?'on':'')+'">'+t+'</button>').join('')
 html+=box(60,150,'legend',legends.map((s,i)=>'<span><i style="color:'+['#9ba8a1','#a1bdb2','#ff9781','#aaa','#76df9b','#76df9b'][i]+'">'+s[0]+'</i>'+s.slice(1)+'</span>').join(''))+box(60,226,'','<h1>'+products[prod]+'</h1>')+box(prod===5?540:420,240,'lg-rotulo','Dados e valores de exemplo')+box(810,246,'green','▶　 Executar '+products[prod],'data-start')+box(60,363,'','<h2><em>'+prod+'</em>　'+titles[prod]+'　·　'+tabs[mode]+'</h2>')
 if(!prod){drawLogin(html);return}
 if(prod===5)return EletroC.desenha(html,mode)
 if(prod===4&&!diff){drawCasas(html,map);return}
 if(map)html+=box(60,460,'why','<b>Ana · Luz</b><p>“Quanto pago ao todo?” Pode desistir se a foto vier antes da estimativa.</p>','data-jump="2.2"')+box(490,460,'why','<b>Rafael · Seguro</b><p>“E se eu bater?” Pode sair se a franquia só aparecer no fim.</p>','data-jump="3.5"')+box(940,460,'intro','Próximos • Telecom, Telemedicina, Eletroposto e Pagamento automático.')
 const compared=list().filter(n=>n.ref!=='-'), fresh=list().filter(n=>n.ref==='-')
 const novelTop=top+Math.ceil(compared.length/3)*1160+175+(prod===1?1250:0)
 if(diff)html+=box(90,novelTop-160,'','<h2>Novas · sem equivalente no cadastro</h2>')
 if(diff&&prod===1)html+=comparaPay(top)
 let max=0
 for(const [i,id] of a.entries()){
 let n=nodes[id];[id,...n.children].forEach((k,j)=>{
 let m=nodes[k];m.x=diff?(m.ref==='-'?90+(fresh.indexOf(m)%4)*1100:1010+(compared.indexOf(m)%3)*1510):states?80+j*565:640+i*dx;m.y=diff?(m.ref==='-'?novelTop+Math.floor(fresh.indexOf(m)/4)*1160:top+Math.floor(compared.indexOf(m)/3)*1160):states?top+96+i*1460:top+j*dy;max=Math.max(max,m.y)
 })
 }
 W=Math.max(1820,...list().map(n=>n.x+740));H=max+(map?420:1400)
 if(!diff&&!states){
 html+=box(60,map?top+180:top,'intro','<button class="green" data-start>▶　Executar fluxo</button><p>'+['','Início, serviços, carteira e ajuda.','Da simulação à primeira fatura com desconto.','Do preço estimado à assistência e ao sinistro.'][prod]+'</p>')+box(260,top+(map?44:384),'pill',prod===1?'Vem do login':'Início • Home',prod===1?'data-jump="0.1"':'')
 }
 const center=map?80:422
 function wire(id,d,color=0){
 let c=['#91a69b','#82b99c','#ee927f','#9aa9a1'][color]
 wires+='<path id="p'+id+'" d="'+d+'" stroke="'+c+'" stroke-width="3" fill="none" '+(color?'stroke-dasharray="'+(color===3?'4 9':'13 9')+'"':'')+' marker-end="url(#end'+color+')"/>'
 paths[id]=d
 }
 if(!diff&&!states)wire('start','M500 '+(top+center)+' H630')
 for(const n of list()){
 let {id,x:X,y:Y}=n,cy=Y+center,base=nodes[n.base],label='<b>'+id+'</b> • '+n.title
 if(diff&&n.ref!=='-')html+=before(n)
 let cuts=(n.anim?'<button class="short" data-replay="'+id+'">↻　Repetir a animação</button>':'')+exits(n).map((k,i)=>'<button class="short '+(nodes[k].error?'bad':'')+'" data-jump="'+k+'">'+(nodes[k].p!==prod?'➜':nodes[k].x<=X&&nodes[k].y<=Y?'↶':'→')+' '+k+' · '+(i?nodes[k].title:n.cta)+'</button>').join('')
 html+=box(X,Y,'node',map?'<button class="map">'+label+'<small>'+n.type+(n.ref==='-'?' · novo':'')+'</small></button>':'<div class="caption">'+label+' <small> '+(n.ref==='-'?'· novo':'')+'</small></div>'+phone(n)+(diff?'':cuts),'data-id="'+id+'"')
 if(diff){if(n.ref==='-')html+=box(X+430,Y,'why',antesDe(n)?'<b>Antes</b><p>'+antesDe(n)+'</p><b>Depois</b><p>'+(PASSOS[tipoDe[id]]?.[1]||n.desc)+'</p><b>Motivo</b><p>'+(n.alt?newNotes[id]:'Quem está com conta vencida vê logo o valor certo e o que fazer.')+'</p>':'<b>Por que incluir</b><p>'+newNotes[id]+'</p><b>Como funciona</b><p>'+n.cta+'</p>');continue}
 if(states){html+=box(X,Y-90,'route',n.type);if(n.alt)wire(id,'M'+(X-175)+' '+cy+' H'+(X-8),n.error?2:1);continue}
 if(!n.alt&&n.q){html+=box(X+594,cy-88,'diamond','<span>'+n.q+'</span>','data-d="'+id+'"')+(nodes[n.next].p===prod?box(X+820,cy-6,'route',n.cta):'')}
 if(!n.alt&&nodes[n.next].x>X&&nodes[n.next].p===prod){
 let d='M'+(X+390)+' '+cy+' H'+(X+dx-9)
 if(n.q)d='M'+(X+390)+' '+cy+' H'+(X+558)+' M'+(X+806)+' '+cy+' H'+(X+dx-9)
 wire(id+'_'+n.next,d)
 }else if(!n.alt){html+=box(X+(n.q?860:535),cy-38,'pill','➜ '+n.next+' '+nodes[n.next].title,'data-jump="'+n.next+'"');wire(id+'_'+n.next,'M'+(X+390)+' '+cy+(n.q?' h168 M'+(X+806)+' '+cy+' h42':' h135'),3)}
 if(n.alt){
 const to=nodes[n.next],sx=X+682,sy=top+center
 if(id==='3.12c')wire('3.12c_3.12d','M'+X+' '+(cy+55)+' h-46 V'+(nodes['3.12d'].y+center+50)+' H'+(X-9),1)
 wire(n.base+'_'+id,'M'+sx+' '+(sy+123)+' V'+(cy-56)+' H'+(X+400),n.error?2:1)
 html+=box(X+415,cy-56,'route '+(n.error?'bad':''),n.title)
 let target=n.next
 if(to.p===prod&&to.x===X&&to.y<Y){wire(id+'_'+target,'M'+X+' '+cy+' h-82 V'+(to.y+center)+' H'+(X-10),3)}
 else if(to.p===prod&&to.x===X+dx){wire(id+'_'+target,'M'+(X+390)+' '+(cy+64)+' H'+(X+dx-92)+' V'+(to.y+center+100)+' H'+(to.x-10),1)}
 else{wire(id+'_'+target,'M'+(X+390)+' '+(cy+64)+' h346',3);html+=box(X+750,cy+24,'pill','↗ '+target+' · '+to.title,'data-jump="'+target+'"')}
 }
 }
 plane.innerHTML='<svg class="wires" width="1" height="1"><defs>'+['#91a69b','#82b99c','#ee927f','#9aa9a1'].map((c,i)=>'<marker id="end'+i+'" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="'+c+'"/></marker>').join('')+'</defs>'+wires+'</svg>'+html+'<div id="dot" class="pos" hidden></div>'
 compact();plane.style.width=W+'px';plane.style.height=H+'px'
}
function compact(){}
// Homes por situação: uma fileira por cliente. A linha de cima leva da Home a cada serviço; a pontilhada volta.
function drawCasas(html,map){
 const L=640,dx=map?500:560,alt=map?150:844,meio=map?80:422;let y=490,fios='',w=0
 const fio=(a,b,d,cor)=>{const c=['#91a69b','#82b99c','#ee927f','#9aa9a1'][cor];paths[a+'_'+b]=d;fios+='<path id="p'+a+'_'+b+'" d="'+d+'" stroke="'+c+'" stroke-width="3" fill="none" '+(cor?'stroke-dasharray="'+(cor===3?'4 9':'13 9')+'"':'')+' marker-end="url(#end'+cor+')"/>'}
 for(const c of CASAS){
 const ids=[c.id,...nodes[c.id].children],topo=y+(map?70:210);let x=L
 html+=box(60,topo+(map?-10:120),'cs-fila','<h2>'+c.id+' · '+c.nome+'</h2><p>'+c.porque+'</p><button class="green" data-rota="'+c.id+'">▶　Executar fluxo</button>'+(c.id==='4.16'&&!map?seletor():''))
 for(const id of ids){const n=nodes[id];n.x=x;n.y=topo;x+=dx;html+=box(n.x,topo,'node',map?'<button class="map"><b>'+id+'</b> • '+n.title+'<small>'+n.type+' · novo</small></button>':'<div class="caption"><b>'+id+'</b> • '+n.title+' <small> · novo</small></div>'+phone(n)+exits(n).map((k,i)=>'<button class="short '+(nodes[k].error?'bad':'')+'" data-jump="'+k+'">'+(nodes[k].p!==4?'➜':k===c.id?'↶':'→')+' '+k+' · '+nodes[k].title+'</button>').join(''),'data-id="'+id+'"')}
 const X=L,cy=topo+meio,bus=topo-(map?22:86),volta=topo-(map?40:112)
 for(const k of c.cadeias)k.forEach((t,j)=>{const id=c.no[t],n=nodes[id],ant=j?c.no[k[j-1]]:c.id,AX=nodes[ant].x
 fio(ant,id,nodes[ant].x+dx===n.x?'M'+(n.x-dx+390)+' '+cy+' H'+(n.x-9):'M'+(AX+390)+' '+cy+' h40 V'+bus+' H'+(n.x-50)+' V'+cy+' H'+(n.x-9),0)
 if(j===k.length-1)fio(id,c.id,'M'+(n.x+390)+' '+(cy+(map?30:150))+' h30 V'+volta+' H'+(X-50)+' V'+cy+' H'+(X-9),3)})
 for(const t of c.soltas)if(VEM[t].length&&t!=='falhou'){const p=nodes[paiDe(c,t)],n=nodes[c.no[t]];fio(p.id,n.id,'M'+(p.x+390)+' '+(cy+60)+' h55 V'+(topo-(map?31:99))+' H'+(n.x-65)+' V'+(cy+60)+' H'+(n.x-9),1)}
 for(const t of c.soltas){const v=nodes[segueDe(c,t)],n=nodes[c.no[t]];if(VEM[t].length&&t!=='falhou'&&v?.p===4)fio(n.id,v.id,'M'+(n.x+390)+' '+(cy+(map?20:120))+' h30 V'+volta+' H'+(v.x-58)+' V'+(cy+(map?20:40))+' H'+(v.x-9),3)} // da tela fora do caminho para onde ela segue
 if(c.no.pagar){const n=nodes[c.no.pagar];fio(c.id,n.id,'M'+(X+390)+' '+cy+' h40 V'+bus+' H'+(n.x-50)+' V'+cy+' H'+(n.x-9),0)} // a Home também paga direto
 if(c.id==='4.3'){const a=nodes['4.3a'],d=nodes['4.3e'],b=topo-(map?31:99);fio('4.3','4.3f','M'+(X+390)+' '+cy+' h40 V'+bus+' H'+(nodes['4.3f'].x-50)+' V'+cy+' H'+(nodes['4.3f'].x-9),1);fio('4.3a','4.3e','M'+(a.x+390)+' '+(cy+60)+' h55 V'+b+' H'+(d.x-65)+' V'+(cy+60)+' H'+(d.x-9),2);fio('4.3e','4.3a','M'+d.x+' '+(cy-90)+' h-30 V'+volta+' H'+(a.x-65)+' V'+(cy-90)+' H'+(a.x-9),3)}
 {const r=rotaDaCasa(c);for(let i=1;i<r.length;i++)if(r[i]!==c.id&&nodes[r[i]].p===4&&nodes[r[i-1]].p===4&&!paths[r[i-1]+'_'+r[i]]){const a=nodes[r[i-1]],b=nodes[r[i]];if(b.x>a.x)fio(a.id,b.id,'M'+(a.x+390)+' '+(cy+60)+' h55 V'+(topo-(map?31:99))+' H'+(b.x-65)+' V'+(cy+60)+' H'+(b.x-9),1);else fio(a.id,b.id,'M'+a.x+' '+(cy-(map?25:90))+' h-30 V'+volta+' H'+(b.x-65)+' V'+(cy-(map?25:90))+' H'+(b.x-9),3)}} // caminhos que voltam ou pulam uma tela
 w=Math.max(w,x);y=topo+alt+(map?90:28+Math.max(...ids.map(id=>exits(nodes[id]).length))*62+(c.id==='4.16'?120:90))
 }
 W=w+200;H=y+100
 plane.innerHTML='<svg class="wires" width="1" height="1"><defs>'+['#91a69b','#82b99c','#ee927f','#9aa9a1'].map((c,i)=>'<marker id="end'+i+'" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="'+c+'"/></marker>').join('')+'</defs>'+fios+'</svg>'+html+'<div id="dot" class="pos" hidden></div>'
 plane.style.width=W+'px';plane.style.height=H+'px'
}
function drawLogin(html){
 let html0=html,L
 if(mode===3){const op=(x,t,k)=>box(x,480,'','<div class="caption">'+t+'</div><div class="lgt" data-lgt="'+k+'"></div>')
  html0+=op(60,'<b>Opção 2</b> • em uso, 0.1','0.1')+op(560,'<b>Opção 1</b> • guardada','0.1-op1')+box(1060,480,'why','<b>Abertura: a mesma foto, dois textos</b><p>Entrar e Criar conta ficam na primeira tela.</p><b>Por que a opção 2</b><p>Fala dos cinco serviços. No teste simulado, Ana veio pela luz e estranhou uma abertura só de carro.</p><b>Quando usar a opção 1</b><p>Em campanhas para quem tem carro elétrico.</p><b>O resto do login</b><p>Parte do protótipo aprovado. Veja em Fluxos.</p>')
  // o cadastro: antes, só do Eletroposto; agora, um só para todos
  const c2=(x,t,k)=>box(x,1560,'','<div class="caption">'+t+'</div><div class="lgt" data-lgt="'+k+'"></div>')
  html0+=c2(60,'<b>Antes</b> • login original, 0.6','0.6')+c2(560,'<b>Agora</b> • 0.13','0.13')+c2(1060,'<b>Agora</b> • 0.15','0.15')+box(1560,1560,'why','<b>Cadastro único</b><p>Antes, quem não tinha cadastro só podia criar uma conta para recarregar o carro.</p><b>Por que mudou</b><p>Quem vem pela luz, pelo celular ou pelo seguro não quer responder sobre carro. Agora a conta é a mesma para todos. O carro só é pedido a quem escolhe carregar o carro.</p><b>CPF sem cadastro</b><p>Vai direto aos dados, com o aviso no alto. A tela 0.12 saiu do caminho e está em Estados.</p><b>Regra a confirmar com a iGreen</b><p>No login original, os outros serviços só são liberados depois da primeira recarga.</p><b>As outras telas antigas</b><p>0.6a a 0.6c e 0.6f a 0.6h estão em Estados, como login original.</p>')
  list().forEach(n=>{n.x=60;n.y=480});W=2320;H=2540;plane.innerHTML=html0+'<div id="dot" class="pos" hidden></div>';LoginQuadro.hidrata(plane)}
 else{L=trilhosLogin=LoginQuadro.desenha({x0:60,y0:470,modo:mode,no:id=>'data-id="'+id+'" data-lg="'+id+'"',classe:'node'});for(const id in L.pos){nodes[id].x=L.pos[id].x;nodes[id].y=L.pos[id].y}W=L.w+200;H=L.fim;plane.innerHTML=html0+L.html+'<div id="dot" class="pos" hidden></div>';LoginQuadro.hidrata(plane)}
 plane.style.width=W+'px';plane.style.height=H+'px'
}
function apply(){plane.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';$('#pct').textContent=Math.round(zoom*100)+'%';EletroC.viu()}
function home(){mi.mexeu();zoom=Math.min(.66,(innerHeight-140)/1400);x=15;y=8;apply()}
function scale(f,cx=innerWidth/2,cy=innerHeight/2){mi.mexeu();const z=Math.max(.015,Math.min(2,zoom*f));x=cx-(cx-x)*z/zoom;y=cy-(cy-y)*z/zoom;zoom=z;apply()}
// endereços que mudaram de número continuam abrindo a tela certa
const ANTIGOS={'4.18':'5.1',...Object.fromEntries([['a','5.1'],['b','5.5'],['c','5.5a'],['d','5.5i'],['e','5.6'],['f','5.6e'],['g','5.6h'],['h','5.7'],['i','5.2'],['j','5.2h'],['k','5.2k'],['l','5.16'],['m','5.9b'],['n','5.13']].map(([l,k])=>['4.18'+l,k])),'4.1f':'5.1','4.8a':'5.1','4.11b':'5.1','4.13c':'5.1','4.15c':'5.1','1.1':'0.1','1.1b':'0.1b','1.1c':'0.1c','1.1a':'1.2d','1.2e':'1.3a'}
function focusNode(id,change=true){
 let n=nodes[id=ANTIGOS[id]||id];if(!n)return
 const m=!n.p&&(mode===3||n.original)?modoDe(id):n.p===5&&(mode===1&&!n.variacao||mode===3&&!EletroC.T[n.eid].q)?0:mode
 if(prod!==n.p||m!==mode){mode=m;prod=n.p;draw()}
 const de=selected,mesmo=visto===desenhado;visto=desenhado
 selected=id;all('.node.active').forEach(el=>el.classList.remove('active'));$('[data-id="'+id+'"]').classList.add('active')
 if(change){history.replaceState(null,'','#'+id);window.avisaFora?.(id)}
 const d=repouso(n),chegou=mi.chegaMundo(d)
 mi.foca(d,mesmo?de:null,id,{animado:chegou||mesmo&&(play||Micro.agora()),seguindo:!play||following})
}
function jump(id){if(play)return choose(id);mode=modoDe(id);prod=nodes[id].p;draw();focusNode(id)}
let drag,block=false
$('main').onpointerdown=e=>{if(e.target.closest('.old'))return;drag=[e.clientX,e.clientY,x,y];block=false}
onpointermove=e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(Math.abs(dx)+Math.abs(dy)>5){block=true;mi.mexeu();x=drag[2]+dx;y=drag[3]+dy;apply();if(play){following=false;$('#follow').hidden=false}}}
onpointerup=()=>drag=null
$('main').onwheel=e=>{if(e.target.closest('.old,.native .content')&&!e.ctrlKey&&!e.metaKey&&e.target.closest('.old,.native .content').scrollHeight>e.target.closest('.old,.native .content').clientHeight)return;e.preventDefault();if(e.ctrlKey||e.metaKey)scale(Math.exp(-e.deltaY*.005),e.clientX,e.clientY);else{mi.mexeu();x-=e.deltaX;y-=e.deltaY;apply()} }
$('#product').innerHTML=products.map((p,i)=>'<option value="'+i+'">'+i+' • '+p+'</option>').join('')
$('#product').onchange=e=>{closePlay();prod=+e.target.value;selected=groups[prod][0];draw();home();history.replaceState(null,'','#'+selected);window.avisaFora?.(selected)}
$('#find').oninput=e=>{let norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=norm(e.target.value.trim());$('#results').innerHTML=q?Object.values(nodes).filter(n=>norm(n.id+' '+n.title+' '+products[n.p]+' '+titles[n.p]+' '+n.type).includes(q)).map(n=>'<button data-jump="'+n.id+'">'+n.id+' · '+n.title+'</button>').join('')+LoginQuadro.busca(s=>norm(s).includes(q))||'Nenhuma tela encontrada':''}
$('#less').onclick=()=>scale(.8);$('#more').onclick=()=>scale(1.25)
$('#fit').onclick=()=>{mi.mexeu();zoom=Math.min((innerWidth-(play?460:40))/W,(innerHeight-160)/H);x=(innerWidth-(play?450:0)-W*zoom)/2;y=(innerHeight-H*zoom)/2;apply()}
function step(i){if(play)return move(i);let a=list(),j=a.findIndex(n=>n.id===selected);focusNode(a[(j+i+a.length)%a.length].id)}
$('#left').onclick=()=>step(-1);$('#right').onclick=()=>step(1);$('#slow').onclick=e=>{slow=!slow;e.target.classList.toggle('on',slow);document.getAnimations().forEach(a=>a.playbackRate=slow?.4:1)}
onkeydown=e=>{if(e.composedPath()[0]!==e.target&&e.composedPath()[0].matches?.('input,textarea,select,[contenteditable]'))return;if(e.key==='Escape'){closePlay();$('#results').innerHTML='';return}if(e.target.matches('input,select')){if(e.key==='Enter'&&e.target.closest('.live .eco'))$('.live [data-calcula]').click();if(e.key==='Enter'&&e.target.id==='find')$('#results button')?.click();return}
 if(e.key===' '&&play){e.preventDefault();toggle();return}
 let k={ArrowLeft:'left',ArrowRight:'right','+':'more','=':'more','-':'less','0':'fit','/':'find'}[e.key];if(k){e.preventDefault();if(k==='find')$('#find').focus();else $('#'+k).click()}}
onhashchange=()=>{let id=location.hash.slice(1);id=ANTIGOS[id]||id;if(nodes[id])jump(id)}
