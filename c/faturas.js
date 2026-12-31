// Faturas: conta vencida na Home, detalhe, todas as faturas e problemas ao pagar. Mesmo visual da Versão C (native.css, casas.css, barra.css).
// Só devolve HTML e muda o estado que recebe. Quem integra cuida da navegação: data-to = tela, data-fat = conta escolhida.
// estado: {s:['luz','cel','seg'...], venc:[serviços com a conta de setembro vencida], fat:id da conta escolhida, filtro:'' ou serviço,
//          fs:{id:{sit,forma}}, cartao:0|1, e os campos que a C já usa para a luz de outubro: paga, esp, como}
window.Faturas=(()=>{
const HOJE=[2026,10,6],AGORA='06/10/2026, 14:32'
const REGRA={multa:2,juros:1} // por cento; juros ao mês, por dia de atraso. Exemplos, a confirmar com a iGreen
const SERV={luz:{nome:'Luz',conta:'Conta de luz',curta:'conta de luz',onde:'Enel SP',para:'iGreen',pic:'dfedb3b93e',cod:'LUZ'},
 cel:{nome:'Celular',conta:'Plano de celular',curta:'conta do celular',onde:'Plano Start',para:'iGreen',pic:'a75622b42d',cod:'CEL'},
 seg:{nome:'Seguro',conta:'Seguro do carro',curta:'parcela do seguro',onde:'BP Seguradora',para:'BP Seguradora',pic:'9ef4bdc069',cod:'SEG'}}
const MES={'07':'julho','08':'agosto','09':'setembro','10':'outubro'}
// valor em centavos, vencimento e, nas antigas, o dia em que foi paga
const CONTAS=[['luz','10',21230,11],['cel','10',5990,15],['seg','10',18990,20],
 ['luz','09',21294,11,'10/09/2026, 09:18'],['cel','09',5990,15,'15/09/2026, 08:40'],['seg','09',18990,20,'18/09/2026, 12:05'],
 ['luz','08',20980,11,'10/08/2026, 10:22'],['cel','08',5990,15,'14/08/2026, 17:51'],['seg','08',18990,20,'20/08/2026, 09:33']]
const CARTOES=['Mastercard •••• 4821','Visa •••• 1093']
const IC={vai:'m9 6 6 6-6 6',ok:'m5 12 5 5 9-10',relogio:'M12 6v6l4 2|M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',fatura:'M5 2h14v20l-3-2-4 2-4-2-3 2Z|M9 7h6M9 11h6M9 15h4',aviso:'M12 8v5m0 4h.01|M12 2 1 21h22Z',banco:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z|M9 12l2 2 4-5'}
const svg=(d,w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true">${d.split('|').map(p=>`<path d="${p}"/>`).join('')}</svg>`
const din=c=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,'&nbsp;')
const img=k=>`<img src="${api.base}${SERV[k].pic}.webp" alt="">`
const plural=(n,um,mais)=>n===1?um:n+' '+mais
const dd=n=>String(n).padStart(2,'0')

// ---------- as contas da pessoa ----------
const atraso=(mes,dia)=>Math.round((Date.UTC(HOJE[0],HOJE[1]-1,HOJE[2])-Date.UTC(2026,+mes-1,dia))/864e5)
const encargos=(v,dias)=>dias>0?{multa:Math.round(v*REGRA.multa/100),juros:Math.round(v*REGRA.juros/100*dias/30)}:{multa:0,juros:0}
// a luz de outubro também é paga pelas telas que já existiam: as duas partes leem e escrevem no mesmo lugar
const situacao=(st,id)=>{const f=st.fs?.[id]?.sit||'';if(id!=='luz-10')return f
 if(st.paga)return 'paga';if(['conferindo','compensa','banco','pixfim','recusado'].includes(f))return f;return {Pix:'pix',Boleto:'boleto'}[st.esp?.luz]||''}
const CONFIRMA=['conferindo','compensa'] // a pessoa diz que já pagou: nenhum botão de pagar aparece
function lista(st){
 return CONTAS.filter(([k])=>(st.s||[]).includes(k)).map(([k,mes,v,dia,quando])=>{
  const id=k+'-'+mes,sit=situacao(st,id),aberta=mes==='10'||mes==='09'&&(st.venc||[]).includes(k),dias=aberta?atraso(mes,dia):0,e=encargos(v,dias)
  const grupo=!aberta||sit==='paga'?'paga':CONFIRMA.includes(sit)?'confirma':dias>0?'vencida':'aberta',s=SERV[k]
  return {id,k,mes,nomeMes:MES[mes],t:`${s.conta}, ${MES[mes]}`,v,dias:Math.max(0,dias),faltam:Math.max(0,-dias),...e,total:v+e.multa+e.juros,vence:dd(dia)+'/'+mes,sit:grupo==='paga'?'paga':sit,grupo,hoje:grupo==='paga'&&aberta,
   data:aberta?AGORA:quando,forma:!aberta?'Pix':id==='luz-10'?st.como?.luz||st.fs?.[id]?.forma||'Pix':st.fs?.[id]?.forma||'Pix',para:s.para,cod:{'luz-10':'IGR-LUZ-4F7A-0610','luz-09':dias>0?'IGR-LUZ-6H9T-0610':'IGR-LUZ-2B6E-1009'}[id]||`IGR-${s.cod}-${{luz:'2B6E',cel:'8K3P',seg:'5D1R'}[k]}-${mes}26`}})
}
const vencidas=st=>lista(st).filter(f=>f.grupo==='vencida')
const soma=l=>l.reduce((n,f)=>n+f.total,0)
const escolhida=st=>{const l=lista(st);return l.find(f=>f.id===st.fat)||l.find(f=>f.grupo==='vencida')||l.find(f=>f.grupo==='confirma')||l.find(f=>f.grupo==='aberta')||l[0]}
const ha=f=>f.dias===1?'há 1 dia':`há ${f.dias} dias`
const quandoVence=f=>f.grupo==='paga'?(f.hoje?'Paga hoje':'Paga em '+f.data.slice(0,5)):f.dias?`Venceu em ${f.vence}, ${ha(f)}`:f.faltam===0?'Vence hoje':`Vence em ${f.vence}`
const FALA={pix:'Código Pix gerado, aguardando pagamento',boleto:'Boleto gerado, aguardando pagamento',pixfim:'O código Pix venceu',conferindo:'Conferindo o pagamento',compensa:'Boleto pago, aguardando o banco',banco:'Falta aprovar no app do banco',recusado:'O cartão não foi aprovado'}
// a tela que continua de onde a pessoa parou
const CONTINUA={pix:['fpix','Ver código Pix'],boleto:['fboleto','Ver boleto'],pixfim:['fpixfim','Gerar outro código'],conferindo:['fconfere','Acompanhar'],compensa:['fcompensa','Acompanhar'],banco:['fbanco','Ver confirmação']}

// ---------- o que muda ao entrar em cada tela ----------
const ENTRA={fpix:'pix',fpixfim:'pixfim',fboleto:'boleto',fcompensa:'compensa',fconfere:'conferindo',fbanco:'banco',frecusado:'recusado',fpago:'paga'}
function marca(st,id,sit,forma){
 const era=st.fs?.[id]?.forma||'';forma=forma||{pix:'Pix',pixfim:'Pix',boleto:'Boleto',compensa:'Boleto',banco:'Cartão',recusado:'Cartão'}[sit]||era||'Pix'
 if(sit==='paga'&&forma==='Cartão')forma='Cartão final '+cartao(st).slice(-4)
 st.fs={...st.fs,[id]:{sit,forma}}
 if(id==='luz-10'){st.esp={...st.esp};delete st.esp.luz;if(sit==='pix'||sit==='boleto')st.esp.luz=forma;if(sit==='paga'){st.paga=true;st.como={...st.como,luz:forma}}}
}
function entra(tipo,st,de=''){
 const f=escolhida(st);if(!f)return
 st.fat=f.id
 if(tipo==='fnada')for(const x of lista(st))if(x.grupo!=='paga')marca(st,x.id,'paga')
 if(tipo==='fcartao'&&de==='frecusado'&&(+st.cartao||0)===st.recusou)st.cartao=st.recusou?0:1 // já abre no outro cartão
 if(!ENTRA[tipo]||f.grupo==='paga')return
 if(tipo==='frecusado')st.recusou=+st.cartao||0
 if(tipo==='fpago')return marca(st,f.id,'paga',de==='fcartao'?'Cartão':'')
 marca(st,f.id,ENTRA[tipo])
}
// quem já pagou, ou está esperando a confirmação, não chega de novo a uma tela de cobrança
const COBRA=['fpix','fboleto','fcartao','fpixfim','frecusado','fbanco']
const desvia=(tipo,st)=>{if(!COBRA.includes(tipo))return tipo;const f=escolhida(st);return !f?tipo:f.grupo==='paga'?'fdetalhe':CONFIRMA.includes(f.sit)?CONTINUA[f.sit][0]:tipo}
const resolvida=(tipo,st)=>{const f=escolhida(st);return !!f&&(COBRA.includes(tipo)||['fconfere','fcompensa'].includes(tipo))&&f.grupo==='paga'}

// ---------- peças ----------
const bt=(t,tipo,st,f,cl='',mais='')=>`<button type="button" class="cs-bt ${cl}" data-to="${api.ir(tipo,st,f)}"${f?` data-fat="${f.id}"`:''} ${mais}>${t}</button>`
const acao=(t,tipo,st,f,forte=true,mais='')=>`<button type="button" class="${forte?'action':'alt'}" data-to="${api.ir(tipo,st,f)}"${f?` data-fat="${f.id}"`:''} ${mais}>${t}</button>`
const paper=(s,cl='')=>`<div class="paper ${cl}">${s}</div>`,h3=s=>`<h3>${s}</h3>`,p=s=>`<p>${s}</p>`
const titulo=(t,s='')=>`<div><h2>${t}</h2>${s?p(s):''}</div>`
const linhas=(...l)=>l.map(([a,b,c=''])=>`<div class="row ${c}"><span>${a}</span><strong>${b}</strong></div>`).join('')
const selo=(t,s,ic='relogio')=>`<div class="cs-analise cs-selo" role="status"><span class="cs-ok">${svg(IC[ic],22)}</span><span><b>${t}</b><small>${s}</small></span></div>`
const nota=(t,s='')=>`<div class="fat-nota"><b>${t}</b>${s?`<span>${s}</span>`:''}</div>`
const carimbo=(ok=true)=>`<div class="stamp ${ok?'':'reject'}">${svg(ok?'M4 12l5 5L20 6':IC.aviso,45)}</div>`
const passos=(l,i)=>paper(l.map(([t,s],j)=>`<div class="timeline"><span class="round ${j<i?'done':j===i?'wait':''}">${svg(j<i?IC.ok:IC.relogio,19)}</span><div>${t}<small>${s}</small></div></div>`).join(''))
const dupla=(...l)=>`<div class="cs-dupla">${l.join('')}</div>`
const daConta=f=>`${f.k==='luz'?'conta de luz':f.k==='cel'?'conta do celular':'parcela do seguro'} de ${f.nomeMes}`
const Maiuscula=s=>s[0].toUpperCase()+s.slice(1)
// valor da conta, multa, juros e total: sempre as mesmas linhas
const composicao=f=>linhas(['Valor da conta',din(f.v)],...(f.dias?[[`Multa por atraso (${REGRA.multa}%)`,'+ '+din(f.multa)],[`Juros de ${REGRA.juros}% ao mês (${plural(f.dias,'1 dia','dias')})`,'+ '+din(f.juros)]]:[]),[f.dias?'Total hoje':'Total',din(f.total),'fat-total'])

// ---------- Home ----------
// painel no lugar da conta a vencer. todas:true mostra a soma quando há mais de uma vencida
function painel(st,k,{todas=false}={}){
 const venc=vencidas(st)
 if(todas&&venc.length>1)return `<div class="fat-painel"><div class="cs-tit"><div><small>${venc.length} contas vencidas</small><div class="cs-num">${din(soma(venc))}</div><p>Soma de hoje, com multa e juros</p></div><span class="fat-ic">${svg(IC.fatura,34)}</span></div>
 <p class="fat-fala">Ainda não recebemos o pagamento delas. Pague uma de cada vez.</p>${bt('Ver faturas','flista',st,null,'','data-ffiltro=""')}
 <div class="fat-mini">${venc.map(f=>`<button type="button" data-to="${api.ir('fdetalhe',st)}" data-fat="${f.id}">${img(f.k)}<span>${SERV[f.k].conta}<small>${Maiuscula(f.nomeMes)}, venceu ${ha(f)}</small></span><strong>${din(f.total)}</strong>${svg(IC.vai,18)}</button>`).join('')}</div></div>`
 const l=lista(st).filter(f=>f.k===k),f=l.find(f=>f.grupo==='vencida')||l.find(f=>f.grupo==='confirma')||l.find(f=>['banco','pixfim','recusado'].includes(f.sit));if(!f)return ''
 const prox=l.find(x=>x.grupo==='aberta'&&x.id!==f.id),c=CONTINUA[f.sit],espera=CONFIRMA.includes(f.sit)
 return `<div class="fat-painel"><div class="cs-tit"><div><small>${espera?'Pagamento em confirmação':f.dias?({luz:'Conta de luz vencida',cel:'Conta do celular vencida',seg:'Parcela do seguro vencida'})[f.k]:SERV[f.k].conta}</small><div class="cs-num">${din(f.total)}</div><p>${f.dias?'Valor de hoje, com multa e juros':'Valor da conta'}</p></div>${img(f.k)}</div>
 <div class="cs-prazo ${f.dias||c?'cs-espera':''}"><span>${c?FALA[f.sit]:f.dias?`Venceu ${ha(f)}`:quandoVence(f)}<small>${Maiuscula(f.nomeMes)}, ${f.dias?'venceu':'vence'} em ${f.vence}${f.dias?`. Era ${din(f.v)}`:''}</small></span></div>
 <p class="fat-fala">${espera?'Você já avisou que pagou. Não pague de novo.':f.sit==='recusado'?'O cartão não foi aprovado e nada foi cobrado. Tente com Pix.':f.dias?'Ainda não recebemos o pagamento. Pague hoje por este valor.':''}</p>
 ${c?bt(c[1],c[0],st,f)+bt('Ver detalhes','fdetalhe',st,f,'sec'):bt('Pagar com Pix','fpix',st,f)+dupla(bt(f.dias?'2ª via do boleto':'Boleto','fboleto',st,f,'sec'),bt('Ver detalhes','fdetalhe',st,f,'sec'))}
 ${prox?`<div class="fat-mini"><button type="button" data-to="${api.ir('fdetalhe',st,prox)}" data-fat="${prox.id}"><span>${Maiuscula(prox.nomeMes)}<small>${FALA[prox.sit]||quandoVence(prox)}</small></span><strong>${din(prox.total)}</strong>${svg(IC.vai,18)}</button></div>`:''}</div>`
}
// linha para todas as faturas: Home, Carteira e telas de serviço
const resumo=st=>{const l=lista(st),n=g=>l.filter(f=>f.grupo===g).length,v=n('vencida'),c=n('confirma'),a=n('aberta');return v?plural(v,'1 vencida','vencidas'):c?c+' em confirmação':a?a+' a vencer':'Nenhuma em aberto'}
const entrada=(st,k='')=>{const l=lista(st).filter(f=>!k||f.k===k);return l.length?`<button type="button" class="fat-entrada" data-to="${api.ir('flista',st)}" data-ffiltro="${k}"><span class="cs-ok">${svg(IC.fatura,21)}</span><span>${k?({luz:'Faturas de luz',cel:'Faturas do celular',seg:'Parcelas do seguro'})[k]:'Todas as faturas'}<small>${resumo({...st,s:k?[k]:st.s})}</small></span>${svg(IC.vai,18)}</button>`:''}

// ---------- todas as faturas ----------
const filtros=st=>{const l=SERVS(st);return l.length<2?'':`<div class="fat-filtros" role="group" aria-label="Filtrar por serviço">${['',...l].map(k=>`<button type="button" data-ffiltro="${k}" aria-pressed="${(st.filtro||'')===k}">${k?SERV[k].nome:'Todas'}</button>`).join('')}</div>`}
const SERVS=st=>['luz','cel','seg'].filter(k=>(st.s||[]).includes(k))
const grupo=(t,l,corpo)=>l.length?`<section class="fat-grupo" aria-label="${t}"><h3><span>${t}</span><span>${din(soma(l))}</span></h3>${corpo}</section>`:''
const linhaF=(f,st)=>`<button type="button" class="barra-linha fat-linha" ${f.grupo==='paga'?`data-comp="${f.id}"`:`data-to="${api.ir('fdetalhe',st,f)}" data-fat="${f.id}"`}>${img(f.k)}<span>${SERV[f.k].nome}, ${f.nomeMes}<small>${FALA[f.sit]||quandoVence(f)}</small></span><strong>${din(f.total)}</strong>${svg(IC.vai,18)}</button>`
function todas(st){
 const fil=SERVS(st).includes(st.filtro)?st.filtro:'',l=lista(st).filter(f=>!fil||f.k===fil),g=k=>l.filter(f=>f.grupo===k),v=g('vencida'),c=g('confirma'),a=g('aberta'),pg=g('paga')
 const porVencer=[...a].sort((x,y)=>x.faltam-y.faltam),antigas=[...v].sort((x,y)=>y.dias-x.dias)
 const nada=!v.length&&!a.length
 return titulo('Faturas','Toque em uma conta para ver os detalhes.')+filtros({...st,filtro:fil})
 +(nada?`<div class="paper fat-vazio"><i>${svg(IC.ok,26)}</i><h3>${fil?({luz:'Nenhuma conta de luz em aberto',cel:'Nenhuma conta do celular em aberto',seg:'Nenhuma parcela do seguro em aberto'})[fil]:'Nenhuma conta em aberto'}</h3><p>${c.length?'O pagamento em confirmação está logo abaixo.':'Quando chegar uma nova, ela aparece aqui.'}</p></div>`:'')
 +grupo(v.length===1?'Vencida':'Vencidas',v,antigas.map(f=>`<div class="paper fat-vencida">${linhaF(f,st)}${(x=>x?bt(x[1],x[0],st,f):bt('Pagar com Pix','fpix',st,f))(CONTINUA[f.sit])}</div>`).join('')+'<p class="fat-obs">Valores de hoje, com multa e juros.</p>')
 +grupo('Em confirmação',c,paper(c.map(f=>linhaF(f,st)).join(''),'fat-lista')+'<p class="fat-obs">Não pague de novo. Avisamos quando o banco confirmar.</p>')
 +grupo('A vencer',a,paper(porVencer.map(f=>linhaF(f,st)).join(''),'fat-lista'))
 +grupo('Pagas',pg,paper(pg.map(f=>linhaF(f,st)).join(''),'fat-lista')+'<p class="fat-obs">Toque em uma conta paga para ver o comprovante.</p>')
}

// ---------- telas ----------
// código de exemplo: não é de banco nenhum e não paga nada
const codigo={Pix:c=>'00020126IGREEN0000005204000053039865406'+(c/100).toFixed(2)+'5802BR6009SAO PAULO6304IGRN',Boleto:c=>'00000.00000 12345.678901 23456.789012 3 0000'+String(c).padStart(10,'0')}
const caixa=(t,c)=>paper(h3(t)+`<p class="cs-codigo">${c}</p>`)
const copiar='<button type="button" class="action" data-aviso="Código copiado">Copiar código</button>'
const valor=f=>`<div class="cs-total">${din(f.total)}</div>`
const cartao=st=>CARTOES[+st.cartao||0]
const TELAS={
 flista:st=>[todas(st)],
 fnada:st=>[todas(st)],
 fcomp:st=>[todas(st)],
 fdetalhe(st,f){
  const c=CONTINUA[f.sit],espera=CONFIRMA.includes(f.sit),pago=f.grupo==='paga',troca=c&&!espera
  return [titulo(Maiuscula(daConta(f)),SERV[f.k].onde)
  +`<div class="paper fat-topo ${f.dias&&!pago?'fat-atraso':''}"><span class="fat-chip">${pago?'Paga':espera?'Em confirmação':f.dias?`Vencida ${ha(f)}`:f.faltam===1?'Vence amanhã':`Vence em ${f.faltam} dias`}</span><small>${pago?'Total pago':f.dias?'Total para pagar hoje':'Total para pagar'}</small><div class="fat-num">${din(f.total)}</div><p>${pago?quandoVence(f):f.dias?`Venceu em ${f.vence}. Valor calculado para hoje, 06/10.`:`Vence em ${f.vence}. Sem multa e sem juros.`}</p></div>`
  +(pago?'':f.sit?selo(FALA[f.sit],espera?'Você já avisou que pagou. Não pague de novo.':f.sit==='recusado'?'Nada foi cobrado.':f.sit==='banco'?'Nada é cobrado sem a sua aprovação.':f.sit==='pixfim'?'Se você não pagou, nada foi cobrado.':'Se você já pagou, espere a confirmação.'):f.dias?`<p class="fat-fala">Ainda não recebemos o pagamento desta conta. Os juros aumentam um pouco a cada dia.</p>`:'')
  +paper(h3('Como chegamos nesse valor')+composicao(f)),
  pago?`<button type="button" class="action" data-comp="${f.id}">Ver comprovante</button>`+acao('Ver faturas','flista',st,null,false)
  :espera?acao(c[1],c[0],st,f)+acao('Ver faturas','flista',st,null,false)
  :(c?acao(c[1],c[0],st,f):acao('Pagar com Pix','fpix',st,f))
   +(troca?`<p class="fat-obs">${f.sit==='banco'?'Trocar de forma cancela este pedido no cartão.':'Trocar de forma cancela o código anterior. Pague só uma vez.'}</p>`:'')
   +dupla(...(f.sit==='boleto'?[bt('Pagar com Pix','fpix',st,f,'sec'),bt('Cartão','fcartao',st,f,'sec')]:f.sit==='banco'?[bt('Pagar com Pix','fpix',st,f,'sec'),bt('Boleto','fboleto',st,f,'sec')]:[bt(f.dias?'2ª via do boleto':'Boleto','fboleto',st,f,'sec'),bt('Cartão','fcartao',st,f,'sec')]))
   +(['banco'].includes(f.sit)?'':acao('Já paguei esta conta','fconfere',st,f,false))]},
 fpix:(st,f)=>[titulo('Pague com Pix',Maiuscula(daConta(f)))+valor(f)+(f.dias?`<p class="fat-obs">Valor de hoje, com multa e juros.</p>`:'')+selo('Aguardando pagamento','O código vale até hoje, 23:59')+caixa('Pix copia e cola',codigo.Pix(f.total))+p('Copie o código e pague no app do seu banco. A conta muda para paga quando o Pix cair.'),
  copiar+acao('Já paguei','fconfere',st,f,false)+acao('Pagar de outra forma','fdetalhe',st,f,false)+acao('Voltar ao início','casa',st,null,false)],
 fpixfim(st,f){const era=f.dias?f.v+f.multa+encargos(f.v,f.dias-1).juros:f.total
  return ['<div class="center">'+carimbo(false)+titulo('Este código Pix venceu','Ele valia até ontem, 05/10, às 23:59.')+'</div>'
  +paper(h3('Ainda não pagou?')+p(`Nada foi cobrado. Gere outro código com o valor de hoje.`)+linhas([Maiuscula(daConta(f)),din(f.total),'fat-total'])+(era!==f.total?p(`Ontem eram ${din(era)}. Os juros contam por dia.`):'')+bt('Gerar outro código','fpix',st,f))
  +paper(h3('Já pagou?')+p('Não gere outro código. Se o dinheiro saiu da sua conta, a gente confere.')+bt('Já paguei','fconfere',st,f,'sec')),
  acao('Pagar de outra forma','fdetalhe',st,f,false)]},
 fconfere:(st,f)=>['<div class="center"><div class="stamp fat-espera">'+svg(IC.relogio,45)+'</div>'+titulo('Estamos conferindo seu pagamento','Não pague de novo enquanto isso.')+'</div>'+paper(linhas([Maiuscula(daConta(f)),din(f.total)],['Situação','Em confirmação']))
  +nota('Quer ajudar na conferência?','Envie o comprovante que o seu banco mostrou.')+`<button type="button" class="alt" data-aviso="Comprovante enviado">Enviar comprovante</button>`,
  acao('Voltar ao início','casa',st)+acao('Ainda não paguei','fdetalhe',st,f,false,'data-fdesfaz')],
 fboleto:(st,f)=>[titulo(f.dias?'Segunda via do boleto':'Boleto gerado',Maiuscula(daConta(f)))+valor(f)+(f.dias?`<p class="fat-obs">${din(f.v)} da conta, ${din(f.multa)} de multa e ${din(f.juros)} de juros.</p>`:'')
  +selo('Aguardando pagamento',f.dias?'Pague até 09/10. Até lá, o valor não muda':`Vence em ${f.vence}`)+caixa('Código do boleto',codigo.Boleto(f.total))+(f.dias?nota('Use só este boleto','O boleto antigo está sem a multa e os juros.'):'')+p('O banco pode levar até 3 dias úteis para confirmar. Para confirmar na hora, use o Pix.'),
  copiar+acao('Já paguei o boleto','fcompensa',st,f,false)+acao('Pagar de outra forma','fdetalhe',st,f,false)+acao('Voltar ao início','casa',st,null,false)],
 fcompensa:(st,f)=>[titulo('Boleto pago, aguardando o banco','Você não precisa pagar de novo.')+valor(f)+passos([['Boleto gerado',Maiuscula(daConta(f))],['Você avisou que pagou','Hoje, 14:32'],['O banco confirma','Em até 3 dias úteis'],['Conta paga','O comprovante fica na Carteira']],2)+nota('Agendou para outro dia?','O prazo conta a partir do dia do pagamento.'),
  acao('Voltar ao início','casa',st)+acao('Ainda não paguei','fboleto',st,f,false,'data-fdesfaz')],
 fcartao:(st,f)=>[titulo('Pagar com cartão',Maiuscula(daConta(f)))+valor(f)+(f.sit==='recusado'?selo('Escolha outro cartão','Nada foi cobrado na primeira tentativa.','aviso'):'')
  +`<div class="fat-cartoes" role="radiogroup" aria-label="Cartão">${CARTOES.map((c,i)=>`<label class="choice"><input type="radio" name="fat-cartao-${api.vez()}" data-fcartao="${i}" ${(+st.cartao||0)===i?'checked':''}><span>${c}${st.recusou===i?'<small>Não foi aprovado agora</small>':''}</span></label>`).join('')}</div>`
  +paper(`<label class="field">Senha do app<input type="password" autocomplete="off" maxlength="40" data-key="senhaapp" placeholder="A senha de entrar no app"><span class="err" role="alert"></span></label>`),
  `<button type="button" class="action" data-confere="senhaapp" data-to="${api.ir('fpago',st)}" data-fat="${f.id}">Pagar ${din(f.total)}</button>`+acao('Pagar de outra forma','fdetalhe',st,f,false)],
 frecusado:(st,f)=>['<div class="center">'+carimbo(false)+titulo('O cartão não foi aprovado','Nada foi cobrado. A conta continua em aberto.')+'</div>'+paper(linhas([Maiuscula(daConta(f)),din(f.total)],['Cartão',cartao(st)]))+p('O motivo fica com o banco do cartão. Você pode pagar agora de outro jeito.'),
  acao('Pagar com Pix','fpix',st,f)+acao('Tentar outro cartão','fcartao',st,f,false)+acao('Voltar ao início','casa',st,null,false)],
 fbanco:(st,f)=>['<div class="center"><div class="stamp fat-espera">'+svg(IC.banco,45)+'</div>'+titulo('Confirme no app do seu banco',`O banco quer saber se é você pagando no <span class="fat-junto">${cartao(st)}</span>.`)+'</div>'+paper(linhas([Maiuscula(daConta(f)),din(f.total)]))
  +passos([['Abra o app do seu banco','Procure o aviso de compra'],['Confira e aprove','iGreen, '+din(f.total)],['Volte para cá','O comprovante aparece aqui']],0)+nota('Nada é cobrado sem a sua aprovação','Se você já aprovou, não pague com Pix também.'),
  acao('Já aprovei','fpago',st,f)+acao('Cancelar e pagar com Pix','fpix',st,f,false)],
 fpago(st,f){const v=vencidas(st);return ['<div class="center">'+carimbo()+titulo({luz:'Conta de luz paga',cel:'Conta do celular paga',seg:'Parcela do seguro paga'}[f.k],'O comprovante fica na Carteira.')+'</div>'+paper(linhas(['Conta',Maiuscula(f.nomeMes)],['Valor',din(f.total)],['Forma',f.forma]))+(v.length?nota(plural(v.length,'Falta 1 conta vencida','contas vencidas ainda em aberto'),`${v.length>1?'Somam':'É de'} ${din(soma(v))} hoje.`):''),
  (v.length?acao('Ver faturas','flista',st)+acao('Voltar ao início','casa',st,null,false):acao('Voltar ao início','casa',st))+`<button type="button" class="alt" data-comp="${f.id}">Ver comprovante</button>`+(v.length?'':acao('Ver faturas','flista',st,null,false))]}
}
// miolo da tela, sem o topo. Quem integra põe o voltar e a barra de baixo
const tela=(tipo,st,topo='')=>{const f=escolhida(st),[corpo,pe='']=TELAS[tipo](st,f);return topo+`<div class="page fat">${corpo}${pe?`<div class="foot">${pe}</div>`:''}</div>`}
// dados para o comprovante, no formato que a Carteira já usa
const paga=(id,st)=>{const f=lista(st).find(f=>f.id===id&&f.grupo==='paga');return f&&{id,t:f.t,s:quandoVence(f),v:f.total/100,data:f.data,forma:f.forma,para:f.para,cod:f.cod,partes:f.dias?[['Valor da conta',din(f.v)],['Multa',din(f.multa)],['Juros',din(f.juros)]]:[]}}

let n=0
const api={base:'',vez:()=>++n,ir:t=>t,SERV,REGRA,CARTOES,TELAS:Object.keys(TELAS),lista,vencidas,soma,escolhida,encargos,situacao,marca,entra,desvia,resolvida,painel,entrada,resumo,todas,tela,paga,din,FALA,CONFIRMA,CONTINUA}
return api
})()
