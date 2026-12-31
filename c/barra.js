// Barra de baixo e tela da Carteira. Só devolve HTML; não guarda estado e não mexe em nada global além de window.Barra.
// estado: {s:['luz','cel','seg','rec','club'], p:'luz'|'cel'|'seg'|'' (pediu e não pagou), analise, paga (conta de luz do mês paga),
//          pay (tem conta Pay: true ou o saldo em número), corrigir (pedidos que esperam a pessoa, ex.: documento devolvido)}
window.Barra=(()=>{
const ITENS=[['inicio','Início','m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z'],
 ['servicos','Serviços','M4.5 3h4A1.5 1.5 0 0 1 10 4.5v4A1.5 1.5 0 0 1 8.5 10h-4A1.5 1.5 0 0 1 3 8.5v-4A1.5 1.5 0 0 1 4.5 3ZM15.5 3h4A1.5 1.5 0 0 1 21 4.5v4a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 14 8.5v-4A1.5 1.5 0 0 1 15.5 3ZM4.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4A1.5 1.5 0 0 1 8.5 21h-4A1.5 1.5 0 0 1 3 19.5v-4A1.5 1.5 0 0 1 4.5 14ZM15.5 14h4a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-4a1.5 1.5 0 0 1 1.5-1.5Z'],
 ['carteira','Carteira','M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6M17 14h.01'],
 ['perfil','Perfil','M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 8 0 0 1 16 0']]
// valores de exemplo, os mesmos de casas.js. Na integração: Object.assign(Barra.dados,{...})
const dados={conta:212.30,anterior:212.94,parcela:189.90,plano:59.90,saldoRecarga:92,recarga:34.78,saldoPay:1248.90,
 falta:{luz:['Conta da Enel em aberto','Envie o comprovante para o pedido andar',271.30],cel:['Primeiro mês e entrega do chip','Falta pagar para seu chip ser enviado',119.80],seg:['Primeira parcela do seguro','Falta pagar para a análise do seguro',189.90]}}
const PIC={luz:'dfedb3b93e',cel:'a75622b42d',seg:'9ef4bdc069',rec:'posto',pay:'pay',cash:'b6f821a524'}
const IC={pix:'m12 3 9 9-9 9-9-9zM7 8l5 5 5-5M7 16l5-5 5 5',pagar:'M4 5v14M8 5v14M12 5v14M16 5v14M20 5v14',receber:'M12 4v12m-5-5 5 5 5-5M5 20h14',cartao:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 10h18M7 15h3',vai:'m9 6 6 6-6 6',ok:'m5 12 5 5 9-10',ajuda:'M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17h.01M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0'}
const svg=(d,w=22)=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
const din=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,'&nbsp;')
const img=k=>`<img src="${api.base}${PIC[k]}.webp" alt="">`
const tem=(st,k)=>(st.s||[]).includes(k)

// ---------- o que a pessoa deve, o que vem depois e o que já pagou ----------
function contas(st){
 const agora=[],depois=[],pagas=[],conf=[],HOJE='06/10/2026, 14:32',espera=(k,c)=>{const e=st.esp?.[k];return e?{...c,s:st.avisou?.[k]?'Conferindo o pagamento':'Aguardando pagamento',curto:st.avisou?.[k]?'Conferindo o pagamento':'Aguardando pagamento',ir:e==='Boleto'?'boleto':'pixconta',esp:e}:c}
 const forma=k=>{const f=st.como?.[k]||'Pix';return f==='Cartão'?'Cartão final 4821':f}
 if(st.pix)pagas.push({id:'pix',t:'Pix para '+st.pix.nome,s:'Enviado hoje',v:st.pix.v,data:HOJE,forma:'Saldo Pay',para:st.pix.nome,cod:'IGR-PIX-7K2M-0610'})
 const ult=st.el?.recargas?.[0];if(st.recarga&&!st.el?.pend)pagas.push({id:'recnova',t:'Recarga de '+String(st.recarga.e).replace('.',',')+' kWh',s:'Paga hoje',v:st.recarga.c,data:HOJE,forma:st.el?.pagoV===st.recarga.c&&st.el.pagoCom||(ult?.g==='Cartão'?'Cartão':'Saldo de recarga'),para:'iGreen, '+(st.el?.pagoV===st.recarga.c&&st.el.pendDe?.p||ult?.p||'Estação Paulista'),cod:'IGR-REC-5T8Q-0610'})
 if(st.el?.pend){const d=st.el.pendDe||{};agora.push({k:'rec',t:'Recarga não cobrada',s:(d.p||'Estação Paulista')+', hoje. Pague para carregar de novo',curto:'Pagamento pendente',v:st.el.pend,ir:'pendrec'})}
 if(st.p){const [t,s,v]=dados.falta[st.p];(st.avisou?.[st.p]&&st.esp?.[st.p]?conf:agora).push(espera(st.p,{k:st.p,t,s,v,ir:st.p==='luz'?'comprovante':'quitar'}))}
 const F=window.Faturas,fl=F?F.lista(st):[],fat=id=>fl.find(f=>f.id===id)
 for(const f of fl){if(f.grupo==='vencida'){const c=F.CONTINUA[f.sit];agora.push({k:f.k,fat:f.id,t:f.t,s:F.FALA[f.sit]||`Vencida há ${f.dias===1?'1 dia':f.dias+' dias'}, valor de hoje`,v:f.total/100,ir:c?c[0]:'fpix',cta:c?c[1]:''})}
  if(f.grupo==='confirma')conf.push({k:f.k,fat:f.id,t:f.t,s:F.FALA[f.sit],v:f.total/100,ir:F.CONTINUA[f.sit][0]})
  if(f.hoje&&f.id!=='luz-10')pagas.push({...F.paga(f.id,st)})}
 const livre=k=>!F||fat(k+'-10')?.grupo==='aberta'
 if(tem(st,'luz')){if(st.paga)pagas.push({id:'luz10',t:'Conta de luz, outubro',s:'Paga hoje',v:dados.conta,data:HOJE,forma:forma('luz'),para:'iGreen',cod:'IGR-LUZ-4F7A-0610'});else if(livre('luz'))agora.push(espera('luz',{k:'luz',t:'Conta de luz de outubro',s:'Vence em 5 dias, 11/10',curto:'Vence em 11/10',v:dados.conta,ir:'pagar'}))}
 if(tem(st,'cel')&&livre('cel'))depois.push({k:'cel',t:'Plano de celular',s:'Renova em 15/10',v:dados.plano,ir:'uso'})
 if(tem(st,'seg')&&livre('seg'))depois.push({k:'seg',t:'Seguro do carro',s:'Vence em 20/10',v:dados.parcela,ir:'apolice'})
 if(st.analise&&st.analise!=='luz'&&dados.falta[st.analise]){const [t,,v]=dados.falta[st.analise];pagas.push({id:'pedido',t,s:'Paga hoje',v,data:HOJE,forma:forma(st.analise),para:st.analise==='seg'?'BP Seguradora':'iGreen',cod:'IGR-PED-9C3D-0610'})}
 if(tem(st,'luz')&&(st.venc||[]).includes('luz'))pagas.push(F.paga('luz-08',st));else if(tem(st,'luz'))pagas.push({id:'luz9',t:'Conta de luz, setembro',s:'Paga',v:dados.anterior,data:'10/09/2026, 09:18',forma:'Pix',para:'iGreen',cod:'IGR-LUZ-2B6E-1009'})
 if(tem(st,'rec')&&!st.nova)pagas.push({id:'rec',t:'Recarga de 18,4 kWh',s:'Paga',v:dados.recarga,data:'02/10/2026, 19:31',forma:'Saldo de recarga',para:'iGreen, Estação Paulista',cod:'IGR-REC-1H4W-0210'})
 return {agora,depois,pagas,conf}
}
// o número só aparece quando a pessoa precisa agir. Renovação, análise e parcela distante não acendem aviso
const avisos=st=>({carteira:contas(st).agora.length,servicos:st.corrigir?1:0})
const falaAviso={carteira:n=>n===1?'1 conta para pagar':n+' contas para pagar',servicos:n=>n===1?'1 pedido precisa de você':n+' pedidos precisam de você'}

// ---------- barra(ativa, estado, {ir, novo}) ----------
// ir(nome)=>id da tela. novo:true faz o aviso surgir com um salto (só quando o número acabou de mudar)
function barra(ativa='inicio',estado={},{ir=api.ir,novo=false}={}){
 const av=avisos(estado)
 return `<nav class="barra-nav" aria-label="Principal">${ITENS.map(([k,t,d])=>{const n=av[k]||0
  return `<button type="button" class="barra-item" data-barra="${k}" data-to="${ir(k,estado)}"${k===ativa?' aria-current="page"':''}${n?` aria-label="${t}, ${falaAviso[k](n)}"`:''}><span class="barra-ic">${svg(d)}${n?`<b class="barra-aviso${novo?' barra-novo':''}" aria-hidden="true">${n>9?'9+':n}</b>`:''}</span>${t}</button>`}).join('')}</nav>`
}

// ---------- a tela ----------
const bt=(t,to,cl='',mais='')=>`<button type="button" class="barra-bt ${cl}" data-to="${to}" ${mais}>${t}</button>`
const quatro=[['Pix','fazer um Pix','pix'],['Pagar','pagar uma conta','pagar'],['Receber','receber dinheiro','receber'],['Cartão','usar o cartão','cartao']]
const acoes=()=>`<div class="barra-acoes">${quatro.map(([t,p,i])=>`<button type="button" data-pay="${p}">${svg(IC[i],23)}${t}</button>`).join('')}</div>`
const secao=(t,s,cl='')=>`<section class="barra-sec ${cl}"><h3>${t}</h3>${s}</section>`
const linha=(c,ir,st)=>`<button type="button" class="barra-linha" data-to="${ir(c.ir,st)}"${c.esp?` data-k="${c.k}"`:''}${c.fat?` data-fat="${c.fat}"`:''}>${img(c.k)}<span>${c.t}<small>${c.curto||c.s}</small></span><strong>${din(c.v)}</strong>${svg(IC.vai,18)}</button>`
function blocoAgora(l,st,ir){
 const [a,...r]=l
 return `<section class="barra-sec barra-agora"><h3>${l.length===1?'Para pagar':l.length+' contas para pagar'}</h3>
 <div class="barra-conta">${img(a.k)}<span>${a.t}<small>${a.s}</small></span></div><div class="barra-valor">${din(a.v)}</div>${bt({quitar:'Pagar agora',comprovante:'Enviar comprovante',boleto:'Ver boleto',pixconta:'Ver código Pix',pendrec:'Pagar pendência'}[a.ir]||a.cta||'Pagar com Pix',ir(a.ir==='pagar'?'pixconta':a.ir,a.ir==='pagar'?{...st,pagando:'luz'}:st),'',a.fat?`data-fat="${a.fat}"`:a.esp||a.ir==='pagar'?`data-k="${a.k}"`:'')}${a.fat?bt('Ver detalhes',ir('fdetalhe',st),'barra-sec2',`data-fat="${a.fat}"`):''}${a.ir==='pagar'?bt('Pagar de outra forma',ir('pagar',st),'barra-sec2'):''}
 ${r.length?`<div class="barra-lista">${r.map(c=>linha(c,ir,st)).join('')}</div>`:''}</section>`
}
// esconder o saldo é uma escolha só, dividida com partes/pay: quem escondeu na Home não vê o valor aqui
function blocoPay(st){
 let oculto=false;try{oculto=localStorage.getItem('pay-oculto')==='1'}catch{}
 const v=din(typeof st.pay==='number'?st.pay:dados.saldoPay),fala=oculto?'Mostrar saldo':'Esconder saldo'
 return `<section class="barra-sec barra-pay"><div class="pay-bloco barra-saldo${oculto?' pay-oculto':''}"><span>Saldo na conta Pay<strong data-pay-saldo="${v}">${oculto?'<span aria-hidden="true">R$&nbsp;••••••</span><span class="pay-voz">Saldo escondido</span>':v}</strong></span>${window.payParte?`<button type="button" class="pay-olho barra-olho" data-pay-olho aria-label="${fala}" title="${fala}">${svg('M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0').replace('</svg>','<path d="M4 4l16 16"/></svg>')}</button>`:img('pay')}</div>${acoes()}</section>`
}
const blocoSemPay=(st,ir)=>`<section class="barra-sec eco-abre">${st.payAnalise?'<h3>Sua conta iGreen Pay está em análise</h3><p>Quando estiver pronta, o Pix e o cartão aparecem aqui.</p>':`<h3>Abra sua conta iGreen Pay</h3><p>Com ela você usa Pix, paga contas, recebe dinheiro e pede o cartão.</p><button type="button" class="barra-bt" data-to="${ir('abrirpay',st)}">Abrir conta grátis</button>`}</section>`
const blocoRecarga=(st,ir)=>`<section class="barra-sec barra-rec">${img('rec')}<span>Saldo para recarregar<strong>${din(st.saldo??dados.saldoRecarga)}</strong></span><button type="button" class="barra-mini" data-to="${ir('saldorec',st)}" aria-label="Ver o saldo de recarga">Ver</button></section>`
// o cashback da pessoa, o mesmo valor da Home. Onde usar ainda não foi definido
const blocoCash=(st,ir)=>{const v=window.Economia?.conta(st).cashback||0;return v?`<section class="barra-sec barra-rec barra-cash">${img('cash')}<span>Cashback em conta<strong>${din(v/100)}</strong><small>Onde usar: a confirmar com a iGreen</small></span><button type="button" class="barra-mini" data-to="${ir('cashback',st)}" aria-label="Ver de onde veio o cashback">Ver</button></section>`:''}
function carteira(estado={},{ir=api.ir}={}){
 const st=estado,{agora,depois,pagas,conf}=contas(st),semServico=!(st.s||[]).length&&!st.p&&!st.analise
 let vazio=''
 if(!agora.length)vazio=semServico
  ?`<section class="barra-sec barra-vazio"><img src="${api.base}530a9345d0.webp" alt=""><h3>Suas contas vão aparecer aqui</h3><p>Quando você tiver um serviço, a gente mostra o valor e o vencimento.</p>${bt('Ver serviços',ir('servicos',st))}</section>`
  :`<div class="barra-emdia"><i>${svg(IC.ok,18)}</i><span>Nada para pagar agora</span></div>`
 return `<div class="barra-carteira">
 <div class="barra-topo"><h2>Carteira</h2><button type="button" class="barra-ajuda" aria-label="Ajuda" data-to="${ir('ajuda',st)}">${svg(IC.ajuda)}</button></div>
 ${agora.length?blocoAgora(agora,st,ir):vazio}
 ${conf.length?secao('Em confirmação',`<div class="barra-lista">${conf.map(c=>linha(c,ir,st)).join('')}</div>`):''}
 ${window.Faturas?Faturas.entrada(st):''}
 ${st.pay||st.pay===0?blocoPay(st):blocoSemPay(st,ir)}
 ${tem(st,'rec')?blocoRecarga(st,ir):''}
 ${blocoCash(st,ir)}
 ${depois.length?secao('Próximas',`<div class="barra-lista">${depois.map(c=>linha(c,ir,st)).join('')}</div>`):''}
 ${pagas.length?secao('Já pagas',`<div class="barra-lista">${pagas.map(c=>`<button type="button" class="barra-linha" data-comp="${c.id}"><span>${c.t}<small>${c.s}</small></span><strong>${din(c.v)}</strong>${svg(IC.vai,18)}</button>`).join('')}</div>`):''}
 </div>`
}
// conteúdo da folha do comprovante; quem integra põe dentro de drawer()
function comprovante(id,estado={}){
 const c=contas(estado).pagas.find(x=>x.id===id)||window.Faturas?.paga(id,estado);if(!c)return ''
 return `<div class="barra-comp"><h2>Comprovante</h2><p>${c.t}</p><div class="barra-valor">${din(c.v)}</div>${[...(c.partes||[]),['Situação','Pago'],['Data e hora',c.data],['Forma',c.forma],['Quem pagou',typeof pessoa==='function'?pessoa():'Rafael Moura'],['Quem recebeu',c.para],['Código',c.cod]].map(([a,b])=>`<div class="barra-dado"><span>${a}</span><strong>${b}</strong></div>`).join('')}<button type="button" class="barra-bt" data-envia="${id}">Enviar comprovante</button><button type="button" class="barra-bt barra-sec2" data-dismiss>Fechar</button></div>`
}
// tela inteira, com a barra: use dentro de <div class="phone native">
const tela=(estado,o)=>`<div class="content barra-content">${carteira(estado,o)}</div>${barra('carteira',estado,o)}`

const api={base:'',dados,itens:ITENS.map(i=>i.slice(0,2)),avisos,contas,barra,carteira,comprovante,tela,
 // endereços de hoje na C. Na integração, troque por alvo() (veja PARTE.md)
 ir:(k,st)=>({inicio:st?.casa||'1.2',servicos:'1.3',carteira:'1.3a',perfil:'1.3b',ajuda:'1.3c',pagar:'4.1b',pixconta:'4.1i',uso:'4.1d',apolice:'4.1e',saldorec:'5.9',quitar:'4.3a',pendrec:'5.11c',cashback:'4.1j'})[k]}
return api
})()
