const distributionGuide = "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/servicosdesaude/publicacoes/protocolo-de-seguranca-na-prescricao-uso-e-administracao-de-medicamentos/@@download/file";
const stockGuide = "https://bvsms.saude.gov.br/bvs/publicacoes/assistencia_farmaceutica_atencao_basica_instrucoes_tecnicas.pdf";
const inventoryGuide = "https://bvsms.saude.gov.br/bvs/publicacoes/servicos_farmaceuticos_tecnico-gerenciais_operacionalizacao_pratica.pdf";
const evaluationGuide = "https://rebrats.saude.gov.br/images/DiretrizesMetodologicas/diretrizes_metodologicas_diretriz_avaliacao_economica_3ed.pdf";
const distributionSource = {
  label: "MS e Anvisa · Segurança no uso de medicamentos, seção 6",
  url: distributionGuide
};

export const farmBlocks = [
  {
    id: "farm-1",
    title: "O primeiro carrinho",
    intro: "Acompanhe um pedido, escolha um lote e siga uma entrega até a enfermaria.",
    level: 1,
    concepts: [
      {
        id: "farm-destino",
        topic: "Destinatário da distribuição",
        card: {
          front: "O que a requisição revela sobre o sistema de distribuição?",
          back: "No sistema coletivo, a farmácia repõe o estoque de um setor. No individualizado, separa os medicamentos para cada paciente conforme a prescrição.",
          cue: "Veja de quem é o nome que acompanha a saída da farmácia."
        },
        source: distributionSource,
        variants: [
          {
            id: "farm-destino-a",
            stem: "Às sete da manhã, a farmácia recebe um único pedido da enfermaria de hematologia. A lista repõe o armário da ala e não identifica pacientes. Qual sistema aparece nessa entrega?",
            choices: ["Distribuição individualizada.", "Distribuição coletiva.", "Distribuição por dose unitária.", "Distribuição automatizada."],
            correct: 1,
            why: "O destinatário é a enfermaria. O pedido repõe um estoque comum a vários pacientes, característica da distribuição coletiva.",
            feedback: [
              "O individualizado exige que a farmácia separe a medicação de cada pessoa a partir da prescrição.",
              "A requisição única é da ala e abastece um estoque compartilhado.",
              "A dose unitária já sai identificada e pronta para uma administração prescrita.",
              "O caso descreve quem pede a reposição. Não há informação sobre um equipamento dispensador."
            ]
          },
          {
            id: "farm-destino-b",
            stem: "Uma auditoria quer saber se as saídas da farmácia já são individualizadas. Qual registro comprova a mudança em relação ao envio coletivo?",
            choices: [
              "Cada requisição indica o setor e o total de caixas.",
              "Cada carrinho identifica os lotes e suas validades.",
              "Cada caixa registra o plantão que recebeu o material.",
              "Cada entrega está ligada a um paciente e à sua prescrição."
            ],
            correct: 3,
            why: "O vínculo com a pessoa e sua prescrição permite reconstruir o que a farmácia separou para ela.",
            feedback: [
              "Setor e quantidade ainda descrevem uma reposição em nome da unidade.",
              "Lote e validade permitem rastrear o produto em qualquer sistema de distribuição.",
              "O registro do plantão localiza a entrega no tempo, mas não identifica a pessoa atendida.",
              "A entrega passou a ter uma prescrição individual como origem."
            ]
          }
        ]
      },
      {
        id: "farm-validade",
        topic: "Ordem de saída por validade",
        card: {
          front: "Como organizar a fila de lotes depois de uma nova entrega?",
          back: "Entre os lotes liberados e adequados ao uso previsto, sai primeiro o que vence antes. Esse critério é chamado PVPS, primeiro que vence, primeiro que sai.",
          cue: "Localize a data de uso e os vencimentos antes de olhar a data de compra."
        },
        source: {label: "Ministério da Saúde · Instruções técnicas de assistência farmacêutica, pp. 60–62", url: stockGuide},
        variants: [
          {
            id: "farm-validade-a",
            stem: "No dia 3 de agosto, quatro lotes do mesmo insumo estão liberados para uso imediato. Qual deve ir no primeiro carrinho?",
            choices: [
              "Lote Ipê, recebido em maio, válido até dezembro.",
              "Lote Jatobá, recebido em junho, válido até outubro.",
              "Lote Baru, recebido em julho, válido até setembro.",
              "Lote Ingá, recebido em abril, válido até novembro."
            ],
            correct: 2,
            why: "Todos servem para uso hoje. Setembro é o vencimento mais próximo, mesmo que o lote Baru tenha chegado depois dos outros.",
            feedback: [
              "Ipê chegou cedo, mas ainda poderá ser utilizado depois de setembro.",
              "Jatobá vence em outubro. Existe um lote com um mês a menos de validade.",
              "O vencimento em setembro dá prioridade ao lote Baru.",
              "Ingá foi recebido primeiro. A ordem de chegada e a de vencimento divergem neste caso."
            ]
          },
          {
            id: "farm-validade-b",
            stem: "Em 5 de maio, a farmácia reserva um frasco para uso em 20 de maio. Há lotes liberados com vencimento em 12/5, 22/5, 31/5 e 10/6. Qual reservar para esse atendimento?",
            choices: [
              "O lote que vence em 22/5.",
              "O lote que vence em 12/5.",
              "O lote que vence em 31/5.",
              "O lote que vence em 10/6."
            ],
            correct: 0,
            why: "Em 20 de maio, o lote de 12/5 já terá vencido. Entre os três ainda válidos no atendimento, o de 22/5 é o primeiro a vencer.",
            feedback: [
              "Esse é o primeiro vencimento posterior ao atendimento.",
              "Esse lote só pode atender a uma demanda que ocorra dentro da sua validade.",
              "O lote serve na data, mas o de 22/5 pode atender ao mesmo pedido e vence antes.",
              "O lote de junho ficaria reservado enquanto duas opções válidas venceriam mais cedo."
            ]
          }
        ]
      },
      {
        id: "farm-rastreio",
        topic: "Rastreabilidade de um lote",
        card: {
          front: "Como seguir uma caixa para a frente e para trás no estoque?",
          back: "O lote conecta a entrada do produto às suas saídas. As entradas mostram a procedência. As saídas identificam os destinatários e as quantidades enviadas.",
          cue: "Se a pergunta for para onde foi, procure saídas. Se for de onde veio, procure entradas."
        },
        source: {label: "Ministério da Saúde · Instruções técnicas, seções 5.4.1.1 e 5.5.8.1", url: stockGuide},
        variants: [
          {
            id: "farm-rastreio-a",
            stem: "Chega um aviso de recolhimento do lote R7. Há outros lotes do mesmo produto no hospital. Qual consulta identifica as enfermarias que receberam R7?",
            choices: [
              "Entradas do produto, com o lote e o nome do fornecedor.",
              "Pedidos das alas, com o nome do produto e a data solicitada.",
              "Saldo do produto, com o lote e a quantidade ainda na central.",
              "Saídas do lote R7, com o destino e a quantidade entregue."
            ],
            correct: 3,
            why: "Para localizar um lote já distribuído, a farmácia precisa ligar cada saída daquele lote ao setor que o recebeu.",
            feedback: [
              "As entradas mostram como o lote chegou ao hospital.",
              "Um pedido mostra a intenção de receber. O lote efetivamente entregue está na saída.",
              "O saldo localiza o restante na central, mas deixa as entregas anteriores de fora.",
              "O histórico de saídas do R7 permite avisar os setores que o receberam."
            ]
          },
          {
            id: "farm-rastreio-b",
            stem: "Duas distribuidoras forneceram lotes diferentes do mesmo medicamento. Uma caixa com defeito ainda traz o lote do fabricante. Que consulta identifica a entrega e a empresa de origem?",
            choices: [
              "Cruzar a data da reclamação com a última nota fiscal do produto.",
              "Cruzar o lote da caixa com a nota fiscal e o fornecedor registrados na entrada.",
              "Cruzar o preço da embalagem com o custo médio cadastrado no estoque.",
              "Cruzar a validade impressa com o pedido mais recente da enfermaria."
            ],
            correct: 1,
            why: "Neste caso, cada distribuidora entregou um lote diferente. O registro de entrada liga o lote da caixa à nota fiscal daquela compra e à empresa que o forneceu.",
            feedback: [
              "A reclamação pode ser recente e a entrega da caixa, antiga.",
              "O número do lote e a nota fiscal ligam a embalagem ao recebimento cadastrado.",
              "O custo médio mistura entradas e pode abranger várias empresas.",
              "Uma data de validade pode se repetir em entregas distintas."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "farm-2",
    title: "Qual é o critério?",
    intro: "Compare dois sistemas de entrega e interprete o que cada relatório mede.",
    level: 2,
    concepts: [
      {
        id: "farm-dose",
        topic: "Individualizado e dose unitária",
        card: {
          front: "O nome do paciente na embalagem resolve qual parte da dúvida?",
          back: "O nome identifica o destinatário. Para caracterizar dose unitária, a quantidade de cada administração também precisa sair da farmácia identificada e pronta para uso.",
          cue: "Observe quem ainda precisa medir ou fracionar o que foi prescrito."
        },
        source: distributionSource,
        variants: [
          {
            id: "farm-dose-a",
            stem: "A farmácia entrega a cada paciente um saco para as próximas 24 horas. No saco vem um frasco com várias doses, e a enfermagem mede cada tomada. Qual característica define esse fluxo?",
            choices: [
              "É individualizado, pois o envio segue a prescrição de cada paciente.",
              "É dose unitária, pois o envio cobre um período de 24 horas.",
              "É coletivo, pois o frasco inclui mais de uma tomada prescrita.",
              "É misto, pois a farmácia e a enfermagem participam da distribuição."
            ],
            correct: 0,
            why: "Os produtos são separados por paciente. O frasco ainda exige medição de cada tomada, então o preparo individual de cada dose continua na unidade.",
            feedback: [
              "A entrega por paciente caracteriza o sistema individualizado.",
              "O intervalo de 24 horas também pode ser adotado no sistema individualizado.",
              "O tamanho do frasco não transforma uma entrega nominativa em reposição do setor.",
              "No sistema misto coexistem distribuição coletiva e individualizada em setores ou fluxos diferentes."
            ]
          },
          {
            id: "farm-dose-b",
            stem: "Um hospital já entrega os medicamentos em nome de cada pessoa. Qual proposta modifica o processo até o ponto de caracterizar distribuição por dose unitária?",
            choices: [
              "Dividir a entrega em três turnos e manter os frascos multidose.",
              "Registrar o paciente e a hora de entrega em cada caixa fechada.",
              "Entregar cada tomada prescrita identificada e pronta para administrar.",
              "Usar um armário eletrônico para retirar a embalagem comercial."
            ],
            correct: 2,
            why: "O critério passa a ser cada administração prescrita. A farmácia já entrega a quantidade individual pronta, com a identificação necessária.",
            feedback: [
              "Fracionar o horário da entrega não resolve o preparo de cada tomada.",
              "Registrar o transporte da caixa ajuda a rastrear a entrega, mas o preparo pode continuar pendente.",
              "A proposta resolve a identificação e o preparo de cada administração.",
              "Automação registra e controla a retirada, mas não define como a dose foi preparada."
            ]
          }
        ]
      },
      {
        id: "farm-abc",
        topic: "Curva ABC e criticidade",
        card: {
          front: "Que duas perguntas a equipe faz ao priorizar uma lista de materiais?",
          back: "A curva ABC de consumo mostra quanto cada item pesou no gasto do período. A análise de criticidade avalia o efeito de uma falta sobre o cuidado.",
          cue: "Para gasto, multiplique quantidade por preço. Para risco, procure o impacto da falta."
        },
        source: {label: "Ministério da Saúde · Serviços técnico-gerenciais, análises ABC e de criticidade, pp. 57–59", url: inventoryGuide},
        variants: [
          {
            id: "farm-abc-a",
            stem: "Na curva ABC de consumo, qual item vem primeiro ao ordenar pelo gasto do mês? Os números abaixo mostram unidades consumidas e preço por unidade.",
            choices: [
              "Item A, com 4 unidades a R$ 210.",
              "Item B, com 150 unidades a R$ 8.",
              "Item C, com 800 unidades a R$ 1.",
              "Item D, com 18 unidades a R$ 50."
            ],
            correct: 1,
            why: "O gasto foi de R$ 840 no A, R$ 1.200 no B, R$ 800 no C e R$ 900 no D. O B teve a maior participação financeira.",
            feedback: [
              "O maior preço por unidade resultou em R$ 840 de consumo no período.",
              "Multiplicar 150 por R$ 8 dá o maior total entre os quatro itens.",
              "O maior número de unidades gerou R$ 800 de gasto.",
              "O gasto de R$ 900 é expressivo, mas ainda fica abaixo de R$ 1.200."
            ]
          },
          {
            id: "farm-abc-b",
            stem: "Um antídoto barato, pouco usado, entrou na classe C da curva ABC. A emergência informa que não tem substituto se ele faltar. Como registrar os dois dados?",
            choices: [
              "Ele passa à classe A pelo impacto de uma possível falta.",
              "Ele tem baixa prioridade clínica por permanecer na classe C.",
              "Ele passa à classe B porque seu preço unitário é baixo.",
              "Ele permanece C no gasto e é avaliado pela alta criticidade."
            ],
            correct: 3,
            why: "Uma participação pequena no gasto pode coexistir com uma consequência grave se houver falta. Os dois critérios orientam controles diferentes.",
            feedback: [
              "Alterar a letra por risco assistencial misturaria duas classificações.",
              "A classe C mede participação no gasto e não informa o efeito clínico da falta.",
              "A letra da curva depende do valor consumido e da posição relativa, não só do preço.",
              "A classificação financeira é mantida e o risco clínico é analisado em paralelo."
            ]
          }
        ]
      },
      {
        id: "farm-desfecho",
        topic: "Efetividade e utilidade",
        card: {
          front: "Que unidade aparece depois de “reais por”?",
          back: "Um resultado clínico contado em sua unidade natural, como complicações evitadas, identifica custo-efetividade. Anos de vida ponderados pela qualidade, chamados QALY ou AVAQ, identificam custo-utilidade.",
          cue: "Leia a unidade do benefício. O fato de o custo estar em reais é comum aos métodos."
        },
        source: {label: "Ministério da Saúde · Diretriz de Avaliação Econômica, 3ª ed., seções 2.2 e 2.5", url: evaluationGuide},
        variants: [
          {
            id: "farm-desfecho-a",
            stem: "Duas estratégias de acompanhamento em hematologia são comparadas pelo gasto adicional para evitar uma internação a mais. Nenhum valor em dinheiro foi atribuído à internação evitada. Qual análise foi usada?",
            choices: ["Análise de custo-utilidade.", "Análise de custo-benefício.", "Análise de custo-efetividade.", "Análise de custo-minimização."],
            correct: 2,
            why: "O benefício é contado em internações evitadas, uma unidade clínica natural. O resultado econômico é expresso em reais por internação adicional evitada.",
            feedback: [
              "A utilidade exigiria que o resultado incorporasse preferências de qualidade de vida.",
              "No custo-benefício, também se expressa o benefício em dinheiro.",
              "O estudo conserva o resultado clínico em sua própria unidade.",
              "Há diferença de resultados a comparar, enquanto a minimização exige resultados equivalentes."
            ]
          },
          {
            id: "farm-desfecho-b",
            stem: "Dois programas prolongam a vida, mas o tempo vivido com boa qualidade difere entre eles. A comissão quer comparar o custo adicional pelo benefício, levando em conta tempo e qualidade. Qual indicador deve calcular?",
            choices: [
              "Custo adicional por ano de vida ajustado pela qualidade.",
              "Custo adicional por ano de sobrevida observado.",
              "Custo adicional por paciente com melhora clínica.",
              "Custo adicional por dia de internação evitado."
            ],
            correct: 0,
            why: "O benefício é expresso em anos de vida ajustados pela qualidade. Dividir a diferença de custos pela diferença nessa medida produz a razão incremental de custo-utilidade.",
            feedback: [
              "O indicador relaciona o gasto adicional a uma medida de benefício que reúne duração e qualidade de vida.",
              "A sobrevida observada registra a duração. Falta ponderar a qualidade dos anos vividos.",
              "O número de pessoas com melhora é um resultado clínico. O pedido inclui também o tempo e a qualidade desse tempo.",
              "Internações evitadas são um desfecho clínico em unidade natural. O estudo pediu considerar como os anos foram vividos."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "farm-3",
    title: "Hora de repor",
    intro: "Use os números do plantão para decidir quando pedir material e comparar o custo real de uma compra.",
    level: 3,
    concepts: [
      {
        id: "farm-reposicao",
        topic: "Ponto de pedido e reserva",
        card: {
          front: "Que duas quantidades precisam caber no estoque quando o pedido sai?",
          back: "O saldo deve cobrir o consumo esperado até a entrega e a reserva de segurança definida pelo serviço. Use a mesma unidade de tempo no consumo e no prazo.",
          cue: "Imagine o que restará na prateleira quando o caminhão chegar."
        },
        source: {label: "Ministério da Saúde · Instruções técnicas, seção 5.5.7.6, previsão de estoque", url: stockGuide},
        variants: [
          {
            id: "farm-reposicao-a",
            stem: "A ala consome 9 caixas por dia. Uma entrega demora 6 dias, e o hospital quer ter mais 12 caixas de reserva quando ela chegar. Sem pedidos em aberto, qual saldo deve disparar uma nova compra?",
            choices: ["54 caixas.", "42 caixas.", "66 caixas.", "72 caixas."],
            correct: 2,
            why: "A espera consome 9 × 6 = 54 caixas. Pedindo quando restam 66, sobram as 12 de reserva na data prevista.",
            feedback: [
              "Esse saldo cobre os seis dias e esgota a reserva antes da entrega.",
              "Com 42 caixas, o saldo terminaria antes dos seis dias esperados.",
              "O saldo cobre o consumo na espera e ainda preserva as 12 caixas.",
              "Com 72, sobrariam 18 caixas, seis a mais que a reserva definida."
            ]
          },
          {
            id: "farm-reposicao-b",
            stem: "Depois de uma mudança de rota, o prazo do fornecedor passou de 4 para 7 dias. O consumo segue em 10 caixas por dia e a reserva é a mesma. De quanto é o acréscimo necessário no ponto de pedido?",
            choices: ["30 caixas.", "70 caixas.", "40 caixas.", "10 caixas."],
            correct: 0,
            why: "A entrega ficou três dias mais lenta. Com 10 caixas por dia, bastam 3 × 10 = 30 caixas a mais no ponto de pedido.",
            feedback: [
              "As 30 caixas cobrem precisamente os três dias acrescentados à espera.",
              "Setenta caixas cobrem os sete dias completos. A pergunta pede a diferença.",
              "Quarenta caixas cobriam os quatro dias do prazo antigo.",
              "Dez caixas cobrem um dos três dias de espera que foram acrescentados."
            ]
          }
        ]
      },
      {
        id: "farm-capital",
        topic: "Custo de oportunidade do estoque",
        card: {
          front: "Que custo pode existir mesmo sem chegar uma nova fatura?",
          back: "O dinheiro imobilizado em estoque deixa de financiar outro uso possível. O valor da melhor alternativa viável à qual o serviço renunciou é o custo de oportunidade.",
          cue: "Procure o benefício perdido ao comprometer o recurso."
        },
        source: {label: "Ministério da Saúde · Glossário temático de Economia da Saúde, verbete Custo de oportunidade", url: "https://bvsms.saude.gov.br/bvs/publicacoes/glossario_tematico_economia_saude.pdf"},
        variants: [
          {
            id: "farm-capital-a",
            stem: "A mesma demanda pode ser atendida com estoque médio de R$ 30 mil ou de R$ 20 mil. O hospital usa 8% ao ano para estimar o custo do capital imobilizado. Quanto desse custo anual o estoque menor poupa?",
            choices: ["R$ 2.400.", "R$ 1.600.", "R$ 10.000.", "R$ 800."],
            correct: 3,
            why: "São R$ 10 mil a menos parados no estoque. Oito por cento dessa diferença correspondem a R$ 800 por ano.",
            feedback: [
              "Esse é o custo anual do capital sobre todo o estoque de R$ 30 mil.",
              "Esse é o custo anual do capital que continua no estoque de R$ 20 mil.",
              "Esse é o montante liberado, e a pergunta pede o custo anual associado a ele.",
              "Aplicar 8% apenas à diferença entre os estoques dá a economia anual."
            ]
          },
          {
            id: "farm-capital-b",
            stem: "Um relatório de compras já lista preço, frete, refrigeração e horas de conferência. Qual informação falta para avaliar o custo de oportunidade de aumentar a reserva de materiais?",
            choices: [
              "O tempo da equipe que recebe e confere cada pedido.",
              "O benefício do melhor uso viável da mesma verba.",
              "O preço contratado para o transporte dos novos lotes.",
              "A despesa de energia para conservar o estoque adicional."
            ],
            correct: 1,
            why: "É preciso saber que outro benefício o hospital poderia obter com o dinheiro destinado à reserva extra.",
            feedback: [
              "O tempo de conferência compõe o trabalho operacional de receber o pedido.",
              "Comparar usos possíveis da verba revela o benefício de que o serviço abre mão.",
              "O frete é uma despesa direta para trazer o material ao hospital.",
              "A energia compõe o custo de armazenagem e já entra nas despesas do processo."
            ]
          }
        ]
      },
      {
        id: "farm-equivalencia",
        topic: "Equivalência e custos totais",
        card: {
          front: "Quando o menor custo pode decidir entre duas intervenções?",
          back: "A minimização de custos exige evidência que sustente equivalência clínica, inclusive em segurança. Some os custos relevantes para quem paga, no mesmo período.",
          cue: "Confira o pressuposto clínico antes de fazer a conta."
        },
        source: {label: "Ministério da Saúde · Diretriz de Avaliação Econômica, 3ª ed., seções 2.6 e 5.1.2", url: evaluationGuide},
        variants: [
          {
            id: "farm-equivalencia-a",
            stem: "Dois kits têm eficácia e segurança equivalentes demonstradas. Por ciclo, o kit A custa R$ 110 na compra e R$ 20 no processamento. O B custa R$ 90 e R$ 55, respectivamente. Esses são todos os custos que diferem. Qual comparação está correta?",
            choices: [
              "A custa R$ 130 e poupa R$ 15 por ciclo.",
              "B custa R$ 90 e poupa R$ 20 por ciclo.",
              "B custa R$ 145 e poupa R$ 15 por ciclo.",
              "A custa R$ 110 e poupa R$ 35 por ciclo."
            ],
            correct: 0,
            why: "Somando compra e processamento, A custa R$ 130 e B custa R$ 145. Como os resultados clínicos são equivalentes, cabe comparar os custos para o hospital.",
            feedback: [
              "Os dois totais diferem em R$ 15 a favor do kit A.",
              "Essa comparação considera só o preço de compra e ignora o processamento.",
              "O total do B é R$ 145. Ele representa R$ 15 de custo a mais por ciclo.",
              "Os R$ 110 deixam de fora os R$ 20 que o hospital gasta para processar A."
            ]
          },
          {
            id: "farm-equivalencia-b",
            stem: "Num estudo pequeno, dois curativos tiveram taxas de cicatrização próximas. O hospital pretende compará-los apenas pelo custo. Qual evidência adicional sustentaria essa escolha?",
            choices: [
              "Outra amostra pequena com médias próximas e uma estimativa ainda imprecisa.",
              "Um teste de superioridade sem diferença estatística, com ampla margem de incerteza.",
              "Um estudo que afaste diferenças clinicamente relevantes na cicatrização e na segurança.",
              "Uma redução no número de trocas, com o efeito na cicatrização ainda incerto."
            ],
            correct: 2,
            why: "Médias próximas podem esconder diferenças importantes. Para limitar a comparação aos custos, a semelhança entre as opções nos efeitos relevantes precisa estar bem fundamentada.",
            feedback: [
              "Obtém-se mais uma estimativa imprecisa. Ainda podem existir diferenças importantes para os pacientes.",
              "Um resultado estatístico inconclusivo também pode ocorrer quando o estudo é pequeno demais para detectar uma diferença.",
              "Essa evidência sustenta a semelhança clínica necessária antes de comparar os custos.",
              "Menos trocas podem reduzir o trabalho da equipe. Esse dado deixa em aberto o efeito do curativo e sua segurança."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "farm-4",
    title: "O parecer da farmácia",
    intro: "Cruze dois dados antes de assinar o parecer. Cada caso exige uma decisão e o motivo que a sustenta.",
    level: 4,
    concepts: [
      {
        id: "farm-bloqueio",
        topic: "Saldo utilizável e recolhimento",
        card: {
          front: "O saldo físico resolve sozinho uma falha de qualidade?",
          back: "Um lote bloqueado fica segregado e fora do saldo disponível para uso. Os registros do lote permitem localizar o material que já saiu. O restante liberado é a base para programar o atendimento.",
          cue: "Desenhe duas colunas mentais, uma para o que está bloqueado e outra para o que pode sair."
        },
        source: {label: "Ministério da Saúde · Instruções técnicas, estocagem e ficha de controle, pp. 60–62 e 70–71", url: stockGuide},
        variants: [
          {
            id: "farm-bloqueio-a",
            stem: "O inventário encontra 40 caixas na central, das quais 15 estão vencidas e misturadas às demais. A ala precisa de 6 por dia nos próximos cinco dias. Sem entregas previstas, qual conduta garante o controle do lote e a menor reposição suficiente?",
            choices: [
              "Segregar e registrar as vencidas. Calcular a cobertura com 40 caixas e dispensar a reposição.",
              "Segregar e registrar as vencidas. Pedir mais 5 caixas liberadas para os cinco dias.",
              "Segregar e registrar as vencidas. Pedir mais 15 caixas liberadas para os cinco dias.",
              "Aguardar a baixa mensal com o vencido na prateleira. Pedir mais 5 caixas liberadas."
            ],
            correct: 1,
            why: "As 15 vencidas precisam ser separadas e registradas. Restam 25 para uma demanda de 30, então faltam 5 caixas liberadas.",
            feedback: [
              "Segregar o vencido é adequado. O saldo físico de 40 inclui material que já perdeu a validade.",
              "A conduta retira o vencido do estoque utilizável e repõe a diferença exata entre 25 e 30.",
              "O tamanho do lote vencido é 15. A falta para atender a ala é de 5.",
              "O cálculo chega a 5. Manter vencidos junto ao estoque utilizável cria risco de envio à ala."
            ]
          },
          {
            id: "farm-bloqueio-b",
            stem: "Após bloquear o lote J, a central tinha 15 caixas liberadas do lote K e enviou 3 delas à Cirurgia. Os registros de J mostram uma entrega à Hematologia e um repasse desta à Pediatria. Qual saldo central programar e quais alas avisar sobre J?",
            choices: [
              "15 caixas. Avisar Hematologia e Pediatria.",
              "12 caixas. Avisar Hematologia e Cirurgia.",
              "15 caixas. Avisar Cirurgia e Pediatria.",
              "12 caixas. Avisar Hematologia e Pediatria."
            ],
            correct: 3,
            why: "Das 15 caixas utilizáveis saíram 3, e restaram 12. Seguir o lote J pela primeira entrega e pela transferência localiza as duas alas que o receberam.",
            feedback: [
              "As alas estão corretas. A central já enviou 3 das 15 caixas liberadas.",
              "O saldo está correto. A Cirurgia recebeu K, enquanto o repasse de J chegou à Pediatria.",
              "A saída para a Cirurgia reduziu o saldo central de K. O lote afetado passou pela Hematologia e pela Pediatria.",
              "A conta identifica o saldo ainda disponível e o rastreio inclui o repasse entre alas."
            ]
          }
        ]
      },
      {
        id: "farm-incremento",
        topic: "Custo e resultado adicionais",
        card: {
          front: "Como descobrir quanto custa ganhar mais uma unidade de saúde?",
          back: "Compare cada estratégia com a mesma referência. Divida a diferença de custo pela diferença de resultado. Se uma opção custa mais e entrega menos benefício, ela é dominada pela outra.",
          cue: "Escreva as duas diferenças e observe o sentido do benefício."
        },
        source: {label: "Ministério da Saúde · Diretriz de Avaliação Econômica, 3ª ed., seções 2.3 e 2.4", url: evaluationGuide},
        variants: [
          {
            id: "farm-incremento-a",
            stem: "Para grupos de mesmo tamanho e no mesmo período, o acompanhamento atual custa R$ 30.000 e evita 12 internações. O novo custa R$ 43.500 e evita 15. Quanto custa cada internação adicional evitada ao adotar o novo?",
            choices: ["R$ 4.500.", "R$ 2.900.", "R$ 2.500.", "R$ 13.500."],
            correct: 0,
            why: "O gasto sobe R$ 13.500 e são evitadas três internações adicionais. A razão incremental é 13.500 ÷ 3 = R$ 4.500 por internação adicional evitada.",
            feedback: [
              "O cálculo usa a diferença de gasto e a diferença de internações evitadas.",
              "Esse é o custo médio de cada internação evitada no acompanhamento novo.",
              "Esse é o custo médio de cada internação evitada no acompanhamento atual.",
              "Esse é o acréscimo total de custo, ainda sem divisão pelo ganho de três internações evitadas."
            ]
          },
          {
            id: "farm-incremento-b",
            stem: "Em grupos equivalentes, a opção nova custa R$ 68 mil e evita 18 internações. A atual custa R$ 60 mil e evita 22. A planilha mostra uma razão incremental negativa. Qual interpretação cabe a esses números?",
            choices: [
              "A nova é dominante, pois o sinal negativo indica economia.",
              "As duas são equivalentes, pois a razão tem sinal negativo.",
              "A nova é dominada, pois custa mais e evita menos internações.",
              "A nova poupa R$ 2 mil por internação adicional evitada."
            ],
            correct: 2,
            why: "Trocar para a nova acrescentaria R$ 8 mil e deixaria de evitar quatro internações. Aqui a razão negativa vem de custo maior e benefício menor.",
            feedback: [
              "O custo sobe de R$ 60 mil para R$ 68 mil. O sinal, sozinho, não demonstra economia.",
              "A diferença de quatro internações evitadas importa e os custos também diferem.",
              "A estratégia atual é mais barata e apresenta um resultado melhor neste cenário.",
              "Não houve economia nem internação adicional evitada ao passar para a opção nova."
            ]
          }
        ]
      },
      {
        id: "farm-oncologia",
        topic: "Validação da doxorrubicina",
        card: {
          front: "Que duas verificações continuam em aberto depois de conferir o cálculo de uma dose oncológica?",
          back: "Esta bula prevê uso intravenoso e, em indicações na bexiga, intravesical. Mielossupressão persistente e insuficiência hepática grave contraindicam o uso intravenoso dessa apresentação.",
          cue: "Compare prescrição, apresentação e prontuário antes da liberação."
        },
        source: {label: "Eurofarma · Bula profissional da doxorrubicina convencional, identificação e itens 4, 5 e 8", url: "https://eurofarma.com.br/produtos/bulas/healthcare/pt/bula-cloridrato-de-doxorrubicina.pdf"},
        sources: [{label:"Bulário da Anvisa · procure cloridrato de doxorrubicina, Eurofarma",url:"https://www.gov.br/anvisa/pt-br/sistemas/bulario-eletronico"}],
        variants: [
          {
            id: "farm-oncologia-a",
            stem: "Duas prescrições da mesma doxorrubicina convencional chegam à farmácia. Uma indica via intravesical para um tumor superficial de bexiga, e outra traz via intratecal para linfoma. Ao conferir as vias com a bula, que registro fazer?",
            choices: [
              "Questionar a via vesical e a intratecal, pois a apresentação seria de uso exclusivamente intravenoso.",
              "Aceitar a via vesical e encerrar a dúvida sobre a segunda consultando apenas um ciclo anterior.",
              "Revisar as contas das duas doses e usar a conferência dos valores para validar as duas vias.",
              "Reconhecer a via vesical prevista e manter a segunda prescrição pendente para esclarecer com o prescritor."
            ],
            correct: 3,
            why: "A bula admite a via intravesical em indicações na bexiga. A via intratecal é incompatível com essa apresentação e deve ser esclarecida antes do preparo.",
            feedback: [
              "A divergência na segunda prescrição existe. A bula também admite a via intravesical em indicações específicas.",
              "O primeiro julgamento é adequado. A prescrição de outro ciclo não resolve uma divergência de via na prescrição atual.",
              "As contas verificam a quantidade. A compatibilidade da via depende da apresentação e da indicação.",
              "A checagem reconhece a via prevista no primeiro caso e interrompe a validação do segundo para esclarecimento."
            ]
          },
          {
            id: "farm-oncologia-b",
            stem: "A doxorrubicina convencional intravenosa ficou pendente por supressão persistente da medula e insuficiência hepática grave. Antes da liberação, o prontuário registra recuperação completa da medula, mas o quadro hepático grave persiste. O que muda no parecer?",
            choices: [
              "Seguem duas contraindicações atuais, pois ambas constavam da primeira avaliação.",
              "Resta a contraindicação hepática. A liberação continua pendente para reavaliação com a equipe.",
              "A recuperação da medula encerra as duas pendências quando a dose já foi conferida.",
              "Resta a contraindicação hematológica. O quadro hepático passa a exigir apenas monitoramento."
            ],
            correct: 1,
            why: "Os dois achados contraindicam o uso intravenoso segundo essa bula. A recuperação encerra o achado hematológico atual, enquanto a insuficiência hepática grave continua impedindo a liberação.",
            feedback: [
              "O registro mais recente já informa recuperação da medula. A contribuição do achado hepático permanece.",
              "A análise acompanha a evolução de cada achado e mantém a liberação pendente pela contraindicação que persiste.",
              "A conferência da dose e a recuperação da medula deixam em aberto um impedimento independente, o quadro hepático grave.",
              "A evolução ocorreu na medula. O problema hepático continua grave e consta entre as contraindicações para a via intravenosa."
            ]
          }
        ]
      }
    ]
  }
];
