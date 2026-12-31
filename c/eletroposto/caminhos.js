// Os caminhos de "Executar fluxo" do Eletroposto. O primeiro é o principal. Texto = tela do módulo ou número da C.
// Quando precisa: {estado: de onde a pessoa parte, telas, antes: o que ela faz na tela antes de seguir}
{
const FIM=['PropV3Conectar','Iniciando','PagCarregando','EncerrarSheet','ConcluidaManualV2','AvaliarRecarga','HomeV04Completa']
window.ELETRO_CAMINHOS={
'Recarregar o carro':['HomeV04Completa','PropV3Carregador','PropV3Confira','PropV3Confirmacao',...FIM],
'Recarregar pelo QR':['HomeV04Completa','PropV3QR','PropV3QRPasso','PropV3Confirmacao',...FIM],
'Primeira recarga':{estado:{nova:true,saldo:0,carros:[{id:1,m:'mini',p:'RMA2E41',u:'Particular'}]},telas:['HomeV04Completa','PropV3Carregador','PropV3PrimeiraVez','PropV3Confirmacao','PropPixRecarga',...FIM]},
'Adicionar saldo':['HomeV04Completa','CarteiraHome','CarteiraAdicionar','CarteiraPix','PixAguardando','PixRecebido','CarteiraExtrato'],
'Posto cheio, com aviso':{estado:{},telas:['HomeV04Completa','MapaPostos','AvisoPostoCheio','AvisoPostoSheet','AvisoAtivado','AvisoHome','AvisoLiberouApp','AvisoLiberouPosto','PropV3Confira','PropV3Confirmacao','PropV3Conectar']},
'Problema na recarga, até o estorno':{estado:{cena:'falha'},telas:['HomeV04Completa','PropV3Carregador','PropV3Confira','PropV3Confirmacao','PropV3Conectar','Iniciando','PagCarregando','InterrompidaV2','Contestar','ReportEnviado','MeusChamados','ChamadoDetalhe','DetalheRecarga'],antes:{Contestar:['Cobraram mais energia do que entrou',{campo:'Energia que entrou',valor:'5'}],MeusChamados:['+']}},
'Pagar uma recarga que não foi cobrada':{estado:{},telas:['HomePendencia','CartaoRecusadoV2','CarteiraPix','PixAguardando','PendenciaPaga']},
'Cadastrar um carro novo':{estado:{},telas:['HomeV04Completa','VeiculosLista','VeiculoNovoVazio','VeiculoEscolherModelo','VeiculoNovoPreenchido','VeiculoOk','HomeV04Completa'],antes:{VeiculoNovoPreenchido:[{campo:'Placa',valor:'BRA2E19'}]}}
}
}
