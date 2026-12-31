// Telas de 30/12: nomes, notas, ligações e desenho do fluxo 4 no quadro. As telas estão em telas.js.
products.push('Telas de 30/12');titles.push('Quatro áreas, uma para cada necessidade')
Object.assign(T30,(()=>{
// id | nome | tipo | motivo do PDF | completado por nós
const nos={},ids=[]
for(const l of `4.1|Início em Resumo|padrão|A conta de luz fica no topo, com o prazo e o botão de pagar. A pessoa escolhe como ver seus serviços: Resumo ou Lista. O que ela ainda não tem fica no fim, com “Contratar”.|O PDF corta a linha de Seguros. Completamos o desenho do escudo e o texto “Carro protegido”.
4.1a|Início em Lista|outro|A pessoa escolhe como ver seus serviços: Resumo ou Lista. A Lista mostra um dado a mais de cada serviço.|O PDF corta a tela depois do iGreen Pay. O fim repete Cashback e “Contrate também” do Resumo.
4.2|Carteira com contas a vencer|padrão|Junta tudo que é dinheiro: economia, contas para pagar e saldos. É o único lugar com a lista de contas. Ninguém precisa procurar em cada serviço.|
4.2a|Carteira com conta vencida|outro|A tela é a mesma. Só mudam a faixa de aviso e o botão. A faixa diz o que aconteceu e o que fazer.|O PDF corta a tela nos saldos. O fim repete o da Carteira com contas a vencer.
4.2b|Carteira com tudo pago|sucesso|A tela é a mesma. Só mudam a faixa de aviso e o botão.|O PDF corta o texto menor de “Não achei minha conta”. Usamos “Veja o que fazer”.
4.3|Contas pagas|padrão|Mostra as contas pagas por mês. A pessoa toca em uma conta para ver o comprovante.|
4.4|Conta de dezembro vencida|padrão|Mostra quanto seria sem a iGreen, o desconto e o total. As dúvidas mudam com a situação da conta.|O PDF corta a lista de dúvidas na primeira linha. Fechamos o cartão ali e pusemos a barra da Carteira.
4.4a|Conta de dezembro paga|sucesso|Mostra quanto seria sem a iGreen, o desconto e o total. As dúvidas mudam com a situação da conta.|O PDF corta a lista de dúvidas na segunda linha. Fechamos o cartão ali e pusemos a barra da Carteira.
4.5|Sua economia com três contas|padrão|Soma energia, cashback e descontos do Club. O gráfico mostra o total crescendo, e não o ganho pequeno de um mês só.|
4.5a|Sua economia na primeira conta|outro|Com uma conta só, mostra a primeira economia e avisa que o total vai somando a cada conta.|
4.6|Club|padrão|Começa pela pergunta que a pessoa tem: onde economizar hoje. O desconto mais perto aparece primeiro, com a distância.|
4.6a|Club sem localização|vazio|Quem não liga a localização digita o CEP.|O PDF corta a tela em “Seu Club”. O fim repete pontos, sorteios e indicação do Club normal.
4.6b|Club sem serviço contratado|vazio|Quem ainda não tem serviço vê os descontos, mas só usa depois de contratar.|O PDF corta o texto do botão. Usamos “Contratar um serviço”. O fim repete as outras duas ofertas.
4.7|Usar desconto|padrão|Mostra o desconto, o código e as regras em uma tela para apresentar no caixa. Código, data e regra são espaços a preencher no próprio PDF.|
4.8|Perfil com quatro serviços|padrão|Dados, endereços, pagamento e segurança ficam no topo. Mudar ou cancelar um serviço está à vista, sem esconder.|
4.8a|Perfil sem serviço|vazio|A mesma tela para quem ainda não contratou. No lugar dos serviços, o convite para o primeiro.|
4.9|Avisos|padrão|O que precisa da pessoa vem primeiro, com o botão que resolve. O que já aconteceu fica embaixo. Dá para escolher quais avisos receber.|
4.10|Ajuda no Início|padrão|A Ajuda muda conforme a tela. No Início, as dúvidas são sobre desconto, economia e serviços.|O PDF corta “Outros assuntos”. Fechamos o cartão nos quatro serviços e pusemos a barra.
4.10a|Ajuda na Carteira|outro|A Ajuda muda conforme a tela. Na Carteira, as dúvidas são sobre dinheiro.|O PDF corta “Outros assuntos”. Fechamos o cartão nos quatro serviços e pusemos a barra.
4.10b|Ajuda no Club|outro|A Ajuda muda conforme a tela. No Club, as dúvidas são sobre os descontos.|O PDF corta “Outros assuntos”. Fechamos o cartão nos quatro serviços e pusemos a barra.
4.10c|Ajuda no Perfil|outro|A Ajuda muda conforme a tela. No Perfil, as dúvidas são sobre a conta da pessoa.|O PDF corta “Outros assuntos”. Fechamos o cartão nos quatro serviços e pusemos a barra.`.split('\n')){
 const [id,title,type,motivo,nosso]=l.split('|'),base=id.replace(/[a-z]$/,''),alt=id!==base
 nos[id]={id,title,type,motivo,nosso,base,alt,p:4,ref:'-',desc:'',cta:'',q:'',problem:'',next:null,error:false,anim:false,children:[]};ids.push(id)
 if(alt)nos[base].children.push(id)
}
// o que acontece fora do toque
const eventos={'4.1':[['4.4a','Pagamento confirmado'],['4.6b','Pessoa sem serviço, no Club'],['4.8a','Pessoa sem serviço, no Perfil']],'4.2':[['4.2a','A conta venceu'],['4.4a','Pagamento confirmado']],'4.2a':[['4.4a','Pagamento confirmado']],'4.4':[['4.4a','Pagamento confirmado']],'4.4a':[['4.2b','Sem outra conta']],'4.5':[['4.5a','É a primeira conta']],'4.6':[['4.6a','Localização desligada'],['4.6b','Sem serviço contratado']],'4.8':[['4.8a','Sem serviço contratado']],'4.9':[['4.4a','Pagamento confirmado']]}
const voltas={'4.3':'4.2','4.4':'4.2','4.4a':'4.2b','4.5':'4.2','4.5a':'4.2','4.7':'4.6','4.9':'4.1','4.10':'4.1','4.10a':'4.2','4.10b':'4.6','4.10c':'4.8'}
const caminhos={'Ver e pagar a conta de luz':['4.1','4.2','4.4a','4.2b'],'Usar um desconto do Club':['4.1','4.6','4.7'],'Ver quanto economizou':['4.1','4.5']}
const nomes=Object.keys(caminhos)
// os toques saem da própria tela: a lista do painel nunca diverge do que está desenhado
const guarda={}
const toques=id=>guarda[id]||=(()=>{const d=document.createElement('template');d.innerHTML=T30.tela(id);const m=new Map()
 const barra=new Map([...d.content.querySelectorAll('nav [data-to]')].map(b=>[b.dataset.to,b.textContent.trim()]))
 d.content.querySelectorAll('[data-to]').forEach(b=>{const k=b.dataset.to==='back'?voltas[id]:b.dataset.to;if(!m.has(k)&&k!==id)m.set(k,b.dataset.to==='back'?'Voltar':barra.get(k)||b.getAttribute('aria-label')||(b.querySelector('b,h4')||b).textContent.trim())})
 return [...m]})()
const saidas=id=>[...new Set([...toques(id),...(eventos[id]||[])].map(a=>a[0]))]
const nota=(n,c='')=>`<div class="why t3-nota ${c}"><b>Motivo no PDF</b><p>${n.motivo}</p>${n.nosso?`<b>Completado por nós</b><p>${n.nosso}</p>`:''}</div>`
const opcoes=(n,prox)=>{const b=([k,t],x='')=>`<button data-to="${k}" class="exit ${k===prox?'suggest':''} ${x}">${t}</button>`,ev=eventos[n.id]||[],tq=toques(n.id)
 return tq.map(a=>b(a)).join('')+(ev.length?'<div class="muted" style="margin-top:12px">O que pode acontecer</div>'+ev.map(a=>b(a)).join(''):'')}
const fileiras=[['Início','4.1 4.1a 4.9 4.10'],['Carteira','4.2 4.2a 4.4 4.4a 4.2b 4.3'],['Sua economia','4.5 4.5a 4.10a'],['Club','4.6 4.7 4.6a 4.6b 4.10b'],['Perfil','4.8 4.8a 4.10c']].map(([t,l])=>({t,l:l.split(' ')}))
// modo: 0 fluxos, 1 estados, 2 mapa, 3 notas
function desenha(modo,nodes){
 const mapa=modo===2,estados=modo===1,notas=modo===3,alt=mapa?150:844,meio=alt/2,x0=60,LX=estados||notas?0:640,pitch=notas?960:640,trilhos={}
 const caixa=(x,y,c,s,a='')=>`<div class="pos ${c}" style="left:${x}px;top:${y}px" ${a}>${s}</div>`,cores=['#91a69b','#82b99c']
 let html='',fios='',y=490,w=0
 const fio=(a,b,d,cor=0,oculto)=>{trilhos[a+'_'+b]=d;fios+=`<path id="p${a}_${b}" d="${d}" ${oculto?'stroke="none"':`stroke="${cores[cor]}" stroke-width="3" ${cor?'stroke-dasharray="13 9"':''} marker-end="url(#t30f${cor})"`} fill="none"/>`}
 const linhas=estados||notas?ids.filter(id=>!nos[id].alt).map(b=>({t:b+' · '+nos[b].title,l:[b,...nos[b].children]})):fileiras
 for(const [i,f] of linhas.entries()){
  f.y=y;const topo=y+(mapa?100:140)
  html+=caixa(x0+LX,y,'',`<h2>${estados||notas?'':`<b>${i+1}.</b> `}${f.t}</h2>`)
  f.l.forEach((id,j)=>{const n=nodes[id];n.x=x0+LX+j*pitch;n.y=topo;w=Math.max(w,n.x+pitch)
   const chips=mapa||notas?'':`<div class="t3-saidas">${toques(id).map(([k,t])=>`<button class="short" data-jump="${k}">${k[0]!=='4'?'➜':t==='Voltar'?'↶':'→'} ${k} · ${nodes[k].title}</button>`).join('')+(eventos[id]||[]).map(([k,t])=>`<button class="short" data-jump="${k}">⇢ ${k} · ${t}</button>`).join('')}</div>`
   html+=caixa(n.x,topo,'node',mapa?`<button class="map" style="height:150px"><b>${id}</b> • ${n.title}<small>${n.type}</small></button>`:`<div class="caption"><b>${id}</b> • ${n.title}${estados?` <small> · ${n.type}</small>`:''}</div>${T30.tela(id)}${notas?'':nota(n)}${chips}`,`data-id="${id}"`)
   if(notas)html+=caixa(n.x+430,topo,'',nota(n))
  })
  const maior=mapa||notas?0:Math.max(...f.l.map(id=>toques(id).length+(eventos[id]||[]).length)),texto=mapa||notas?0:Math.max(...f.l.map(id=>(nos[id].motivo.length+nos[id].nosso.length)/38*27+(nos[id].nosso?150:90)))
  y=topo+alt+texto+maior*58+(mapa?110:230)
 }
 if(!estados&&!notas){
  // a barra do app liga as quatro áreas
  const um=nodes['4.1'],cy=um.y+meio
  html+=caixa(x0,cy-345,'t3-cam',mapa?'':nomes.map((k,i)=>`<button class="green" data-t30="${i}">▶　${k}</button>`).join(''))
  html+=caixa(x0,cy-34,'lg-pilula','Início • Abrir app')+caixa(x0+300,cy-88,'lg-losango','<span>Qual área quer abrir?</span>')
  fios+=`<path d="M${x0+203} ${cy} H${x0+255}" stroke="${cores[0]}" stroke-width="3" fill="none" marker-end="url(#t30f0)"/>`
  fio('d','4.1',`M${x0+513} ${cy} H${um.x-9}`)
  for(const id of ['4.2','4.6','4.8']){const n=nodes[id];fio('4.1',id,`M${x0+388} ${cy+125} V${n.y+meio} H${n.x-9}`);html+=caixa(x0+420,n.y+meio-46,'lg-rotulo',{'4.2':'Carteira','4.6':'Club','4.8':'Perfil'}[id])}
  const e=nodes['4.5'];html+=caixa(e.x-330,e.y+meio-34,'lg-pilula','Vem de 4.1 e 4.2','data-jump="4.2"');fio('4.2','4.5',`M${e.x-108} ${e.y+meio} H${e.x-9}`)
  for(const f of fileiras)f.l.forEach((id,j)=>{const p=f.l[j+1];if(!p)return;const a=nodes[id],b=nodes[p],c=a.y+meio,toca=toques(id).some(t=>t[0]===p),ev=(eventos[id]||[]).find(t=>t[0]===p)
   if(toca||ev){fio(id,p,`M${a.x+390} ${c} H${b.x-9}`,toca?0:1);if(ev)html+=caixa(a.x+404,c-(ev[1].length>22?92:68),'lg-rotulo',ev[1],'data-ev')}
   else{fios+=`<path d="M${a.x+475} ${c} H${b.x-9}" stroke="${cores[1]}" stroke-width="3" stroke-dasharray="13 9" fill="none" marker-end="url(#t30f1)"/>`;html+=caixa(a.x+404,c-68,'lg-rotulo','Outra situação','data-ev')}})
  // trilho da luz nos caminhos entre fileiras
  for(const r of Object.values(caminhos))r.forEach((a,i)=>{const b=r[i+1];if(!b||trilhos[a+'_'+b]&&a!=='4.1')return;const A=nodes[a],B=nodes[b],c=A.y+meio,d=B.y+meio;if(!trilhos[a+'_'+b])fio(a,b,A.y===B.y?`M${A.x+390} ${c} h70 V${A.y-22} H${B.x-70} V${d} H${B.x}`:`M${A.x+390} ${c} h60 V${B.y-85} H${B.x-60} V${d} H${B.x}`,0,true)})
 }
 return {html:`<svg class="wires" width="1" height="1"><defs>${cores.map((c,i)=>`<marker id="t30f${i}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="${c}"/></marker>`).join('')}</defs>${fios}</svg>`+html,w,fim:y,trilhos}
}
const rola=raiz=>raiz.querySelectorAll('.t3 [data-rola]').forEach(e=>{e.scrollTop=+e.dataset.rola})
return {nos,ids,eventos,voltas,caminhos,nomes,toques,saidas,nota,opcoes,desenha,rola}
})())
