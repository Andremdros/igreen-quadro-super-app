// Primeiro cartão da Home (economia somada, ou a simulação da conta de luz), grade de serviços e tela do cashback.
// Usa o estado das Homes (casas.js). Os valores são exemplos, em centavos, e fecham entre si: veja HOME.md, "Números da economia".
window.Economia=(()=>{
const DESDE=2024
const TOTAL={luz:103122,cel:238000,rec:250578} // luz: 34 meses de R$ 30,33
const CASH={luz:68000,cel:40300,rec:60000}     // só aparece para quem tem o Club
const NOME={luz:'energia',cel:'celular',rec:'recargas'},EM={luz:'Na energia',cel:'No celular',rec:'Nas recargas'},LINHA={luz:'Energia',cel:'Celular',rec:'Recargas'}
const partido=c=>{const [a,b]=(c/100).toLocaleString('pt-BR',{minimumFractionDigits:2}).split(',');return [a,b]}
const reais=c=>'R$&nbsp;'+partido(c).join(',')
// o que já rendeu economia: quem contratou agora só tem o primeiro mês da luz; conta nova não tem recarga
function conta(st){
 const novo=k=>(st.novos||[]).includes(k),l=[]
 for(const k of ['luz','cel','rec'])if((st.s||[]).includes(k)&&!(k==='rec'&&st.nova)){if(!novo(k))l.push([k,TOTAL[k]]);else if(k==='luz')l.push([k,Math.round(NUM.eco*100)])}
 const cash=(st.s||[]).includes('club')&&!novo('club')?l.filter(([k])=>!novo(k)).map(([k])=>[k,CASH[k]]):[],soma=a=>a.reduce((n,[,v])=>n+v,0)
 return {partes:l,cash,cashback:soma(cash),total:soma(l)+soma(cash),desde:l.some(([k])=>!novo(k))}
}
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a.at(-1)
const frase=e=>!e.desde?'Na conta de luz de outubro':e.partes.length===1&&!e.cashback?`${EM[e.partes[0][0]]}, desde ${DESDE}`:`Somando ${lista([...e.partes.map(([k])=>NOME[k]),...(e.cashback?['cashback']:[])])} desde ${DESDE}`
const MOEDAS='M14 8.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0|M8 7h1v4|M17 10.5a5.5 5.5 0 1 1-7 7|M15.5 16l1.5-1.5'
const rotulo='<h2 class="eco-rot">Sua economia com a iGreen</h2>'
const cartao=(st,e=conta(st))=>{const [a,b]=partido(e.total);return `<section class="eco" aria-label="Sua economia com a iGreen">${rotulo}<div class="eco-valor"><span>R$</span><b>${a}</b><i>,${b}</i></div><p>${frase(e)}</p>${e.cashback?`<button type="button" class="eco-cash" data-to="${alvo('cashback',st)}"><span class="eco-ic">${svg(MOEDAS,24)}</span><span>Cashback em conta<b>${reais(e.cashback)}</b></span>${svg(IC.vai,20)}</button>`:''}</section>`}
// a simulação: campo vazio, e o resultado do valor da pessoa aparece no próprio cartão
const miolo=()=>temValor()?`<p>Você economizaria</p><div class="amount">${money(Math.round(Number(String(store.value).replace(',','.'))*100/8)/100)} por mês</div><p>Economia de 12,5%. Valor estimado.</p><button type="button" class="eco-segue" data-to="2.2">Ver como funciona</button>`:''
const simulador=()=>`<section class="eco eco-simula" aria-label="Simular a economia na conta de luz">${rotulo}<h3>Quanto você pode economizar?</h3><div class="eco-conta"><label><span class="eco-nome">Valor da sua última conta de luz</span><span class="eco-campo"><span aria-hidden="true">R$</span><input autocomplete="off" inputmode="decimal" maxlength="10" data-key="value" value="${safe(store.value??'')}" placeholder="Ex.: 320,00"></span><span class="err" role="alert"></span></label><button type="button" data-calcula>Calcular</button></div><div class="calc" role="status">${miolo()}</div></section>`
// quem tem pedido em aberto e nenhum serviço ainda não economizou: fica só o aviso do que falta
const primeiro=st=>{const e=conta(st);return e.total?cartao(st,e):!st.s.length&&(st.p||st.analise)?'':simulador()}
// ---------- grade: três por linha. Com 2, 4 ou 5 itens a última linha se divide por igual ----------
function grade(st,sel){
 const l=SERVICOS.filter(k=>st.s.includes(k)),tem=saldoPay(st)!=null,venc=Faturas.vencidas(st)
 const ponto=k=>venc.some(f=>f.k===k)?'conta vencida':k==='luz'&&!st.paga&&!Faturas.CONFIRMA.includes(Faturas.situacao(st,'luz-10'))?'conta a vencer':k==='rec'&&pendRec(st)?'pagamento pendente':''
 return `<div class="eco-grade n${l.length+1}" role="group" aria-label="Seus serviços">${l.map(k=>{const p=ponto(k);return `<button type="button" data-aba="${k}" aria-pressed="${k===sel}"${p?` aria-label="${nomeServ[k]}, ${p}"`:''}>${img(PIC[k],'')}<span>${nomeServ[k]}</span>${p?'<i aria-hidden="true"></i>':''}</button>`}).join('')}<button type="button" class="eco-pay" data-to="${alvo(tem||st.payAnalise?'faturas':'abrirpay',st)}"><img src="pay.webp" alt=""><span>iGreen Pay<small>Pix e cartão</small></span></button></div>`
}
// ---------- telas ----------
const linhas=e=>rows(...e.partes.map(([k,v])=>[LINHA[k],reais(v)]),...(e.cashback?[['Cashback',reais(e.cashback)]]:[]),['Total',reais(e.total)])
const resumo=st=>{const e=conta(st);return e.desde?paper(h('Sua economia desde '+DESDE)+linhas(e)):''}
const telaCashback=st=>{const e=conta(st);return heading('Seu cashback','Dinheiro que voltou dos serviços que você já usa.')+`<div class="darkcard cs-escuro"><small>Cashback em conta</small><h2>${reais(e.cashback)}</h2>Já está na soma da sua economia</div>`+paper(h('De onde veio')+rows(...e.cash.map(([k,v])=>[LINHA[k],reais(v)]),['Total',reais(e.cashback)])+txt('Onde usar e até quando: a confirmar com a iGreen.'))+resumo(st)}
return {conta,frase,primeiro,miolo,grade,resumo,telaCashback,TOTAL,CASH}
})()
