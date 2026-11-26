const lei8142 = "https://www.planalto.gov.br/ccivil_03/leis/l8142.htm";
const lei8080 = "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm";
const decreto7508 = "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm";
const portariaPlanejamento = "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2026/prt12022_24_07_2026.html";

export const susBlocks = [
  {
    id: "sus-1",
    title: "Na porta da unidade",
    intro: "Três pedidos chegam à unidade. Identifique a tarefa em cada um antes de escolher uma resposta.",
    level: 1,
    concepts: [
      {
        id: "sus-participacao",
        topic: "Conselho e Conferência de Saúde",
        card: {
          front: "Qual é a diferença entre propor o rumo de uma política e acompanhar sua execução?",
          back: "O conselho exerce controle social de forma contínua, inclusive sobre o dinheiro. A conferência reúne os segmentos da sociedade para avaliar a saúde e propor os rumos da política.",
          cue: "Procure a tarefa concreta. Fiscalizar uma despesa em andamento é diferente de propor diretrizes para os próximos anos."
        },
        source: { label: "Lei 8.142/1990, art. 1º, §§ 1º e 2º", url: lei8142 },
        variants: [
          {
            id: "sus-participacao-a",
            stem: "Uma usuária quer saber por que caiu a verba das farmácias municipais. Ela quer levar o assunto ao órgão permanente em que usuários, trabalhadores, prestadores e governo acompanham a política local. A quem recorrer?",
            choices: [
              "À Conferência Municipal de Saúde.",
              "Ao Conselho Municipal de Saúde.",
              "À Comissão Intergestores Regional.",
              "À Comissão Intergestores Bipartite."
            ],
            correct: 1,
            why: "A usuária quer acompanhar uma decisão financeira que já está em execução. A Lei 8.142 atribui esse controle ao conselho da respectiva esfera.",
            feedback: [
              "A conferência dá voz à população para avaliar a saúde e propor diretrizes. O acompanhamento permanente do gasto cabe ao conselho.",
              "O conselho reúne esses segmentos e pode acompanhar a aplicação da verba municipal.",
              "A comissão regional reúne gestores para pactuar o funcionamento da rede na região. A usuária procura uma instância de controle social.",
              "A bipartite trata de acordos entre a gestão estadual e a municipal. A pauta pede participação direta dos segmentos da sociedade."
            ]
          },
          {
            id: "sus-participacao-b",
            stem: "Moradores de vários bairros vão avaliar como está a saúde na cidade e votar propostas para o próximo ciclo. A última edição desse encontro municipal foi há quatro anos. Qual convite deve ser impresso?",
            choices: [
              "Reunião ordinária do Conselho de Saúde.",
              "Audiência pública de prestação de contas.",
              "Reunião regional de gestores do SUS.",
              "Conferência Municipal de Saúde."
            ],
            correct: 3,
            why: "O encontro reúne a comunidade para avaliar a situação do município e propor diretrizes. Quatro anos é o intervalo ordinário da conferência.",
            feedback: [
              "O conselho permanece em atividade entre as conferências. As edições periódicas com delegados e propostas remetem à conferência.",
              "Na audiência de prestação de contas, o gestor apresenta a execução e os gastos. Aqui os participantes vão propor diretrizes para o futuro.",
              "Na reunião intergestores, os participantes pactuam responsabilidades de gestão. O convite descrito é para a comunidade.",
              "A finalidade e o intervalo indicam a conferência."
            ]
          }
        ]
      },
      {
        id: "sus-rede",
        topic: "Território e níveis de atenção",
        card: {
          front: "O que observar no mapa de uma rede de saúde e o que observar no percurso de uma pessoa?",
          back: "A regionalização distribui e articula os serviços em um território. A hierarquização organiza a atenção por níveis de complexidade. As duas orientam a mesma rede.",
          cue: "Sublinhe se o problema pede o lugar de referência ou o tipo de recurso de que a pessoa precisa."
        },
        source: { label: "Lei 8.080/1990, arts. 7º, IX, e 8º", url: lei8080 },
        variants: [
          {
            id: "sus-rede-a",
            stem: "Três cidades usam um ambulatório de hematologia. Para distribuir as vagas, os gestores identificam a população atendida, as estradas entre as cidades e o serviço que será referência para esse território. Qual diretriz aparece nessa demarcação?",
            choices: [
              "Regionalização da rede de serviços.",
              "Hierarquização por complexidade.",
              "Direção única em cada esfera.",
              "Participação da comunidade."
            ],
            correct: 0,
            why: "Os gestores estão definindo a área e a população que compartilham o ambulatório. O recorte territorial é a pista para regionalização.",
            feedback: [
              "O ambulatório de referência é organizado para a população de um território compartilhado.",
              "A complexidade ajuda a decidir qual nível presta um cuidado. A pergunta destaca as cidades e a área atendida.",
              "A direção única identifica quem dirige o SUS em cada esfera de governo. O caso trata do território da rede.",
              "A participação da comunidade aparece em espaços como os conselhos. O caso descreve a organização regional da oferta."
            ]
          },
          {
            id: "sus-rede-b",
            stem: "No mesmo município, uma equipe acompanha a pessoa na unidade básica e a encaminha ao serviço especializado quando a avaliação exige outro recurso. Que característica da rede explica essa passagem?",
            choices: [
              "A distribuição territorial das unidades.",
              "A descentralização entre governos.",
              "A organização por níveis de complexidade.",
              "A coordenação por um único ente federal."
            ],
            correct: 2,
            why: "O que mudou foi o recurso necessário ao cuidado. A hierarquização articula os serviços de diferentes níveis para atender essa necessidade.",
            feedback: [
              "O endereço orienta a organização territorial. O encaminhamento ocorreu pela necessidade de outro tipo de cuidado.",
              "Descentralizar envolve distribuir atribuições entre esferas de governo. A pessoa transitou entre serviços do mesmo município.",
              "A mudança de nível acompanha a complexidade da atenção necessária.",
              "Cada esfera tem direção própria. O percurso entre os serviços é explicado pela complexidade do cuidado."
            ]
          }
        ]
      },
      {
        id: "sus-planejar",
        topic: "Plano de Saúde e Programação Anual",
        card: {
          front: "Como uma intenção para quatro anos ganha ações e dinheiro em um ano específico?",
          back: "O Plano de Saúde fixa o rumo do período de quatro anos. A Programação Anual de Saúde, ou PAS, detalha a parte da meta a cumprir no ano, as ações e os recursos previstos.",
          cue: "Verifique se a equipe está escolhendo o rumo de vários anos ou preparando a execução de um deles."
        },
        source: { label: "Portaria de Consolidação 1/2017, arts. 97 e 98, redação de 2026", url: portariaPlanejamento },
        variants: [
          {
            id: "sus-planejar-a",
            stem: "O município já aprovou a expansão do atendimento rural ao longo de quatro anos. Agora precisa definir quantas visitas fará no próximo ano e quanto reservará para o transporte. Em que instrumento entram esses detalhes?",
            choices: [
              "No Relatório de Gestão.",
              "No Plano de Saúde.",
              "No Relatório Detalhado do Quadrimestre Anterior.",
              "Na Programação Anual de Saúde."
            ],
            correct: 3,
            why: "A expansão já consta do plano. O número de visitas e a previsão de recursos para um ano entram na PAS.",
            feedback: [
              "O relatório apresenta resultados da execução. As visitas ainda serão programadas.",
              "O plano já contém o compromisso de quatro anos. A quantidade e a verba de um ano são detalhadas na PAS.",
              "O relatório quadrimestral examina uma parte do ano que já passou. O pedido é planejar o próximo.",
              "A PAS transforma a meta do plano em ações e previsão de recursos para aquele ano."
            ]
          },
          {
            id: "sus-planejar-b",
            stem: "Uma secretária assume a gestão e reúne dados sobre filas e transporte. Ela precisa registrar os compromissos da saúde municipal e como acompanhará seus resultados durante os próximos quatro anos. Qual documento deve elaborar?",
            choices: [
              "A Programação Anual de Saúde.",
              "O Plano Municipal de Saúde.",
              "O Relatório Anual de Gestão.",
              "O Relatório Detalhado do Quadrimestre Anterior."
            ],
            correct: 1,
            why: "O Plano Municipal de Saúde usa as necessidades da população para estabelecer os compromissos e indicadores do ciclo de quatro anos.",
            feedback: [
              "A PAS parte dos compromissos do plano e detalha um ano de execução.",
              "O plano registra a direção de médio prazo e como a gestão acompanhará os resultados.",
              "O relatório de gestão avalia um exercício já executado. A secretária está abrindo um novo ciclo.",
              "O relatório quadrimestral acompanha quatro meses. A gestora precisa organizar quatro anos."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sus-2",
    title: "Para onde vai a pauta?",
    intro: "Leia quem precisa participar de cada decisão, em que território ela vale e o que a proposta mudaria para os moradores.",
    level: 2,
    concepts: [
      {
        id: "sus-comissoes",
        topic: "Comissões intersetoriais e intergestores",
        card: {
          front: "O que muda quando a saúde precisa de outro setor, e quando precisa de outro gestor do SUS?",
          back: "As comissões intersetoriais nacionais, ligadas ao Conselho Nacional de Saúde, articulam áreas como saneamento e alimentação. Nas comissões intergestores, as esferas de governo negociam a gestão compartilhada do SUS.",
          cue: "Identifique os participantes e a decisão. Uma pauta sobre alimentação também pode exigir um pacto entre gestores."
        },
        source: { label: "Lei 8.080/1990, arts. 12, 13 e 14-A", url: lei8080 },
        variants: [
          {
            id: "sus-comissoes-a",
            stem: "O Conselho Nacional de Saúde quer unir órgãos da saúde, do saneamento e entidades da sociedade para articular um programa sobre a qualidade da água. Qual comissão a Lei 8.080 prevê para essa tarefa?",
            choices: [
              "Comissão Intergestores Tripartite.",
              "Comissão Intergestores Bipartite.",
              "Comissão intersetorial de âmbito nacional.",
              "Comissão permanente de integração ensino-serviço."
            ],
            correct: 2,
            why: "O programa depende de setores que ultrapassam a área da saúde. A composição e o vínculo com o Conselho Nacional apontam para a comissão intersetorial.",
            feedback: [
              "Na tripartite, os gestores das três esferas negociam o funcionamento do SUS. Aqui a articulação inclui o saneamento e a sociedade.",
              "A bipartite aproxima a gestão estadual e a municipal. O programa descrito é nacional e atravessa setores.",
              "O art. 12 reúne órgãos de diferentes áreas e entidades da sociedade para essa articulação.",
              "A integração ensino-serviço aproxima serviços de saúde e instituições de formação. O objeto do programa é saneamento."
            ]
          },
          {
            id: "sus-comissoes-b",
            stem: "Um programa de nutrição vai funcionar em todo o estado. A etapa atual é acertar, entre a secretaria estadual e as secretarias municipais, quem financiará o transporte e quem operará as unidades. Onde pactuar essa divisão?",
            choices: [
              "Na Comissão Intergestores Bipartite.",
              "Na comissão intersetorial de alimentação do Conselho Nacional.",
              "Na Conferência Estadual de Saúde.",
              "Na Comissão Intergestores Tripartite."
            ],
            correct: 0,
            why: "Alimentação é o tema, mas a tarefa descrita é um acordo de gestão entre estado e municípios. Esse é o âmbito da bipartite.",
            feedback: [
              "A bipartite é o espaço estadual de pactuação entre as duas esferas envolvidas.",
              "O nome da política lembra essa comissão. O que se pede agora é repartir encargos operacionais entre governos.",
              "A conferência pode propor diretrizes para nutrição. A divisão de encargos entre gestores exige pactuação.",
              "A tripartite inclui a gestão federal nos pactos de âmbito nacional. O acordo descrito é estadual."
            ]
          }
        ]
      },
      {
        id: "sus-competencias",
        topic: "Atribuições estaduais e municipais",
        card: {
          front: "Ao ler uma competência, qual detalhe separa a coordenação estadual da execução local?",
          back: "O estado coordena redes estaduais, como a de hemocentros, e apoia os municípios. A gestão municipal organiza e executa os serviços locais, inclusive ações de vigilância.",
          cue: "Leia o verbo junto com a escala. Um hemocentro situado em uma cidade pode integrar uma rede estadual."
        },
        source: { label: "Lei 8.080/1990, arts. 16 a 18", url: lei8080 },
        variants: [
          {
            id: "sus-competencias-a",
            stem: "Várias cidades recebem bolsas de sangue de unidades ligadas a uma mesma rede estadual. A pauta é coordenar o conjunto de hemocentros e gerir as unidades que continuam sob administração do estado. A quem a lei atribui essa função?",
            choices: [
              "À direção municipal da cidade onde fica o maior hemocentro.",
              "À direção federal, por se tratar de política do sangue.",
              "À direção de cada município, reunida em consórcio.",
              "À direção estadual do SUS."
            ],
            correct: 3,
            why: "O objeto da decisão é a rede estadual e as unidades que o estado administra. O art. 17, X, atribui essa coordenação à direção estadual.",
            feedback: [
              "Sediar um hemocentro identifica o endereço. A responsabilidade pelo conjunto da rede continua com a direção estadual.",
              "A União coordena o sistema nacional de sangue. A pauta se limita à rede estadual de hemocentros.",
              "Municípios podem formar consórcios. Essa possibilidade é distinta da competência estadual expressa para a rede de hemocentros.",
              "A lei atribui ao estado a coordenação da rede estadual de hemocentros."
            ]
          },
          {
            id: "sus-competencias-b",
            stem: "Chegou uma denúncia sobre as condições de higiene de uma padaria de bairro. Há equipe local habilitada e não foi solicitado apoio complementar. Quem executa a inspeção sanitária de rotina nesse cenário?",
            choices: [
              "A direção estadual do SUS, que coordena a vigilância no estado.",
              "A direção municipal do SUS, que executa a vigilância local.",
              "O Conselho Municipal de Saúde, que fiscaliza a política.",
              "A direção federal do SUS, que define normas nacionais."
            ],
            correct: 1,
            why: "O art. 18, IV, atribui à direção municipal a execução de serviços de vigilância sanitária. A direção estadual coordena ações no estado e atua de forma complementar quando necessário.",
            feedback: [
              "A coordenação estadual orienta a rede e admite execução complementar. A rotina descrita está sob gestão local.",
              "O art. 18 inclui a execução de serviços de vigilância sanitária entre as competências municipais.",
              "O conselho acompanha a política e seus gastos. A visita técnica cabe ao serviço de vigilância.",
              "Normas nacionais orientam as inspeções. A equipe municipal executa a visita local descrita."
            ]
          }
        ]
      },
      {
        id: "sus-alma",
        topic: "Declaração de Alma-Ata",
        card: {
          front: "Quais sinais mostram que uma proposta de cuidados primários alcança as pessoas?",
          back: "Alma-Ata coloca o cuidado essencial perto de onde as pessoas vivem e inclui a comunidade nas escolhas. O direito à saúde também exige enfrentar desigualdades dentro de um mesmo país e entre países.",
          cue: "Observe quem continua de fora de uma boa média e quem pôde decidir o modo de organizar o serviço."
        },
        source: { label: "Declaração de Alma-Ata, itens I, II, IV e VI · texto em português", url: "https://bvsms.saude.gov.br/bvs/publicacoes/declaracao_alma_ata.pdf" },
        variants: [
          {
            id: "sus-alma-a",
            stem: "Moradores de uma vila perdem um dia de trabalho para chegar ao primeiro atendimento. Também contam que ninguém os ouviu ao definir os horários. Qual proposta responde aos dois problemas segundo Alma-Ata?",
            choices: [
              "Oferecer o cuidado essencial na vila e discutir horários com os moradores.",
              "Oferecer consultas na vila e manter os horários definidos pela direção central.",
              "Escutar os moradores e concentrar o primeiro atendimento no hospital distante.",
              "Ampliar as vagas no hospital e organizar o transporte pelo horário das consultas."
            ],
            correct: 0,
            why: "A proposta aproxima o primeiro contato da vida das famílias e permite que a comunidade participe do planejamento. São dois componentes dos cuidados primários em Alma-Ata.",
            feedback: [
              "A proposta enfrenta o deslocamento e inclui as famílias na organização do serviço.",
              "Levar atendimento à vila reduz a distância. A decisão sobre horários continua fora da comunidade.",
              "A consulta aos moradores atende à participação. O primeiro contato continua longe de onde vivem.",
              "Transporte e vagas podem ajudar, mas deixam o primeiro contato concentrado e os horários nas mãos do hospital."
            ]
          },
          {
            id: "sus-alma-b",
            stem: "Um país aumentou a média de consultas por habitante. No interior, a distância até o cuidado essencial continua muito maior que na capital. Qual conclusão a Declaração de Alma-Ata sustenta?",
            choices: [
              "A média em alta permite avaliar a meta de saúde para todos como alcançada.",
              "O contraste merece prioridade quando também aparece na comparação com outro país.",
              "A desigualdade interna já exige atenção, mesmo com a melhora da média nacional.",
              "A contagem de consultas especializadas permite avaliar a saúde integral dos dois grupos."
            ],
            correct: 2,
            why: "A declaração reconhece como inaceitáveis as grandes desigualdades dentro dos próprios países. Uma média crescente pode esconder famílias que seguem sem acesso.",
            feedback: [
              "A média cresce mesmo quando um grupo permanece com acesso precário. É preciso examinar quem ficou de fora.",
              "Alma-Ata aborda diferenças entre países e também as que existem dentro de cada país.",
              "A distância imposta aos moradores do interior revela uma desigualdade que a média encobre.",
              "Consultas especializadas medem um tipo de produção. A situação descrita pede analisar o acesso ao cuidado essencial."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sus-3",
    title: "O que os dados contam",
    intro: "Uma planilha pode estar certa e ainda assim responder a outra pergunta. Confira o território, o período e o resultado que cada equipe quer avaliar.",
    level: 3,
    concepts: [
      {
        id: "sus-territorio",
        topic: "Planejamento ascendente e Mapa da Saúde",
        card: {
          front: "Por onde começar para decidir se uma região precisa de um novo serviço?",
          back: "O planejamento parte das necessidades locais, ouve os conselhos e considera os recursos. O Mapa da Saúde mostra onde já existem serviços públicos e privados, inclusive os que atuam fora do SUS.",
          cue: "Capacidade instalada é o que existe no território. Oferta garantida ao usuário do SUS depende de como a rede está organizada."
        },
        source: { label: "Decreto 7.508/2011, arts. 2º, V, e 15 a 18", url: decreto7508 },
        variants: [
          {
            id: "sus-territorio-a",
            stem: "A capital propõe usar o número de consultas já realizadas para distribuir as próximas vagas. Em uma cidade rural, a produção é pequena justamente porque falta transporte. Como incorporar essa necessidade ao planejamento do SUS?",
            choices: [
              "Manter as vagas onde a produção é maior e tomar essa produção como medida da demanda.",
              "Fixar cotas estaduais iguais e apresentar aos conselhos os serviços depois de contratados.",
              "Reunir as necessidades locais, ouvir os conselhos e ajustar as metas aos recursos disponíveis.",
              "Somar todos os pedidos locais e converter a soma em meta antes de examinar os recursos."
            ],
            correct: 2,
            why: "Poucas consultas podem esconder uma barreira de acesso. O planejamento ascendente leva a necessidade do território à decisão integrada e compatibiliza metas e recursos.",
            feedback: [
              "Onde falta transporte, a produção baixa pode refletir dificuldade de chegar. Usá-la sozinha repete a barreira.",
              "A cota uniforme ignora a diferença entre territórios e deixa a escuta dos conselhos para depois da decisão.",
              "A proposta leva a demanda rural ao planejamento e considera o que pode ser financiado.",
              "Os pedidos locais orientam o planejamento. A disponibilidade de recursos também entra na definição das metas."
            ]
          },
          {
            id: "sus-territorio-b",
            stem: "Na preparação do Mapa da Saúde, uma equipe mantém só os laboratórios públicos e os contratados pelo SUS. Há dois laboratórios privados sem contrato na região. Como tratá-los no mapa?",
            choices: [
              "Registrar sua capacidade e distinguir essa oferta das vagas disponíveis pelo SUS.",
              "Excluir ambos até que um contrato autorize o uso de suas vagas pelo SUS.",
              "Incluir suas vagas no total já disponível para agendamento público.",
              "Registrar apenas os exames que os laboratórios vierem a faturar ao SUS."
            ],
            correct: 0,
            why: "O mapa retrata a oferta do território, inclusive a privada que atua fora do SUS. O agendamento público das vagas depende do vínculo do serviço com a rede.",
            feedback: [
              "O mapa fica completo e a equipe mantém clara a diferença entre capacidade existente e acesso pela rede pública.",
              "O contrato afeta o acesso pelo SUS. O art. 16 manda considerar também a oferta privada sem vínculo ao elaborar o mapa.",
              "A existência de uma vaga privada informa o planejamento. Seu agendamento pelo SUS depende de outra decisão.",
              "O faturamento mede o atendimento comprado pelo SUS. O mapa precisa mostrar também o restante da capacidade existente."
            ]
          }
        ]
      },
      {
        id: "sus-prestacao",
        topic: "Relatório quadrimestral e relatório anual",
        card: {
          front: "Que prestação de contas acompanha o trabalho em andamento e qual avalia o ano inteiro?",
          back: "O RDQA reúne gastos e entregas parciais da Programação Anual a cada quatro meses. O Relatório de Gestão, anual e também conhecido como RAG, reúne o resultado do exercício e fundamenta ajustes.",
          cue: "Ache a janela de tempo e o verbo. Prever a despesa, monitorar uma parte e avaliar o ano são tarefas distintas."
        },
        source: { label: "Portaria de Consolidação 1/2017, arts. 98 a 100, redação de 2026", url: portariaPlanejamento },
        variants: [
          {
            id: "sus-prestacao-a",
            stem: "Numa audiência de setembro, moradores querem saber quanto foi gasto de maio a agosto e quantas visitas às farmácias ocorreram nesse período. Qual documento responde às duas perguntas?",
            choices: [
              "A Programação Anual de Saúde, com as metas e a previsão de despesa.",
              "O RDQA, com os recursos aplicados e os resultados parciais das ações.",
              "O Relatório de Gestão anual, com o desempenho ao fim do exercício.",
              "O Plano de Saúde, com os compromissos definidos para o ciclo de gestão."
            ],
            correct: 1,
            why: "Maio a agosto formam um quadrimestre já encerrado. O RDQA apresenta o gasto realizado e o andamento das metas na audiência pública.",
            feedback: [
              "A PAS diz o que se pretende fazer e financiar. Os moradores querem a execução de um período já encerrado.",
              "O RDQA reúne o valor aplicado e o resultado parcial das visitas nesses quatro meses.",
              "O relatório anual consolida o exercício. Em setembro, o pedido se refere apenas ao quadrimestre anterior.",
              "O plano orienta quatro anos. O gasto real do período é informado na prestação de contas quadrimestral."
            ]
          },
          {
            id: "sus-prestacao-b",
            stem: "O exercício terminou. A PAS previa 120 visitas, a equipe realizou 94 e já identificou a causa da diferença. Qual registro permite prestar contas do ano e melhorar a programação seguinte?",
            choices: [
              "Explicar o desvio na próxima Programação Anual e encerrar nela a avaliação do exercício.",
              "Registrar a diferença no Plano de Saúde como balanço do exercício encerrado.",
              "Encerrar a avaliação anual da meta no relatório referente ao último quadrimestre.",
              "Analisar as 94 visitas no Relatório de Gestão e recomendar os ajustes."
            ],
            correct: 3,
            why: "O relatório anual compara a meta prevista com a executada e acolhe recomendações. Manter os dois números preserva a informação necessária para corrigir o problema.",
            feedback: [
              "A próxima PAS poderá incorporar a correção. A análise do exercício encerrado pertence ao Relatório de Gestão.",
              "O Plano de Saúde orienta o ciclo de quatro anos. A equipe precisa avaliar a execução de um ano da PAS.",
              "Os relatórios quadrimestrais subsidiam o Relatório de Gestão. A avaliação do exercício completo tem seu próprio instrumento.",
              "O gestor mostra a execução real, explica o desvio e usa a análise para orientar a etapa seguinte."
            ]
          }
        ]
      },
      {
        id: "sus-politicas",
        topic: "Promoção da saúde e alimentação adequada",
        card: {
          front: "Duas políticas apoiam uma feira de bairro. Como distinguir o que observar em cada uma?",
          back: "A Política Nacional de Promoção da Saúde (PNPS) abrange condições de vida, equidade e vulnerabilidades. A Política Nacional de Alimentação e Nutrição (PNAN) permite examinar o acesso aos alimentos, as práticas alimentares e a situação nutricional.",
          cue: "Escolha um indicador que meça o efeito pedido na população. Contar atividades realizadas mede outra parte do projeto."
        },
        source: { label: "Portaria de Consolidação 2/2017, Anexos I e III · PNPS e PNAN", url: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prc0002_03_10_2017.html" },
        variants: [
          {
            id: "sus-politicas-a",
            stem: "A prefeitura ampliou a oferta de alimentos frescos em uma feira de bairro. Para avaliar se o acesso e a alimentação das famílias mudaram, qual medida a secretaria deve comparar antes e depois dessa mudança?",
            choices: [
              "A compra regular e o consumo semanal de frutas e hortaliças pelas famílias.",
              "O conhecimento das recomendações alimentares pelas famílias entrevistadas no bairro.",
              "O faturamento mensal das barracas de alimentos frescos que participam da feira.",
              "A frequência de consumo de frutas entre os feirantes que fizeram as oficinas."
            ],
            correct: 0,
            why: "Compra regular e consumo semanal aproximam a medição do acesso e da prática alimentar do público que a ação pretendia alcançar.",
            feedback: [
              "Comparar as práticas das famílias nos dois momentos permite observar mudanças no acesso e no consumo.",
              "O conhecimento pode crescer mesmo quando o preço ou a oferta ainda impede a compra regular.",
              "A receita varia com os preços e com as compras de visitantes. Ela deixa em aberto o que as famílias locais consomem.",
              "O desfecho alimentar é pertinente, mas os feirantes são outro grupo. A pergunta trata das famílias do bairro."
            ]
          },
          {
            id: "sus-politicas-b",
            stem: "O consumo de frutas cresceu em dois bairros, mas persistem violência no trajeto e falta de espaços de convivência. Para avaliar o objetivo geral da Política Nacional de Promoção da Saúde, que análise amplia corretamente esse balanço?",
            choices: [
              "Projetar a variação do consumo de frutas como medida da qualidade de vida nos dois bairros.",
              "Comparar as condições de vida e as vulnerabilidades entre grupos, incluindo a alimentação.",
              "Avaliar o total de consultas de nutrição como medida da equidade alcançada no território.",
              "Trocar as medidas das famílias pela quantidade de campanhas realizadas em cada unidade."
            ],
            correct: 1,
            why: "A PNPS abrange diferentes condições de vida e a distribuição das oportunidades de saúde. A melhora da alimentação é um resultado relevante dentro desse conjunto.",
            feedback: [
              "Um indicador alimentar mede uma parte do resultado. A circulação segura e a convivência pedem dados próprios.",
              "A comparação mostra quem tem acesso aos espaços de convivência e quem ainda enfrenta riscos, além da mudança alimentar.",
              "O número de consultas mede oferta ou uso de um serviço. A equidade exige observar como as condições se distribuem entre as pessoas.",
              "Campanhas realizadas medem o trabalho da unidade. O objetivo geral descrito exige avaliar mudanças para os moradores."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sus-4",
    title: "Duas decisões por caso",
    intro: "Agora uma alternativa pode acertar o começo e errar o final. Decida cada parte do caso antes de comparar as opções.",
    level: 4,
    concepts: [
      {
        id: "sus-pactos",
        topic: "Controle social e pactuação na rede",
        card: {
          front: "Como escolher a instância quando uma mesma mudança precisa de participação social e de acordo entre gestores?",
          back: "O conselho aprecia o Plano de Saúde da sua esfera e emite parecer. O alcance dos acordos entre gestores indica a comissão competente. A CIR atua na região, a CIB no estado e a CIT no âmbito nacional.",
          cue: "Responda a duas perguntas em separado. Quem analisa o plano? Até onde vai o acordo operacional?"
        },
        source: { label: "Decreto 7.508/2011, arts. 22 e 30 a 32", url: decreto7508 },
        sources: [{ label: "Portaria de Consolidação 1/2017, art. 97, § 4º, redação de 2026", url: portariaPlanejamento }],
        variants: [
          {
            id: "sus-pactos-a",
            stem: "O Plano Municipal de Saúde precisa de um parecer da instância de controle social. Depois, estado e municípios de uma mesma Região de Saúde vão pactuar o fluxo para um ambulatório, dentro das diretrizes estaduais. Quais instâncias atuam, nessa ordem?",
            choices: [
              "Conselho Municipal de Saúde e Comissão Intergestores Bipartite.",
              "Conferência Municipal de Saúde e Comissão Intergestores Regional.",
              "Conferência Municipal de Saúde e Comissão Intergestores Bipartite.",
              "Conselho Municipal de Saúde e Comissão Intergestores Regional."
            ],
            correct: 3,
            why: "O conselho municipal aprecia o plano e emite parecer. A CIR pactua o fluxo da Região de Saúde dentro das diretrizes da CIB.",
            feedback: [
              "O conselho corresponde ao primeiro passo. O enunciado localiza o segundo acordo em uma região específica.",
              "A CIR corresponde ao segundo passo. A conferência propõe diretrizes, e o conselho aprecia o plano.",
              "A conferência pode orientar a elaboração do plano, e a bipartite define pactos estaduais. O caso pede parecer municipal e pactuação regional.",
              "A alternativa acerta tanto a instância de controle social quanto a escala do acordo entre gestores."
            ]
          },
          {
            id: "sus-pactos-b",
            stem: "Duas minutas aguardam pactuação. Uma define diretrizes gerais para compor a Relação Nacional de Ações e Serviços de Saúde (RENASES). A outra organiza um acordo operacional válido em todo um estado, entre ele e seus municípios. A quem encaminhá-las?",
            choices: [
              "A primeira à bipartite e a segunda à tripartite.",
              "A primeira à tripartite e a segunda à comissão regional.",
              "A primeira à tripartite e a segunda à bipartite.",
              "A primeira à comissão regional e a segunda à bipartite."
            ],
            correct: 2,
            why: "O decreto reserva à CIT a pactuação das diretrizes gerais da RENASES. O acordo operacional que vale para o estado inteiro cabe à CIB.",
            feedback: [
              "A ordem troca as escalas. A lista é nacional, enquanto o segundo pacto envolve o estado e os municípios.",
              "A primeira comissão está correta. A segunda minuta vale para todo o estado e extrapola uma única região.",
              "A CIT trata da diretriz nacional da lista. A CIB trata do acordo entre a gestão estadual e a municipal.",
              "A segunda comissão está correta. As diretrizes gerais da lista nacional são competência da tripartite."
            ]
          }
        ]
      },
      {
        id: "sus-paridade",
        topic: "Representação dos usuários e decisões colegiadas",
        card: {
          front: "Quando há vários segmentos no mesmo colegiado, com quem se compara o número de usuários?",
          back: "Os usuários têm tantas vagas quanto todos os demais segmentos somados, no conselho e na conferência. O conselho pode convocar conferência extraordinária. Suas deliberações seguem para homologação do chefe do poder da respectiva esfera.",
          cue: "Faça a conta dos assentos e examine o ato separadamente. Convocar um encontro e homologar uma deliberação são atos distintos."
        },
        source: { label: "Lei 8.142/1990, art. 1º, §§ 1º, 2º e 4º", url: lei8142 },
        variants: [
          {
            id: "sus-paridade-a",
            stem: "A minuta de um conselho municipal de 20 lugares reserva 8 aos usuários. Também diz que o próprio conselho homologará suas decisões. Quais ajustes atendem à Lei 8.142?",
            choices: [
              "Reservar 10 vagas aos usuários e manter a homologação pelo próprio conselho.",
              "Reservar 10 vagas aos usuários e encaminhar as decisões ao chefe do Executivo municipal.",
              "Manter 8 vagas aos usuários e encaminhar as decisões ao chefe do Executivo municipal.",
              "Manter 8 vagas aos usuários e encaminhar as decisões à Conferência Municipal."
            ],
            correct: 1,
            why: "Metade de 20 são 10 vagas para os usuários. O conselho delibera, e a lei atribui a homologação ao chefe do poder legalmente constituído naquela esfera.",
            feedback: [
              "A conta dos assentos está correta. A homologação cabe ao chefe do poder da esfera municipal.",
              "A proposta corrige a distribuição das vagas e o destino das decisões para homologação.",
              "O encaminhamento está correto. Oito usuários diante de doze representantes dos demais segmentos quebram a paridade.",
              "A conferência propõe diretrizes. Também faltam duas vagas de usuários para a composição paritária."
            ]
          },
          {
            id: "sus-paridade-b",
            stem: "O Conselho Estadual convocou uma Conferência de Saúde extraordinária. Das 36 vagas destinadas aos segmentos, 12 ficaram com usuários. O jurídico revê a convocação e a distribuição das vagas. Qual parecer atende à lei?",
            choices: [
              "Aceitar a convocação pelo conselho e reservar 18 vagas aos usuários.",
              "Exigir convocação pelo Executivo e reservar 18 vagas aos usuários.",
              "Aceitar a convocação pelo conselho e manter 12 vagas aos usuários.",
              "Exigir convocação pelo Executivo e manter 12 vagas aos usuários."
            ],
            correct: 0,
            why: "Em caráter extraordinário, a lei admite a convocação pelo conselho. A regra de paridade também se aplica à conferência, logo os usuários ocupam 18 das 36 vagas.",
            feedback: [
              "O parecer preserva a possibilidade de convocação extraordinária e corrige a representação dos usuários.",
              "O total de 18 está correto. Para uma conferência extraordinária, o conselho também pode convocar.",
              "O conselho pode convocar nesse caso. Doze das 36 vagas representam um terço, e a lei garante metade aos usuários.",
              "A alternativa erra os dois pontos. Há previsão de convocação extraordinária pelo conselho e de paridade dos usuários."
            ]
          }
        ]
      },
      {
        id: "sus-pts",
        topic: "Humanização e Projeto Terapêutico Singular",
        card: {
          front: "O que liga a escuta de uma pessoa às tarefas do seu Projeto Terapêutico Singular?",
          back: "A equipe e a pessoa analisam a situação, negociam metas e dividem responsabilidades. Na reavaliação, comparam o que aconteceu com o combinado e podem ajustar o plano juntas.",
          cue: "Veja qual etapa já aconteceu. Uma tarefa só tem sentido se ajuda a alcançar a meta que a pessoa ajudou a escolher."
        },
        source: { label: "Ministério da Saúde, guia do Projeto Terapêutico Singular, p. 33", url: "https://bvsms.saude.gov.br/bvs/publicacoes/guia_orientacao_projeto_terapeutico_deficiencia.pdf#page=33" },
        variants: [
          {
            id: "sus-pts-a",
            stem: "Marta quer voltar a visitar a irmã. A equipe de reabilitação já ouviu Marta e identificou obstáculos no percurso e no horário de trabalho. Quais dois passos completam a próxima parte do Projeto Terapêutico Singular?",
            choices: [
              "Combinar com Marta o que ela quer alcançar e avaliar de imediato o resultado do plano.",
              "Combinar com Marta as tarefas de cada pessoa e, a partir delas, escolher o objetivo comum.",
              "Negociar com Marta uma mudança alcançável e combinar quem cuidará de cada tarefa.",
              "Retomar com Marta o levantamento das barreiras e passar direto à definição da data de reavaliação."
            ],
            correct: 2,
            why: "A análise da situação já foi feita. Agora a meta ganha sentido com Marta e orienta a divisão das responsabilidades para alcançá-la.",
            feedback: [
              "Negociar a meta é o primeiro passo correto. Antes de avaliar seu resultado, é preciso combinar responsabilidades e executar as ações.",
              "O objetivo que Marta negocia com a equipe orienta a escolha das tarefas. A alternativa inverte essa ordem.",
              "Marta participa da escolha da meta, e os envolvidos assumem tarefas para torná-la possível.",
              "As barreiras já foram identificadas. Ainda faltam a meta negociada e a divisão das tarefas que serão avaliadas depois."
            ]
          },
          {
            id: "sus-pts-b",
            stem: "O objetivo de Rui era voltar à feira com autonomia. Ele compareceu a todas as sessões, mas conta que a travessia da rua segue impedindo o passeio. Na reavaliação do projeto, como a equipe deve interpretar a presença e decidir a seguir?",
            choices: [
              "Considerar a meta atingida pela frequência e propor outra atividade de interesse da equipe.",
              "Manter o percurso e as tarefas por mais um ciclo, usando a frequência como resultado final.",
              "Escolher uma nova meta entre profissionais e comunicá-la a Rui no próximo encontro.",
              "Reconhecer a participação, rever com Rui a barreira e renegociar as tarefas ligadas à meta."
            ],
            correct: 3,
            why: "Comparecer mostra adesão ao processo. A meta era circular com autonomia, e o relato de Rui mostra uma barreira concreta que o plano precisa enfrentar.",
            feedback: [
              "A participação foi boa. O passeio que Rui ajudou a definir continua impedido, então o resultado funcional precisa ser revisto.",
              "Repetir o plano mantém a travessia como obstáculo. Na reavaliação, cabe discutir mudanças com Rui.",
              "Mudar a meta pode ser necessário. A pessoa participa da nova decisão, inclusive para dizer se o objetivo continua importante.",
              "A equipe diferencia presença de resultado e usa a experiência de Rui para ajustar o projeto."
            ]
          }
        ]
      }
    ]
  }
];
