// Homes por situação: quais serviços a pessoa tem, o que está pendente e por onde cada fluxo passa.
const SERVICOS=['luz','cel','seg','rec','club'] // ordem-base: contas do mês, uso do dia a dia, proteção, uso avulso, vantagens
const nomeServ={luz:'Luz',cel:'Celular',seg:'Seguro',rec:'Recarga',club:'Club'}
const PASSOS={ // tela de detalhe: título, texto, botão principal, serviço a que pertence, por que existe
 economia:['Sua conta de luz','Economia do mês, conta a vencer e histórico.','Pagar com Pix','luz','Quem já paga pela luz quer saber quanto economizou e quando vence, não simular de novo.'],
 pagar:['Pagar de outra forma','Boleto ou cartão. O Pix já abre direto da Home.','Gerar boleto','luz','Quem paga com Pix não passa por aqui. Só quem prefere boleto ou cartão escolhe a forma.'],
 pago:['Conta de luz paga','O comprovante fica na Carteira.','Voltar ao início','luz','A confirmação diz o que foi pago e a Home muda na volta.'],
 uso:['Sua internet','7,2 GB disponíveis de 12 GB. Renova em 15/10.','Voltar ao início','cel','O que falta do pacote e quando renova evitam ficar sem internet.'],
 apolice:['Seu seguro','Carro, plano, próxima parcela e assistência.','Pedir assistência','seg','Assistência é rara, mas urgente. Precisa estar a um toque.'],
 club:['Seu Club','4 parceiros com desconto perto de você.','Voltar ao início','club','Quem tem o Club procura onde usar, não o que é o Club.'],
 recargas:['Suas recargas','Saldo, última recarga e carregador livre mais perto.','Encontrar carregador','rec','A recarga é uso avulso: saldo e carregador livre decidem a próxima parada.'],
 faturas:['Carteira','Contas para pagar, saldos e comprovantes.','Voltar ao início','','Um lugar só para dinheiro, com ou sem conta Pay.'],
 servicos:['Serviços','O que você tem e o que pode conhecer.','Voltar ao início','','Separa o que a pessoa tem do que ela pode conhecer.'],
 comeco:['Primeiros passos','Nunca abre sozinha. A pessoa toca em Continuar primeiros passos, abaixo do painel da Home.','Agora não','','O guia sai do meio da Home e aparece só quando ajuda.'],
 quitar:['Pagar o que falta','Mostra o que falta e o valor antes do pagamento.','Pagar','','Quem pediu e não pagou vê o valor e resolve sem procurar.'],
 quitado:['Pagamento confirmado','O pedido volta a andar.','Voltar ao início','','Confirma o pagamento sem prometer que o serviço já está ativo.'],
 falhou:['Pagamento não concluído','Nada foi cobrado. O pedido continua salvo.','Tentar de novo','','Diz que nada foi cobrado e mantém o caminho para tentar de novo.'],
 andamento:['Andamento do pedido','As etapas do chip, do pagamento à internet liberada.','Voltar ao início','','Quem pagou quer saber em que etapa o pedido está.'],
 enel:['Variação: conta da Enel em aberto','No pedido de luz, o app pede o comprovante, não o pagamento.','Enviar comprovante','','Não está confirmado que a conta da Enel possa ser paga pelo app. Por isso o botão pede o comprovante.'],
 // cobrança: vale para luz, chip e seguro. ctx.pagando diz qual conta é
 pixconta:['Pagar com Pix','Código para copiar. A conta fica Aguardando pagamento.','Voltar ao início','','O dinheiro só sai no app do banco. A conta só vira paga quando o Pix cai.'],
 boleto:['Boleto gerado','Código para copiar, vencimento e Aguardando pagamento.','Voltar ao início','','Boleto gerado não é conta paga. A Home e a Carteira mostram que o pagamento ainda não caiu.'],
 senha:['Conferir e pôr a senha','No cartão, a pessoa confere a conta e autoriza com a senha do app.','Pagar','','Nada é cobrado em um toque só.'],
 // celular: telas do material (login original, A e B)
 tapres:['Plano de celular','O que vem na Linha iGreen.','Ver os planos','cel','Tela que já existia no material. Quem toca em Celular agora consegue contratar.'],
 tplano:['Escolher o plano','iGreen Total, 25 GB, com o Club incluso.','Continuar','cel','Um plano por vez, com o preço à vista.'],
 tdados:['Conferir os dados','Os dados já vêm do cadastro.','Está tudo certo','cel','Ninguém digita de novo o que a iGreen já sabe.'],
 tlinha:['Escolher o número','Trazer o número de hoje ou pegar um novo.','Continuar','cel','O número é a maior dúvida de quem troca de operadora.'],
 tchip:['Escolher o chip','Chip em casa pelo correio.','Continuar','cel','Mostra como o chip chega antes de pedir o endereço.'],
 tender:['Endereço de entrega','O CEP completa a rua.','Continuar','cel','Pede só o que falta para entregar.'],
 tpag:['Como pagar a linha','Pix, boleto ou cartão. Primeiro mês e entrega separados.','Continuar','cel','A pessoa vê os dois valores antes de escolher como pagar.'],
 tconf:['Conferir o pedido','Plano, número, chip, entrega e total.','Pagar','cel','Uma última conferência antes de gerar a cobrança.'],
 // recarga: telas do material
 posto:['Eletroposto','Carro, saldo e o carregador livre mais perto.','Carregar aqui','rec','O mesmo saldo e o mesmo carregador da Home, com o botão de voltar.'],
 carregador:['Escolher o carregador','O número fica no equipamento. Dá para ler o QR.','Continuar com o C-01','rec','Confirma em qual carregador o carro está.'],
 confira:['Quanto carregar','Valor, energia e tempo. Paga com o saldo.','Continuar','rec','A pessoa sabe o gasto antes de começar.'],
 confirma:['Conferir e iniciar','Carro, valor reservado e carregador.','Iniciar recarga','rec','O valor fica só reservado. O que sobrar volta.'],
 conectar:['Conectar o cabo','Encaixe o cabo. A recarga começa sozinha.','Cancelar sem custo','rec','Diz o que fazer com as mãos naquele momento.'],
 carregando:['Carregando','Bateria, energia e custo até agora.','Encerrar recarga','rec','O custo aparece enquanto o carro carrega.'],
 encerrar:['Encerrar a recarga?','Mostra o que paga e o que volta.','Encerrar agora','rec','Pergunta antes de parar, com os dois valores.'],
 concluida:['Recarga concluída','Total, recibo e saldo que voltou.','Concluir','rec','O saldo novo aparece igual na Home e na Carteira.'],
 mapa:['Mapa de carregadores','Postos perto, no mapa ou em lista.','Ver posto e carregadores','rec','Tela que já existia no material.'],
 mapaposto:['Estação Paulista','Carregadores, preço e o que tem no local.','Carregar no C-01','rec','Do posto dá para carregar ou traçar a rota.'],
 rota:['Rota até o posto','Tempo e caminho até o carregador.','Iniciar navegação','rec','Leva até o carregador escolhido.'],
 veiculos:['Meus veículos','O carro principal e o cadastro de outro.','Voltar','rec','Só o carro da pessoa aparece.'],
 addsaldo:['Adicionar saldo','Escolha o valor e pague com Pix.','Gerar código Pix','rec','Conta nova começa em R$ 0,00 e precisa de saldo para carregar.'],
 comorec:['Como recarregar','Quatro passos e as dúvidas mais comuns.','Voltar','rec','Ajuda para a primeira vez.'],
 abrirpay:['Abrir a conta Pay','Das vantagens à análise do cadastro.','Voltar ao início','','O caminho de abertura já existia no material.'],
 pixchave:['Pix: para quem','A chave de quem vai receber.','Continuar','','Se a chave estiver vazia, a tela diz o que falta.'],
 pixvalor:['Pix: quanto','O valor e o saldo.','Continuar','','O saldo escondido na Home continua escondido aqui.'],
 pixconfere:['Pix: conferir','Quem recebe, o valor e a senha.','Enviar Pix','','A pessoa confere e autoriza com a senha.'],
 pixok:['Pix enviado','Com o comprovante.','Ver comprovante','','Depois de enviado, voltar leva ao início.'],
 depois:['Home com o pedido em andamento','A cobrança some e o pedido continua à vista.','Ver andamento','','A Home acompanha a situação depois do pagamento.']
}
// passos de cada linha: "tipo" ou "tipo:letra". A letra fixa mantém os endereços que já existiam. A última coluna traz as telas fora do caminho principal
const CASAS=[
 ['4.1','Todas as assinaturas','luz cel seg rec club','','pixconta:i pago:c|economia:a|uso:d|apolice:e|recargas:f|club:g|faturas:h','A tela mais cheia. Um painel por vez evita a pilha de cinco cartões.','pagar:b'],
 ['4.2','Nenhum plano','','','comeco|servicos','Sem serviço ativo, a Home mostra por onde começar e quanto dá para economizar.'],
 ['4.3','Pagamento pendente','','cel','quitar:a pixconta:g quitado:b depois:c andamento:d','O que falta pagar vem antes de tudo, com o motivo, o valor e o botão.','falhou:e enel:f boleto:h senha:i'],
 ['4.4','Só luz','luz','','pixconta:d pago:c|economia:a','Economia do mês no lugar do simulador e a conta a vencer logo abaixo.','pagar:b boleto:e senha:f'],
 ['4.5','Só celular','cel','','uso','Internet disponível, total e renovação na primeira tela.'],
 ['4.6','Só seguro','seg','','apolice','Carro protegido, próxima parcela e assistência.'],
 ['4.7','Só Club','club','','club','Onde usar o desconto agora.'],
 ['4.8','Só recarga','rec','','recargas','Saldo e carregador livre mais perto. Recarga é uso avulso, não assinatura.'],
 ['4.9','2 serviços: luz e celular','luz cel','','economia|uso','As duas contas do mês mais comuns numa casa.'],
 ['4.10','2 serviços: celular e Club','cel club','','uso|club','Nenhuma conta a vencer: o uso do dia a dia vem primeiro.'],
 ['4.11','2 serviços: seguro e recarga','seg rec','','apolice|recargas','Quem chegou ao app pelo carro elétrico.'],
 ['4.12','3 serviços: luz, celular e Club','luz cel club','','economia|uso|club','A casa sem carro.'],
 ['4.13','3 serviços: luz, seguro e recarga','luz seg rec','','economia|apolice|recargas','A casa com carro elétrico.'],
 ['4.14','4 serviços: sem recarga','luz cel seg club','','economia|uso|apolice|club','Todas as assinaturas de quem não tem carro elétrico.'],
 ['4.15','4 serviços: sem seguro','luz cel rec club','','economia|uso|recargas|club','Falta só o seguro, que aparece em Conheça também.'],
 ['4.16','Monte a Home','luz cel','','faturas|servicos','Ligue e desligue serviços para ver a Home resultante.'],
 ['4.17','Contratar um plano de celular','luz','','tapres tplano tdados tlinha tchip tender tpag tconf pixconta quitado','Quem já tem luz contrata o celular e continua com a luz na Home.','boleto senha'],
 ['4.18','Recarregar o carro','luz rec','','posto carregador confira confirma conectar carregando encerrar concluida|mapa mapaposto rota','O mesmo saldo e o mesmo carregador da Home, do começo ao fim da recarga.','veiculos addsaldo comorec'],
 ['4.19','Abrir a conta Pay','luz','','abrirpay','Da oferta à análise do cadastro. A conta só abre para quem quiser.'],
 ['4.20','Fazer um Pix','luz','','pixchave pixvalor pixconfere pixok','Chave, valor, conferência com senha e comprovante.']
].map(([id,nome,s,p,passos,porque,soltas=''])=>{const no={},letras={};let i=0
 for(const t of (passos+' '+soltas).split(/[ |]+/).filter(Boolean)){const [k,l]=t.split(':');letras[k]=l||'abcdefghijklmnopqrst'[i++];no[k]=id+letras[k]}
 const limpa=l=>l.split(' ').filter(Boolean).map(t=>t.split(':')[0])
 return {id,nome,s:s?s.split(' '):[],p,porque,no,cadeias:passos.split('|').map(limpa),soltas:limpa(soltas)}})
const casaPorId=Object.fromEntries(CASAS.map(c=>[c.id,c])),tipoDe={}
// para onde a tela fora do caminho principal segue e de qual tela ela sai
const SEGUE={pagar:'4.4e',falhou:'quitar',enel:'2.7b',boleto:'fim',senha:'fim',veiculos:'posto',addsaldo:'posto',comorec:'posto'}
const VEM={pagar:[],falhou:['quitar'],enel:[],boleto:['pagar','quitar','tconf'],senha:['pagar','quitar','tconf'],veiculos:['posto'],addsaldo:['posto'],comorec:['posto']}
const paiDe=(c,t)=>c.no[VEM[t].find(k=>c.no[k])]||c.id
const segueDe=(c,t)=>SEGUE[t]==='fim'?c.no.pago||c.no.quitado:c.no[SEGUE[t]]||SEGUE[t]
const rawCasas=CASAS.map(c=>{const l=[];c.cadeias.forEach(k=>k.forEach((t,j)=>l.push([c.no[t],t,k[j+1]?c.no[k[j+1]]:c.id,'outro'])));c.soltas.forEach(t=>l.push([c.no[t],t,segueDe(c,t),t==='falhou'?'erro':'outro']))
 return [c.id+'|'+c.nome+'|-|'+c.porque+'|Abrir|',...l.map(([id,t,vai,tipo])=>{tipoDe[id]=t;return id+'|'+PASSOS[t][0]+'|-|'+PASSOS[t][1]+'|'+PASSOS[t][2]+'|'+vai+'|'+tipo})].join('\n')}).join('\n')
const rotaDaCasa=c=>[c.id,...c.cadeias.flatMap(k=>[...(k[0]==='mapa'?[c.no.posto]:[]),...k.map(t=>c.no[t]),c.id])]
