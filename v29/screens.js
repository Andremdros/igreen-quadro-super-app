(()=>{
const labels=['Home','Menu, Energia e Faturas','Conta vencida e conta paga','Pagamento','Carregamento, erro e sem internet']
const names=['Primeira visita|Um serviço|Dois serviços|Três serviços|Quatro serviços|Cinco serviços|Todos os serviços','Faturas sem serviço|Club|Ajuda|Perfil|Energia|Faturas|Conta por dentro','Início • vencida|Energia • vencida|Faturas • vencida|Início • paga|Energia • paga|Faturas • paga','Como pagar|Pix|Cartão|Boleto|Conta paga|Comprovante|Cartão recusado|Código Pix vencido|Pagamento em confirmação','Carregando|Uma parte falhou|Sem internet, com dados|Sem internet, sem dados|A tela não abriu|Entrar de novo|Localização desligada']
const heights=[[1394,1184,1117,1088,949,949,929],[868,896,1131,1068,1073,840,1015],[952,1144,846,952,1076,922],[844,844,844,844,844,844,760,760,760],[871,950,761,701,701,701,760]]
const pages={}
names.forEach((s,i)=>s.split('|').forEach((name,j)=>{const id=(i+1)+'.'+(j+1);pages[id]={name,id,h:heights[i][j],g:i+1,j:j+1}}))
const glyph={
home:'M3 11l9-8 9 8v10h-6v-7H9v7H3Z',receipt:'M5 2h14v20l-3-2-4 2-4-2-3 2ZM9 7h6M9 11h6M9 15h6',star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',help:'M5 17a9 9 0 1 1 4 3l-6 1Zm4-8a3 3 0 1 1 4 3l-1 2m0 3h.01',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21q1-7 9-7t9 7',bell:'M3 18h18M5 18V10a7 7 0 1 1 14 0v8m-9 3h4',bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',go:'m9 5 7 7-7 7',back:'m15 5-7 7 7 7',wallet:'M3 5h18v15H3ZM4 5l12-3v3m0 7h2',car:'M3 17v-5l2-6h14l2 6v5ZM4 12h16M6 17v2m12-2v2',phone:'M7 2h10v20H7Zm4 17h2',health:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',shield:'M12 2 4 5v7q1 7 8 10 7-3 8-10V5Z',download:'M12 2v15m-7-7 7 7 7-7M3 21h18',doc:'M5 2h10l4 4v16H5Zm4 9h6m-6 4h6',copy:'M9 8h12v14H9ZM5 17H3V3h12v1',lock:'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3',ok:'m4 12 5 5L20 6',warn:'M12 2 1 21h22Zm0 7v5m0 3h.1',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 5v7l4 3',card:'M2 5h20v14H2ZM2 9h20M6 14h4',pix:'M12 2 2 12l10 10 10-10ZM7 7l10 10M7 17 17 7',eye:'M1 12q11-16 22 0-11 16-22 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',food:'M4 2v7q3 5 6 0V2M7 2v20M19 2q-7 5-4 12h4V2v20',bag:'M5 7h14l2 14H3ZM9 9V5a3 3 0 0 1 6 0v4',case:'M2 7h20v14H2Zm6 0V3h8v4M8 7v14m8-14v14',wifi:'M2 2l20 20M2 10l4-3m5-1q7-1 11 4M5 14l4-2m-1 6 4-2m0 5h.1',pin:'M12 22Q3 13 4 9a8 8 0 1 1 16 0q1 4-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0',qr:'M2 2h7v7H2Zm12 0h7v7h-7ZM2 14h7v7H2Zm12 0v3h4v4h3m0-7h-1'}
const ic=(k,w=21)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24"><path d="${glyph[k]}"/></svg>`
const pic=(k,w)=>`<img src="${['dfedb3b93e.webp','a75622b42d.webp','v29/posto.webp','b600977575.webp','9ef4bdc069.webp','v29/pay.webp'][k]}" width="${w}" height="${w}" alt="">`
const box=(l,t,w,h,s='',cl='',to='')=>`<div class="vp ${cl}" style="left:${l}px;top:${t}px;width:${w}px;${h?'height:'+h+'px':''}" ${to?'data-vgo="'+to+'"':''}>${s}</div>`
const card=(t,h,s,cl='',to='')=>box(16,t,358,h,s,'vc '+cl,to)
const title=(t,s)=>box(16,t,358,30,s,'vtitle')
const go=(s,k='-',cl='')=>`<button class="${cl}" data-vgo="${k}">${s}</button>`
const btn=(s,k='-',white=false)=>go(s,k,'vb '+(white?'outline':''))
const duo=(a,b)=>'<div class="duo">'+a+b+'</div>'
const dot=(i,cl='')=>'<span class="vd '+cl+'">'+ic(i)+'</span>'
const line=(s,sub='')=>'<span class="grow">'+s+(sub?'<small>'+sub+'</small>':'')+'</span>'
const flex=(s,cl='')=>'<div class="vf '+cl+'">'+s+'</div>'
const rows=(a)=>a.map(([l,r])=>flex('<span class="grow">'+l+'</span><strong>'+r+'</strong>','vr')).join('')
const item=(i,s,sub='',k='-',cl='')=>go(dot(i,cl)+line(s,sub)+(k==='locked'?ic('lock',16):ic('go',17)),k,'vi')
const list=(y,a,h=69)=>card(y,h*a.length+12,a.map(([i,t,s,k])=>item(i,t,s,k)).join(''),'vl')
const client=t=>card(t,72,item('help','Já sou cliente','Não vejo meu serviço aqui','2.3'))
const head=(s,k='back')=>box(16,28,358,48,go(ic('back'),'back','vd white')+s,'vf vhead')
const foot=(s,h=148)=>`<div class="vfoot" style="height:${h}px">${s}</div>`
const amount=(a='212,30',sz=40)=>`<span class="vm" style="font-size:${sz}px"><span>R$ </span>${a.split(',')[0]}<span>,${a.split(',')[1]}</span></span>`
const flag=(state)=>['<span class="flag">Vence em 5 dias</span>','<span class="flag overdue">'+ic('warn',15)+' Venceu há 3 dias</span>','<span class="flag good">Paga em 5/12</span>'][state]
const entry=(n)=>box(16,28,358,48,'<span class="vd '+(n?'white ink':'green')+'">'+(n?'LF':'BS')+'</span>'+line(n?'Olá, Leandro':'Olá, Bia')+go(ic('bell'),'-','vd white'),'vf vhead '+(n?'whiteTxt':''))
const grad=box(0,0,390,206,'','vg')
const balance=(y,s)=>card(y,72,item('wallet','Saldos: R$ '+s+',95','Veja de onde vem cada valor'))
function nav(id,active=0){
 let home=['1.1','2.1','2.2','2.3','2.4'].includes(id)?'1.1':id[0]==='1'?id:id[0]==='3'?(id<'3.4'?'3.1':'3.4'):'1.5'
 let fat=home==='1.1'?'2.1':home==='3.1'?'3.3':home==='3.4'?'3.6':id==='5.3'?'5.4':'2.6'
 return '<div class="vn">'+['Início','Faturas','Club','Ajuda','Perfil'].map((s,i)=>go(ic(['home','receipt','star','help','user'][i])+s,[home,fat,'2.2','2.3','2.4'][i],i===active?'sel':'')).join('')+'</div>'
}
function offer(k,t,l,first=false,wide=false){
 let sub=first?['','Sem fidelidade. Traga seu número.','Carregue seu carro elétrico.','Médico por vídeo, desde R$ 19,90/mês.','Proteja sua casa e seu carro.','Pix, boletos e cartão no mesmo app.'][k]:['','Sem fidelidade','Carro elétrico','Médico por vídeo','Casa e carro',wide?'Pix, boletos e cartão':'Pix e cartão'][k]
 let label=first?['','Ver planos','Ver postos','Ver planos','Ver seguros','Abrir conta'][k]:'Contratar'
 return box(l,t,wide?358:173,wide?120:first?k<3?244:217:198,'<div class="vpic">'+pic(k,wide?98:108)+'</div><div class="vdesc">'+['','Celular','Eletroposto','Saúde','Seguros','iGreen Pay'][k]+'<small>'+sub+'</small>'+(first&&k<=2?'<small class="ink">'+(k===1?'+ R$ 50 ao ativar':'Com cashback')+'</small>':'')+'</div>'+flex(label+dot('go','green'),'va'),'vc offer '+(wide?'wide':''),k===2?'5.7':'-')
}
const categories=(y,lock)=>['Farmácias','Restaurantes','Lazer e viagens','Lojas'].slice(0,lock?4:2).map((s,i)=>box(i%2?201:16,y+116*Math.floor(i/2),173,lock?104:125,flex(dot(['health','food','case','bag'][i],'soft square')+(lock?ic('lock',16):''))+s+(lock?'':'<small>Ver descontos</small>'),'vc cats','-')).join('')
function services(y,count,status){
 return card(y,12+64*Math.ceil(count/2),['Energia','Celular','Eletroposto','Pay','Saúde','Seguros'].slice(0,count).map((s,i)=>go(dot(['bolt','phone','car','wallet','health','shield'][i],'soft square')+line(s,[status,'7,2 GB livres','R$ 40,00','R$ 20,00','Disponível','Ativo'][i]),['energy','-','5.7'][i]||'-',i===0?'soft '+(status==='Em dia'?'':'alert'):'')).join(''),'vs')
}
function home(id,j,state){
 if(id==='1.1')return entry(false)+card(92,400,'<img class="person" src="v29/bia.png"><div class="slogan">Pague menos<br>na conta<br>de luz<small>Você não instala<br>nada em casa.</small></div>'+box(8,178,342,214,flex('Exemplo de conta<s>R$ 284,70</s>','spread muted')+flex(amount('249,10',36)+'<span class="flag">− R$ 35,60 por mês</span>','spread')+btn('Simular meu desconto')+'<small>O desconto começa de 2 a 6 meses depois de contratar.</small>','vinner promo'),'vg')+title(516,'Conheça os serviços')+[1,2,3,4,5].map((k,i)=>offer(k,[572,572,842,842,1075][i],i%2?201:16,true,k===5)).join('')+client(1211)+nav(id)
 let count=j-1,one=count===1,off=id==='5.3',fail=id==='5.2',yr=one?28:0,y=94+(off?84:0),rest=y+(fail?245:248)+yr
 let s=grad+entry(true)
 if(off)s+=card(94,68,flex(dot('wifi','amber')+line('Você está sem internet','Estes dados são de hoje, às 9h10.')),'pad12')
 let main=flex((one?dot('bolt','soft'):ic('bolt'))+'Energia','ve '+(one?'one':''))+(fail?flex(dot('warn','amber')+line('Não conseguimos mostrar sua conta de luz','O problema é nosso. O resto do app funciona.'),'fail')+duo(btn('Tentar de novo','1.5'),btn('Pedir ajuda','2.3',true)):flex(state?'Conta de dezembro':'Conta de luz','muted due')+box(0,45+yr,340,32,flag(state),'vf end')+flex(amount()+go('Ver tudo '+ic('go',16),'energy','ink'),'spread')+'<small>'+ (state===1?'Multa e juros vêm na próxima conta.':state===2?'A próxima conta chega em janeiro.':off?'Para pagar, conecte à internet.':'Você economizou R$ 30,33 neste mês.')+'</small>'+duo(off?'<button disabled class="vb">Pagar</button>':btn(state===2?'Ver comprovante':'Pagar',state===2?'4.6':'4.1',state===2),btn('Ver conta',state||off?'-':'2.7',true)))
 s+=card(y,(fail?229:232)+yr,main,'vbill')
 if(!one){s+=services(rest,count,fail?'Não carregou':state===1?'Venceu dia 10':state===2?'Em dia':'Vence em 5 dias');rest+=28+64*Math.ceil(count/2)}
 s+=balance(rest,count<=2?135:count===3?175:210)
 if(!off){
 s+=title(rest+90,count===6?'Use seus descontos do Club':'Contrate também')
 if(count===6)s+=categories(rest+134,false)
 else{let ids=[[],[1,2,3,4,5],[2,3,4,5],[3,4,5],[4,3],[4]][count]
 s+=ids.map((k,i)=>{let wide=ids.length%2&&i===ids.length-1;return offer(k,rest+148+224*Math.floor(i/2)-(wide?(2+12*(i===0)):0)-(i===4?10:0),i%2?201:16,false,wide)}).join('')}
 }
 return s+nav(id)
}
const heading=s=>box(16,34,358,36,s,'vheading')
const servicesBtn=btn('Conhecer os serviços','1.1')
const fld=(l,v)=>'<label>'+l+go(v,'-','field29')+'</label>'
const notice=(i,t,s,actions='',amber=true)=>dot(i,(amber?'amber':'soft')+' big')+'<div class="vhead">'+t+'</div><p>'+s+'</p>'+actions
function menu(id,j){
 let pre=heading(['','Faturas','Club','Ajuda','Perfil'][j])+nav(id,j)
 if(j===1)return pre+card(92,322,box(8,8,342,158,box(55,28,232,160,flex(pic(0,44)+line(sk(83,10)+sk(56,8))+dot('lock','soft'))+sk(130,18)+sk(204,28),'vc demo'),'vpic')+box(16,181,326,120,'<div class="vhead">Suas contas vão aparecer aqui</div><p>Contrate um serviço e pague tudo por aqui.</p>'+servicesBtn,'none'))+title(434,'O que você vai poder fazer')+card(476,192,['Pagar todas as contas em um lugar','Entender cada valor cobrado','Baixar contas e comprovantes'].map((s,i)=>flex(dot(['receipt','doc','download'][i],'soft')+s)).join(''),'features')+client(684)
 if(j===2)return pre+card(92,323,flex(ic('lock',15)+'Abre com seu primeiro serviço','unlock')+'<div class="vheading">Descontos em<br>mais de 30 mil<br>lugares</div>'+box(264,44,80,80,'%','percent')+'<div class="tear"></div>Veja à vontade. Para usar, contrate um serviço.'+btn('Conhecer os serviços','1.1',true),'vg club29')+title(435,'Onde tem desconto')+categories(477,true)+client(713)
 if(j===3)return pre+card(92,280,'<img class="person" src="v29/sol.png">'+box(20,26,200,95,'Oi, eu sou a Sol.<div class="vheading">Como posso<br>ajudar?</div>')+box(8,156,342,116,fld('Escreva sua dúvida','Ex.: como funciona o desconto?'),'vinner'),'vg')+title(392,'Antes de contratar')+list(434,[['star','Qual serviço é para mim?'],['bolt','Como funciona o desconto na luz?'],['receipt','Como contrato um serviço?']])+box(16,668,358,54,btn('Falar com uma pessoa','-',true))+client(738)+title(830,'Quando você contratar')+list(872,[['clock','Acompanhar meu pedido','','locked'],['help','Ajuda de cada serviço','','locked']])
 return pre+card(92,162,flex('<span class="vd green bsize">BS</span>'+line('<span class="vtitle">Bia Souza</span>','Nenhum serviço contratado'))+btn('Conhecer os serviços','1.1',true),'profile29')+title(274,'Sua conta')+list(316,[['user','Meus dados'],['shield','Senha e segurança'],['card','Cartões para pagamento']])+title(554,'Do seu jeito')+list(596,[['eye','Tamanho da letra e tema'],['bell','Avisos']])+title(765,'Quando você contratar')+list(807,[['doc','Contratos e cancelamento','','locked']])+box(16,912,358,50,go('Sair da conta','sair','vexit'))
}
function energy(id,state){
 const paid=state===2,help=state===1?['Já paguei e ainda aparece','Não consigo pagar agora','Mudar ou cancelar']:['Por que recebo duas contas?','Mudar ou cancelar']
 return grad+head('Energia').replace('vf vhead','vf vhead whiteTxt')+card(94,210,flex('<span class="muted">Conta de dezembro</span>'+flag(state),'spread')+amount('212,30',44)+'<small>'+['Sem a iGreen, seriam R$ 242,63.','Multa e juros vêm na próxima conta.','A próxima conta chega em janeiro.'][state]+'</small>'+btn(paid?'Ver comprovante':'Pagar conta',paid?'4.6':'4.1',paid),'energy29')+['Ver conta','Baixar conta','Endereços'].map((s,i)=>box(16+i*123.5,320,111,96,dot(['receipt','download','home'][i],'soft')+s,'vc tile29',!i&&!state?'2.7':'-')).join('')+card(432,100,flex(pic(0,75)+line('Você já economizou<div class="vheading">R$ 85,41</div>em 3 contas')+ic('go')),'saved soft','-')+title(552,'Contas anteriores')+card(594,157,['Novembro','Outubro'].map((s,i)=>go(dot('ok','soft')+line(s,i?'Paga em 10/10':'Paga em 9/11')+(i?'R$ 187,15':'R$ 198,40')+ic('go',16),'-','vi')).join(''),'vl history29')+title(771,'Ajuda com energia')+list(813,help.map(t=>['help',t]))+nav(id)
}
function bills(id,state){
 const missing=t=>card(t,72,item('help','Não achei minha conta','Procure pelo CPF ou peça ajuda','2.3'))
 let s=heading('Faturas')+box(16,92,358,56,go('Para pagar',id,'on')+go('Pagas','-'), 'vtabs')+nav(id,1)
 if(state===2)return s+card(164,261,notice('ok','Tudo pago','As próximas contas chegam em janeiro.',btn('Ver contas pagas','-',true),false),'notice')+missing(441)
 return s+box(20,170,350,74,'<div class="muted">2 contas somam</div>'+amount('298,70'))+[0,1].map(i=>card(254+i*154,142,flex(pic(i?5:0,48)+line(i?'Cartão iGreen Pay':'Energia','Dezembro')+(i?'<span class="flag '+(state?'':'good')+'">Vence dia 15</span>':flag(state)))+flex(amount(i?'86,40':'212,30',32)+go('Ver conta',i||state?'-':'2.7','ink')+btn('Pagar',i?'-':'4.1',!!i),'payrow'),'inv')).join('')+(state?card(566,72,item('ok','Já paguei e ainda aparece','Envie o comprovante')):'')+missing(state?654:565)
}
const acct=['Conta','Energia, dezembro'],cost='R$ 212,30'
function detail(){
return head('Conta de dezembro')+card(92,263,flex('<span class="muted">Você paga</span>'+flag(0),'spread')+amount('212,30',44)+'<hr>'+rows([['Sem a iGreen','R$ 242,63'],['Seu desconto','<span class="ink">− R$ 30,33</span>'],['<strong>Total</strong>','<b>'+cost+'</b>']]),'detail29')+card(371,101,rows([['Vencimento','10 de dezembro'],['Endereço','R. dos Pinheiros, 870']]),'data29')+title(491,'O que você pode fazer')+list(534,[['copy','Copiar código para pagar','','copy'],['download','Baixar a conta em PDF']])+title(702,'Dúvidas sobre esta conta')+list(744,[['help','Por que recebo duas contas?'],['warn','Não concordo com o valor']])+foot(btn('Pagar R$ 212,30','4.1'),88)
}
function pay(j){
 let s=j===5?'':head(['','Pagar conta','Pagar com Pix','Trocar cartão','Pagar com boleto','','Comprovante','Pagar conta','Pagar com Pix','Pagamento'][j])
 const total=foot(flex('<span class="muted">Você paga</span>'+amount('212,30',32),'spread')+btn(j===1?'Gerar código Pix':'Pagar R$ 212,30',j===1?'4.2':'4.5'),135)
 if(j===1)return s+card(92,76,flex(pic(0,48)+line('Energia','Dezembro, vence dia 10')+'<strong>'+cost+'</strong>'),'inv firstinv')+title(186,'Como quer pagar?')+['Pix','Cartão de crédito','Boleto'].map((t,i)=>card(230+86*i,76,flex(dot(['pix','card','receipt'][i],'soft')+line(t,['Confirma na hora','Final 4821','Confirma em até 3 dias úteis'][i])+'<span class="radio29"></span>'),'method '+(!i?'chosen29':''),'4.'+(2+i))).join('')+card(494,76,flex(line('Usar meu cashback','Você tem R$ 135,95')+'<span class="switch29"></span>'),'method soft','-')+total
 if(j===2)return s+card(92,228,'<span class="muted">Conta de energia</span>'+amount()+flex(ic('clock')+'Vale por 30 minutos, até 11h12','amber tip29')+'<div class="code29">[código Pix de exemplo]</div>','pad29')+card(336,164,['Copie o código','Abra o app do seu banco','Escolha Pix copia e cola'].map((t,i)=>flex('<span class="vd soft">'+(i+1)+'</span>'+t)).join(''),'steps29')+box(16,516,358,46,go(ic('qr')+'Mostrar QR Code','-','vexit ink'))+foot('<small>Quando o Pix cair, esta tela muda sozinha.</small>'+btn(ic('copy')+'Copiar código Pix','copy')+btn('Já paguei','4.9',true),183)
 if(j===3)return s+card(92,432,fld('Número do cartão','0000 0000 0000 0000')+duo(fld('Validade','MM/AA'),'<div>'+fld('Código','000')+'<small>3 números atrás do cartão</small></div>')+fld('Nome no cartão','Como está escrito nele')+go('<span class="check29"></span>Guardar para as próximas contas','-','vf'),'pad29 form29')+total
 if(j===4)return s+card(92,238,'<span class="muted">Vence em 10 de dezembro</span>'+amount()+'<div class="code29">[código de barras de exemplo]</div>'+btn(ic('download')+'Baixar boleto em PDF','-',true),'pad29 boleto')+card(346,92,flex(ic('clock')+line('A confirmação leva até 3 dias úteis','Até lá, a conta aparece como “Aguardando”. Avisamos quando cair.')),'amber note29')+foot(btn(ic('copy')+'Copiar código','copy')+btn('Voltar para Faturas','2.6',true),154)
 if(j===5)return card(36,286,dot('ok','white ink')+'<div>Conta paga!</div>'+box(8,154,342,124,'Você economizou nesta conta'+amount('30,33')+'<small>Já são R$ 85,41 em 3 contas.</small>','vinner'),'vg success29')+card(338,191,rows([acct,['Você pagou',cost],['Forma','Pix'],['Quando','5/12, às 10h42']]),'data29')+foot(btn('Ver comprovante','4.6')+btn('Voltar ao início','3.4',true),154)
 if(j===6)return s+card(92,413,flex(dot('ok','soft')+line('Pagamento confirmado','5 de dezembro de 2026, às 10h42'),'ink')+amount()+'<hr>'+rows([acct,['Forma','Pix'],['Quem pagou','Leandro F.'],['CPF','•••.•••.•••-••'],['Quem recebeu','[Nome oficial]'],['Código','[Número]']]),'proof29')+foot(btn('Compartilhar')+btn(ic('download')+'Baixar em PDF','-',true),154)
 let i=j-7
 return s+card(92,i===2?236:210,notice(i?'clock':'card',['O cartão não foi aceito','O código Pix venceu','Estamos confirmando seu pagamento'][i],['Nada foi cobrado. Pague de outro jeito ou fale com seu banco.','Gere um novo para pagar. Se você já pagou, não pague de novo.','Não pague de novo. Avisamos assim que o banco responder.'][i]),'notice')+card(i===2?344:318,i===2?192:146,rows([acct,['Valor',cost],...[[['Cartão','Final 4821']],[['O código valia até','11h12']],[['Forma','Pix'],['Pedido em','5/12, às 11h15']]][i]]),'data29')+foot(btn(['Pagar com Pix','Gerar novo código','Voltar ao início'][i],i===2?'1.5':'4.2')+btn(['Trocar cartão','Já paguei','Pedir ajuda'][i],['4.3','4.9','2.3'][i],true),154)
}
function sk(w,h){return '<div class="sk" style="width:'+w+'px;height:'+h+'px"></div>'}
function status(id,j){
 if(j===1)return grad+entry(true)+card(94,210,'Buscando suas informações…'+sk(200,36)+sk(258,14)+duo(sk(157,54),sk(157,54)),'skeleton')+card(320,140,Array.from({length:4},()=>flex(sk(40,40)+'<div>'+sk(82,14)+sk(62,10)+'</div>')).join(''),'vs skeleton')+card(476,72,flex(sk(44,44)+'<div>'+sk(148,16)+sk(200,12)+'</div>'),'skeleton')+box(16,568,180,20,sk(165,20))+[16,201].map(x=>box(x,604,173,161,sk(157,84)+sk(94,16)+sk(120,12),'vc sktile')).join('')+nav(id)
 if(j<4)return home(id,5,0)
 let i=j-4
 return (j===7?head('Carregar o carro'):heading(j===6?'Entre de novo':'Faturas'))+card(92,i===1||i===2?349:284,notice(['wifi','warn','lock','pin'][i],['Você está sem internet','Não deu para abrir suas contas','Oi, Leandro','Sua localização está desligada'][i],['Suas contas aparecem aqui quando a conexão voltar.','O problema é nosso, não do seu celular. Tente de novo em alguns minutos.','Faz um tempo que você não usa o app. Isso protege sua conta, e nada foi perdido.','Ligue para ver os carregadores mais perto de você.'][i],btn(['Tentar de novo','Tentar de novo','Usar minha digital','Ligar localização'][i],i<2?'2.6':i===2?'digital':'-')+(i===1?btn('Pedir ajuda','2.3',true):i===2?btn('Digitar minha senha','senha',true):''),i<2),'notice')+(j===6?card(457,72,item('help','Não consigo entrar','Recupere seu acesso')):(j===7?card(392,182,fld('Ou procure pelo CEP','00000-000')+btn('Buscar','-',true),'searchcep'):'')+nav(id,j===7?0:1))
}
function screen(id){
 const {g,j,h}=pages[id],state=g===3?j>3?2:1:0
 const s=g===1?home(id,j,0):g===2?j<5?menu(id,j):j===5?energy(id,0):j===6?bills(id,0):detail():g===3?j%3===1?home(id,5,state):j%3===2?energy(id,state):bills(id,state):g===4?pay(j):status(id,j)
 return '<div class="vphone" data-screen29="'+id+'" style="height:'+h+'px">'+s+'</div>'
}
window.pdf29={pages,labels,screen}
})()
