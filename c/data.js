const products=['Login','Entrada','Conta de luz','Seguro de carro','Homes por situação','Eletroposto'],titles=['Entrar no app','Conhecer o app','Simular e aderir','Cotar e proteger','Cada cliente, a sua Home','Encontrar, carregar e pagar']
const raw=`1.2|Início|-|Os serviços da pessoa vêm primeiro. O que ela ainda não tem fica embaixo.|Ver serviços|
1.2a|Conta de luz|-|Quero saber quanto sobra no fim do mês.|Simular|2.2|outro
1.2b|Seguro de carro|-|Quero comparar preços e coberturas sem compromisso.|Cotar seguro|3.2|outro
1.2c|Conhecer o Club|-|Parceiros • Coco Bambu • Cinemark • Drogasil • Domino’s|Ver serviços|1.3|outro
1.2d|Primeiros passos|-|Nunca abrem sozinhos. Abrem quando a pessoa toca em Continuar primeiros passos, na Home.|Agora não|1.2|outro
1.2f|Conhecer a recarga|-|Como funciona a recarga, antes de pedir carro ou localização.|Cadastrar meu carro|0.6d|outro
1.3|Serviços|-|O que a pessoa tem e o que ela pode conhecer.|Voltar ao início|
1.3a|Carteira|-|Contas para pagar, saldos e comprovantes.|Voltar ao início|1.2|outro
1.3b|Perfil|-|Dados, segurança, ajuda e primeiros passos.|Voltar ao início|1.2|outro
1.3c|Ajuda da Sol|-|Dúvidas frequentes • Falar com uma pessoa • Enviar uma pergunta.|Voltar ao início|1.2|outro
1.3d|Notificações|-|O que mudou nos serviços da pessoa.|Voltar ao início|1.2|outro
2.1|Início para quem quer luz|-|Quem quer reduzir a conta começa pelo valor da última fatura.|Simular economia|
2.2|Simular economia|G2|Sem obra em casa. Use o valor da última conta para estimar a economia.|Ver condições|Valor válido?|A oferta prometia desconto antes da análise.|Mostrar a soma evita confundir uma cobrança com o total.|Simulador e economia anual
2.2a|Informe o valor|-|O campo ficou vazio. Digite o valor total da conta para calcular.|Preencher|2.2|vazio
2.2b|Valor inválido|-|Não foi possível calcular. Use um valor maior que zero, como 320,00.|Corrigir|2.2|erro
2.3|Condições|G12|A usina parceira gera energia. A Enel cobra taxas e consumo mínimo. A iGreen cobra a parte da usina. Na Enel SP, o desconto começa em 2 a 6 meses.|Ver o que vou precisar||O prazo aparecia na revisão.|Antecipar as regras permite decidir antes da foto.|Duas cobranças e desconto direto
2.4|Antes da foto|G3|Conta recente para localizar a instalação. CPF, contato e RG ou CNH para validar o titular. Senha para assinar.|Abrir câmera|Tem a conta?|A câmera vinha antes da lista completa.|Explicar a finalidade reduz desistências.|Foto ou cadastro manual
2.4a|Sem a conta em mãos|G34|Busque a distribuidora pelo CEP. Confirme número e complemento.|Confirmar endereço|2.4b|outro
2.4b|Dados da instalação|G35|Enel SP • Instalação 7034 5521 • Rua dos Pinheiros, 870 • Consumo médio 320 kWh. A distribuidora vai conferir.|Conferir dados|2.7|preenchido
2.4c|Não sei o CEP|G102|Busque pela rua e cidade. Escolha o trecho em Pinheiros, São Paulo.|Usar 05422-001|2.4a|outro
2.4d|Sair por enquanto|G106|A conta e os dados já preenchidos ficam salvos.|Guardar e sair|2.4e|outro
2.4e|Continuar cadastro|G107|Seu rascunho está disponível. Continue sem repetir a simulação.|Retomar|2.4|retomada
2.5|Foto da conta|G4|Enquadre os quatro cantos. Evite reflexos.|Tirar foto|Câmera liberada?|Faltava alternativa se a câmera falhasse.|Manter o CEP acessível evita bloqueio.|Orientação de enquadramento
2.5a|Sem permissão|-|A câmera não foi liberada. Permita o acesso nas configurações ou use o CEP.|Usar CEP|2.4a|bloqueio
2.6|Lendo a conta|G4|Buscando instalação, titular e consumo. Leva alguns segundos.|Ver leitura|Deu para ler?
2.6a|Foto sem leitura|-|A imagem ficou escura. Tente de novo perto de uma janela.|Refazer foto|2.5|erro
2.6b|Consumo ilegível|G96|O reflexo cobriu o gráfico. Confirme o consumo médio de 320 kWh ou refaça a foto.|Usar 320 kWh|2.7|erro
2.6c|Leitura fora do ar|G98|O leitor está indisponível. Continue pelo endereço sem perder o que já fez.|Usar CEP|2.4a|erro
2.6d|Sem conexão|-|Não conseguimos consultar a distribuidora. A foto foi preservada. Confira a conexão.|Tentar novamente|2.6|sem conexão
2.7|Conta lida|G6|Enel SP • Instalação 7034 5521 • Titular Rafael • Consumo médio 320 kWh por mês. Confira os dados antes de continuar.|Confirmar titular|Conta elegível?|Os casos especiais ficavam dispersos.|Identificar pendências antes do documento poupa trabalho.|Validação de titular e consumo
2.7a|Conta antiga|G97|A fatura tem mais de três meses. Uma mais recente melhora a estimativa. Você pode continuar com esta.|Usar esta conta|2.8|outro
2.7b|Conta em aberto|G49|Agosto • R$ 271,30. Se já pagou, anexe o comprovante. Se preferir, envie depois na análise.|Anexar comprovante|2.8|outro
2.7c|Titular diferente|G103|Só a titular pode assinar. Maria confere o documento e assina pelo link no celular dela.|Continuar com Maria|2.8|outro
2.7d|Empresa|G77|Confira o CNPJ da empresa. Anexe o contrato social atualizado. O representante legal envia documento e assina.|Anexar contrato|2.8|outro
2.7e|Consumo abaixo do mínimo|G99|85 kWh por mês. Esta usina pede 100 kWh. Confira outra instalação.|Usar outra conta|2.4|bloqueio
2.7f|Região sem usina|G100|Não há usina disponível neste endereço. Confira outra instalação.|Trocar endereço|2.4a|bloqueio
2.7g|Conta já cadastrada|G101|Esta instalação já consta no cadastro. Consulte a conta em vez de repetir a adesão.|Ver minha conta|2.15|bloqueio
2.7h|Tarifa Social|G104|A tarifa desta conta não é elegível para o desconto. Mantenha o benefício e tente outra instalação.|Usar outra conta|2.4|bloqueio
2.8|Documento do titular|G7|Use RG ou CNH. Fotografe frente e verso sem cortar os cantos. A conferência evita assinar em nome errado.|Tirar as duas fotos|Documento disponível?|Instruções e captura repetiam contexto.|Reunir as orientações preserva a conferência.|Frente e verso
2.8a|Documento existente|G24|Já temos uma CNH do cadastro anterior. Confira se continua válida antes de reutilizar.|Usar documento|2.9|outro
2.9|Dados pessoais|G10|CPF, CNH e WhatsApp. Confira nome, nascimento e contato para receber o contrato.|Confirmar dados|80 anos ou mais?
2.9a|Testemunha|G66|A partir de 80 anos, informe nome, CPF, nascimento, celular, e-mail e documento da testemunha de 18 a 84 anos. Não pode ser titular ou consultor. Curador anexa o termo. Ela assina depois por link.|Usar esta testemunha|2.10|outro
2.10|Pagamento|G11|Desconto direto em duas contas. O bônus do automático é separado e não entra na economia. Pix da Energia devolve o desconto depois de pagar o valor cheio.|Revisar adesão|Qual forma?|O destaque do bônus competia com o desconto.|Separar o incentivo permite comparar o custo.|Pix, boleto e cartão
2.10a|Cartão automático|G13|Mastercard final 4821. O bônus de 5% a mais na primeira conta é separado do desconto mensal.|Usar cartão|2.11|outro
2.10b|Uma só cobrança|G12|Se disponível na região, a usina assume a titularidade da conta da Enel e paga a distribuidora. É preciso assinar o termo de mudança. Aqui seguimos com duas contas.|Manter duas contas|2.11|outro
2.11|Revisão|G16|Enel SP • 7034 5521 • CNH conferida • Desconto direto • Prazo estimado de 2 a 6 meses.|Conferir e assinar||O resumo escondia o total das duas contas.|Mostrar a soma e os termos antes da senha evita surpresa.|Termos e condições comerciais
2.12|Assinatura|G17|Sua senha do app vale como assinatura do contrato de adesão. Digite para assinar.|Assinar contrato|Senha correta?
2.12a|Senha errada|-|A senha não confere. O contrato ainda não foi assinado. Confira e tente novamente.|Tentar de novo|2.12|erro
2.13|Contrato assinado|G18|Tudo certo com a sua assinatura. A equipe ainda precisa validar os documentos e conectar a instalação.|Acompanhar pedido|Falta assinatura?
2.13a|Aguardando testemunha|G71|A validação só começa depois da assinatura da testemunha. Reenvie o link e confira o retorno.|Ver assinatura dela|2.14|outro
2.14|Em análise|G132|Estamos conferindo a conta e o documento. Acompanhe aqui antes da conexão.|Ver conexão concluída|Pedido aprovado?
2.14a|Documento devolvido|G134|A imagem ficou cortada. Refaça a foto com os quatro cantos visíveis.|Corrigir documento|2.8|erro
2.14b|Não aprovado|G136|A instalação de alta tensão do Grupo A não entra nesta oferta. O contrato foi cancelado sem cobrança. Tente outra instalação.|Voltar ao início|2.1|bloqueio
2.14c|Aguardando conexão|G135|Documentos aceitos. A conexão com a Enel SP ainda está em andamento.|Consultar atualização|2.15|outro
2.14d|Comprovante pendente|G133|A conta em aberto precisa do comprovante. Envie o arquivo para concluir a análise.|Enviar comprovante|2.14|retomada
2.14e|Créditos de outra empresa|G137|A conta já recebe créditos de outra empresa. Se cancelou, envie a primeira fatura sem esses créditos para nova análise.|Enviar conta mais nova|2.5|bloqueio
2.15|Luz ativa|-|Outubro • R$ 212,30 • Economia R$ 30,33 • Setembro R$ 212,94.|Voltar ao início|`
