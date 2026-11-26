// Casos autorais. As quantidades dos exercícios de sacarose são dados didáticos.
export const novosAplicada = [
  {
    id: "alvo-bcc",
    topic: "Bloqueadores dos canais de cálcio",
    source: {
      label: "SBC, SBH e SBN · Diretriz Brasileira de Hipertensão Arterial, 2025, seção 2.3.9 e quadro 7.3",
      url: "https://www.scielo.br/j/abc/a/BXT7Vk4B9VKQnJFsJhgJ4Hn/?lang=pt"
    },
    sources: [
      {label:"Ensaio clínico · indometacina com anlodipino ou enalapril",url:"https://pubmed.ncbi.nlm.nih.gov/11497204/"},
      {label:"DailyMed · bula do verapamil",url:"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e07b3574-9259-4f64-a9ae-f4e0e64800b6"}
    ],
    card: {
      front: "Que detalhe separa uma questão sobre pressão de outra sobre a força do coração?",
      back: "Verapamil reduz a força de contração e deve ser evitado na disfunção sistólica grave do ventrículo esquerdo. No estudo com indometacina, o controle da pressão foi mais preservado com anlodipino do que com enalapril.",
      cue: "Identifique o fármaco e o desfecho medido. Uma média de pressão e a capacidade de o ventrículo contrair respondem a perguntas diferentes."
    },
    variants: [
      {
        id: "alvo-bcc-a",
        stem: "Uma ficha de verapamil traz um alerta para quem tem a força de bombeamento do ventrículo esquerdo gravemente reduzida. Que propriedade do medicamento explica o alerta?",
        choices: [
          "Inibe a formação de angiotensina II e modifica a resistência vascular.",
          "Diminui a força de contração do músculo cardíaco.",
          "Inibe a produção renal de prostaglandinas e favorece retenção de sódio.",
          "Bloqueia os receptores de aldosterona e altera a excreção de potássio."
        ],
        correct: 1,
        why: "O verapamil é um bloqueador dos canais de cálcio com efeito cardíaco. A redução da força contrátil, chamada de efeito inotrópico negativo, explica o alerta.",
        feedback: [
          "Essa é a via dos inibidores da ECA, como o enalapril.",
          "A contração mais fraca é justamente o problema quando a função sistólica já está gravemente comprometida.",
          "Essa pista descreve um efeito de anti-inflamatórios não esteroides, como a indometacina.",
          "Essa descrição se aproxima da espironolactona, um antagonista da aldosterona."
        ]
      },
      {
        id: "alvo-bcc-b",
        stem: "Um estudo comparou adultos mais velhos cuja pressão estava controlada com enalapril ou anlodipino. Após o acréscimo de indometacina, qual resultado apareceu na comparação dos grupos?",
        choices: [
          "Houve maior elevação da pressão no grupo que usava anlodipino.",
          "Os dois grupos apresentaram elevação semelhante da pressão.",
          "A pressão caiu mais no grupo que recebia enalapril.",
          "O grupo que usava enalapril apresentou maior elevação da pressão."
        ],
        correct: 3,
        why: "Nesse ensaio, a indometacina interferiu mais no controle obtido com enalapril. O anlodipino é um bloqueador dos canais de cálcio da família das di-hidropiridinas.",
        feedback: [
          "A maior elevação ocorreu no outro grupo, tratado com o inibidor da ECA.",
          "A comparação mostrou uma diferença entre os grupos.",
          "A interferência observada no grupo do enalapril elevou a pressão.",
          "O contraste é específico dos fármacos e dos grupos estudados."
        ]
      },
      {
        id: "alvo-bcc-c",
        stem: "A banca combina dois achados. Um ensaio observou pequena alteração média da pressão com anlodipino e indometacina. Uma bula alerta para disfunção sistólica grave com verapamil. Qual conclusão concilia os dados?",
        choices: [
          "A interação pressórica do anlodipino e o efeito cardíaco do verapamil precisam ser avaliados separadamente.",
          "A pequena alteração com anlodipino prevê também a segurança contrátil do verapamil.",
          "O alerta cardíaco do verapamil prevê perda do controle da pressão com anlodipino.",
          "A pressão média do ensaio permite classificar a função ventricular de cada participante."
        ],
        correct: 0,
        why: "Os fármacos pertencem à mesma classe ampla, mas o ensaio mediu pressão e o alerta trata da força de contração. Os resultados não sustentam uma escolha universal de tratamento.",
        feedback: [
          "Você preservou as duas diferenças relevantes, o medicamento estudado e o desfecho.",
          "O estudo do anlodipino não mediu a força contrátil sob verapamil.",
          "O alerta de bula se refere a outro fármaco e a outro problema.",
          "Uma média de pressão não fornece a medida individual da função ventricular."
        ]
      }
    ]
  },
  {
    id: "alvo-tosse",
    topic: "Tosse, secreção e sinais de alerta",
    source: {
      label: "Conselho Federal de Farmácia · Guia de prática clínica sobre tosse, avaliação e algoritmo",
      url: "https://admin.cff.org.br/src/uploads/publicacao/arquivo/9b2f72f0572e9f452cc666943f3b331bf970a104.pdf"
    },
    card: {
      front: "O que você precisa saber antes de comparar os efeitos de dois xaropes?",
      back: "Investigue a presença de catarro e de sinais de alerta. Ambroxol facilita a eliminação de secreções. Dropropizina reduz o reflexo da tosse seca e irritativa. Sangue no escarro ou falta de ar pedem avaliação clínica.",
      cue: "Descreva primeiro o que a pessoa sente e o que mudou. Só depois associe a finalidade do fármaco."
    },
    variants: [
      {
        id: "alvo-tosse-a",
        stem: "Num caso de prova, uma pessoa consegue eliminar catarro espesso, mas relata dificuldade para soltá-lo. Que efeito explica a classificação do ambroxol como expectorante?",
        choices: [
          "Reduzir a sensibilidade dos receptores periféricos da tosse.",
          "Dilatar os brônquios estimulando receptores beta-2.",
          "Facilitar o transporte e a eliminação da secreção.",
          "Diminuir a congestão nasal por vasoconstrição."
        ],
        correct: 2,
        why: "Expectorar é eliminar o catarro. O efeito estudado do ambroxol favorece a depuração das secreções respiratórias.",
        feedback: [
          "Esse mecanismo se aproxima do antitussígeno periférico dropropizina.",
          "Broncodilatação por receptores beta-2 é o efeito de outra classe.",
          "O caso descreve secreção presente e dificuldade para eliminá-la.",
          "Descongestionar a mucosa nasal e mobilizar secreção brônquica são efeitos diferentes."
        ]
      },
      {
        id: "alvo-tosse-b",
        stem: "Dois relatos chegaram à revisão de bulas. No primeiro, tosse irritativa sem catarro. No segundo, há muco a ser eliminado. Qual justificativa explica por que trocar dropropizina por ambroxol na ficha mudaria a finalidade?",
        choices: [
          "A primeira reduz o estímulo periférico da tosse. O segundo favorece a expectoração.",
          "A primeira fluidifica o catarro. O segundo reduz o estímulo periférico da tosse.",
          "A primeira abre os brônquios. O segundo atua como descongestionante nasal.",
          "A primeira reduz secreção nasal. O segundo relaxa o músculo dos brônquios."
        ],
        correct: 0,
        why: "A dropropizina é um antitussígeno para tosse seca e irritativa. O ambroxol é estudado por ajudar a remover secreção, que é outra finalidade.",
        feedback: [
          "Essa associação preserva tanto o tipo de tosse quanto o efeito descrito nas bulas.",
          "A alternativa inverteu o papel dos dois fármacos.",
          "Nenhum dos dois efeitos citados explica a diferença pedida.",
          "Esses mecanismos não correspondem às ações centrais da comparação."
        ]
      },
      {
        id: "alvo-tosse-c",
        stem: "Em uma estação simulada, a tosse era produtiva há dois dias. Hoje a pessoa relata sangue no escarro e falta de ar. Qual conclusão deve constar primeiro na avaliação?",
        choices: [
          "A curta duração permite classificar o episódio como autolimitado.",
          "O período do dia em que a tosse aparece define a categoria principal.",
          "A quantidade de secreção basta para selecionar o tipo de xarope.",
          "Os sinais novos exigem encaminhamento para avaliação clínica."
        ],
        correct: 3,
        why: "A presença de sangue no escarro e de falta de ar muda a prioridade mesmo com poucos dias de tosse. O algoritmo do CFF prevê encaminhamento quando há sinais de alerta.",
        feedback: [
          "A duração curta não afasta os dois sinais de alerta.",
          "O horário não explica o sangue no escarro nem a dificuldade para respirar.",
          "A mudança do quadro precisa ser avaliada para além da presença de catarro.",
          "Sangue no escarro e falta de ar justificam prioridade clínica."
        ]
      }
    ]
  },
  {
    id: "alvo-corticoide",
    topic: "Dois efeitos dos corticoides",
    source: {
      label: "Ministério da Saúde · PCDT de Hiperplasia Adrenal Congênita, tabela 1",
      url: "https://www.gov.br/saude/pt-br/assuntos/pcdt/h/hiperplasia-adrenal-congenita"
    },
    card: {
      front: "Quais dois efeitos podem mudar em direções diferentes quando se modifica o cortisol?",
      back: "Compare a potência anti-inflamatória e a atividade mineralocorticoide, ligada à retenção de sódio. Na tabela do Ministério da Saúde, a dexametasona combina alta potência anti-inflamatória com retenção salina desprezível. A fludrocortisona tem intensa ação de retenção salina.",
      cue: "Leia cada coluna da tabela pelos seus próprios critérios. Os valores relativos comparam propriedades e não representam doses."
    },
    variants: [
      {
        id: "alvo-corticoide-a",
        stem: "Em um modelo farmacológico, dois esteroides têm o mesmo efeito sobre a inflamação. Um deles aumenta mais a retenção de sódio. Em qual propriedade os perfis se distinguem?",
        choices: [
          "Atividade mineralocorticoide.",
          "Potência anti-inflamatória.",
          "Duração do efeito no organismo.",
          "Velocidade de absorção oral."
        ],
        correct: 0,
        why: "A retenção de sódio é uma manifestação da ação mineralocorticoide. O enunciado já igualou o efeito anti-inflamatório.",
        feedback: [
          "A diferença observada está na regulação de sal.",
          "Os dois compostos produziram o mesmo efeito sobre a inflamação no modelo.",
          "O experimento não informou por quanto tempo o efeito persistiu.",
          "O cenário não descreveu via de uso nem velocidade de absorção."
        ]
      },
      {
        id: "alvo-corticoide-b",
        stem: "Uma tabela usa a hidrocortisona como referência, com valor 1 para atividade anti-inflamatória e 1 para retenção salina. A dexametasona aparece com 26 e 0. Que legenda interpreta corretamente essa linha?",
        choices: [
          "Mais retenção salina, com atividade anti-inflamatória semelhante à referência.",
          "Menor atividade anti-inflamatória, com retenção salina abaixo da referência.",
          "Maior atividade anti-inflamatória, com retenção salina desprezível nessa escala.",
          "Atividade anti-inflamatória semelhante, com duração 26 vezes maior."
        ],
        correct: 2,
        why: "O primeiro número se refere à potência anti-inflamatória e o segundo, à retenção salina. A linha descreve duas propriedades, sem informar duração.",
        feedback: [
          "A leitura trocou a posição das colunas e desconsiderou o valor zero.",
          "O valor 26 é superior ao valor 1 de referência.",
          "Você interpretou cada número de acordo com o título da coluna.",
          "Nessa tabela, o número 26 indica atividade relativa e não duração."
        ]
      },
      {
        id: "alvo-corticoide-c",
        stem: "Uma legenda diz que todo derivado sintético do cortisol retém menos sal que a hidrocortisona. A escala de retenção mostra hidrocortisona 1, dexametasona 0 e fludrocortisona 125. Qual revisão a tabela sustenta?",
        choices: [
          "A generalização se mantém porque a dexametasona tem valor inferior a 1.",
          "O perfil depende do composto, pois a fludrocortisona retém mais sal na comparação.",
          "A fludrocortisona tem menor atividade anti-inflamatória porque retém mais sal.",
          "Os valores indicam que os dois sintéticos compartilham a mesma duração de ação."
        ],
        correct: 1,
        why: "A fludrocortisona é um contraexemplo à frase sobre todos os derivados. O bom raciocínio compara o composto e o efeito específicos.",
        feedback: [
          "Um exemplo favorável não elimina o contraexemplo mostrado na mesma tabela.",
          "O valor 125 supera o 1 da referência e invalida a generalização.",
          "A coluna exibida não informa a potência anti-inflamatória.",
          "Retenção salina não mede por quanto tempo cada composto age."
        ]
      }
    ]
  },
  {
    id: "alvo-compras",
    topic: "Convite histórico e licitação vigente",
    source: {
      label: "Câmara dos Deputados · Lei 14.133/2021, arts. 28, 29, 78 e 193",
      url: "https://www2.camara.leg.br/legin/fed/lei/2021/lei-14133-1-abril-2021-791222-normaatualizada-pl.html"
    },
    sources: [{label:"Planalto · Lei 8.666/1993, art. 22 (regime cobrado na prova)",url:"https://www.planalto.gov.br/ccivil_03/leis/l8666consimpressao.htm"}],
    card: {
      front: "Qual informação da primeira linha do edital muda o sentido da palavra convite?",
      back: "Veja a lei que rege o procedimento. O antigo art. 22 da Lei 8.666/1993 previa convite. A Lei 14.133/2021 lista no art. 28 pregão, concorrência, concurso, leilão e diálogo competitivo.",
      cue: "Separe a data e o regime do processo, a modalidade de seleção e os procedimentos que auxiliam a compra."
    },
    variants: [
      {
        id: "alvo-compras-a",
        stem: "Um auditor examina um processo de 2019 regido pela antiga Lei 8.666/1993. A prefeitura convocou três fornecedores do ramo e afixou o instrumento para participação de outros cadastrados nas condições legais. Que modalidade aparece no arquivo?",
        choices: ["Concorrência.", "Tomada de preços.", "Leilão.", "Convite."],
        correct: 3,
        why: "No regime daquela lei, a escolha de fornecedores do ramo para receber a convocação era característica do convite, descrito no art. 22, § 3º.",
        feedback: [
          "A concorrência tinha participação aberta a quem comprovasse os requisitos da habilitação preliminar.",
          "A tomada de preços se ligava ao cadastro ou ao atendimento de suas condições no prazo legal.",
          "O leilão era usado para alienação de bens, com disputa por lance.",
          "As pistas são a convocação dirigida e a possibilidade de outros cadastrados participarem."
        ]
      },
      {
        id: "alvo-compras-b",
        stem: "Sob a Lei 14.133/2021, uma secretaria municipal fará uma licitação para comprar frascos comuns, com desempenho e qualidade definidos por especificações usuais do mercado. Qual modalidade corresponde à situação?",
        choices: ["Concurso.", "Pregão.", "Convite.", "Diálogo competitivo."],
        correct: 1,
        why: "Para a licitação desse bem comum, o art. 29 indica pregão. O art. 28 traz as modalidades admitidas nesse regime.",
        feedback: [
          "Concurso serve à seleção de trabalho técnico, científico ou artístico.",
          "A definição objetiva do bem segundo padrões usuais de mercado orienta o pregão.",
          "O convite pertencia à Lei 8.666/1993. A lei indicada no caso é a de 2021.",
          "O caso descreve objeto comum já definido, sem a necessidade de construir soluções em diálogo."
        ]
      },
      {
        id: "alvo-compras-c",
        stem: "Há dois dossiês municipais. O de 2019, sob a Lei 8.666/1993, documenta um convite. O de 2026, sob a Lei 14.133/2021, usa pregão com sistema de registro de preços. Como registrar a modalidade do segundo dossiê?",
        choices: [
          "Convite, pois o registro de preços conserva a modalidade do primeiro dossiê.",
          "Registro de preços, pois o pregão é apenas a etapa de envio de lances.",
          "Pregão, acompanhado do registro de preços como procedimento auxiliar.",
          "Concorrência, pois o registro de preços altera a modalidade inicial."
        ],
        correct: 2,
        why: "Na Lei 14.133, pregão consta do art. 28 e o sistema de registro de preços consta do art. 78 como procedimento auxiliar. A modalidade do processo antigo fica vinculada à lei dele.",
        feedback: [
          "O regime antigo explica apenas o dossiê de 2019.",
          "O pregão é uma modalidade de licitação e o registro de preços tem outra função.",
          "Você distinguiu a modalidade da ferramenta que auxilia a contratação.",
          "O registro de preços não converte um pregão em concorrência."
        ]
      }
    ]
  },
  {
    id: "alvo-concentracao",
    topic: "Concentração efetiva e volume final",
    source: {
      label: "Anvisa · Farmacopeia Brasileira, volume I, generalidades e unidades de concentração",
      url: "https://www.gov.br/anvisa/pt-br/assuntos/farmacopeia/farmacopeia-brasileira"
    },
    card: {
      front: "Como conferir uma diluição quando o laudo e o rótulo trazem teores diferentes?",
      back: "Em % p/v, o número indica gramas de soluto em cada 100 mL de solução. Use o teor efetivamente medido para contar a massa de açúcar que entra. Ao final, divida essa massa pelo volume total da solução.",
      cue: "Escreva três dados separados no papel: teor medido, quantidade de soluto e volume final."
    },
    variants: [
      {
        id: "alvo-concentracao-a",
        stem: "Em aula, uma solução de açúcar rotulada como 25% p/v apresentou 20% p/v no laudo. Qual volume dessa solução fornece os 4 g necessários para obter 100 mL finais a 4% p/v?",
        choices: ["4 mL.", "16 mL.", "20 mL.", "25 mL."],
        correct: 2,
        why: "O laudo indica 20 g por 100 mL, ou 0,20 g/mL. Assim, 4 g ÷ 0,20 g/mL = 20 mL da solução de partida.",
        feedback: [
          "Quatro é a massa procurada em gramas. Com 4 mL seriam transferidos 0,8 g.",
          "Esse volume resulta do teor nominal de 25%, diferente do teor medido.",
          "Os 20 mL contêm os 4 g de açúcar pedidos.",
          "Com o teor efetivo, 25 mL forneceriam 5 g."
        ]
      },
      {
        id: "alvo-concentracao-b",
        stem: "Um grupo transfere 30 mL de solução de sacarose rotulada a 15% p/v. O teor confirmado é 12% p/v. Com água, completa-se o volume até 180 mL. Qual concentração ficou na solução final?",
        choices: ["2,0% p/v.", "1,7% p/v.", "2,5% p/v.", "12,0% p/v."],
        correct: 0,
        why: "Há 3,6 g em 30 mL do estoque medido. Em 180 mL, a concentração é 3,6 ÷ 180 × 100 = 2,0% p/v.",
        feedback: [
          "O cálculo usa os 3,6 g transferidos e os 180 mL finais.",
          "Esse resultado surgiria ao contar 210 mL. Os 180 mL já incluem os 30 mL iniciais.",
          "Esse é o resultado obtido com o teor do rótulo, 15% p/v.",
          "Doze por cento é o teor do estoque antes da diluição."
        ]
      },
      {
        id: "alvo-concentracao-c",
        stem: "O desafio é obter 250 mL finais de solução de açúcar a 8% p/v. O recipiente já contém 50 mL a 16% p/v. Uma segunda solução, rotulada a 40% p/v, mede 32% p/v. Qual volume da segunda fornece o açúcar que falta?",
        choices: ["30,0 mL.", "62,5 mL.", "75,0 mL.", "37,5 mL."],
        correct: 3,
        why: "O alvo é 20 g. A primeira solução já trouxe 8 g, então faltam 12 g. O segundo estoque fornece 0,32 g/mL. Logo, 12 ÷ 0,32 = 37,5 mL.",
        feedback: [
          "O volume de 30 mL usaria o teor de 40% do rótulo.",
          "Esse volume fornece os 20 g totais e ignora os 8 g já presentes.",
          "Esse volume usa a concentração da primeira solução para obter os 12 g que faltam.",
          "Os 37,5 mL somam 12 g aos 8 g já presentes. Completar até 250 mL dá a concentração desejada."
        ]
      }
    ]
  },
  {
    id: "alvo-daf",
    topic: "Assistência farmacêutica no Ministério da Saúde",
    source: {
      label: "Câmara dos Deputados · Decreto 11.798/2023 atualizado, anexo I, arts. 32 e 34",
      url: "https://www2.camara.leg.br/legin/fed/decret/2023/decreto-11798-28-novembro-2023-795008-normaatualizada-pe.html"
    },
    sources: [
      {label:"Anvisa · registro de medicamentos novos",url:"https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/medicamentos/medicamentos-novos/registro-de-medicamentos-novos/"},
      {label:"Ministério da Saúde · atribuições da Conitec",url:"https://www.gov.br/conitec/pt-br/assuntos/a-comissao/conheca-a-conitec"}
    ],
    card: {
      front: "Quem coordena a política nacional de assistência farmacêutica? Que pistas apontam a outras instituições?",
      back: "O Departamento de Assistência Farmacêutica e Insumos Estratégicos (DAF) coordena essa política no Ministério da Saúde. Anvisa concede registro sanitário de medicamentos. A Conitec assessora o Ministério nas decisões de incorporação de tecnologias ao SUS.",
      cue: "Observe o objeto da decisão: acesso e uso racional, registro sanitário ou avaliação para incorporação."
    },
    variants: [
      {
        id: "alvo-daf-a",
        stem: "Uma equipe federal prepara ações para ampliar o acesso a medicamentos essenciais e melhorar a orientação sobre seu uso no SUS. Na nomenclatura do certame de ingresso 2025, qual departamento responde pela política nacional de assistência farmacêutica?",
        choices: [
          "Departamento de Ciência e Tecnologia.",
          "Departamento de Assistência Farmacêutica e Insumos Estratégicos.",
          "Departamento de Gestão e Incorporação de Tecnologias em Saúde.",
          "Departamento de Logística em Saúde."
        ],
        correct: 1,
        why: "O Departamento de Assistência Farmacêutica e Insumos Estratégicos, ou DAF, coordena a política nacional ligada a acesso e uso racional de medicamentos.",
        feedback: [
          "Pesquisa e desenvolvimento em saúde são o foco do Departamento de Ciência e Tecnologia.",
          "A tarefa descrita pertence ao DAF e vai além da entrega física dos produtos.",
          "A avaliação e a incorporação de tecnologias têm finalidade própria.",
          "A logística apoia o abastecimento. A pergunta é sobre coordenação nacional da política."
        ]
      },
      {
        id: "alvo-daf-b",
        stem: "Uma indústria pede registro sanitário de um medicamento novo. Mais tarde, outro processo avalia se a tecnologia deve ser incorporada ao SUS. Quem concede o registro e quem assessora o Ministério na segunda decisão, nessa ordem?",
        choices: [
          "Anvisa e Conitec.",
          "DAF e Anvisa.",
          "Conitec e DAF.",
          "Anvisa e DAF."
        ],
        correct: 0,
        why: "A análise para registro sanitário compete à Anvisa. A Conitec faz a avaliação e emite recomendação para subsidiar a decisão do Ministério sobre incorporação ao SUS.",
        feedback: [
          "São duas perguntas institucionais distintas, uma sobre registro e outra sobre incorporação.",
          "O DAF coordena políticas de assistência farmacêutica. O registro é atribuição da Anvisa.",
          "A Conitec assessora a incorporação, que é a segunda decisão do enunciado.",
          "O primeiro órgão está correto. A comissão que assessora a incorporação é a Conitec."
        ]
      },
      {
        id: "alvo-daf-c",
        stem: "Ao atualizar o organograma do Ministério em 2026, a equipe deve localizar o DAF e classificar uma demanda de coordenação nacional do uso racional de medicamentos. Qual registro atende às duas tarefas?",
        choices: [
          "Vincular o DAF à Vigilância em Saúde e Ambiente e registrar a demanda como licenciamento sanitário.",
          "Vincular o DAF à Atenção Especializada à Saúde e registrar a demanda como avaliação para incorporação.",
          "Vincular o DAF à Ciência, Tecnologia e Inovação em Saúde e registrar a demanda como assistência farmacêutica.",
          "Vincular o DAF à Atenção Primária à Saúde e registrar a demanda como registro sanitário de produto."
        ],
        correct: 2,
        why: "Na estrutura vigente em 2026, o DAF integra a Secretaria de Ciência, Tecnologia e Inovação em Saúde (SCTIE). A política de assistência farmacêutica inclui o uso racional dos medicamentos.",
        feedback: [
          "A estrutura regimental situa o DAF na SCTIE. O pedido trata de coordenação de uma política.",
          "O vínculo proposto e o objeto de incorporação não correspondem ao caso.",
          "A linha acerta a secretaria e a finalidade descritas no anexo I do decreto.",
          "O DAF está na SCTIE. Registro sanitário de medicamento compete à Anvisa."
        ]
      }
    ]
  }
];
