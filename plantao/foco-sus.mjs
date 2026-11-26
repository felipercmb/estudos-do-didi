export const novosSus = [
  {
    "id": "alvo-aps",
    "topic": "Atenção Básica, acesso e coordenação do cuidado",
    "source": {
      "label": "PNAB, Portaria 2.436/2017, arts. 2º e 3º e anexo (texto de origem)",
      "url": "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prt2436_22_09_2017.html"
    },
    "card": {
      "front": "Depois de um encaminhamento, que trabalho ainda cabe à equipe da unidade básica?",
      "back": "A Atenção Básica é a entrada preferencial. Ela resolve muitas necessidades, combina o cuidado com a pessoa e acompanha o que os outros serviços da rede fizeram.",
      "cue": "O endereço da primeira consulta é uma pista. O destino das informações e a participação da pessoa revelam como o cuidado continua."
    },
    "variants": [
      {
        "id": "alvo-aps-a",
        "stem": "Um guia municipal apresenta a unidade básica como única entrada do SUS e exige passagem por ela até nos atendimentos de urgência. Qual ajuste representa a PNAB?",
        "choices": [
          "Apresentar a unidade básica apenas como local de retorno após a alta.",
          "Apresentá-la como porta preferencial, preservando as outras entradas da rede.",
          "Atribuir à unidade básica a autorização prévia de todos os atendimentos da rede.",
          "Reservar o primeiro contato aos serviços especializados de cada região."
        ],
        "correct": 1,
        "why": "A unidade básica é o primeiro contato preferencial e coordena o cuidado. O termo preferencial preserva a existência de outras portas, como a urgência.",
        "feedback": [
          "O retorno integra o acompanhamento, mas a unidade também presta o primeiro cuidado.",
          "A correção preserva a função da unidade e o acesso pelas demais portas.",
          "Exigir autorização transforma a unidade em passagem obrigatória em qualquer situação.",
          "A disponibilidade de especialistas na região não altera o papel de entrada preferencial da Atenção Básica."
        ]
      },
      {
        "id": "alvo-aps-b",
        "stem": "A unidade encaminhou uma pessoa ao ambulatório. Depois, reuniu o parecer recebido, a lista de medicamentos e as prioridades da pessoa num só plano de seguimento. Qual diretriz explica a ligação entre esses atendimentos?",
        "choices": [
          "Territorialização, pela divisão dos bairros entre equipes.",
          "Participação da comunidade, pela representação coletiva dos moradores.",
          "Longitudinalidade, pela permanência do vínculo com o passar do tempo.",
          "Coordenação do cuidado, pela integração das informações e decisões."
        ],
        "correct": 3,
        "why": "O detalhe decisivo é que a equipe usou informações de dois pontos da rede para dar continuidade a um plano coerente.",
        "feedback": [
          "Territorializar ajuda a conhecer a população e o lugar onde ela vive. O problema foi ligar dois atendimentos.",
          "Ouvir a pessoa sobre seu plano é importante. O comando pergunta o que integra o trabalho dos serviços.",
          "O vínculo pode ser longitudinal, mas a ação destacada é juntar informações de equipes diferentes.",
          "O parecer deixou de ficar isolado no ambulatório e passou a orientar o seguimento na unidade."
        ]
      },
      {
        "id": "alvo-aps-c",
        "stem": "A unidade consegue atender uma necessidade ali mesmo. Há duas opções adequadas, mas uma entra em conflito com a rotina de trabalho da pessoa. Qual conduta combina resolutividade e cuidado centrado na pessoa?",
        "choices": [
          "Negociar a opção viável e iniciar na unidade o cuidado que ela consegue oferecer.",
          "Oferecer o esquema habitual e encaminhar a dúvida sobre o trabalho para outro serviço.",
          "Definir a opção pela maior oferta de horários e comunicar o plano já escolhido.",
          "Encaminhar as duas opções ao especialista para que ele decida pela unidade."
        ],
        "correct": 0,
        "why": "A equipe usa sua capacidade de resolver o problema e inclui a pessoa na escolha de um plano possível na vida real.",
        "feedback": [
          "As duas diretrizes aparecem na decisão compartilhada e na resposta oferecida pela própria unidade.",
          "O esquema habitual ignora a barreira já identificada e desloca uma decisão que a própria equipe pode tomar.",
          "A agenda é um recurso, mas o caso pede incluir as necessidades e preferências da pessoa.",
          "O encaminhamento transfere uma decisão que a unidade tem condições de conduzir."
        ]
      }
    ]
  },
  {
    "id": "alvo-ras",
    "topic": "Elementos da rede e integralidade da assistência",
    "source": {
      "label": "Portaria de Consolidação 3/2017, Anexo I, seções 2 e 6",
      "url": "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prc0003_03_10_2017_comp.html#ANEXOI"
    },
    "card": {
      "front": "O que permite saber se vários serviços funcionam juntos como rede?",
      "back": "A rede tem uma população e região definidas, uma estrutura que liga os serviços e um modelo de atenção que orienta as respostas. A integralidade se constrói pelo conjunto dos pontos que participam do cuidado.",
      "cue": "Procure para quem a rede trabalha, que recursos articulam o percurso e qual lógica guia as decisões."
    },
    "variants": [
      {
        "id": "alvo-ras-a",
        "stem": "O desenho de uma rede identifica sua região, os moradores, as unidades, o transporte e os sistemas de informação. Ainda falta definir a lógica de cuidado adequada a essa população. Qual elemento está faltando?",
        "choices": [
          "O território de referência.",
          "A estrutura operacional.",
          "O modelo de atenção à saúde.",
          "O cadastro dos prestadores."
        ],
        "correct": 2,
        "why": "A população está delimitada e há estrutura para conectar os pontos. O modelo de atenção define a lógica pela qual essa rede responde às necessidades das pessoas.",
        "feedback": [
          "O desenho já identifica para qual população e território os serviços funcionam.",
          "Unidades, transporte e informação fazem parte da estrutura que já está descrita.",
          "É o elemento que dá direção ao cuidado oferecido pela estrutura da rede.",
          "Identificar prestadores detalha a estrutura, mas ainda deixaria em aberto a forma de cuidar."
        ]
      },
      {
        "id": "alvo-ras-b",
        "stem": "Após atendimento especializado, uma pessoa retorna à unidade básica sem que a equipe saiba o que mudou no seu acompanhamento. Qual medida enfrenta diretamente essa quebra de integralidade?",
        "choices": [
          "Aumentar o número de consultas no ambulatório, mantendo os registros separados.",
          "Combinar o retorno das informações e definir quem acompanhará cada necessidade.",
          "Manter o seguimento exclusivamente no local do atendimento mais recente.",
          "Solicitar uma nova avaliação inicial a cada mudança de estabelecimento."
        ],
        "correct": 1,
        "why": "A continuidade exige conexão entre os pontos. Informações de retorno e responsabilidades combinadas permitem que o cuidado prossiga onde for necessário.",
        "feedback": [
          "Aumentar vagas pode melhorar acesso. A falha descrita é a perda de informação na passagem entre serviços.",
          "A medida reata o percurso da pessoa e torna clara a responsabilidade de cada equipe.",
          "O serviço mais recente pode cuidar de uma parte do problema. Outras necessidades continuam ligadas à rede.",
          "Recomeçar a história a cada passagem repete trabalho e perde o que já foi decidido."
        ]
      },
      {
        "id": "alvo-ras-c",
        "stem": "Um município acompanha a pessoa perto de casa. Um exame mais complexo é feito na cidade de referência e o resultado volta à equipe de origem. Um auditor diz que o atendimento só seria integral se tudo ocorresse na primeira unidade. Qual parecer cabe?",
        "choices": [
          "O auditor tem razão, pois encaminhar transfere toda a responsabilidade para outra cidade.",
          "A integralidade cabe ao local do exame, porque ele concentra os recursos de maior complexidade.",
          "A divisão é suficiente para garantir integralidade, mesmo se o resultado ficar no serviço de referência.",
          "A regionalização liga níveis de complexidade e permite continuidade entre os serviços."
        ],
        "correct": 3,
        "why": "A rede reúne recursos distribuídos no território e organizados por níveis de complexidade. O exame em outro município e o retorno da informação ajudam a dar continuidade ao cuidado.",
        "feedback": [
          "O encaminhamento para outra cidade pode integrar o cuidado quando os pontos articulam suas responsabilidades.",
          "A maior complexidade técnica não concentra toda a responsabilidade pela pessoa.",
          "A simples divisão de tarefas pode fragmentar a assistência. O retorno da informação faz diferença.",
          "O parecer reconhece a função de cada ponto e a importância da ligação entre eles."
        ]
      }
    ]
  },
  {
    "id": "alvo-pnh",
    "topic": "Humanização e relação entre atenção e gestão",
    "source": {
      "label": "Ministério da Saúde, Política Nacional de Humanização, princípios, p. 6",
      "url": "https://bvsms.saude.gov.br/bvs/folder/politica_nacional_humanizacao_pnh_1ed.pdf#page=6"
    },
    "card": {
      "front": "Como uma decisão sobre a organização do trabalho pode mudar a experiência de quem recebe atendimento?",
      "back": "A Política Nacional de Humanização considera inseparáveis o modo de cuidar e o modo de gerir o trabalho. Usuários, trabalhadores e gestores podem participar das mudanças e avaliar seus efeitos na atenção.",
      "cue": "Ligue uma regra concreta de trabalho ao que ela permite ou dificulta no cuidado."
    },
    "variants": [
      {
        "id": "alvo-pnh-a",
        "stem": "A equipe atende com cordialidade, mas a agenda reserva o mesmo tempo para todos e interrompe escutas mais longas. Qual princípio da Política Nacional de Humanização ajuda a explicar esse problema?",
        "choices": [
          "Indissociabilidade entre a atenção e a gestão do trabalho.",
          "Transversalidade da comunicação entre profissões e grupos.",
          "Autonomia dos sujeitos nas decisões sobre seu cuidado.",
          "Longitudinalidade do vínculo entre a pessoa e sua equipe."
        ],
        "correct": 0,
        "why": "O tempo fixado pela gestão interfere na possibilidade de escutar e cuidar. A PNH chama essa ligação de indissociabilidade entre atenção e gestão.",
        "feedback": [
          "O modo de organizar a agenda interfere diretamente na possibilidade de escutar quem chega.",
          "A transversalidade amplia a comunicação entre grupos. O problema apresentado é o impacto da agenda sobre o atendimento.",
          "A autonomia envolve participar das decisões. A pergunta destaca como uma regra de trabalho afeta a escuta.",
          "A longitudinalidade se refere ao acompanhamento ao longo do tempo. A cena descreve o que acontece dentro de uma consulta."
        ]
      },
      {
        "id": "alvo-pnh-b",
        "stem": "Na troca de plantão, informações importantes se perdem e as pessoas precisam recomeçar seu relato. Qual proposta aplica a humanização tanto à gestão quanto à atenção?",
        "choices": [
          "Oferecer uma oficina de escuta e conservar o atual formato da troca de plantão.",
          "Colocar uma caixa de sugestões e manter o processo de passagem entre as equipes.",
          "Redesenhar a passagem com equipes e usuários e avaliar o que muda no cuidado.",
          "Padronizar o relato que o usuário fará de novo toda vez que mudar a equipe."
        ],
        "correct": 2,
        "why": "A proposta muda o modo de organizar o plantão a partir de uma dificuldade vivida no cuidado e acompanha o efeito da mudança.",
        "feedback": [
          "A formação pode melhorar a escuta, mas a perda de informação entre os plantões continuaria presente.",
          "Receber sugestões inicia uma conversa. Falta incorporá-las à mudança do processo que causou o problema.",
          "A reorganização tem participação dos envolvidos e um efeito concreto a observar no atendimento.",
          "Padronizar a repetição transfere a falha de comunicação das equipes para o usuário."
        ]
      },
      {
        "id": "alvo-pnh-c",
        "stem": "Uma gestão reorganizou as escalas com participação dos trabalhadores. O relatório conclui que o atendimento ficou mais humano porque todos assinaram a ata. Que informação permitiria avaliar a segunda parte dessa conclusão?",
        "choices": [
          "Se a equipe declarou na ata que a nova escala atende às necessidades dos usuários.",
          "Se cresceu a participação de profissionais de diferentes turnos nas reuniões.",
          "Se as chefias cumpriram os horários e ofereceram as consultas previstas.",
          "Se usuários e equipe perceberam melhora na escuta e na continuidade do cuidado."
        ],
        "correct": 3,
        "why": "A ata documenta a participação na decisão. Para verificar como a decisão repercutiu no cuidado, é preciso observar a experiência e o acompanhamento depois da mudança.",
        "feedback": [
          "A declaração expressa uma expectativa da equipe. Para avaliar o resultado, é preciso observar o que ocorreu depois.",
          "Comparecer à reunião informa quem participou da decisão. A pergunta pede evidência sobre a experiência de cuidado.",
          "Cumprir a agenda mostra que a mudança foi executada. Falta conhecer como foi o atendimento.",
          "Essa informação liga a mudança na organização do trabalho aos efeitos percebidos no atendimento."
        ]
      }
    ]
  },
  {
    "id": "alvo-pnps",
    "topic": "Valores e determinantes na promoção da saúde",
    "source": {
      "label": "PNPS, Anexo I da Portaria de Consolidação 2/2017, arts. 3º a 6º",
      "url": "https://bvsms.saude.gov.br/bvs/publicacoes/politica_nacional_promocao_saude.pdf"
    },
    "card": {
      "front": "Por que duas comunidades podem precisar de ações diferentes de promoção da saúde?",
      "back": "Renda, transporte e ambiente influenciam as oportunidades de saúde. A PNPS reconhece valores como a inclusão social e orienta as ações por princípios como a participação das pessoas nas decisões.",
      "cue": "Veja se a pergunta pede um valor da política, um princípio ou uma ação sobre condições de vida."
    },
    "variants": [
      {
        "id": "alvo-pnps-a",
        "stem": "Moradores de origens diferentes querem participar de uma atividade. A equipe ajusta idioma, horário e materiais para acolher seus modos de vida. Qual valor expresso da PNPS aparece mais diretamente?",
        "choices": [
          "Autonomia na escolha do cuidado.",
          "Respeito às diversidades.",
          "Regionalização dos serviços.",
          "Descentralização sanitária."
        ],
        "correct": 1,
        "why": "A equipe reconheceu diferenças culturais e ajustou a atividade para permitir a participação. O respeito às diversidades integra os valores da PNPS.",
        "feedback": [
          "Autonomia é um princípio da PNPS, mas o enunciado destaca o reconhecimento das diferenças culturais.",
          "As mudanças respondem às diferentes formas de viver e se comunicar.",
          "Regionalização organiza serviços no território. O foco aqui é o valor que orientou o acolhimento.",
          "Distribuir atribuições entre governos é outra questão. A cena trata das diferenças entre os participantes."
        ]
      },
      {
        "id": "alvo-pnps-b",
        "stem": "As pessoas dizem saber que caminhar faz bem. Ainda assim, evitam o parque por falta de travessia segura e de iluminação. Qual ação de promoção da saúde alcança os determinantes identificados?",
        "choices": [
          "Combinar melhorias de acesso ao parque com os responsáveis pelo entorno e acompanhar seu uso.",
          "Repetir a orientação sobre benefícios da caminhada e medir quantos folhetos foram distribuídos.",
          "Ampliar o número de consultas individuais voltadas ao registro da atividade física.",
          "Investigar apenas a motivação de quem deixou de ir ao parque."
        ],
        "correct": 0,
        "why": "O problema descrito está nas condições do lugar. Mudar o acesso e acompanhar o uso atua sobre barreiras sociais e ambientais que limitam a escolha.",
        "feedback": [
          "A ação liga uma barreira concreta da vida diária a uma mudança possível no território.",
          "A informação já é conhecida. Distribuir mais material deixa a travessia e a iluminação como estão.",
          "Consultas podem oferecer cuidado individual. Os obstáculos do trajeto continuam atingindo o conjunto dos moradores.",
          "A motivação individual explica apenas parte do comportamento quando o ambiente dificulta a atividade."
        ]
      },
      {
        "id": "alvo-pnps-c",
        "stem": "Dois grupos se apoiam diante de uma dificuldade comum. Em outro projeto, a gestão destina mais apoio aos bairros que enfrentam maiores barreiras de acesso. Qual leitura combina o exemplo com a categoria usada pela PNPS?",
        "choices": [
          "O apoio mútuo é valor de justiça social, e o apoio diferenciado é princípio de autonomia.",
          "O apoio mútuo é princípio de solidariedade, e o apoio diferenciado é valor de equidade.",
          "O apoio mútuo é valor de solidariedade, e o apoio diferenciado é princípio de equidade.",
          "O apoio mútuo é princípio de participação, e o apoio diferenciado é valor de solidariedade."
        ],
        "correct": 2,
        "why": "A solidariedade, classificada como valor, aparece na ajuda recíproca. Direcionar apoio segundo barreiras desiguais expressa a equidade, um princípio da política.",
        "feedback": [
          "A justiça social também é um valor da PNPS. A primeira cena destaca ajuda recíproca, e a segunda trata de acesso desigual, não da autonomia de decisão.",
          "As duas ideias combinam com os exemplos, mas as categorias estão trocadas. A PNPS registra solidariedade como valor e equidade como princípio.",
          "A opção identifica a ideia de cada cena e sua categoria nos arts. 3º e 4º da PNPS.",
          "O primeiro exemplo destaca apoio mútuo. No segundo, os recursos variam segundo barreiras de acesso, o que caracteriza equidade."
        ]
      }
    ]
  },
  {
    "id": "alvo-intersetor",
    "topic": "Parcerias e responsabilidades comuns na PNPS",
    "source": {
      "label": "PNPS, Anexo I da Portaria de Consolidação 2/2017, arts. 10 a 12",
      "url": "https://bvsms.saude.gov.br/bvs/publicacoes/politica_nacional_promocao_saude.pdf"
    },
    "card": {
      "front": "Como reconhecer os dois tipos de parceria que uma secretaria pode promover?",
      "back": "Trabalhar entre áreas da própria saúde é articulação intrassetorial. Trabalhar com educação, transporte ou outro setor é articulação intersetorial. Criar essas parcerias é competência comum às esferas do SUS.",
      "cue": "Observe a que setor pertence cada participante. Duas unidades em endereços diferentes podem fazer parte do mesmo setor."
    },
    "variants": [
      {
        "id": "alvo-intersetor-a",
        "stem": "A unidade básica e a vigilância municipal planejam juntas uma atividade. Depois incluem a Secretaria de Educação para trabalhar com as escolas. Como classificar as duas articulações, nessa ordem?",
        "choices": [
          "As duas são intersetoriais, pois envolveram equipes diferentes.",
          "Primeiro intersetorial e depois intrassetorial.",
          "Primeiro intrassetorial e depois intersetorial.",
          "As duas são intrassetoriais, pois ocorrem no mesmo município."
        ],
        "correct": 2,
        "why": "A primeira parceria ocorre entre áreas da saúde. A entrada da educação acrescenta outro setor, embora as duas secretarias pertençam ao mesmo município.",
        "feedback": [
          "Equipes diferentes podem continuar no mesmo setor, como ocorre na primeira parceria.",
          "A ordem está invertida. Educação só entra na segunda etapa.",
          "A classificação segue o setor de cada participante em cada etapa.",
          "O município é o mesmo. As áreas de saúde e educação constituem setores distintos."
        ]
      },
      {
        "id": "alvo-intersetor-b",
        "stem": "Uma secretaria municipal adiou a divulgação da PNPS e a criação de parcerias locais. Alegou que essas tarefas cabem exclusivamente à União. Como corrigir a ata?",
        "choices": [
          "Registrar que divulgar a política e formar parcerias também competem ao município.",
          "Registrar que apenas o estado pode autorizar a divulgação em cada município.",
          "Manter a divulgação como função federal e permitir ao município apenas executar campanhas.",
          "Transferir as duas tarefas ao conselho municipal como responsabilidade exclusiva."
        ],
        "correct": 0,
        "why": "O art. 11 atribui a divulgação e as parcerias às diferentes esferas do SUS. A gestão municipal pode exercer essas responsabilidades no território.",
        "feedback": [
          "As duas tarefas integram as responsabilidades comuns, inclusive da esfera municipal.",
          "A competência comum permite ao próprio município participar da divulgação.",
          "O município também pode divulgar valores e princípios e constituir parcerias.",
          "A participação do conselho é importante, mas a norma também atribui essas responsabilidades aos gestores."
        ]
      },
      {
        "id": "alvo-intersetor-c",
        "stem": "Um manual junta duas tarefas numa lista de deveres comuns a todas as esferas. A primeira é fortalecer a participação e o controle social. A segunda é pactuar na Comissão Intergestores Tripartite os temas prioritários e o financiamento da PNPS. Qual revisão está correta?",
        "choices": [
          "Manter as duas na lista comum, pois ambas envolvem mais de um governo.",
          "Manter a primeira como comum e identificar a atribuição do Ministério da Saúde na segunda.",
          "Classificar a primeira como exclusiva do município e a segunda como exclusiva do conselho nacional.",
          "Atribuir a primeira ao Ministério da Saúde e a segunda a cada município separadamente."
        ],
        "correct": 1,
        "why": "A participação e o controle social estão no art. 11, sobre deveres comuns. O art. 12 atribui ao Ministério a tarefa de pactuar esses temas na tripartite, com os demais gestores.",
        "feedback": [
          "A participação de várias esferas na comissão não torna idêntica a lista de atribuições de cada uma.",
          "O texto separa uma responsabilidade comum do papel ministerial na pactuação nacional.",
          "O controle social se fortalece em todas as esferas. A pactuação citada se dá na comissão intergestores.",
          "A primeira tarefa alcança todas as esferas, e a pactuação tripartite exige a instância nacional."
        ]
      }
    ]
  },
  {
    "id": "alvo-quarentena",
    "topic": "Quarentena e isolamento",
    "source": {
      "label": "Regulamento Sanitário Internacional (2005), art. 1º, promulgado pelo Decreto 10.212/2020",
      "url": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/d10212.htm"
    },
    "card": {
      "front": "Qual informação sobre a pessoa ajuda a dar nome a uma medida de separação?",
      "back": "No Regulamento Sanitário Internacional, a quarentena restringe atividades ou separa pessoas sob suspeita de exposição. O isolamento separa pessoas doentes ou com contaminação identificada.",
      "cue": "Leia o motivo da medida e a situação conhecida da pessoa. O local e a duração, isoladamente, não resolvem a classificação."
    },
    "variants": [
      {
        "id": "alvo-quarentena-a",
        "stem": "Em um exercício de saúde pública, uma pessoa está bem, mas há suspeita de exposição. O caso descreve uma restrição temporária de suas atividades por esse motivo. Qual conceito do regulamento corresponde à descrição?",
        "choices": [
          "Isolamento.",
          "Busca ativa.",
          "Notificação.",
          "Quarentena."
        ],
        "correct": 3,
        "why": "A descrição reúne suspeita de exposição e restrição de atividades. Essa combinação caracteriza quarentena no exemplo.",
        "feedback": [
          "O isolamento se refere à separação de quem está doente ou tem contaminação identificada.",
          "Busca ativa é uma forma de identificar ocorrências adicionais. A cena descreve uma restrição.",
          "Notificar é comunicar uma ocorrência à autoridade de saúde. O que se pede é o nome da medida descrita.",
          "A suspeita de exposição e a restrição de atividades são as pistas do caso."
        ]
      },
      {
        "id": "alvo-quarentena-b",
        "stem": "Um exercício descreve duas pessoas com possível exposição e sem doença identificada. A primeira apenas informa como está e mantém suas atividades. A segunda tem as atividades temporariamente restritas por causa da exposição. Em qual relato aparece quarentena?",
        "choices": [
          "No primeiro, pois prestar informações já caracteriza quarentena.",
          "No segundo, pois além da suspeita há uma restrição das atividades.",
          "Nos dois, porque a suspeita de exposição basta para classificar a medida.",
          "Em nenhum deles, pois a classificação exige doença já identificada."
        ],
        "correct": 1,
        "why": "Estar sob acompanhamento e ter as atividades restringidas são situações diferentes. A restrição diante da suspeita está presente no segundo relato.",
        "feedback": [
          "Informar o estado de saúde descreve acompanhamento. O primeiro relato mantém as atividades habituais.",
          "O segundo relato inclui a restrição que faltava no primeiro.",
          "A exposição é uma pista sobre a pessoa. Para nomear a medida, também é preciso saber o que ocorreu com suas atividades.",
          "A quarentena pode se referir justamente a pessoas sob suspeita de exposição."
        ]
      },
      {
        "id": "alvo-quarentena-c",
        "stem": "Duas fichas dizem apenas que houve separação pelo mesmo período. Um revisor chamou ambas de isolamento. Qual dado falta para distinguir isolamento de quarentena com base no regulamento?",
        "choices": [
          "Se a medida foi recomendada pela autoridade ou adotada por iniciativa da pessoa.",
          "Se a pessoa ficou separada em casa ou num estabelecimento de saúde.",
          "Se havia doença ou contaminação identificada, ou só suspeita de exposição.",
          "Se houve acompanhamento por telefone ou presencial durante o período."
        ],
        "correct": 2,
        "why": "A duração igual não define o nome da medida. É a condição das pessoas separadas que permite distinguir as duas situações.",
        "feedback": [
          "A origem da recomendação não esclarece a condição da pessoa que motivou a medida.",
          "O lugar pode variar. Ele não informa se havia doença, contaminação identificada ou apenas suspeita de exposição.",
          "A distinção depende da condição que motivou a separação.",
          "O meio de acompanhamento informa como houve contato. A classificação exige saber por que houve separação."
        ]
      }
    ]
  },
  {
    "id": "alvo-busca",
    "topic": "Busca ativa e alcance das medidas de proteção",
    "source": {
      "label": "Ministério da Saúde, Guia de Vigilância Epidemiológica, 7ª ed., investigação de casos, etapa 3",
      "url": "https://bvsms.saude.gov.br/bvs/publicacoes/guia_vigilancia_epidemiologica_7ed.pdf"
    },
    "card": {
      "front": "Se chegam poucas notificações, que questão ainda pode estar em aberto?",
      "back": "Algumas ocorrências podem ainda não ter sido comunicadas. A busca ativa procura identificar casos adicionais para dimensionar melhor a situação e orientar o alcance das medidas de proteção.",
      "cue": "Mais registros podem refletir melhor identificação. Observe se a pergunta fala de casos ocorridos ou de casos que passaram a ser conhecidos."
    },
    "variants": [
      {
        "id": "alvo-busca-a",
        "stem": "O serviço recebe as fichas enviadas pelas unidades. Uma associação relata que alguns moradores atendidos ainda estão fora da contagem. Para que serviria uma busca ativa nesse cenário?",
        "choices": [
          "Acrescentar ao balanço ocorrências ainda desconhecidas.",
          "Completar os campos que ficaram vazios nas fichas recebidas.",
          "Identificar duplicidades entre as notificações disponíveis.",
          "Comparar a distribuição por bairro dos registros já recebidos."
        ],
        "correct": 0,
        "why": "A busca ativa amplia o que se conhece para além das notificações recebidas. Com uma visão mais completa, a equipe pode ajustar a proteção.",
        "feedback": [
          "A finalidade é alcançar as pessoas que ainda não apareciam no balanço.",
          "Preencher campos melhora os dados de casos já conhecidos. O problema do enunciado está nas pessoas ausentes da contagem.",
          "Retirar duplicidades corrige repetições entre os casos já conhecidos. A equipe está procurando pessoas adicionais.",
          "A distribuição dos registros conhecidos pode ser analisada, mas ela não revela por si só quem ficou fora da contagem."
        ]
      },
      {
        "id": "alvo-busca-b",
        "stem": "O boletim passou a mostrar mais casos depois que a equipe incluiu ocorrências que ainda não tinham sido comunicadas. Qual conclusão esses dados, sozinhos, sustentam?",
        "choices": [
          "O risco de adoecer aumentou na mesma proporção que os registros.",
          "As medidas existentes perderam eficácia na data de publicação do boletim.",
          "A contagem cresceu e passou a incluir casos antes desconhecidos.",
          "Todos os casos acrescentados começaram no período em que apareceram no boletim."
        ],
        "correct": 2,
        "why": "A mudança no registro explica pelo menos parte do aumento observado. Ela não permite, por si só, datar o início dos casos nem concluir que o risco cresceu na mesma proporção.",
        "feedback": [
          "Registros podem aumentar porque mais ocorrências anteriores passaram a ser conhecidas.",
          "O boletim informa novos registros. O efeito das medidas precisa de avaliação própria.",
          "A conclusão reconhece o que mudou na contagem e preserva a diferença entre registro e ocorrência.",
          "O momento de inclusão no boletim pode ser posterior ao início de uma ocorrência."
        ]
      },
      {
        "id": "alvo-busca-c",
        "stem": "Havia 12 pessoas no balanço. A busca ativa identificou seis pessoas atendidas, das quais duas já estavam entre as 12. Todas atendem à definição do exercício. Qual balanço evita duplicidade e orienta a revisão das medidas de proteção?",
        "choices": [
          "18 pessoas, pois cada identificação da busca deve ser somada ao total anterior.",
          "14 pessoas, pois só as duas já conhecidas confirmam a necessidade de revisão.",
          "12 pessoas, pois os casos encontrados fora das notificações iniciais ficam em outro balanço.",
          "16 pessoas, pois quatro são adicionais e podem ampliar a população a alcançar."
        ],
        "correct": 3,
        "why": "Das seis pessoas, duas já tinham sido contadas. Entram quatro novas, elevando o balanço a 16 e mostrando a necessidade de considerar quem a proteção inicial podia ter deixado de fora.",
        "feedback": [
          "Somar as seis repetiria as duas que já constavam do balanço.",
          "As duas em comum já integram o total de 12. Quem muda a contagem são as outras quatro.",
          "Os quatro casos adicionais também atendem à definição usada e devem integrar o balanço.",
          "A resposta elimina a duplicidade e considera as pessoas adicionais no alcance da proteção."
        ]
      }
    ]
  },
  {
    "id": "alvo-agravo",
    "topic": "Agravo, doença e evento de saúde pública",
    "source": {
      "label": "Portaria de Consolidação 4/2017, Anexo V, art. 2º, I, III e V",
      "url": "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2017/prc0004_03_10_2017_comp.html#ANEXOVCAPISECI"
    },
    "card": {
      "front": "O relato descreve um dano individual, um estado clínico ou uma ameaça coletiva?",
      "back": "Um agravo pode ser uma lesão decorrente de um acidente. Doença é uma enfermidade ou estado clínico com potencial de dano significativo. Um evento de saúde pública é uma situação que pode ameaçar a saúde da população.",
      "cue": "Observe o objeto da pergunta. Um mesmo episódio pode produzir um agravo em alguém e exigir avaliação como ameaça coletiva."
    },
    "variants": [
      {
        "id": "alvo-agravo-a",
        "stem": "Uma ficha descreve a lesão física de uma pessoa após uma queda de altura. A pergunta pede o termo do Anexo V para o dano provocado pelo acidente. Qual é?",
        "choices": [
          "Notificação compulsória.",
          "Agravo.",
          "Evento de saúde pública.",
          "Doença."
        ],
        "correct": 1,
        "why": "A lesão é um dano à integridade da pessoa causado por circunstância nociva. Esse é um exemplo de agravo na definição da portaria.",
        "feedback": [
          "Notificação é o ato de comunicar. A pergunta pede o nome do dano comunicado.",
          "O acidente provocou dano à integridade física, o que caracteriza agravo.",
          "Para classificar uma situação como evento de saúde pública, considera-se a ameaça à saúde da população. O enunciado pede o dano individual.",
          "Doença designa enfermidade ou estado clínico. A pergunta destaca a lesão provocada por um acidente, exemplo previsto na definição de agravo."
        ]
      },
      {
        "id": "alvo-agravo-b",
        "stem": "O primeiro relato descreve uma enfermidade não infecciosa com potencial de dano significativo. O segundo descreve uma lesão provocada por um acidente. Quais termos do Anexo V correspondem aos dois relatos, nessa ordem?",
        "choices": [
          "Agravo e doença.",
          "Doença e evento de saúde pública.",
          "Evento de saúde pública e doença.",
          "Doença e agravo."
        ],
        "correct": 3,
        "why": "A definição de doença independe da origem da enfermidade. No segundo relato, a portaria dá o acidente como exemplo de circunstância que pode causar um agravo.",
        "feedback": [
          "A primeira descrição corresponde à definição de enfermidade. A segunda destaca a lesão causada por acidente.",
          "A primeira classificação cabe. O segundo enunciado descreve a lesão individual, sem caracterizar ameaça coletiva.",
          "O primeiro relato apresenta um estado clínico, e o segundo um dano ligado a um acidente.",
          "As classificações acompanham o estado clínico do primeiro relato e a lesão por acidente do segundo."
        ]
      },
      {
        "id": "alvo-agravo-c",
        "stem": "Uma enchente provocou lesões em moradores. Além de registrar essas lesões, a equipe avalia se a dimensão do desastre representa ameaça à saúde da população. Quais conceitos correspondem a essas duas análises?",
        "choices": [
          "A lesão é agravo, e o desastre pode ser um evento de saúde pública.",
          "Cada lesão já é um evento de saúde pública, qualquer que seja o impacto coletivo.",
          "A lesão é agravo, e só uma doença transmissível tornaria o desastre um evento de saúde pública.",
          "O desastre pode ameaçar a saúde coletiva, o que transforma cada lesão em doença."
        ],
        "correct": 0,
        "why": "A lesão de cada pessoa é um agravo. A dimensão e a gravidade do desastre podem tornar a situação uma ameaça de saúde pública, analisada em outro nível.",
        "feedback": [
          "A resposta distingue o dano individual da possível ameaça coletiva.",
          "O efeito sobre uma pessoa não caracteriza automaticamente uma ameaça à saúde da população.",
          "A primeira classificação cabe. A portaria inclui desastres entre as situações que podem constituir um evento de saúde pública.",
          "O possível impacto coletivo não altera a natureza da lesão causada pelo acidente."
        ]
      }
    ]
  }
];
