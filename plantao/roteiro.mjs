// Cada referência aponta para o ano de ingresso, o número e a página do caderno oficial.
const roteiro = [
  {
    id:"foco-rede", track:"sus", level:1, title:"Da unidade do bairro à rede",
    intro:"Acompanhe quem procura a unidade básica, quem precisa de outro serviço e como a equipe mantém o cuidado.",
    topics:"Atenção primária, redes de atenção e Alma-Ata",
    units:[
      ["alvo-aps",[[2024,1,2,"Porta de entrada preferencial"],[2024,11,3,"Diretrizes da Atenção Básica"]]],
      ["alvo-ras",[[2024,3,2,"Regionalização e hierarquização"],[2024,10,3,"Elementos de uma rede de atenção"],[2024,15,4,"Integralidade do cuidado na rede"]]],
      ["sus-alma",[[2024,2,2,"Cuidados primários em Alma-Ata"],[2025,18,6,"Desigualdades em saúde"]]],
    ],
  },
  {
    id:"foco-hospital", track:"farm", level:1, title:"Da farmácia à enfermaria",
    intro:"Examine quem pediu o medicamento, como a saída entra na conta e o que fazer com um lote que vence primeiro.",
    topics:"Distribuição coletiva, conta aberta e validade",
    units:[
      ["farm-destino",[[2024,32,7,"Distribuição coletiva ou individualizada"]]],
      ["alvo-conta",[[2024,40,8,"Estoque da ala e cobrança por paciente"]]],
      ["farm-validade",[[2025,44,11,"Lote vencido, registro e destinação"]]],
    ],
  },
  {
    id:"foco-leis", track:"sus", subject:"Leis do SUS", level:2, title:"Quem decide no SUS?",
    intro:"Descubra quem formula diretrizes, quem acompanha os gastos e quem organiza a rede estadual de saúde.",
    topics:"Leis 8.142 e 8.080, comissões e competências",
    units:[
      ["sus-participacao",[[2024,9,3,"Conferência de Saúde"],[2025,1,2,"Conselho de Saúde"]]],
      ["sus-comissoes",[[2025,9,4,"Comissões intersetoriais"]]],
      ["sus-competencias",[[2024,4,2,"Atribuições da direção estadual"]]],
    ],
  },
  {
    id:"foco-onco", track:"farm", level:2, title:"Segurança no hospital oncológico",
    intro:"Confira uma bula, interprete um sinal no prontuário e acompanhe o destino de um rejeito da medicina nuclear.",
    topics:"Doxorrubicina, farmacovigilância e rejeitos radioativos",
    units:[
      ["farm-oncologia",[[2025,42,11,"Doxorrubicina e avaliação das contraindicações"],[2025,43,11,"Vias previstas para a apresentação convencional"]]],
      ["alvo-rastreadores",[[2024,50,10,"Rastreadores de eventos adversos"]]],
      ["alvo-rejeitos",[[2025,39,10,"Controle de rejeitos da medicina nuclear"]]],
    ],
  },
  {
    id:"foco-promocao",track:"sus",level:3,title:"Condições de vida e alimentação",
    intro:"Leia o que muda na vida das pessoas e descubra que política sustenta a ação de saúde.",
    topics:"Valores da PNPS, ação entre setores e alimentação adequada",
    units:[
      ["alvo-pnps",[[2024,14,4,"Determinantes e condicionantes da saúde"],[2025,17,6,"Valores da Política de Promoção da Saúde"]]],
      ["alvo-intersetor",[[2024,13,4,"Responsabilidades compartilhadas na promoção da saúde"]]],
      ["sus-politicas",[[2025,20,6,"Objetivos da promoção da alimentação adequada e saudável"]]],
    ],
  },
  {
    id:"foco-custos",track:"farm",level:3,title:"Quanto custa o resultado?",
    intro:"Compare propostas do hospital. Procure a unidade do resultado, a equivalência entre opções e o valor do capital parado.",
    topics:"Custo-efetividade, custo-minimização e custo de oportunidade",
    units:[
      ["farm-desfecho",[[2024,29,7,"Custo por resultado clínico"]]],
      ["farm-equivalencia",[[2025,27,8,"Custo-minimização quando os efeitos são equivalentes"]]],
      ["farm-capital",[[2024,45,9,"Capital investido no estoque"]]],
    ],
  },
  {
    id:"foco-cuidado",track:"sus",level:3,title:"Do plano à rotina da equipe",
    intro:"Decida o que entra no planejamento da rede e como equipe e usuários podem mudar o processo de cuidado.",
    topics:"Planejamento do SUS, humanização e Projeto Terapêutico Singular",
    units:[
      ["sus-planejar",[[2024,8,3,"Instrumentos de planejamento no ano da prova"]]],
      ["alvo-pnh",[[2024,6,2,"Relação entre atenção e gestão na PNH"]]],
      ["sus-pts",[[2024,5,2,"Etapas do Projeto Terapêutico Singular"]]],
    ],
  },
  {
    id:"foco-seguranca",track:"farm",level:3,title:"O que o registro do hospital diz?",
    intro:"Interprete prescrições de pacientes internados, indicadores de consumo e os termos usados pela comissão do hospital.",
    topics:"Controlados na internação, DDD e terapia sequencial",
    units:[
      ["alvo-controle",[[2024,27,6,"Prescrição diária na internação"]]],
      ["alvo-ddd",[[2024,30,7,"Consumo de antimicrobianos na UTI"]]],
      ["alvo-sequencial",[[2024,33,7,"Troca de via na terapia sequencial"]]],
    ],
  },
  {
    id:"foco-vigilancia",track:"sus",level:4,title:"Ler um informe de vigilância",
    intro:"Identifique quem está sob acompanhamento, por que um caso foi procurado e o que o informe classifica como agravo.",
    topics:"Quarentena, busca ativa e definição de agravo",
    units:[
      ["alvo-quarentena",[[2024,17,4,"Quarentena e exposição"]]],
      ["alvo-busca",[[2024,18,5,"Finalidade da busca ativa"]]],
      ["alvo-agravo",[[2025,5,3,"Agravo, doença e evento de saúde pública"]]],
    ],
  },
  {
    id:"foco-farmacologia",track:"farm",subject:"Farmacologia",level:4,title:"Comparar efeitos e mecanismos",
    intro:"Leia o efeito pedido em cada situação e encontre a característica que distingue as classes farmacológicas.",
    topics:"Bloqueadores dos canais de cálcio, tosse e corticosteroides",
    units:[
      ["alvo-bcc",[[2024,46,9,"Verapamil e função cardíaca"],[2025,21,7,"AINEs e resposta aos anti-hipertensivos"]]],
      ["alvo-tosse",[[2025,30,9,"Tosse produtiva e finalidade dos fármacos"]]],
      ["alvo-corticoide",[[2025,48,12,"Atividades glicocorticoide e mineralocorticoide"]]],
    ],
  },
  {
    id:"foco-gestao",track:"farm",subject:"Gestão farmacêutica",level:4,title:"Na mesa do farmacêutico",
    intro:"Aplique o regime de compras citado, confira uma concentração e identifique quem coordena a assistência farmacêutica.",
    topics:"Licitação no contexto da prova, cálculos e assistência farmacêutica",
    units:[
      ["alvo-compras",[[2024,23,6,"Modalidade convite na antiga Lei 8.666"]]],
      ["alvo-concentracao",[[2024,26,6,"Cálculo com a concentração efetiva"]]],
      ["alvo-daf",[[2025,46,12,"Finalidade do departamento de assistência farmacêutica"]]],
    ],
  },
];

export {roteiro};
