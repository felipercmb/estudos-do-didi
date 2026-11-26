const planalto = "https://www.planalto.gov.br/ccivil_03/";
const saude = "https://bvsms.saude.gov.br/bvs/saudelegis/";
const verbena = "https://sistemas.institutoverbena.ufg.br/";

export const fontes = {
  edital: ["Edital consolidado do HC-UFG, Anexo IV", verbena + "2027/coremu-ufg/sistema/arquivos/editais/EDITAL_DE_ABERTURA_COREMU_UFG_UFJ_2027_CONSOLIDADO_PELO_EDITAL_COMPLEMENTAR_01_26.pdf#page=34"],
  processo: ["Processo seletivo COREMU UFG e UFJ", verbena + "2027/coremu-ufg/"],
  cf: ["Constituição Federal", planalto + "constituicao/constituicaocompilado.htm#art196"],
  ec140: ["Emenda Constitucional nº 140/2026", planalto + "constituicao/emendas/emc/emc140.htm"],
  historia: ["Histórico do Conselho Nacional de Saúde", "https://www.gov.br/conselho-nacional-de-saude/pt-br/acesso-a-informacao/sobre-o-conselho/historico"],
  lei8080: ["Lei nº 8.080/1990", planalto + "leis/l8080.htm"],
  lei8142: ["Lei nº 8.142/1990", planalto + "leis/l8142.htm"],
  conselho: ["Resolução CNS nº 453/2012", saude + "cns/2012/res0453_10_05_2012.html"],
  decreto: ["Decreto nº 7.508/2011", planalto + "_ato2011-2014/2011/decreto/d7508.htm"],
  ras: ["Portaria de Consolidação nº 3/2017", saude + "gm/2017/prc0003_03_10_2017.html"],
  pnab: ["PNAB, Portaria nº 2.436/2017", saude + "gm/2017/prt2436_22_09_2017.html"],
  lc141: ["Lei Complementar nº 141/2012", planalto + "leis/lcp/lcp141.htm"],
  planejamento: ["Planejamento do SUS · Portaria de Consolidação nº 1/2017, redação de 2026", saude + "gm/2026/prt12022_24_07_2026.html"],
  pnvs: ["PNVS, Resolução CNS nº 588/2018", saude + "cns/2018/res0588_13_08_2018.html"],
  trabalhador: ["PNSTT, Portaria nº 1.823/2012", saude + "gm/2012/prt1823_23_08_2012.html"],
  notificacao2024: ["Portaria GM/MS nº 5.201/2024", saude + "gm/2024/prt5201_19_08_2024.html"],
  notificacao: ["Notificação compulsória no Ministério da Saúde", "https://www.gov.br/saude/pt-br/composicao/svsa/notificacao-compulsoria/notificacao-compulsoria/"],
  indicadores: ["Caderno teórico de epidemiologia do Ministério da Saúde", "https://bvsms.saude.gov.br/bvs/publicacoes/vigiepi_curso_epidemiologia_caderno_teorico.pdf"],
  pnh: ["Política Nacional de Humanização", "https://bvsms.saude.gov.br/bvs/folder/politica_nacional_humanizacao_pnh_1ed.pdf"],
  pts: ["Guia do Projeto Terapêutico Singular", "https://bvsms.saude.gov.br/bvs/publicacoes/guia_orientacao_projeto_terapeutico_deficiencia.pdf"],
  pnps: ["PNPS, Portaria nº 2.446/2014", "https://bvsms.saude.gov.br/bvs/2014/prt2446_11_11_2014.html"],
  regulacao2008: ["Portaria nº 1.559/2008", saude + "gm/2008/prt1559_01_08_2008.html"],
  regulacao: ["Portaria GM/MS nº 9.262/2025", saude + "gm/2025/prt9262_31_12_2025.html"],
  pnaf: ["PNAF, Resolução CNS nº 338/2004", saude + "cns/2004/res0338_06_05_2004.html"],
  rename: ["RENAME no Ministério da Saúde", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/f/farmacia-basica/rename"],
};

export const gruposDeProva = {
  aps: "Atenção Primária e redes",
  sus: "SUS e controle social",
  vig: "Vigilância e epidemiologia",
  hum: "Humanização e promoção",
  af: "Assistência farmacêutica",
};

export const cadernos = {
  2023: {
    prova: verbena + "2022/ufg-coremu/sistema/provas_gabaritos/provas/Farmacia.pdf",
    gabarito: verbena + "2022/ufg-coremu/sistema/provas_gabaritos/gabarito_final/FARMACIA.pdf",
  },
  2024: {
    prova: verbena + "2024/coremu/sistema/provas_gabaritos/provas/Caderno%20de%20Prova_Farmacia_COREMU.pdf",
    gabarito: verbena + "2024/coremu/sistema/provas_gabaritos/gabarito_final/Farmacia.pdf",
  },
  2025: {
    prova: verbena + "2025/coremu-ufg/sistema/provas_gabaritos/prova/Farmacia.pdf",
    gabarito: verbena + "2025/coremu-ufg/sistema/provas_gabaritos/gabarito_final/farmacia%20final.pdf",
  },
};

export const licoes = [
  {
    id: "constituicao", title: "O direito à saúde", short: "Constituição e história do SUS",
    scene: "Imagine duas pessoas que precisam de atendimento. Uma tem emprego formal e a outra está desempregada. As duas têm direito de usar o SUS.",
    key: "Saúde é um direito de todas as pessoas. Cabe ao Estado garantir o acesso.",
    details: [
      ["Art. 196", "O Estado deve atuar por meio de políticas sociais e econômicas, reduzir riscos e garantir acesso universal e igualitário às ações de saúde."],
      ["Arts. 197 e 199", "O poder público regulamenta e fiscaliza as ações de saúde. A iniciativa privada pode participar do SUS de forma complementar, com preferência para entidades filantrópicas e sem fins lucrativos."],
      ["Arts. 198 e 200", "O SUS funciona em rede. Nos incisos I a III do art. 198, estão descentralização, atendimento integral e participação da comunidade. Entre as atribuições do art. 200 estão a vigilância em saúde e a formação de profissionais."],
      ["Atualização de 16/10/2026", "A EC 140 acrescentou o inciso IV ao art. 198, sobre atuação obrigatória e permanente de agentes comunitários de saúde e agentes de combate às endemias. A publicação foi posterior ao edital. Para a prova, confira o recorte do item 7.1.3."],
      ["História", "Alma-Ata, em 1978, destacou cuidados primários e participação. A 8ª Conferência Nacional de Saúde, em 1986, ajudou a formular as bases da reforma sanitária. A Constituição de 1988 estabeleceu o SUS."],
    ],
    sources: ["cf","ec140","edital","historia"],
  },
  {
    id: "lei8080", title: "Como a Lei 8.080 organiza o SUS", short: "Princípios e responsabilidades",
    scene: "Um município planeja e executa os serviços locais. O estado apoia os municípios e organiza referências regionais. As três esferas têm responsabilidades próprias.",
    key: "A Lei 8.080 define o que o SUS faz, seus princípios e as competências de cada esfera.",
    details: [
      ["Arts. 2º a 4º", "O dever do Estado de garantir a saúde convive com a responsabilidade das pessoas, das famílias, das empresas e da sociedade. Moradia, renda, saneamento e trabalho são exemplos de determinantes."],
      ["Arts. 5º a 7º", "O SUS atua na vigilância e na assistência terapêutica, inclusive farmacêutica. No art. 7º, a lei usa a expressão igualdade da assistência. A PNAB explicita equidade como princípio."],
      ["Arts. 8º, 9º e 15 a 18", "Os serviços se organizam de forma regionalizada e hierarquizada. A direção é única em cada esfera, exercida pelo Ministério da Saúde e pelas secretarias correspondentes."],
      ["Arts. 12 a 14-B", "Comissões intersetoriais articulam políticas que atravessam setores. As comissões intergestores cuidam da pactuação entre gestores."],
    ],
    sources: ["lei8080","pnab"],
  },
  {
    id: "participacao", title: "Conselho e Conferência de Saúde", short: "Lei 8.142 e controle social",
    scene: "Moradores querem conferir como a prefeitura aplicou o orçamento da saúde. Seus representantes participam do Conselho de Saúde, que acompanha a execução da política durante o ano.",
    key: "Conselho acompanha e delibera. Conferência avalia e propõe diretrizes.",
    details: [
      ["Art. 1º, §§ 1º e 2º", "A conferência se reúne ordinariamente a cada quatro anos. O conselho é permanente e deliberativo e atua inclusive nos aspectos econômicos e financeiros."],
      ["Art. 1º, § 4º", "Nas duas instâncias, os usuários têm paridade em relação ao conjunto dos demais segmentos. Nos conselhos, a Resolução 453 detalha a distribuição de 50%, 25% e 25%."],
      ["Arts. 2º a 4º", "A lei também trata do repasse de recursos. Entre as condições do art. 4º estão o Fundo de Saúde, o Conselho de Saúde e o plano de saúde."],
    ],
    sources: ["lei8142","conselho"],
  },
  {
    id: "rede", title: "Por onde a pessoa entra no SUS", short: "Decreto 7.508, regiões e redes",
    scene: "Uma pessoa começa o acompanhamento na unidade do bairro. Para um exame especializado, pode ir a outro município que integra a mesma Região de Saúde.",
    key: "A Região de Saúde organiza o território. As portas de entrada iniciam o atendimento. A rede liga os serviços.",
    details: [
      ["Arts. 2º e 4º a 7º", "Os estados instituem as Regiões de Saúde em articulação com os municípios. O mínimo inclui Atenção Primária, urgência e emergência, atenção psicossocial, atenção ambulatorial especializada e hospitalar e vigilância em saúde."],
      ["Arts. 8º e 9º", "As quatro portas previstas são Atenção Primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto. As necessidades do usuário orientam o percurso na rede."],
      ["Arts. 11 e 12", "A Atenção Primária ordena o acesso. Gravidade do risco e critério cronológico orientam o acesso, respeitadas as proteções especiais previstas em lei."],
      ["Rede de Atenção à Saúde", "A RAS integra serviços com densidades tecnológicas diferentes. Em prova, revise seus três componentes: população e região, estrutura operacional e modelo de atenção."],
    ],
    sources: ["decreto","ras"],
  },
  {
    id: "aps", title: "O que a equipe da UBS faz", short: "PNAB, vínculo e coordenação",
    scene: "A equipe conhece Dona Lúcia há anos. Quando ela vai ao especialista, a UBS recebe o retorno e ajusta o acompanhamento junto com ela.",
    key: "Ao longo do tempo é longitudinalidade. Entre serviços é coordenação. Cuidado para as várias necessidades é integralidade.",
    details: [
      ["Arts. 2º e 3º da PNAB", "A Atenção Básica, também chamada Atenção Primária na PNAB, é a porta de entrada preferencial e coordena o cuidado. Equidade, universalidade e integralidade são princípios."],
      ["Anexo, composição da eSF", "Na composição mínima da equipe de Saúde da Família, revise médico, enfermeiro, auxiliar ou técnico de enfermagem e agente comunitário de saúde."],
      ["Anexo, atribuições", "O agente comunitário de saúde acompanha pessoas e famílias e pode apoiar o acompanhamento de consultas e exames. O agente de combate a endemias atua com vigilância e prevenção no território."],
      ["Acolhimento e risco", "Na classificação de risco, a equipe orienta a prioridade no atendimento. A estratificação agrupa perfis de risco para organizar o acompanhamento ao longo do tempo."],
    ],
    sources: ["pnab"],
  },
  {
    id: "vigilancia", title: "Quem observa o quê na vigilância", short: "PNVS, notificação e investigação",
    scene: "Depois de um evento no bairro, o atendimento aumenta. Uma equipe procura outros casos e compara quando e onde eles começaram.",
    key: "Casos e surtos ligam-se à epidemiológica. Produtos e serviços, à sanitária. Água e ambiente, à ambiental. Riscos do trabalho, à saúde do trabalhador.",
    details: [
      ["Lei 8.080, art. 6º", "A vigilância epidemiológica orienta prevenção e controle a partir de mudanças na saúde da população. A vigilância sanitária atua sobre riscos associados a bens, serviços e ambientes em seu campo de atuação."],
      ["Resolução 588/2018", "A PNVS integra vigilância epidemiológica, sanitária, ambiental e saúde do trabalhador. Seus dados apoiam decisões de prevenção, proteção e controle."],
      ["Busca ativa", "Procurar pessoas e registros além dos casos já comunicados ajuda a dimensionar a ocorrência e a orientar medidas de controle."],
      ["Notificação", "A comunicação à autoridade de saúde pode partir de suspeita ou confirmação conforme o agravo. A periodicidade consta da lista normativa. Estude a versão indicada no enunciado."],
    ],
    sources: ["pnvs","lei8080","trabalhador","notificacao2024","notificacao"],
  },
  {
    id: "indicadores", title: "Como ler os números da saúde", short: "Incidência, prevalência e proporções",
    scene: "Em um grupo de 100 pessoas inicialmente sob risco, 3 adoeceram durante um mês. A incidência acumulada no grupo foi de 3 em 100, ou 3%.",
    key: "Casos novos no período indicam incidência. Pessoas que têm a condição em um recorte indicam prevalência.",
    details: [
      ["Incidência acumulada", "Divida casos novos no período pela população inicialmente sob risco. Multiplique por 100 para obter porcentagem."],
      ["Prevalência", "Divida todos os casos existentes no recorte pela população correspondente. Inclua casos antigos e novos presentes no recorte."],
      ["Mortalidade e letalidade", "A mortalidade usa a população como denominador. A letalidade usa as pessoas que tiveram a doença."],
      ["Cobertura", "Vincule o numerador à mesma população-alvo, ao mesmo local e ao mesmo período do denominador. Um exemplo é a proporção do público-alvo vacinado."],
    ],
    sources: ["edital","indicadores"],
  },
  {
    id: "planejamento", title: "Plano, ações do ano e resultados", short: "Plano de Saúde, PAS, RAG e RDQA",
    scene: "A secretaria define uma meta de quatro anos para melhorar o acesso. A programação decide o que fazer neste ano. O relatório mostra o que saiu do papel.",
    key: "Plano dá o rumo. Programação Anual organiza a execução. Relatório Anual mostra os resultados.",
    details: [
      ["Lei 8.080, art. 36", "O planejamento é ascendente. Começa no nível local e vai em direção ao federal, ouvindo os órgãos deliberativos e compatibilizando necessidades e recursos."],
      ["Portaria de Consolidação 1/2017, arts. 96 a 100", "O Plano de Saúde orienta quatro anos. A PAS detalha as metas e os recursos de cada ano. O RDQA acompanha o quadrimestre. O Relatório de Gestão, anual e também chamado RAG, mostra os resultados e orienta ajustes."],
      ["LC 141, art. 36", "O Relatório Detalhado do Quadrimestre Anterior, RDQA, acompanha o período de quatro meses e inclui aplicação de recursos e informações sobre ações e serviços."],
    ],
    sources: ["planejamento","lei8080","lc141"],
  },
  {
    id: "financiamento", title: "Como acompanhar o dinheiro do SUS", short: "Financiamento e LC 141",
    scene: "O conselho recebe informações sobre quanto entrou e quanto foi aplicado. Ele pode comparar o gasto com as ações de saúde que estavam planejadas.",
    key: "As três esferas financiam o SUS. A Constituição fixa a base do piso federal, e a LC 141 detalha os pisos e a prestação de contas.",
    details: [
      ["CF, art. 198, § 2º, I", "O piso da União é de 15% da receita corrente líquida do respectivo exercício, conforme o texto constitucional."],
      ["LC 141, arts. 6º e 7º", "O mínimo é de 12% para a base estadual e 15% para a base municipal. A lei define quais receitas entram em cada base. O Distrito Federal tem regras conforme a competência tributária."],
      ["LC 141, arts. 3º e 4º", "A lei discrimina despesas que podem compor ações e serviços públicos de saúde. Aposentadorias e pensões ficam fora desse cálculo."],
      ["LC 141, arts. 36 e 41", "O gestor elabora relatório quadrimestral. Os conselhos avaliam informações sobre execução e repercussão na saúde."],
    ],
    sources: ["cf","lc141","lei8142"],
  },
  {
    id: "humanizacao", title: "Ouvir e combinar o cuidado", short: "PNH, acolhimento e projeto terapêutico",
    scene: "Antes de definir uma conduta, a equipe ouve o que Maria precisa e conversa com ela sobre metas. Cada pessoa assume uma parte do plano.",
    key: "No Projeto Terapêutico Singular, a equipe entende a situação, combina metas, divide responsabilidades e reavalia.",
    details: [
      ["Acolhimento", "A equipe escuta a necessidade, assume responsabilidade e orienta uma resposta. A classificação de risco pode ajudar a definir prioridades."],
      ["Transversalidade", "Ampliar a comunicação entre equipes, profissionais e usuários e colocar saberes diferentes em diálogo."],
      ["Atenção e gestão", "A PNH trata o trabalho assistencial e a forma de organizar o serviço como dimensões ligadas entre si."],
    ],
    sources: ["pnh","pts"],
  },
  {
    id: "promocao", title: "Cuidar das condições de vida", short: "PNPS e determinantes sociais",
    scene: "Uma escola, a unidade de saúde e a prefeitura combinam ações para melhorar a alimentação e criar espaços seguros para caminhar.",
    key: "A promoção da saúde envolve vários setores e atua sobre as condições em que as pessoas vivem.",
    details: [
      ["Lei 8.080, art. 3º", "A saúde é influenciada por alimentação, moradia, saneamento, ambiente, trabalho, renda, educação, transporte e acesso a bens e serviços, entre outros fatores."],
      ["PNPS, arts. 3º, 4º e 5º", "Solidariedade e respeito às diversidades aparecem entre os valores. Equidade e intersetorialidade são princípios. O edital pode cobrar a lista indicada pelo comando."],
      ["PNPS, temas transversais", "Determinantes sociais, equidade e respeito à diversidade orientam ações. Territórios com demandas diferentes podem precisar de estratégias diferentes."],
    ],
    sources: ["pnps","lei8080"],
  },
  {
    id: "regulacao", title: "Organizar a fila e o acesso", short: "Regulação e critérios de prioridade",
    scene: "A UBS pede uma consulta especializada. A central usa o protocolo de acesso, o risco e a prioridade para organizar as vagas disponíveis.",
    key: "Regular o acesso é definir fluxos e prioridades para que as pessoas cheguem ao serviço de que precisam.",
    details: [
      ["Referência de 2008", "A Portaria 1.559 citada no edital descrevia três dimensões: regulação de sistemas, da atenção e do acesso à assistência."],
      ["Política de 2025", "A Portaria 9.262 instituiu a PNR-SUS e revogou o Anexo XXVI da Portaria de Consolidação nº 2/2017, onde a política anterior estava consolidada."],
      ["Aplicação em prova", "Quando a questão citar uma portaria, use os termos daquele texto. Confira as referências e a regra de vigência do item 7.1.3 do edital."],
    ],
    sources: ["regulacao2008","regulacao","edital"],
  },
  {
    id: "farmacia", title: "A lista de medicamentos do SUS", short: "RENAME e assistência farmacêutica",
    scene: "Uma equipe quer saber quais medicamentos foram selecionados no SUS. Ela consulta a RENAME e verifica as orientações de uso e de acesso.",
    key: "A RENAME é a lista de medicamentos essenciais. Assistência farmacêutica também envolve o ciclo do medicamento e o acompanhamento do uso.",
    details: [
      ["Decreto 7.508, arts. 25 a 29", "A RENAME inclui seleção e padronização de medicamentos. A RENASES reúne ações e serviços oferecidos pelo sistema."],
      ["Decreto 7.508, art. 29", "Os produtos nas relações nacional e complementares devem ter registro na Anvisa."],
      ["Lei 8.080, art. 19-Q", "O Ministério da Saúde decide sobre incorporação de tecnologias no SUS, assessorado pela Conitec."],
      ["Resolução CNS 338/2004", "A Política Nacional de Assistência Farmacêutica abrange ações para acesso, qualidade e uso racional, com seleção, aquisição, distribuição, dispensação e acompanhamento."],
    ],
    sources: ["decreto","pnaf","lei8080","rename"],
  },
];

export const leis = [
  {id:"cf", lesson:"constituicao", title:"Constituição Federal", articles:"Arts. 196 a 200", use:"Direito à saúde, diretrizes do SUS e financiamento",
   points:[
     ["196","Direito de todas as pessoas e dever estatal. Acesso universal e igualitário e políticas de redução de riscos."],
     ["197","O poder público regulamenta, fiscaliza e controla as ações e os serviços de saúde."],
     ["198, I a III","Rede regionalizada e hierarquizada, descentralização com direção única, atendimento integral e participação da comunidade."],
     ["198, IV","A EC 140/2026 acrescentou a atuação obrigatória e permanente dos ACS e ACE em 16 de outubro de 2026. A emenda é posterior ao edital. Consulte o item 7.1.3 para o recorte da prova."],
     ["199 e 200","Participação complementar privada e atribuições do SUS, entre elas vigilância e formação de recursos humanos."],
   ], clue:"Confira a data e os incisos que o comando cita. O treino trabalha os incisos I a III do art. 198."},
  {id:"lei8080", lesson:"lei8080", title:"Lei nº 8.080/1990", articles:"Arts. 2º a 9º, 12 a 18 e 19-Q", use:"Como o SUS se organiza e o que cada esfera faz",
   points:[
     ["2º a 4º","Direito à saúde, determinantes sociais e composição do SUS."],
     ["5º a 7º","Objetivos, campos de atuação e princípios. O inciso IV do art. 7º fala em igualdade da assistência."],
     ["8º, 9º e 15 a 18","Regionalização, direção única e competências comuns e específicas da União, dos estados e dos municípios."],
     ["12 e 14-A","Comissões intersetoriais articulam políticas. Comissões intergestores são espaços de pactuação entre gestores."],
     ["19-Q","A decisão de incorporar tecnologias cabe ao Ministério da Saúde, assessorado pela Conitec."],
   ], clue:"Use a PNAB para reconhecer o trio universalidade, equidade e integralidade. Em questão de literalidade, leia a redação da lei citada."},
  {id:"lei8142", lesson:"participacao", title:"Lei nº 8.142/1990", articles:"Arts. 1º a 4º", use:"Participação da comunidade e transferências",
   points:[
     ["1º, § 1º","Conferência ordinária a cada quatro anos. Avalia a situação e propõe diretrizes."],
     ["1º, § 2º","Conselho permanente e deliberativo. Formula estratégias e controla a execução da política, inclusive aspectos financeiros."],
     ["1º, § 4º","Os usuários têm paridade em relação ao conjunto dos outros segmentos."],
     ["2º a 4º","Alocação e repasse de recursos. Fundo, Conselho e Plano de Saúde estão entre os requisitos do art. 4º."],
   ], clue:"Na Resolução CNS 453, Conselho tem 50% de usuários, 25% de trabalhadores e 25% de governo e prestadores."},
  {id:"decreto", lesson:"rede", title:"Decreto nº 7.508/2011", articles:"Arts. 2º, 4º a 12 e 25 a 29", use:"Regiões, portas de entrada, redes e RENAME",
   points:[
     ["4º e 5º","Região de Saúde junta municípios para organizar ações e serviços. O art. 5º lista o conjunto mínimo regional."],
     ["8º e 9º","Portas de entrada: Atenção Primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto."],
     ["11 e 12","A Atenção Primária ordena o acesso e o usuário tem assegurada a continuidade do cuidado na rede."],
     ["25 a 29","RENAME reúne medicamentos essenciais. As relações nacional e complementares exigem registro dos produtos na Anvisa."],
   ], clue:"Separe a lista de serviços mínimos da Região de Saúde do conjunto de quatro portas de entrada."},
  {id:"pnab", lesson:"aps", title:"Política Nacional de Atenção Básica", articles:"Portaria nº 2.436/2017 e anexo", use:"Equipe da UBS, princípios e diretrizes",
   points:[
     ["2º","A Atenção Básica é a principal porta de entrada e coordena o cuidado na rede."],
     ["3º","Princípios incluem universalidade, equidade e integralidade. Territorialização, longitudinalidade e coordenação são diretrizes."],
     ["Anexo","Composição mínima da eSF: médico, enfermeiro, auxiliar ou técnico de enfermagem e agente comunitário de saúde."],
     ["Anexo","O acolhimento responde às necessidades. A classificação de risco ajuda a priorizar o atendimento."],
   ], clue:"Vínculo contínuo é longitudinalidade. Integrar encaminhamentos e retornos é coordenação do cuidado."},
  {id:"pnvs", lesson:"vigilancia", title:"Política Nacional de Vigilância em Saúde", articles:"Resolução CNS nº 588/2018", use:"Tipos de vigilância, investigação e prevenção",
   points:[
     ["PNVS","A política integra vigilância epidemiológica, sanitária, ambiental e saúde do trabalhador."],
     ["Epidemiológica","Usa informações sobre eventos da população para recomendar prevenção e controle."],
     ["Sanitária, ambiental e trabalhador","Riscos de bens e serviços, fatores ambientais e situações ligadas ao trabalho são os focos usados para distinguir os campos."],
     ["Notificação","A lista pertinente define agravos e prazos. A Portaria 5.201/2024 aparece no Anexo IV. Consulte o recorte do edital para atualizações."],
   ], clue:"No enunciado, identifique qual risco ou evento a equipe está observando e qual ação executou."},
  {id:"planejamento", lesson:"planejamento", title:"Planejamento do SUS", articles:"Portaria de Consolidação nº 1/2017, arts. 96 a 100", use:"Plano de Saúde, PAS, RDQA e Relatório de Gestão",
   points:[
     ["Plano de Saúde","Organiza diretrizes, objetivos e metas para quatro anos a partir da situação de saúde."],
     ["Programação Anual","Transforma as metas do Plano em ações e prevê os recursos do exercício."],
     ["Relatório Anual","Mostra os resultados da execução da Programação Anual e orienta ajustes."],
     ["RDQA","Acompanha o quadrimestre anterior nos termos do art. 36 da LC 141."],
   ], clue:"Quando o verbo for planejar as ações deste ano, pense em PAS. Quando for demonstrar o resultado do ano, pense em RAG."},
  {id:"lc141", lesson:"financiamento", title:"Lei Complementar nº 141/2012", articles:"Arts. 3º, 4º, 6º, 7º e 36", use:"Pisos, despesas e prestação de contas",
   points:[
     ["3º e 4º","Definem o que entra no cálculo das ações e serviços públicos de saúde. Aposentadorias e pensões ficam excluídas."],
     ["6º e 7º","O piso das bases estadual e municipal é, respectivamente, de 12% e 15%. A própria lei define as receitas consideradas."],
     ["CF, art. 198","A Constituição indica 15% da receita corrente líquida como piso federal."],
     ["36 e 41","Relatório quadrimestral pelo gestor e avaliação da execução e dos resultados pelo conselho."],
   ], clue:"Associe cada percentual à sua esfera e à base indicada na norma."},
  {id:"pnh", lesson:"humanizacao", title:"Política Nacional de Humanização", articles:"Acolhimento, transversalidade e PTS", use:"Processo de trabalho e cuidado compartilhado",
   points:[
     ["Acolhimento","Escutar, entender a demanda e responsabilizar-se por uma resposta."],
     ["Transversalidade","Aumentar o diálogo entre sujeitos, equipes e saberes."],
     ["Atenção e gestão","A organização do trabalho e o modo de cuidar se influenciam."],
     ["Projeto Terapêutico Singular","Analisar a situação, pactuar metas, combinar responsáveis e reavaliar."],
   ], clue:"No PTS, a divisão das responsabilidades vem depois das metas e antes da reavaliação."},
  {id:"pnps", lesson:"promocao", title:"Política Nacional de Promoção da Saúde", articles:"Portaria nº 2.446/2014", use:"Condições de vida, setores e participação",
   points:[
     ["Valores","Solidariedade, respeito às diversidades, justiça e inclusão social aparecem entre os valores."],
     ["Princípios","Equidade e intersetorialidade orientam a política."],
     ["Temas transversais","A política inclui determinantes sociais, equidade e respeito à diversidade na agenda da promoção."],
   ], clue:"Repare se o comando pede valores, princípios, diretrizes ou temas transversais. Cada lista tem função própria."},
  {id:"regulacao2008", lesson:"regulacao", title:"Regulação do acesso no SUS", articles:"Portarias nº 1.559/2008 e nº 9.262/2025", use:"Fluxos, critérios de prioridade e listas de espera",
   points:[
     ["2008, art. 2º","A referência histórica do edital adotava regulação de sistemas, da atenção e do acesso à assistência."],
     ["2025, PNR-SUS","A nova política trata da organização, priorização, transparência e acompanhamento do acesso e revoga a consolidação da política anterior."],
     ["Como ler","Em uma questão que indica um ato, use o texto citado. O item 7.1.3 do edital define como entram alterações posteriores."],
   ], clue:"Se a situação fala de vagas e prioridade nas filas, o foco é a regulação do acesso."},
  {id:"pnaf", lesson:"farmacia", title:"Assistência farmacêutica no SUS", articles:"Resolução CNS nº 338/2004", use:"Ciclo do medicamento, acesso e uso racional",
   points:[
     ["PNAF","Ações de pesquisa, seleção, programação, aquisição, distribuição, dispensação, garantia de qualidade e acompanhamento do uso."],
     ["RENAME","Relação Nacional de Medicamentos Essenciais. O Decreto 7.508 trata da seleção, da padronização e do acesso."],
     ["Incorporação","A Conitec assessora o Ministério da Saúde. Registro sanitário na Anvisa e incorporação ao SUS têm funções distintas."],
   ], clue:"Apareceu lista nacional de medicamentos essenciais, lembre de RENAME. Apareceu acompanhamento do uso e gestão do ciclo, lembre de PNAF."},
];
