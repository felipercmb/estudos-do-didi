const briefings = {
  "foco-rede":{
    title:"Quem acompanha depois da consulta?",
    scene:"Seu Jorge fez um exame no ambulatório de outra cidade. De volta ao bairro, a equipe da unidade recebe o resultado e combina o próximo encontro. Qual parte do trabalho da equipe aparece depois do exame?",
    reasoning:"Ela liga o atendimento do ambulatório ao acompanhamento de Jorge. Esse trabalho de manter as informações e os cuidados conectados é a coordenação do cuidado.",
  },
  "foco-hospital":{
    title:"Acompanhe a etiqueta",
    scene:"Saíram duas caixas idênticas. O setor que recebeu a primeira registrou a reposição do armário. A segunda já saiu da farmácia vinculada à prescrição de uma pessoa. Qual registro ajuda a encontrar a despesa dessa pessoa?",
    reasoning:"A segunda movimentação guarda o vínculo desde a separação. Para cobrar um item de estoque coletivo na conta de alguém, o hospital também precisa registrar a quem ele foi administrado.",
  },
  "foco-leis":{
    title:"Leia o verbo da pauta",
    scene:"Uma ata traz dois pedidos. O primeiro é examinar o uso da verba municipal. O segundo é pactuar com o estado o fluxo de atendimento. A quem interessa cada decisão?",
    reasoning:"Examinar a execução da política, inclusive os gastos, faz parte do trabalho do Conselho de Saúde. Para pactuar o fluxo entre governos, procure a comissão de gestores competente para aquele território.",
  },
  "foco-onco":{
    title:"O que um sinal permite concluir?",
    scene:"O sistema destacou um prontuário para a equipe de segurança. O aviso apareceu após uma alteração no tratamento. Alguém sugere já registrar um dano confirmado. O que falta?",
    reasoning:"É preciso examinar o prontuário e o que aconteceu com a pessoa. O rastreador ajuda a encontrar situações que merecem revisão. A equipe vai apurar se houve dano e se ele teve relação com o medicamento.",
  },
  "foco-promocao":{
    title:"Quem ficou fora da atividade?",
    scene:"A praça ganhou um grupo de caminhada. Os moradores que trabalham de manhã e as pessoas que usam cadeira de rodas ainda encontram barreiras para participar. O que a equipe precisa ouvir antes de ampliar o grupo?",
    reasoning:"Vale perguntar que horários, trajetos e condições de acesso funcionariam para quem ficou de fora. A participação dos moradores ajuda a transformar uma ação geral em uma intervenção que alcance grupos diferentes.",
  },
  "foco-custos":{
    title:"Qual unidade vem depois de “por”?",
    scene:"Você encontra duas propostas. Uma informa reais por queda evitada. A outra informa apenas o preço de compra de um equipamento. Qual das duas já relaciona dinheiro a um resultado de saúde?",
    reasoning:"A queda evitada é um desfecho em unidade natural. Na primeira proposta, já é possível ler custo por resultado clínico. Para comparar tecnologias, também é preciso saber que custos e efeitos foram medidos em cada opção.",
  },
  "foco-cuidado":{
    title:"Quem escolheu a meta?",
    scene:"Na reabilitação, a equipe combina com Carla que, em seis semanas, vão avaliar se ela consegue abrir a porta de casa com sua própria chave. Por que essa meta permite uma boa reavaliação?",
    reasoning:"A meta descreve uma atividade importante para Carla e tem prazo. Na reavaliação, Carla e a equipe podem conversar sobre o que ela conseguiu fazer e decidir o próximo passo.",
  },
  "foco-seguranca":{
    title:"Qual é o tamanho do dado?",
    scene:"Uma comissão recebe duas folhas. A primeira reúne o consumo de medicamentos da UTI no mês. A segunda é a prescrição de um paciente. Que pergunta cada uma ajuda a responder?",
    reasoning:"O indicador agregado permite acompanhar padrões do serviço. A prescrição registra o que foi indicado para uma pessoa. Para interpretar uma mudança no indicador, a comissão precisa examinar também o contexto da unidade.",
  },
  "foco-vigilancia":{
    title:"O que se sabe sobre a pessoa?",
    scene:"Um boletim apresenta três informações em colunas diferentes. Uma registra que houve exposição, outra registra manifestações de doença e a terceira descreve uma lesão por acidente. Por que guardar essa diferença?",
    reasoning:"Exposição, doença e dano à integridade da pessoa descrevem situações distintas. Ao ler uma questão de vigilância, identifique primeiro o que já aconteceu e o que ainda está sendo investigado.",
  },
  "foco-farmacologia":{
    title:"Localize o efeito que está em discussão",
    scene:"Uma tabela compara fármacos por dois efeitos. Um candidato procura apenas a linha com o maior valor. Antes de escolher, o que ele precisa conferir?",
    reasoning:"O título de cada coluna diz o que foi medido. Um medicamento pode agir fortemente sobre a inflamação e ter pouca ação sobre a retenção de sal. O efeito solicitado determina qual coluna importa.",
  },
  "foco-gestao":{
    title:"O número do rótulo e o valor do laudo",
    scene:"No exercício de matemática, o rótulo antigo de uma solução de açúcar indica 20 gramas por 100 mililitros. O laudo da amostra registra 18 gramas por 100 mililitros. Quantos gramas o exercício atribui a 50 mililitros?",
    reasoning:"Use o valor verificado na amostra. Cinquenta mililitros correspondem à metade de 100, então contêm a metade de 18 gramas, ou nove gramas.",
  },
  "sus-1":{
    title:"Siga o caminho de um exame",
    scene:"Uma moradora faz a coleta no município onde vive. O exame especializado segue para um laboratório que atende quatro cidades vizinhas. O que o mapa ajuda a enxergar?",
    reasoning:"Compartilhar o laboratório entre cidades mostra a organização por região. Encaminhar o exame para um serviço com mais recursos mostra como diferentes níveis de atenção se articulam.",
  },
  "farm-1":{
    title:"Leia um pedido que acabou de chegar",
    scene:"Chegam à farmácia uma lista de reposição do posto de enfermagem e três pedidos com nomes de pacientes. Os quatro papéis viajaram no mesmo carrinho. Como descobrir o tipo de distribuição?",
    reasoning:"Siga o destinatário na separação. Repor o armário do setor caracteriza distribuição coletiva. Quando a farmácia separa o tratamento de cada pessoa, o fluxo é individualizado. O carrinho só faz o transporte.",
  },
  "sus-2":{
    title:"Quem se senta à mesa?",
    scene:"Em uma reunião, secretarias de saúde negociam o funcionamento dos serviços. Em outra, saúde e saneamento organizam uma política que depende dos dois setores. Por que as duas reuniões têm papéis diferentes?",
    reasoning:"Leia quem participa e o que será decidido. Comissões intergestores pactuam entre gestores do SUS. As intersetoriais previstas na Lei 8.080 articulam políticas cuja execução também depende de outras áreas.",
  },
  "farm-2":{
    title:"Duas etiquetas para o mesmo item",
    scene:"Um insumo representa pouco do gasto anual do hospital. Ainda assim, sua falta interrompe um serviço inteiro. É possível que as duas afirmações estejam corretas?",
    reasoning:"Sim. A curva ABC ordena o valor de consumo. A análise de criticidade pergunta o que acontece se o item faltar. Um valor baixo de consumo pode coexistir com uma consequência importante para o serviço.",
  },
  "sus-3":{
    title:"Decida qual é o período",
    scene:"No mesmo encontro, a equipe lê a meta do ano, o que fez nos últimos quatro meses e o resultado do ano encerrado. Uma frase diz apenas que a meta já foi alcançada. O que falta saber?",
    reasoning:"Pergunte a que período o dado pertence. A programação anual estabelece as ações. O relatório quadrimestral acompanha a execução. O relatório de gestão reúne a avaliação do exercício encerrado.",
  },
  "farm-3":{
    title:"Faça a conta com as unidades",
    scene:"A enfermaria consome quatro kits por dia. O fornecedor leva três dias para entregar. Há ainda uma reserva de cinco kits. Com consumo regular, qual quantidade cobre a espera e preserva a reserva?",
    reasoning:"Quatro kits por dia durante três dias correspondem a doze kits. Ao somar os cinco da reserva, o ponto de pedido chega a dezessete. Identifique consumo, prazo e reserva antes de escolher a operação.",
  },
  "sus-4":{
    title:"Divida o parecer em duas partes",
    scene:"Um parecer identifica corretamente quem vai analisar uma política municipal. Na segunda frase, entrega a negociação de um fluxo entre estados ao mesmo órgão municipal. Como conferir o documento?",
    reasoning:"Verifique cada tarefa em separado. O controle social atua na sua esfera. A negociação entre gestores exige observar o território do acordo e a comissão correspondente. Uma primeira frase correta pode vir acompanhada de uma segunda inadequada.",
  },
  "farm-4":{
    title:"Confira o saldo que pode sair",
    scene:"A planilha mostra trinta volumes. Seis aguardam análise de qualidade numa área separada. A enfermaria quer vinte e cinco volumes agora. Que quantidade realmente pode entrar na separação?",
    reasoning:"O saldo físico inclui os trinta volumes. O saldo liberado tem vinte e quatro. Falta um para atender ao pedido completo. Registrar a pendência ajuda a equipe a combinar o atendimento do restante.",
  },
};

export {briefings};
