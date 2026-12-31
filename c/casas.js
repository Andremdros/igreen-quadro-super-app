// A Home da Versão C, montada por blocos com uma regra só (veja HOME.md, "Regra de montagem").
// estado: {s:[serviços ativos], p:serviço pedido e não pago, analise:serviço pago em análise, paga:conta de luz do mês paga,
//  pagando:conta que está sendo paga ('luz'|'cel'|'seg'), esp:{conta:'Pix'|'Boleto'} aguardando pagamento, como:{conta:forma} depois de paga,
//  pay: tem conta Pay (true ou o saldo), saldo: saldo de recarga, recarga/pix: o que foi feito agora, mat: variação da tela do material}
const NUM={conta:212.30,sem:242.63,eco:30.33,anterior:212.94,parcela:189.90,saldo:92,pay:1248.90,gb:7.2,total:12}
const PEND={ // quadro 4.3: a primeira cobrança do pedido. Luz é a variação da conta da Enel, que pede o comprovante
 cel:{t:st=>st.s.length?'Falta pouco para ativar seu celular':'Falta pouco para você começar a economizar',motivo:'Falta pagar para seu chip ser enviado',falta:'Primeiro mês e entrega do chip',v:119.80,partes:[['Primeiro mês',99.90],['Entrega do chip',19.90]],quando:'Plano iGreen Total, 25 GB',pic:'a75622b42d',ok:'Agora preparamos o envio do seu chip.',an:'4.3d',vence:'09/10',para:'iGreen',pedido:'do chip'},
 seg:{t:()=>'Falta pouco para proteger seu carro',motivo:'Falta pagar para a seguradora analisar o pedido',falta:'Primeira parcela do seguro',v:189.90,partes:[['Primeira parcela',189.90]],quando:'BYD Dolphin Mini',pic:'9ef4bdc069',ok:'A seguradora começa a análise do pedido.',an:'3.12',vence:'09/10',para:'BP Seguradora',pedido:'do seguro'},
 luz:{t:st=>st.s.length?'Falta pouco para ativar sua luz':'Falta pouco para você começar a economizar',motivo:'Falta enviar o comprovante da conta da Enel',falta:'Conta da Enel de agosto em aberto',v:271.30,partes:[['Conta de agosto',271.30]],quando:'Venceu em 20/09. Se já pagou, envie o comprovante.',pic:'dfedb3b93e',ok:'',an:'2.14',cta:'Enviar comprovante',ir:'2.7b',pedido:'de luz'}}
// a cobrança que está na tela: conta de luz do mês ou o que falta pagar do pedido
const cobranca=k=>k==='luz'?{t:'Conta de luz, outubro',v:NUM.conta,vence:'11/10',para:'iGreen',ini:'pagar',fim:'pago'}:{t:PEND[k].falta,v:PEND[k].v,vence:PEND[k].vence,para:PEND[k].para,ini:'quitar',fim:'quitado'}
const FORMA=['pixconta','boleto','senha'],AGORA='06/10/2026, 14:32'
const PIC={luz:'dfedb3b93e',cel:'a75622b42d',seg:'9ef4bdc069',rec:'1f3ed103cf',club:'e45786ee38',saude:'b600977575',cash:'b6f821a524'}
const DE={economia:'luz',pagar:'luz',uso:'cel',apolice:'seg',club:'club'}
const PRINCIPAL={luz:'economia',cel:'uso',seg:'apolice',rec:'posto',club:'club'}
const svg=(d,w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true">${d.split('|').map(p=>`<path d="${p}"/>`).join('')}</svg>`
const IC={pix:'m12 3 9 9-9 9-9-9z|M7 8l5 5 5-5|M7 16l5-5 5 5',pagar:'M4 5v14|M8 5v14|M12 5v14|M16 5v14|M20 5v14',receber:'M12 4v12m-5-5 5 5 5-5M5 20h14',cartao:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z|M3 10h18M7 15h3',vai:'m9 6 6 6-6 6',x:'M18 6 6 18|m6 6 12 12',casa:'m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',fatura:'M5 2h14v20l-3-2-4 2-4-2-3 2Z|M9 7h6M9 11h6M9 15h4',grade:'M4 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z|M15 3h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z|M4 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z|M15 14h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z',eu:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0|M4 21a8 8 0 0 1 16 0',ok:'m5 12 5 5 9-10',relogio:'M12 6v6l4 2|M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'}
const din=n=>money(n).replace(/\s/g,'&nbsp;')

// ---------- a regra ----------
// 1. o que a pessoa pediu e não pagou vem antes de tudo; 2. depois vem o serviço com prazo mais perto;
// 3. sem prazo, vale a ordem-base; 4. só um painel aberto por vez; 5. o que ela não tem fica embaixo, em "Conheça também".
// recarga feita e não cobrada: só existe quando o Eletroposto diz que há pendência
const pendRec=st=>st?.el?.pend?{v:st.el.pend,onde:(st.el.pendDe?.p||'Estação Paulista')+', hoje'}:null
const urgencia=(k,st)=>k==='rec'&&pendRec(st)?60:Faturas.vencidas(st).some(f=>f.k===k)?100:k==='luz'&&!st.paga?50:k==='cel'&&NUM.gb/NUM.total<=.1?40:0
const ordena=st=>SERVICOS.filter(k=>st.s.includes(k)).sort((a,b)=>urgencia(b,st)-urgencia(a,st)||SERVICOS.indexOf(a)-SERVICOS.indexOf(b))
const estadoBase=id=>{const c=casaPorId[id];if(id==='4.16')return {s:[...(store.livre?.s||c.s)],p:store.livre?.p||''}
 if(c)return {s:[...c.s],p:c.p,venc:[...c.venc],pay:['4.1','4.20'].includes(id)};return {s:[...SERVICOS],p:'',pay:true}}
const casaDe=n=>n.p===4?n.base:n.p===5?'4.15':{'2.1':'4.2','3.1':'4.2','2.15':'4.4','3.17':'4.6','3.18':'4.6','3.19':'4.6'}[n.id]||'1.2'
const ehCasa=id=>/^4\.\d+$/.test(id)||['1.2','1.2d','2.1','3.1'].includes(id)||['comeco','depois','quitar','enel','pixchave','pixvalor','pixconfere'].includes(tipoDe[id])
// ---------- faturas: o módulo faz as telas; aqui só os endereços ----------
// fdia é o detalhe de uma conta em dia; fcomp e fnada são a lista em outra situação
const ehFatura=t=>!!t&&(Faturas.TELAS.includes(t)||t==='fdia')
const telaFatura=t=>t==='fdia'?'fdetalhe':t
Faturas.ir=(t,st,f)=>t==='casa'?st.casa||'1.2':alvo(t==='fdetalhe'&&f&&!f.dias&&f.grupo!=='paga'?'fdia':t,st)
const PAGOU={'4.27':[['frecusado'],['fcartao','frecusado']],'4.28':[['fbanco']],'4.29':[['fcompensa']]}
function entraFatura(t,x,de){
 if(t==='fdia'){const f=Faturas.lista(x).find(f=>f.id===x.fat);if(!f||f.dias)x.fat=(Faturas.lista(x).find(f=>f.grupo==='aberta')||f)?.id}
 // conta paga aberta direto (quadro parado ou busca): a forma é a do caminho daquela Home
 if(t==='fpago'&&!x.fs)for(const [q,d] of PAGOU[x.casa]||[]){Faturas.entra(q,x,d);de=q}
 Faturas.entra(telaFatura(t),x,de)}
// com conta vencida, o painel dela toma o lugar do painel do serviço. Mais de uma: a soma, até a pessoa escolher um serviço
const somaVencidas=(st,aba)=>!sobeVencida(st)&&Faturas.vencidas(st).length>1&&!ordena(st).includes(aba)
// com cashback e duas linhas de grade, o aviso não cabe na primeira tela: a conta vencida sobe para antes da grade
const sobeVencida=st=>Faturas.vencidas(st).length>0&&ordena(st).length>2&&Economia.conta(st).cashback>0
const vencidaAlta=st=>sobeVencida(st)?`<section class="fat-alta" aria-label="Contas vencidas"><div class="cs-painel">${Faturas.painel(st,Faturas.vencidas(st)[0].k,{todas:true})}</div></section>`:''
const painelDe=(k,st)=>(sobeVencida(st)&&Faturas.vencidas(st).some(f=>f.k===k)?'':Faturas.painel(st,k))||paineis[k](st)
// a conta do mês já paga pelas faturas não aparece mais como próxima
const pagaMes=(st,k)=>Faturas.lista(st).some(f=>f.id===k+'-10'&&f.grupo==='paga')
// no celular do painel vale a situação da pessoa agora; no quadro, a do próprio fluxo
const agora=n=>!!(play&&store.ctx&&route[index]===n.id)
const estadoDe=n=>{const st=agora(n)?store.ctx:{...estadoBase(casaDe(n)),casa:casaDe(n)};if(ehFatura(tipoDe[n.id])&&!agora(n))entraFatura(tipoDe[n.id],st);return ['depois','andamento'].includes(tipoDe[n.id])?{...st,analise:st.p||st.analise,p:''}:tipoDe[n.id]==='enel'?{...st,p:'luz',analise:''}:st}
const alvo=(t,st)=>casaPorId[st.casa]?.no[t]||{posto:'5.1',pendrec:'5.11c',recargas:'5.12',saldorec:'5.9',addsaldo:'5.9b',faturas:'1.3a',servicos:'1.3',comeco:'1.2d',quitar:'4.3a',quitado:'4.3b',depois:'4.3c',falhou:'4.3e',andamento:'4.3d',comprovante:'2.7b',...(['cel','seg'].includes(st.pagando)?{pixconta:'4.3g',boleto:'4.3h',senha:'4.3i'}:{pixconta:'4.4d',boleto:'4.4e',senha:'4.4f'})}[t]||CASAS.find(c=>c.no[t])?.no[t]
const bt=(t,k,cl='',mais='')=>`<button class="cs-bt ${cl}" data-to="${k}" ${mais}>${t}</button>`
const saldoRec=st=>st.saldo??(st.nova?0:NUM.saldo),saldoPay=st=>typeof st.pay==='number'?st.pay:st.pay?NUM.pay:null
const pagandoDe=(n,st)=>agora(n)&&st.pagando||(['4.3','4.17'].includes(n.base)?'cel':'luz')
const curto=n=>'R$ '+(n%1?n.toFixed(2).replace('.',','):n)
// Aguardando pagamento: a pessoa gerou o Pix ou o boleto e o dinheiro ainda não caiu
const espera=(k,st)=>{const c=cobranca(k),b=st.esp[k]==='Boleto',ja=st.avisou?.[k];return ja?`<div class="cs-prazo cs-espera"><span>Conferindo o pagamento<small>Você avisou que pagou. Não pague de novo</small></span><strong>${din(c.v)}</strong></div>`+bt('Acompanhar',alvo(b?'boleto':'pixconta',{...st,pagando:k}),'',`data-k="${k}"`): `<div class="cs-prazo cs-espera"><span>Aguardando pagamento<small>${b?'Boleto gerado, vence em '+c.vence:'Código Pix gerado'}</small></span><strong>${din(c.v)}</strong></div>`+bt(b?'Ver boleto':'Ver código Pix',alvo(b?'boleto':'pixconta',{...st,pagando:k}),'',`data-k="${k}"`)}

// ---------- blocos ----------
const topoCasa=()=>originalHome.slice(0,originalHome.indexOf('<div class="card rapidas">')).replace('<b>Rafael</b>',()=>'<b>'+pessoa().split(' ')[0]+'</b>')
const blocoPend=st=>{const p=PEND[st.p],e=st.esp?.[st.p];return `<div class="cs-pend"><div class="cs-pendt"><h2>${p.t(st)}</h2>${img(p.pic,'')}</div><p class="cs-motivo">${p.motivo}</p>${e?espera(st.p,st):`<div class="cs-falta cs-partes"><small>${p.quando}</small>${p.partes.map(([t,v])=>`<span>${t}<b>${din(v)}</b></span>`).join('')}${p.partes.length>1?`<span class="tot">Total<strong>${din(p.v)}</strong></span>`:''}</div>${bt(p.cta||'Pagar agora',p.ir||alvo('quitar',st))}`}</div>`}
const blocoAnalise=st=>{const p=PEND[st.analise];return `<div class="cs-analise"><span class="cs-ok">${svg(IC.relogio,22)}</span><span><b>Pedido ${p.pedido} em andamento</b><small>${st.analise==='luz'?'Estamos conferindo seus documentos':'Pagamento confirmado'}</small></span>${p.an?`<button data-to="${p.an}">Ver andamento</button>`:''}</div>`}
const prazo=(t,s,v)=>`<div class="cs-prazo"><span>${t}<small>${s}</small></span><strong>${v}</strong></div>`
const titPainel=(k,rot,valor,sub)=>`<div class="cs-tit"><div><small>${rot}</small><div class="cs-num">${valor}</div><p>${sub}</p></div>${img(PIC[k],'')}</div>`
const paineis={
 luz:st=>(st.esp?.luz?espera('luz',st)+bt('Ver economia',alvo('economia',st),'sec'):st.paga?prazo('Conta de luz de outubro','Paga hoje','Paga')+bt('Ver economia',alvo('economia',st)):prazo('Conta de luz de outubro','Vence em 5 dias, 11/10',din(NUM.conta))+bt('Pagar luz com Pix',alvo('pixconta',{...st,pagando:'luz'}),'','data-k="luz"')+`<div class="cs-dupla">${bt('Outra forma',alvo('pagar',st),'sec')+bt('Ver economia',alvo('economia',st),'sec')}</div>`),
 cel:st=>titPainel('cel','Internet disponível','7,2&nbsp;GB','de 12 GB no Plano Start')+`<div class="cs-gb"><i style="--w:60%"></i></div>`+prazo('Renova em 15/10','Você já usou 4,8 GB','Restam 60%')+bt('Ver uso da internet',alvo('uso',st)),
 seg:st=>titPainel('seg','Seguro ativo',car().split(' • ')[0],'Placa '+(car().split(' • ')[1]||''))+(pagaMes(st,'seg')?prazo('Parcela de outubro','Paga hoje','Paga'):prazo('Próxima parcela','Vence em 20/10',din(NUM.parcela)))+`<div class="cs-dupla">${bt('Pedir assistência','3.18')+bt('Ver seguro',alvo('apolice',st),'sec')}</div>`,
 rec:st=>{const n=st.nova&&!saldoRec(st),q=pendRec(st);return (q?`<div class="cs-prazo cs-espera"><span>Recarga não cobrada<small>${q.onde}. Pague para carregar de novo</small></span><strong>${din(q.v)}</strong></div>`+bt('Pagar pendência',alvo('pendrec',st)):'')+(n?titPainel('rec','Pronto para recarregar','1,2&nbsp;km','até o carregador livre mais perto')+prazo('Estação Paulista, C-01','60 kW. Você só paga pelo que usar',din(1.89)+'/kWh')+bt('Encontrar carregador',alvo('posto',st)):titPainel('rec','Saldo para recarregar',din(saldoRec(st)),'Você só paga pelo que usar')+prazo('Carregador livre a 1,2 km','Estação Paulista, C-01, 60 kW',din(1.89)+'/kWh')+`<div class="cs-dupla">${bt('Encontrar carregador',alvo('posto',st),q?'sec':'')+bt('Ver recargas',alvo('recargas',st),'sec')}</div>`)},
 club:st=>titPainel('club','Perto de você','4 parceiros','com desconto para usar hoje')+prazo('Pizzaria parceira','Mostre o app no caixa','50%')+bt('Ver descontos',alvo('club',st))
}
// o painel aberto: o que a pessoa escolheu ou, na abertura, o mais urgente
const selAba=(st,aba)=>{const l=ordena(st);return l.includes(aba)?aba:l[0]}
const blocoServ=(st,aba)=>{const l=ordena(st),todas=somaVencidas(st,aba),sel=todas?'':selAba(st,aba)
 return `<section class="cs-serv"><h2 class="cs-h">O que você quer resolver hoje?</h2>${Economia.grade(st,sel)}<div class="cs-painel" data-sv-painel="${sel||'todas'}" ${l.length>1?'role="tabpanel"':''}>${todas?Faturas.painel(st,'',{todas}):painelDe(sel,st)}</div></section>${todas?'':Faturas.entrada(st)}`}
const blocoComeco=foco=>{ // sem serviço ativo: o que dá para resolver
 let s=originalHome.slice(originalHome.indexOf('<div class="alvos"'));s=s.slice(0,s.indexOf('</section>'))
 if(foco!=='seg')s=s.replace(/<div class="card painel"[\s\S]*$/,'') // a simulação da luz já está no primeiro cartão
 const p=line('9ef4bdc069','Seguro de carro','Compare preços e coberturas sem compromisso.')+action('Conhecer seguro','3.2',true)
 return '<section><h2 class="cs-h">Por onde você quer começar?</h2>'+s.replace('role="tabpanel">','role="tabpanel">'+p).replace(/data-a="(.*?)" aria-selected=".*?"/g,(_,k)=>'data-a="'+k+'" aria-selected="'+(k===foco)+'"')+'</section>'}
const CONHECA={luz:['Conta de luz','Pague menos todo mês','data-to="1.2a"'],cel:['Celular','Chip e internet da iGreen','data-ir="tapres"'],seg:['Seguro de carro','Compare preços e coberturas','data-to="1.2b"'],rec:['Recarga','Carregadores perto de você','data-to="1.2f"'],club:['Club','Descontos em lojas e restaurantes','data-to="1.2c"'],saude:['Saúde','Em breve. Atendimento médico pelo celular','data-breve="Saúde"'],cash:['Cashback','Em breve. Dinheiro de volta em faturas e recargas','data-breve="Cashback"']}
const linhaServ=(k,x)=>`<button ${x[2]}>${img(PIC[k],'')}<span>${x[0]}<small>${x[1]}</small></span>${svg(IC.vai,18)}</button>`
const faltam=st=>[...SERVICOS,'saude','cash'].filter(k=>!(k==='cash'&&Economia.conta(st).cashback))
 .filter(k=>!st.s.includes(k)&&k!==st.p&&k!==st.analise)
const blocoConheca=(st,tira=[])=>`<section class="cs-mais"><h2>Conheça também</h2><div class="cs-lista">${faltam(st).filter(k=>!tira.includes(k)).slice(0,3).map(k=>linhaServ(k,CONHECA[k])).join('')}<button class="todos" data-to="${alvo('servicos',st)}">Ver todos os serviços</button></div></section>`
const fimCasa=(st,rever=true)=>{let s=originalHome.slice(originalHome.indexOf('<section><h2>Dúvidas frequentes'));if(!rever)s=s.replace(/<button[^>]*data-old="rever"[\s\S]*?<\/button>/,'');return s.replace('data-old="rever"','data-to="'+alvo('comeco',st)+'"').replace('Rever o guia rápido','Rever os primeiros passos')}
// barra de baixo e Carteira: barra.js. Aqui só os endereços e os valores, que são os mesmos da Home
Barra.ir=(k,st)=>({inicio:st.casa||'1.2',servicos:alvo('servicos',st),carteira:alvo('faturas',st),perfil:'1.3b',ajuda:'1.3c'})[k]||alvo(k,st)
Object.assign(Barra.dados,{conta:NUM.conta,anterior:NUM.anterior,parcela:NUM.parcela,saldoRecarga:NUM.saldo,saldoPay:NUM.pay})
const stBarra=st=>({...st,saldo:saldoRec(st)}) // quem acabou de se cadastrar tem saldo zero e nenhuma recarga
// o botão muda com a forma escolhida: no Pix e no boleto a pessoa recebe um código, no cartão confere e põe a senha
const botaoForma=st=>{const i=+store.light||0;return `<button class="action" data-forma data-to="${alvo(FORMA[i],st)}">${rotuloForma[i]}</button>`}
const rotuloForma=['Gerar código Pix','Gerar boleto','Continuar com cartão']
const folhaPagar=st=>{const c=PEND[st.p]||PEND.cel;return drawer(heading(c.falta,c.quando)+`<div class="cs-total">${din(c.v)}</div>`+(c.partes.length>1?rows(...c.partes.map(([t,v])=>[t,din(v)])):'')+radio('light',formas)+botaoForma({...st,pagando:st.p||'cel'})+action('Agora não',st.casa))}
// "Pagar de outra forma" mostra o que sobra: a pessoa já passou pelo Pix (ou pelo boleto). Quem vem de uma lista de contas vê as três
const foraDe=(n,st)=>agora(n)?st.fora??0:0
const comForma=(i,f)=>{const era=store.light;store.light=i;const h=f();store.light=era;return h}
const radioFormas=f=>f<0?radio('light',formas):radio('light',formas).replace(new RegExp('<label class="choice"><input type="radio" name="[^"]*" data-key="light" value="'+f+'"[\\s\\S]*?</label>'),'')
const formas=['Pix<small>Você copia o código e paga no seu banco</small>','Boleto<small>Pode levar até 3 dias úteis</small>','Cartão<small>Mastercard •••• 4821</small>']
// ---------- Pix ----------
const linhaSaldo=st=>`<div class="row cs-saldo${payParte.oculto()?' pay-oculto':''}">Saldo Pay<span>${payParte.saldo(din(saldoPay(st)??0))+payParte.olho()}</span></div>`
const campoSenha=()=>`<label class="field">Senha do app<input type="password" autocomplete="off" maxlength="40" data-key="senhaapp" placeholder="A senha de entrar no app"><span class="err" role="alert"></span></label>`
const pixDados=()=>({chave:safe(store.pixchave||'maria.souza@example.com'),v:Number(String(store.pixvalor||'50,00').replace(/\./g,'').replace(',','.')),nome:'Maria Souza'})
const folhaPix=(t,st)=>{const d=pixDados(),campo=(k,l,v,ph)=>`<label class="field">${l}<input autocomplete="off" ${k==='pixvalor'?'inputmode="decimal"':''} maxlength="60" data-key="${k}" value="${safe(v)}" placeholder="${ph}"><span class="err" role="alert"></span></label>`,sai=action('Cancelar',st.casa)
 return drawer(t==='pixchave'?heading('Fazer um Pix','Para quem você quer enviar?')+campo('pixchave','Chave Pix',store.pixchave||'','Celular, e-mail ou CPF')+linhaSaldo(st)+`<button class="action" data-confere="pixchave" data-to="${alvo('pixvalor',st)}">Continuar</button>`+sai
 :t==='pixvalor'?heading('Quanto você quer enviar?','Para '+d.nome+'. Chave: '+d.chave)+campo('pixvalor','Valor do Pix (R$)',store.pixvalor||'','0,00')+linhaSaldo(st)+`<button class="action" data-confere="pixvalor" data-to="${alvo('pixconfere',st)}">Continuar</button>`+action('Voltar',alvo('pixchave',st))+sai
 :heading('Confira o Pix')+`<div class="cs-total">${din(d.v)}</div>`+rows(['Para',d.nome],['Chave',d.chave],['Quando','Agora'])+campoSenha()+`<button class="action" data-confere="senhaapp" data-to="${alvo('pixok',st)}">Enviar Pix</button>`+action('Voltar',alvo('pixvalor',st))+sai)}
// ---------- folhas que abrem por cima da tela ----------
const fechaFolha=(t='Entendi',main=true)=>`<button data-dismiss class="${main?'action':'alt'}">${t}</button>`
const linhaConta=c=>`<button class="cs-aberta" data-to="${Barra.ir(c.ir,store.ctx)}" ${c.esp?`data-k="${c.k}"`:''}${c.fat?` data-fat="${c.fat}"`:''}>${img(PIC[c.k],'')}<span><b>${c.t}</b><small>${c.s}</small></span><strong>${din(c.v)}</strong>${svg(IC.vai,18)}</button>`
const convitePay=st=>st.payAnalise?drawer(heading('Sua conta Pay está em análise','Quando estiver pronta, o Pix e o cartão aparecem aqui.')+fechaFolha()):drawer(heading('Conta Pay grátis','Serve para Pix, pagar outros boletos, receber e cartão. Seus serviços funcionam sem ela.')+action('Abrir minha conta',alvo('abrirpay',st),true)+fechaFolha('Agora não',false))
const folhaContas=st=>{const l=Barra.contas(stBarra(st)).agora,tem=saldoPay(st)!=null
 if(!l.length&&!tem)return convitePay(st)
 return drawer(heading('Pagar',l.length?(l.length>1?'Suas contas em aberto.':'Sua conta em aberto.')+' Você não precisa da conta Pay para pagar aqui.':'Nenhuma conta sua em aberto.')+l.map(linhaConta).join('')+(tem?linhaSaldo(st):'')+`<button class="alt" data-outroboleto>Pagar outro boleto</button>`+fechaFolha('Agora não',false))}
const folhaIdioma=()=>drawer(heading('Região e idioma')+rows(['Região','Brasil'],['Idioma','Português'])+txt('Por enquanto, o app está só em português.')+fechaFolha())
const folhaEnvia=id=>drawer(heading('Enviar comprovante','Por onde você quer enviar?')+[['WhatsApp','Abre o WhatsApp do seu celular'],['E-mail','Abre o e-mail do seu celular'],['Salvar no celular','Comprovante salvo no celular']].map(([t,m])=>`<button class="alt" data-aviso="${m}">${t}</button>`).join('')+`<button class="alt" data-comp="${id}">Voltar ao comprovante</button>`)
function casa(n){
 const st=estadoDe(n),foco=n.id==='3.1'||agora(n)&&st.foco==='seg'?'seg':'luz',aba=agora(n)?store.aba:'',tem=st.s.length>0,alto=agora(n)&&st.foco==='luz'&&!tem&&!st.p&&!st.analise,retoma=agora(n)&&st.guia&&!tipoDe[n.id]?.includes('comeco')&&n.id!=='1.2d'?Passos.retomar({...st,passos:Passos.memoria()}):''
 return '<div class="content cs">'+topoCasa()+(st.p?blocoPend(st):'')+(st.analise?blocoAnalise(st):'')+Economia.primeiro(st)+vencidaAlta(st)+(alto?retoma:'')+(store.resume&&nodes[store.resume]&&(agora(n)||['2.1','3.1'].includes(n.id))?`<div class="cs-retoma">${bt('Continuar: '+nodes[store.resume].title,store.resume,'sec')}</div>`:'')+(tem?blocoServ(st,aba):st.p||st.analise||alto?'':blocoComeco(foco))+(alto?'':retoma)+blocoConheca(st,tem||st.p||st.analise?[]:alto?['luz']:['luz','cel','seg','rec'])+fimCasa(st,!retoma)+'</div>'+Barra.barra('inicio',st)+(n.id==='1.2d'||tipoDe[n.id]==='comeco'?'<div class="passos-camada">'+folhaComeco(agora(n)?{...st,passos:Passos.memoria()}:st)+'</div>':'')+(tipoDe[n.id]==='quitar'?'<div class="cs-folha">'+folhaPagar(st)+'</div>':/^pix(chave|valor|confere)$/.test(tipoDe[n.id])?'<div class="cs-folha">'+folhaPix(tipoDe[n.id],st)+'</div>':'')
}

// ---------- telas de detalhe ----------
const pagePlain=(back,s,pe='')=>back+'<div class="page">'+s+(pe?'<div class="foot">'+pe+'</div>':'')+'</div>'
const luzConteudo=st=>heading('Sua conta de luz','Enel SP • Conexão ativa')+`<div class="darkcard cs-escuro"><small>Você economizou em outubro</small><h2>${din(NUM.eco)}</h2>${st?.paga?'Conta de outubro paga':Faturas.CONFIRMA.includes(Faturas.situacao(st||{},'luz-10'))?'Conta de '+din(NUM.conta)+', pagamento em confirmação':st?.esp?.luz?'Conta de '+din(NUM.conta)+', aguardando pagamento':'Conta de '+din(NUM.conta)+', vence em 11/10'}</div>`+paper(h('Como chegamos nesse valor')+rows(['Sem desconto',din(NUM.sem)],['Com a iGreen',din(NUM.conta)],['Você economizou',din(NUM.eco)]))+Economia.resumo(st||{s:['luz']})+paper(h('Meses anteriores')+row('Setembro',din(NUM.anterior)))
const compBt=id=>`<button class="alt" data-comp="${id}">Ver comprovante</button>`
// código de exemplo: não é de banco nenhum e não paga nada
const codigo={Pix:v=>'00020126IGREEN0000005204000053039865406'+v.toFixed(2)+'5802BR6009SAO PAULO6304IGRN',Boleto:v=>'00000.00000 12345.678901 23456.789012 3 0000'+String(Math.round(v*100)).padStart(10,'0')}
const caixaCodigo=(t,c)=>paper(h(t)+`<p class="cs-codigo">${c}</p>`)
const copiar=`<button type="button" class="action" data-aviso="Código copiado">Copiar código</button>`
const selo=(t,s)=>`<div class="cs-analise cs-selo"><span class="cs-ok">${svg(IC.relogio,22)}</span><span><b>${t}</b><small>${s}</small></span></div>`
// Notificações: só o que a Home e a Carteira já dizem sobre esta pessoa
const novidades=st=>{const l=[];if(st.corrigir)l.push(['conta','Seu pedido precisa de você','Falta corrigir uma pendência',st.corrigir])
 for(const c of Barra.contas(stBarra(st)).agora)l.push([PIC[c.k],c.t,c.s,Barra.ir(c.ir,st),c.esp?c.k:'',c.fat])
 if(st.analise)l.push([PIC[st.analise],'Pedido '+PEND[st.analise].pedido+' em andamento',st.analise==='luz'?'Estamos conferindo seus documentos':'Pagamento confirmado',PEND[st.analise].an])
 if(st.s.includes('luz'))l.push([PIC.luz,'Você economizou '+din(NUM.eco),'Na conta de luz de outubro',alvo('economia',st)])
 if(st.s.includes('cel'))l.push([PIC.cel,'Sua internet renova em 15/10','Restam 7,2 GB',alvo('uso',st)])
 return l}
function detalhe(n,back){
 const t=tipoDe[n.id]||{'1.3':'servicos','1.3d':'avisos'}[n.id],st=estadoDe(n),inicio=action('Voltar ao início',st.casa,true),c=t==='quitado'&&agora(n)&&PEND[st.pagando]||PEND[st.p]||PEND[st.analise]||PEND.cel
 switch(t){
 case 'economia':return pagePlain(back,luzConteudo(st)+Faturas.entrada(st,'luz'),(st.paga||Faturas.CONFIRMA.includes(Faturas.situacao(st,'luz-10'))?'':st.esp?.luz?bt(st.esp.luz==='Boleto'?'Ver boleto':'Ver código Pix',alvo(st.esp.luz==='Boleto'?'boleto':'pixconta',{...st,pagando:'luz'}),'','data-k="luz"'):action('Pagar com Pix',alvo('pixconta',{...st,pagando:'luz'}),true).replace('data-to','data-k="luz" data-to')+action('Pagar de outra forma',alvo('pagar',st)))+action('Voltar ao início',st.casa,!!st.paga))
 case 'pagar':return pagePlain(back,luzConteudo(st))+drawer(heading('Pagar a conta de luz','Outubro • vence em 11/10')+`<div class="cs-total">${din(NUM.conta)}</div>`+comForma(agora(n)?+store.light||0:1,()=>radioFormas(foraDe(n,st))+botaoForma({...st,pagando:'luz'}))+action('Agora não',st.casa))
 case 'pago':return pagePlain(back,'<div class="center">'+stamp()+heading('Conta de luz paga','O comprovante fica na Carteira.')+'</div>'+paper(rows(['Valor',din(NUM.conta)],['Conta','Outubro • Enel SP'],['Forma',st.como?.luz||'Pix'])),inicio+compBt('luz10')+action('Ver carteira',alvo('faturas',st)))
 case 'pixconta':case 'boleto':{const k=pagandoDe(n,st),q=cobranca(k),b=t==='boleto'
 if(agora(n)&&st.avisou?.[k])return pagePlain(back,'<div class="center">'+heading('Estamos conferindo seu pagamento','Não pague de novo enquanto isso.')+'</div>'+paper(rows([q.t,din(q.v)],['Situação','Em confirmação']))+txt(b?'O banco pode levar até 3 dias úteis para confirmar. A conta só fica paga depois disso.':'A conta só fica paga quando o banco confirmar.'),inicio+`<button type="button" class="alt" data-japaguei="">Ainda não paguei</button>`)
 return pagePlain(back,heading(b?'Boleto gerado':'Pague com Pix',q.t)+`<div class="cs-total">${din(q.v)}</div>`+selo('Aguardando pagamento',b?'Vence em '+q.vence+'. Pode levar até 3 dias úteis para confirmar':'A conta só fica paga quando o Pix cair')+caixaCodigo(b?'Código do boleto':'Pix copia e cola',codigo[b?'Boleto':'Pix'](q.v))+txt('Copie o código e pague no app do seu banco. Você acompanha na Home e na Carteira.'),copiar+`<button type="button" class="alt" ${k==='luz'?`data-fat="luz-10" data-to="${alvo(b?'fcompensa':'fconfere',st)}"`:`data-japaguei="${k}"`}>${b?'Já paguei o boleto':'Já paguei'}</button>`+action('Pagar de outra forma',alvo(q.ini,st))+action('Voltar ao início',st.casa))}
 case 'senha':{const q=cobranca(pagandoDe(n,st));return pagePlain(back,heading('Confira e pague',q.t)+`<div class="cs-total">${din(q.v)}</div>`+paper(rows(['Cartão','Mastercard •••• 4821'],['Para',q.para],['Vencimento',q.vence]))+paper(campoSenha()),`<button class="action" data-confere="senhaapp" data-to="${alvo(q.fim,st)}">Pagar ${din(q.v)}</button>`+action('Pagar de outra forma',alvo(q.ini,st)))}
 case 'pixok':{const d=agora(n)&&st.pix||pixDados();return pagePlain(back,'<div class="center">'+stamp()+heading('Pix enviado','O comprovante fica na Carteira.')+'</div>'+paper(rows(['Valor',din(d.v)],['Para',d.nome],['Chave',d.chave],['Quando',AGORA])),inicio+compBt('pix'))}
 case 'cashback':return pagePlain(back,Economia.telaCashback(st),inicio)
 case 'avisos':{const l=novidades(st);return pagePlain(back,heading('Notificações')+(l.length?`<div class="cs-lista">${l.map(([p,a,b,k,q,f])=>`<button data-to="${k}" ${q?`data-k="${q}"`:''}${f?` data-fat="${f}"`:''}>${img(p==='conta'?'530a9345d0':p,'')}<span>${a}<small>${b}</small></span>${svg(IC.vai,18)}</button>`).join('')}</div>`:paper('<div class="center">'+img('8f4d802833')+h('Nenhuma novidade por enquanto')+txt('Quando algo mudar nos seus serviços, aparece aqui.')+'</div>')),inicio)}
 case 'uso':return pagePlain(back,heading('Sua internet','Plano Start • (11) •••••-4321')+paper('<div class="cs-roda" style="--p:60"><div><strong>7,2 GB</strong><span>disponíveis de 12 GB</span></div></div>')+paper(rows(['Restam','60%'],['Você já usou','4,8 GB'],['Renova em','15/10'],['Mensalidade',din(59.9)]))+Faturas.entrada(st,'cel'),inicio)
 case 'apolice':return pagePlain(back,heading('Seu seguro','BP Seguradora • Premium')+`<div class="paper cs-carro">${img('17cb4468','')}<div><strong>${car().split(' • ')[0]}</strong><small>${car().split(' • ')[1]||''}</small>${tag('Seguro ativo')}</div></div>`+paper(rows(...(pagaMes(st,'seg')?[['Parcela de outubro','Paga hoje']]:[['Próxima parcela',din(NUM.parcela)],['Vence em','20/10']]),['Franquia em batidas','R$ 4.800']))+paper(line('c22ce37a','Apólice','BP Seguradora • EX-2026',actionSmall('Abrir','3.17')))+Faturas.entrada(st,'seg'),action('Pedir assistência','3.18',true)+action('Avisar sinistro','3.17a')+action('Voltar ao início',st.casa))
 case 'club':return pagePlain(back,heading('Seu Club','4 parceiros perto de você')+`<div class="darkcard cs-escuro"><small>Pizzaria parceira</small><h2>50% de desconto</h2>Mostre o app no caixa</div>`+paper(['Coco Bambu','Cinemark','Drogasil','Domino’s'].map((s,i)=>row(s,['Restaurante','Cinema','Farmácia','Pizzaria'][i])).join('')),inicio)
 case 'andamento':return pagePlain(back,heading('Pedido do chip','Plano iGreen Total, 25 GB')+timeline([['Pagamento confirmado',din(PEND.cel.v)],['Chip em preparação','Avisamos quando sair para entrega'],['Entrega do chip','No endereço do seu cadastro'],['Internet liberada','Depois de ativar o chip']],1),inicio)
 case 'servicos':return pagePlain(back,heading('Serviços',st.s.length?'O que você tem e o que pode conhecer.':'Simule primeiro. Decida depois.')+(st.corrigir?paper(h('Seu pedido precisa de você')+txt('Falta corrigir uma pendência para continuar.')+action('Corrigir agora',st.corrigir,true)):'')+(st.analise?blocoAnalise(st):'')+(st.s.length?`<h3 class="cs-sub">Seus serviços</h3><div class="cs-lista forte">${ordena(st).map(k=>linhaServ(k,[CONHECA[k][0],{luz:'Economia de '+din(NUM.eco)+' neste mês',cel:'7,2 GB disponíveis',seg:'Seguro ativo',rec:st.nova&&!saldoRec(st)?'Pronto para a primeira recarga':'Saldo de '+din(saldoRec(st)),club:'4 parceiros perto de você'}[k],`data-to="${alvo(PRINCIPAL[k],st)}"`])).join('')}</div><h3 class="cs-sub">Conheça também</h3>`:'')+`<div class="cs-lista">${faltam(st).map(k=>linhaServ(k,CONHECA[k])).join('')}</div>`)
 case 'quitado':return pagePlain(back,'<div class="center">'+stamp()+heading('Pagamento confirmado',c.ok)+'</div>'+paper(rows(...c.partes.map(([t,v])=>[t,din(v)]),['Total',din(c.v)],['Forma',st.como?.[agora(n)?st.pagando||'cel':'cel']||'Pix'])),action('Voltar ao início',casaPorId[st.casa]?.no.depois||st.casa,true)+compBt('pedido')+action('Ver carteira',alvo('faturas',st)))
 case 'falhou':{const f=st.p?[c.falta,c.v,alvo('quitar',st),'Seu pedido continua salvo.']:n.base==='4.3'&&!agora(n)?[PEND.cel.falta,PEND.cel.v,'4.3a','Seu pedido continua salvo.']:['Conta de luz, outubro',NUM.conta,alvo('pagar',st),'A conta continua em aberto.']
 return pagePlain(back,'<div class="center">'+stamp('warn')+heading('Pagamento não concluído','Nada foi cobrado. '+f[3])+'</div>'+paper(rows([f[0],din(f[1])],['Forma',pay[store.light||0]])),action('Tentar de novo',f[2],true)+action('Voltar ao início',st.casa))}
 }
}
const temBarra=t=>['economia','uso','apolice','club','servicos','andamento'].includes(t)

// ---------- seletor: liga e desliga serviços ----------
const seletor=()=>{const st=play&&store.ctx||estadoBase('4.16');return `<div class="cs-seletor"><b>Monte a Home</b><p>Ligue o que a pessoa tem.</p><div>${SERVICOS.map(k=>`<button data-sv="${k}" aria-pressed="${st.s.includes(k)}">${nomeServ[k]}</button>`).join('')}</div><p>Pediu e não pagou</p><div>${[['','Nada'],['cel','Celular'],['seg','Seguro'],['luz','Luz (Enel em aberto)']].map(([k,t])=>`<button data-svp="${k}" aria-pressed="${(st.p||'')===k}">${t}</button>`).join('')}</div></div>`}
function montaHome(d){
 const st=play&&store.ctx||estadoBase('4.16'),s=new Set(st.s);let p=st.p||''
 if(d.sv){s.has(d.sv)?s.delete(d.sv):s.add(d.sv);if(s.has(p))p=''}else{p=d.svp;s.delete(p)}
 store.livre={s:SERVICOS.filter(k=>s.has(k)),p};store.ctx={...store.livre,casa:'4.16'};store.aba='';save()
 if(play&&selected==='4.16'){running=false;index=route.lastIndexOf('4.16',index);const y=$('.live .content')?.scrollTop||0;enter();running=false;refresh();$('.live .content').scrollTop=y}
 else if(play){running=false;choose('4.16')}
 else updateNode('4.16')
 all('.cs-seletor').forEach(e=>e.outerHTML=seletor())
}
function abreAba(k){
 const st=store.ctx,l=ordena(st);if(!l.includes(k))return
 const antes=l.indexOf($('.live [data-sv-painel]')?.dataset.svPainel);store.aba=k;save()
 all('.live [data-aba]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.aba===k))
 const p=$('.live [data-sv-painel]');p.dataset.svPainel=k;p.innerHTML=painelDe(k,st);if(antes<0)p.closest('.cs-serv').insertAdjacentHTML('afterend',Faturas.entrada(st));mi.an(p,[{opacity:0,translate:(l.indexOf(k)>=antes?24:-24)+'px 0'},{}],400);updateNode(selected)
}

// "Antes e depois" da Entrada: o bloco de Pix, Pagar, Receber e Cartão nas duas opções
const comparaPay=y=>{const tela=(x,t,s)=>box(x,y+60,'','<div class="caption">'+t+'</div><div class="phone native nativeHome">'+s+'</div>','data-pay-op'),n12=nodes['1.2'],nova=casa(n12),pix=nova.replace(/<section class="eco"[\s\S]*?<\/section>/,()=>blocoPay({s:SERVICOS,pay:true,vence:null},1))
 return box(90,y-40,'','<h2>Primeiro cartão da Home</h2>')+tela(90,'Antes','<div class="content">'+originalHome+'</div>'+menuHome)+tela(590,'Versão anterior • Pix na Home',pix)+tela(1090,'Agora • economia em primeiro lugar',nova)+box(1560,y+60,'why','<b>Antes</b><p>Pix, Pagar, Receber e Cartão abriam a Home, mesmo para quem não tem conta Pay.</p><b>Depois</b><p>A Home abre com a economia somada. As quatro funções ficam na Carteira, para quem tem conta Pay.</p><b>Motivo</b><p>O dono escolheu mostrar primeiro o que a pessoa ganha com a iGreen. Pagar a conta de luz com Pix continua a um toque e não pede conta Pay.</p>')}

// quem já tem conta Pay: receber e cartão abrem uma folha; o Pix tem telas próprias (4.20) e Pagar começa pelas contas da pessoa
const folhaPay=(f,st)=>f==='receber dinheiro'?drawer(heading('Receber dinheiro','Passe sua chave Pix para quem vai pagar.')+row('Sua chave','rafael.m@example.com')+'<button class="action" data-aviso="Chave copiada">Copiar chave</button>'+fechaFolha('Fechar',false))
 :drawer(heading('Seu cartão','Mastercard •••• 4821')+linhaSaldo(st)+row('Situação','Ativo')+fechaFolha('Fechar'))

// ---------- telas do material (plano de celular) ----------
const VARIA={tplano:['tplano','tplanook'],tlinha:['tlinha','toper','tlinhaok','tnovo'],tpag:['tpag','tpagpix','tpagbol','tpagcartao'],tconf:['tconfpix','tconfbol','tconfcartao']}
const NOQUADRO={tlinha:'tlinhaok',tpag:'tpagpix'}
const ehMaterial=t=>!!MATERIAL[t]||t==='tlinha'||t==='tconf'
const matDe=(n,st)=>{const t=tipoDe[n.id];if(t==='tconf')return VARIA.tconf[+store.light||0];if(!agora(n))return NOQUADRO[t]||t;return st.mat?.[t]||t}

Passos.usa({menu:'O menu de baixo leva aos serviços, à carteira e ao perfil.',an:(...a)=>mi.an(...a)})
