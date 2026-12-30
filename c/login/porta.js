// Telas 0.1, 0.1b e 0.1c da Versão C: a abertura do app, com Entrar e Criar conta sobre a foto.
// porta(estado, opcoes) devolve o HTML de dentro do .phone.native.
//   estado: 'primeira' (primeira vez no app), 'conta' (já tem conta neste celular), 'saiu' (saiu da conta)
//   opcoes.base: caminho até a pasta c/ (vazio quando a página já está em c/)
//   opcoes.motor: true dentro do motor do login (imagens em img/ e espaço para a barra de status)
//   opcoes.op: 2 (padrão, em uso) com os cinco serviços; 1 (guardada) com o título da recarga e a etiqueta
//   opcoes.entrada: 'digital' (padrão), 'rosto' (iPhone) ou 'senha' (sem digital ligada). Só muda o estado 'conta'
// Cada botão leva em data-to o número da tela. data-porta-cen é o caminho do login que combina com a escolha.
window.porta=(()=>{
const G='<svg viewBox="0 0 1187 1666" width="13" height="18" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M599.933 799.886C490.601 893.489 401.13 1000.15 373.033 1153.95H373.141C376.592 1153.95 379.346 1154.08 381.631 1154.2C385.429 1154.4 387.943 1154.52 390.253 1153.83C410.777 1147.38 431.39 1141.19 452.003 1135C500.336 1120.48 548.675 1105.95 595.92 1088.11C837.075 997.161 913.555 772.333 836.128 526.042C834.917 526.283 833.672 526.436 832.418 526.589C829.62 526.937 826.808 527.285 824.401 528.584C796.983 543.603 769.516 558.53 742.048 573.457C667.512 613.964 592.971 654.48 519.333 696.761C442.014 741.134 384.126 805.194 356.029 895.039C354.935 898.552 352.186 901.502 350.673 903.129C350.277 903.548 349.97 903.88 349.794 904.111C341.734 896.404 334.186 888.089 326.74 879.892C310.678 862.198 295.123 845.067 276.063 835.841C215.099 806.248 152.627 779.937 89.4901 753.351C64.3405 742.755 39.0845 732.123 13.7786 721.216C-17.7002 831.638 5.22211 927.123 77.7914 1010.33C143.707 1086.01 226.099 1118.2 327.297 1112.78C308.388 1022.17 262.437 952.906 205.501 889.618C256.29 916.972 284.417 963.937 313.495 1012.5C326.994 1035.05 340.703 1057.94 356.976 1079.37C403.562 949.03 481.203 854.542 599.933 799.886ZM475.496 1267.69C449.244 1267.69 427.963 1289.98 427.963 1317.48C427.963 1344.98 449.244 1367.27 475.496 1367.27H872.676C898.928 1367.27 920.209 1344.98 920.209 1317.48C920.209 1289.98 898.928 1267.69 872.676 1267.69H475.496ZM473.387 1440.02C473.387 1412.52 494.668 1390.23 520.919 1390.23H825.138C851.395 1390.23 872.676 1412.52 872.676 1440.02C872.676 1467.52 851.395 1489.81 825.138 1489.81H520.919C494.668 1489.81 473.387 1467.52 473.387 1440.02ZM554.665 1510.56C531.362 1510.56 512.468 1530.35 512.468 1554.76C512.468 1574.85 524.142 1592.9 541.942 1600.36L580.736 1616.62C587.927 1619.63 594.289 1624.47 599.249 1630.7C636.544 1677.58 705.29 1677.58 742.585 1630.7C747.546 1624.47 753.907 1619.63 761.099 1616.62L799.892 1600.36C817.693 1592.9 829.366 1574.85 829.366 1554.76C829.366 1530.35 810.472 1510.56 787.169 1510.56H554.665Z" fill="#FFFFFF"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1155.31 236.022C1165.56 226.036 1175.83 216.033 1186.14 206.026H1186.03C1183.98 203.21 1182.24 200.699 1180.67 198.422C1177.78 194.245 1175.43 190.86 1172.7 187.847C1170.69 185.591 1168.7 183.318 1166.7 181.044C1158.7 171.919 1150.69 162.779 1141.8 154.705C1032.05 54.9451 902.105 7.61434 758.925 0.963847C602.939 -6.24149 453.94 26.1253 327.692 125.996C150.542 266.214 84.508 458.309 108.955 686.977C111.704 713.027 125.989 725.663 148.428 732.204C214.776 751.6 279.119 775.543 334.571 823.429C336.274 821.373 337.978 819.333 339.677 817.292C370.718 780.084 399.919 745.075 381.557 690.639C378.847 682.559 378.051 673.814 377.256 665.054C376.841 660.472 376.426 655.89 375.737 651.401C341.977 434.254 486.958 246.927 697.122 234.956C814.27 228.194 915.013 266.99 1002.11 348.128C1008.78 354.335 1025.71 359.989 1029.73 356.22C1072.13 317.063 1113.57 276.691 1155.31 236.022ZM497.977 1159.96C493.818 1161.5 488.979 1163.3 483.043 1165.38C488.726 1168.08 493.271 1170.39 497.108 1172.35C503.846 1175.79 508.415 1178.12 513.205 1179.46C735.647 1241.87 944.541 1207.39 1139.05 1079.81C1152.49 1071.05 1164.97 1048 1165.19 1031.48C1166.34 936.566 1166.02 841.593 1165.69 746.604C1165.55 702.273 1165.4 657.936 1165.4 613.599C1165.4 593.758 1157.99 586.777 1138.73 587.11C1079.57 588.22 1020.31 588.772 961.155 586.89C934.064 586 926.867 595.977 927.292 623.024C927.981 665.034 927.873 707.044 927.771 749.054C927.663 791.064 927.556 833.073 928.244 875.083C928.771 910.22 918.719 932.501 885.383 946.579C856.496 958.771 826.441 974.956 804.749 997.564C723.686 1081.92 624.528 1126.92 515.846 1153.97C510.515 1155.31 505.305 1157.24 497.977 1159.96Z" fill="#FFFFFF"/></svg>'
const svg=(d,w=22)=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" aria-hidden="true">${d.map(p=>`<path d="${p}"/>`).join('')}</svg>`
const IC={
 digital:['M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4','M14 13.12c0 2.38 0 6.38-1 8.88','M17.29 21.02c.12-.6.43-2.3.5-3.02','M2 12a10 10 0 0 1 18-6','M2 16h.01','M21.8 16c.2-2 .131-5.354 0-6','M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2','M8.65 22c.21-.66.45-1.32.57-2','M9 6.8a6 6 0 0 1 9 5.2v2'],
 rosto:['M4 8V6a2 2 0 0 1 2-2h2','M16 4h2a2 2 0 0 1 2 2v2','M20 16v2a2 2 0 0 1-2 2h-2','M8 20H6a2 2 0 0 1-2-2v-2','M9 9.5v1','M15 9.5v1','M9 15a4 4 0 0 0 6 0'],
 ok:['m5 12 5 5 9-10'],
 recarga:['M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z','m2 22 3-3','M7.5 13.5 10 11','M10.5 16.5 13 14','m18 3-4 4h6l-4 4']
}
const SERVICOS=[['dfedb3b93e','Luz'],['a75622b42d','Celular'],['9ef4bdc069','Seguro'],['1f3ed103cf','Recarga'],['e45786ee38','Club']]
const PESSOA={nome:'Rafael',completo:'Rafael Moura',cpf:'***.333.444-**',foto:'9028121450'} // os mesmos dados da tela 0.7c
const ENTRADA={digital:['Entrar com a digital','0.7','bio-ok','0.7c'],rosto:['Entrar com Face ID','0.7h','face-ok','0.7j'],senha:['Entrar com a senha','0.7e','v2-bio','']}
const bt=(t,to,cen,{cl='',ic='',rot=''}={})=>`<button type="button" class="porta-bt ${cl}" data-to="${to}" data-porta-cen="${cen}"${rot?` aria-label="${rot}"`:''}>${ic?svg(IC[ic]):''}<span>${t}</span></button>`
const criar=()=>bt('Criar conta','0.11','criar-conta',{cl:'porta-sec'})
const FALA={
 primeira:o=>({corpo:+o.op===1?`<div class="porta-chip" aria-hidden="true"><i>${svg(IC.recarga,19)}</i><span><b>Recarga iniciada</b><small>C-02 · 22 kW · R$&nbsp;1,89/kWh</small></span></div>
<h2 class="porta-t">Recarregue seu carro na rede iGreen</h2>
<p class="porta-p">Encontre o carregador livre mais perto, pague com Pix e só pelo que usar.</p>`
  :`<h2 class="porta-t">Tudo da iGreen em um só app</h2>
<ul class="porta-serv" aria-label="Serviços iGreen">${SERVICOS.map(([p,n])=>`<li><span><img src="@${p}.webp" alt="" width="42" height="42"></span>${n}</li>`).join('')}</ul>
<p class="porta-p">Já é cliente? Entre com seu CPF, mesmo que seja a primeira vez no app.</p>`,
  acoes:bt('Entrar','0.2','primeiro')+criar()+bt('Ver quanto eu economizo','0.11a','conhecer-antes',{cl:'porta-ver'})}),
 conta:o=>{const e=ENTRADA[o.entrada]||ENTRADA.digital,ic=o.entrada==='senha'?'':ENTRADA[o.entrada]?o.entrada:'digital';return {
  corpo:`<h2 class="porta-t">Oi, ${PESSOA.nome}! Que bom te ver</h2>
<div class="porta-eu"><img src="@${PESSOA.foto}.webp" alt="" width="46" height="46"><span class="porta-quem"><strong>${PESSOA.completo}</strong><small>CPF ${PESSOA.cpf}</small></span>${bt('Trocar','0.2','saiu',{cl:'porta-troca',rot:'Trocar de conta'})}</div>`,
  acoes:bt(e[0],e[1],e[2],{ic})+(e[3]?bt('Entrar com a senha',e[3],o.entrada==='rosto'?'face-falhou':'usar-senha',{cl:'porta-sec'}):'')}},
 saiu:()=>({aviso:'Você saiu da conta neste celular',
  corpo:`<h2 class="porta-t">Quer entrar de novo?</h2>
<p class="porta-p">Use seu CPF e sua senha. Se quiser, ligue a digital de novo na mesma tela.</p>`,
  acoes:bt('Entrar','0.2','saiu')+criar()})
}
function porta(estado='primeira',opcoes={}){
 const o={base:'',entrada:'digital',...opcoes},k=FALA[estado]?estado:'primeira',f=FALA[k](o)
 const img=n=>o.motor?'img/'+(n.startsWith('login/img/')?n.slice(10):'porta-'+n):o.base+n
 return `<div class="porta porta-${k}${o.motor?' porta-motor':''}" data-porta="${k}"><div class="porta-dentro"><img class="porta-foto" src="@login/img/foto-bv0.webp" alt=""><div class="porta-topo"><span class="porta-selo"><i>${G}</i>iGreen</span>${bt('Ajuda','0.10','ajuda',{cl:'porta-ajuda'})}</div><div class="porta-texto">${f.aviso?`<div class="porta-aviso" role="status">${svg(IC.ok,18)}<span>${f.aviso}</span></div>`:''}${f.corpo}<div class="porta-acoes">${f.acoes}</div></div></div></div>`.replace(/src="@([^"]+)/g,(_,n)=>'src="'+img(n))
}
porta.estados=[['primeira','Primeira vez no app'],['conta','Já tem conta neste celular'],['saiu','Saiu da conta']]
return porta
})()
