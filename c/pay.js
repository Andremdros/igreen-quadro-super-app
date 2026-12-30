// Bloco Pix, Pagar, Receber e Cartão da Home. Uso: blocoPay(estado, opcao) devolve o HTML.
// estado (tudo opcional, aceita o mesmo objeto das Homes em casas.js):
//   pay:   true ou o saldo em número, quando a pessoa tem conta Pay. Sem isso, "sem conta".
//   vence: {nome,quando,curto,valor,to}, conta mais perto de vencer. null = não mostrar.
//          Sem o campo, sai da regra da Home: tem luz (s inclui 'luz') e o mês não foi pago.
// opcao: 1 Carteira viva (recomendada) ou 2 Mosaico. blocoPay(1), do rascunho, continua valendo.
;(()=>{
const SALDO=1248.90,CHAVE='pay-oculto'
let oculto=false;try{oculto=localStorage.getItem(CHAVE)==='1'}catch{}
const reais=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,'&nbsp;')
const svg=(d,w,cl='')=>`<svg class="${cl}" width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true">${d.split('|').map(p=>`<path d="${p}"/>`).join('')}</svg>`
const IC={pix:'m12 3 9 9-9 9-9-9z|M7 8l5 5 5-5|M7 16l5-5 5 5',pagar:'M4 5v14|M8 5v14|M12 5v14|M16 5v14|M20 5v14',receber:'M12 4v12m-5-5 5 5 5-5M5 20h14',cartao:'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z|M3 10h18M7 15h3',vai:'m9 6 6 6-6 6',
 olho:'M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z|M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',risco:'M4 4l16 16'}
const img=f=>`<img src="${window.payParte.base}${f}" alt="">`
const venceDe=st=>st.vence!==undefined?st.vence:st.s?.includes('luz')&&!st.paga&&st.esp?.luz?{nome:'Conta de luz',curto:'Luz',quando:'Aguardando',valor:212.30,k:'luz',to:alvo(st.esp.luz==='Boleto'?'boleto':'pixconta',{...st,pagando:'luz'})}:st.s?.includes('luz')&&!st.paga?{nome:'Conta de luz',curto:'Luz',quando:'Vence em 5 dias',valor:212.30,to:typeof alvo==='function'?alvo('pagar',st):'4.1b'}:null
const falaOlho=()=>oculto?'Mostrar saldo':'Esconder saldo'
const valor=v=>oculto?'<span aria-hidden="true">R$&nbsp;••••••</span><span class="pay-voz">Saldo escondido</span>':v
const olho=()=>`<button type="button" class="pay-olho" data-pay-olho aria-label="${falaOlho()}" title="${falaOlho()}">${svg(IC.olho+'|'+IC.risco,22)}</button>`
const saldo=v=>`<b class="pay-valor${v.length>17?' pay-longo':''}" data-pay-saldo="${v}">${valor(v)}</b>`
const avisa=v=>`${v.nome}. ${v.quando}. ${reais(v.valor).replace('&nbsp;',' ')}. ${v.k?'Ver código':'Ver como pagar'}`
const nada=()=>typeof alvo==='function'&&typeof store!=='undefined'?alvo('abrirpay',store.ctx||{}):'4.19a'

const carteira=(tem,v,q,analise)=>`<div class="pay-topo">
${tem!=null?`<div class="pay-conta"><span class="pay-rot">Saldo Pay${olho()}</span><button type="button" class="pay-abre" data-to="1.3a">${saldo(tem)}<span class="pay-voz">. Abrir carteira</span></button></div>`
 :`<button type="button" class="pay-conta pay-convite" ${analise?'data-pay=""':`data-to="${nada()}"`}><span class="pay-rot">Conta Pay<i class="pay-larga">${analise?'':', se quiser'}</i></span><b>${analise?'Em análise':'Abra grátis'}${svg(IC.vai,18)}</b></button>`}
${v?`<button type="button" class="pay-vence" data-to="${v.to}"${v.k?` data-k="${v.k}"`:''} aria-label="${avisa(v)}"><span>${v.curto}: ${v.quando.toLowerCase()}</span><b>${reais(v.valor)}${svg(IC.vai,16)}</b></button>`:`<span class="pay-arte">${img('pay.webp')}</span>`}
</div><div class="pay-doca">${q('pix',22)+q('pagar',25)+q('receber',25)+q('cartao',25)}</div>`

const mosaico=(tem,v,q)=>`<div class="pay-grade">${q('pix',26,`<small>Envie na hora</small>${img('b6f821a524.webp')}`)}
<div class="pay-largo">${q('pagar',22)}${v?`<button type="button" class="pay-vence" data-to="${v.to}"${v.k?` data-k="${v.k}"`:''} aria-label="${avisa(v)}"><span>${v.curto}: ${v.quando.toLowerCase().replace('vence ','')}</span><b>${reais(v.valor)}</b></button>`:'<i class="pay-barras" aria-hidden="true"></i>'}</div>
${q('receber',22)}${q('cartao',22)}</div>
<div class="pay-faixa">${tem!=null?`<button type="button" class="pay-abre" data-to="1.3a"><span>Saldo Pay</span>${saldo(tem)}<span class="pay-voz">. Abrir carteira</span></button>${olho()}`:`<button type="button" class="pay-abre" data-to="${nada()}"><span><b>Conta Pay grátis</b>, abra se quiser</span>${svg(IC.vai,18)}</button>`}</div>`

const FUNCOES={pix:['Pix','fazer um Pix'],pagar:['Pagar','pagar uma conta'],receber:['Receber','receber dinheiro'],cartao:['Cartão','usar o cartão']}
const funcao=(k,w,mais='')=>`<button type="button" class="pay-f pay-${k}" data-pay="${FUNCOES[k][1]}"><span class="pay-ic">${svg(IC[k],w)}</span><b>${FUNCOES[k][0]}</b>${mais}</button>`

function blocoPay(estado={},opcao=1){
 if(typeof estado==='number'){opcao=estado;estado={}}
 const st=estado||{},op=+opcao===2?2:1,tem=st.pay===true?reais(SALDO):typeof st.pay==='number'?reais(st.pay):null,v=venceDe(st)
 return `<div class="pay-bloco pay-op${op}${v?' pay-devendo':''}${oculto?' pay-oculto':''}" role="group" aria-label="Pix, pagar, receber e cartão">${(op===2?mosaico:carteira)(tem,v,funcao,st.payAnalise)}</div>`
}

// Esconder e mostrar o saldo: vale para todos os blocos na página e fica lembrado neste aparelho.
document.addEventListener('click',e=>{
 if(!e.target.closest?.('[data-pay-olho]'))return
 e.stopPropagation();e.preventDefault()
 oculto=!oculto;try{localStorage.setItem(CHAVE,oculto?'1':'0')}catch{}
 document.querySelectorAll('.pay-bloco,.cs-saldo').forEach(b=>{
  b.classList.toggle('pay-oculto',oculto)
  b.querySelectorAll('[data-pay-saldo]').forEach(s=>s.innerHTML=valor(s.dataset.paySaldo.replace(/\u00a0/g,'&nbsp;')))
  b.querySelectorAll('[data-pay-olho]').forEach(o=>{o.setAttribute('aria-label',falaOlho());o.title=falaOlho()})
 })
},true)

window.payParte={base:'',blocoPay,saldo,olho,oculto:()=>oculto}   // base: pasta das imagens (na C fica vazia)
window.blocoPay=blocoPay
})()
