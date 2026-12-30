const auto=`3.1|Início|-|Rafael quer proteger o carro. Confira os preços antes de informar dados pessoais.|Conhecer seguro|
3.2|Seguro ou associação?|V2|Seguro BP tem apólice individual. Proteção veicular divide riscos entre associados e tem taxa de adesão. Veja o seguro sem abrir conta Pay.|Cotar seguro BP|Qual proteção?|O carrossel mudava sem aviso.|Uma comparação fixa evita escolher outro produto por engano.|Diferença entre seguradora e associação
3.2a|Proteção veicular|V6|Associação • Exemplo Completa R$ 214,90 por mês e adesão de R$ 290. Furto e Roubo R$ 98,40 e adesão de R$ 190. Fluxo separado do seguro BP.|Comparar seguro BP|3.3|outro
3.2b|Associação sem plano|V20|Não há plano associativo para este endereço. A BP pode avaliar o mesmo veículo.|Cotar com a BP|3.3|bloqueio
3.2c|Cota de participação|V7|Na associação do exemplo, o plano Completa tem cota de R$ 5.795 em batidas. Roubo e furto não têm cota. Inclui terceiros. Não é a franquia da BP.|Conhecer seguro BP|3.3|outro
3.3|Qual é o carro?|S2|Escolha a placa ou o modelo fictício. Depois do preço, a BP pede endereço, uso, documento, pagamento e, se necessário, vistoria.|Cotar sem compromisso|Carro localizado?|O exemplo partia de um carro já cadastrado.|Oferecer modelos evita exigir a placa real.|Placa, modelo e zero km
3.3a|Carro não encontrado|S63|A placa não foi localizada. Confira os caracteres ou escolha o modelo e o ano.|Usar modelo|3.3|erro
3.3b|Carro não aceito|S64|A BP não aceita este veículo na cotação. Você pode testar outro modelo.|Trocar carro|3.3|bloqueio
3.3c|Zero km sem placa|S47|Confirme modelo e ano. A placa será solicitada depois da compra.|Cotar pelo modelo|3.4|outro
3.3d|Retomar cotação|S70|O carro e as escolhas anteriores continuam salvos nesta aba.|Retomar cotação|3.3|retomada
3.4|Buscando preços|S3|Consultando as faixas de preço para o carro escolhido. Nenhuma cobrança.|Ver comparação|Conectado?
3.4a|Sem conexão|-|A consulta foi interrompida. O carro está salvo. Confira a conexão e tente de novo.|Tentar novamente|3.4|sem conexão
3.5|Comparar planos|S4|Faixas de exemplo por mês no Pix ou boleto. O preço final depende do uso e do endereço.|Continuar com o plano|Qual cobertura?|Franquia e terceiros apareciam mais tarde.|Comparar limites junto ao preço evita surpresas.|Três planos e faixas
3.5a|Basic|S4|Roubo, furto e vida. Sem batidas. Terceiros e franquia a confirmar. Exemplo de R$ 85 a 95 por mês.|Escolher Basic|3.6|outro
3.5b|Parcial|S4|Batidas, enchente, granizo e incêndio. Sem roubo. Terceiros e franquia a confirmar. R$ 140 a 160 por mês.|Escolher Parcial|3.6|outro
3.6|Onde o carro dorme?|S5|CEP 05422-001 • Rua dos Pinheiros, 870. A seguradora usa o endereço de pernoite para calcular o preço.|Confirmar endereço|Sabe o CEP?
3.6a|Buscar pela rua|S62|Selecione Pinheiros, São Paulo e o trecho da rua para localizar o CEP.|Usar endereço|3.7|outro
3.7|Uso do carro|S6|Confira as quatro respostas de exemplo. Elas afetam a análise do preço.|Ver preço e extras|
3.8|Preço e extras|S7|O pacote é opcional. Adaptações, acessórios instalados depois e kit gás ficam fora da cobertura.|Ir ao pagamento|Quer adicionais?|O pacote vinha destacado antes do preço básico.|Começar sem extras torna cada acréscimo visível.|Preço base e adicionais
3.8a|Pacote completo|S7|Premium com três extras • R$ 217,60 no Pix ou boleto e R$ 190,40 no cartão. Inclui vidros, carro reserva e terceiros até R$ 150 mil.|Adicionar pacote|3.9|outro
3.8b|Escolher extras|S19|Selecione apenas os adicionais que deseja incluir no exemplo.|Usar seleção|3.9|outro
3.9|Pagamento|S8|Sem conta Pay. O boleto precisa compensar antes da análise. Nenhum pagamento real.|Revisar proposta|Como pagar?
3.9a|Cartão de exemplo|S61|Mastercard final 4821 • Cobrança mensal automática. Nenhum dado será enviado.|Usar cartão|3.10|outro
3.9b|Boleto|S66|A compensação pode levar de 1 a 3 dias úteis. A análise vem depois.|Escolher boleto|3.10|outro
3.10|Revisão|S10|Rafael • CPF de exemplo • Uso e endereço conferidos. Confira as condições gerais e a política de privacidade.|Revisar aceite||A cobrança dividia espaço com muitos dados.|Destacar carro e custo reduz enganos antes do aceite.|Condições gerais e privacidade
3.11|Assinatura e pagamento|-|Confirme o aceite da proposta e o pagamento simulado. A aprovação depende da BP. Nenhum valor será cobrado.|Confirmar simulação|Pagamento aceito?
3.11a|Pagamento recusado|S67|O cartão foi recusado. Revise a forma de pagamento. O carro e o plano estão salvos.|Trocar pagamento|3.9|erro
3.11b|Aguardando boleto|S97|A proposta aguarda a compensação do boleto. A análise começa depois.|Simular compensação|3.12|outro
3.11c|Pix de exemplo|S65|O código vale por 30 minutos. Se expirar, gere outro. A BP inicia a análise depois da confirmação. Nenhum código real nesta demonstração.|Simular confirmação|3.12|outro
3.12|Em análise|S98|Pagamento confirmado. A BP analisa a proposta em até dois dias úteis. Ainda não há seguro ativo.|Iniciar vistoria|Vistoria necessária?|A palavra contratado antecedia a aprovação.|Separar análise e ativação evita presumir cobertura.|Análise e vistoria se solicitada
3.12a|Proposta recusada|S100|A BP recusou o pedido. Neste exemplo a devolução integral ocorre em até sete dias úteis.|Voltar à cotação|3.3|bloqueio
3.12b|Sem vistoria|S11|A seguradora aprovou sem solicitar fotos adicionais.|Ver aprovação|3.16|sucesso
3.12c|Desistir do seguro|S99|No exemplo pago em 08/12, desistir até 15/12 devolve tudo em até 7 dias úteis. Depois de 15/12 voltam 70%. Datas e regra geral a confirmar.|Manter proposta|3.12|outro
3.12d|Desistência simulada|-|Pedido encerrado apenas nesta demonstração. Nenhuma cobrança ou devolução real.|Voltar ao início|3.1|sucesso
3.13|Documento do carro|S106|Use o CRLV e a CNH do cadastro. Confira placa, modelo e ano antes de seguir.|Simular leitura do CRLV|CRLV legível?
3.13a|CRLV ilegível|S118|Um campo não foi lido. Refaça a foto sem reflexo ou confirme os dados fictícios.|Refazer leitura|3.13|erro
3.14|Fotos da vistoria|S110|15 fotos com data e local. Inclua frente, traseira, laterais, interior, painel com km, chassi, para-brisa e pneus. Confira todos os ângulos.|Simular 15 fotos|Fotos aceitas?
3.14a|Refazer fotos|S127|O painel não ficou nítido. Refaça só a imagem solicitada, mantendo as outras.|Refazer painel|3.14|erro
3.15|Termo de vistoria|S114|CRLV, CNH e 15 fotos conferidos. Declare que as imagens são atuais e do carro segurado. Leia e aceite o termo de vistoria simulado.|Simular envio e análise|Tudo certo?
3.15a|Vistoria em análise|S115|A BP está conferindo as fotos. Acompanhe a atualização no app.|Ver resultado|3.16|outro
3.15b|Documento devolvido|S126|Confira o documento solicitado e refaça a captura antes de reenviar.|Corrigir CRLV|3.13|erro
3.16|Seguro aprovado|S116|Proposta aprovada no exemplo. A apólice fica disponível no app. Não houve contratação real.|Abrir apólice|Falta a placa?
3.16a|Informar placa depois|S56|Enquanto o zero km não tem placa, o seguro do exemplo vale pelo chassi da nota. Atualize a placa fictícia quando disponível.|Simular atualização|3.17|outro
3.17|Minha apólice|-|BP Seguradora • EX-2026 • Perfil fictício. Consulte o carro e o plano antes de pedir atendimento.|Pedir assistência|O que aconteceu?
3.17a|Avisar sinistro|-|Escolha o motivo do aviso simulado. Confira a placa antes de continuar.|Simular aviso|3.19|outro
3.18|Assistência|-|Escolha o serviço para o veículo da apólice. Esta demonstração não aciona uma equipe.|Simular pedido|
3.19|Pedido registrado|-|Simulação concluída. Nada foi enviado. Nenhum chamado real foi aberto.|Voltar ao início|`
