const councils = {
  label: "Lei 8.142/1990, art. 1º, §§ 1º e 2º",
  url: "https://www.planalto.gov.br/ccivil_03/leis/l8142.htm"
};
const planning = {
  label: "Portaria de Consolidação 1/2017, arts. 96 a 100, redação de 2026",
  url: "https://bvsms.saude.gov.br/bvs/saudelegis/gm/2026/prt12022_24_07_2026.html"
};
const stock = {
  label: "Ministério da Saúde · Instruções técnicas, gestão de estoque e distribuição",
  url: "https://bvsms.saude.gov.br/bvs/publicacoes/assistencia_farmaceutica_atencao_basica_instrucoes_tecnicas.pdf"
};
const economic = {
  label: "Ministério da Saúde · Diretriz de Avaliação Econômica, 3ª ed., seções 2.2, 2.3 e 2.6",
  url: "https://rebrats.saude.gov.br/images/DiretrizesMetodologicas/diretrizes_metodologicas_diretriz_avaliacao_economica_3ed.pdf"
};
const commissions = {
  label: "Lei 8.080/1990, arts. 12, 13 e 14-A",
  url: "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm"
};
const scope = {
  label: "Decreto 7.508/2011, arts. 30 a 32",
  url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/decreto/d7508.htm"
};
const distribution = {
  label: "MS e Anvisa · Segurança no uso de medicamentos, seção 6",
  url: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/servicosdesaude/publicacoes/protocolo-de-seguranca-na-prescricao-uso-e-administracao-de-medicamentos/@@download/file"
};

const finalBlock = {
  id: "final-ipe",
  level: 5,
  title: "O último plantão",
  intro: "Três pareceres ligam a gestão do SUS ao trabalho da farmácia. Em cada parecer, confira as duas decisões antes de assinar.",
  concepts: [
    {
      id: "final-controle",
      topic: "Controle social e avaliação econômica",
      source: councils,
      sources: [economic],
      card: {
        front: "Você recebeu uma ata e uma planilha. O que é preciso interpretar em cada uma?",
        back: "Na ata, procure quem acompanha a execução ou propõe diretrizes num encontro periódico. Na planilha, some os custos quando os efeitos forem equivalentes. Se os resultados diferirem, compare as variações de custo e de benefício.",
        cue: "Separe o custo fixo do variável e o resultado adicional do resultado total."
      },
      variants: [
        {
          id: "final-controle-a",
          stem: "Usuários querem fiscalizar a execução de um contrato municipal de 100 entregas por mês. Os modelos têm eficácia e segurança equivalentes, e só estes custos diferem. A cobra R$ 600 fixos mais R$ 2 por entrega. B cobra R$ 400 fixos mais R$ 5 por entrega. Qual colegiado acompanha o gasto e qual modelo custa menos?",
          choices: [
            "Conselho de Saúde e modelo B, a R$ 900 no mês.",
            "Conferência de Saúde e modelo A, a R$ 800 no mês.",
            "Conselho de Saúde e modelo A, a R$ 800 no mês.",
            "Conferência de Saúde e modelo B, a R$ 900 no mês."
          ],
          correct: 2,
          why: "O Conselho acompanha os gastos da política. Com resultados equivalentes, cabe comparar os custos totais. A custa 600 + 200 = R$ 800, e B custa 400 + 500 = R$ 900.",
          feedback: [
            "O colegiado está certo. O menor valor fixo de B é superado pelo custo das cem entregas.",
            "A conta de A está certa. A Conferência avalia a situação de saúde e propõe diretrizes periodicamente.",
            "O parecer identifica a função de controle e considera os dois componentes do custo.",
            "Fiscalizar a execução cabe ao Conselho. O total de B supera o de A em R$ 100."
          ]
        },
        {
          id: "final-controle-b",
          stem: "Delegados de vários segmentos vão avaliar a saúde municipal e propor diretrizes para o novo ciclo. Para grupos equivalentes no mesmo período, o programa atual custa R$ 18 mil e evita 20 internações. O novo custa R$ 24 mil e evita 24. Qual encontro é esse e quanto custa evitar uma internação a mais?",
          choices: [
            "Conferência de Saúde e R$ 1.500 por internação adicional evitada.",
            "Conselho de Saúde e R$ 1.500 por internação adicional evitada.",
            "Conferência de Saúde e R$ 1.000 por internação adicional evitada.",
            "Conselho de Saúde e R$ 1.000 por internação adicional evitada."
          ],
          correct: 0,
          why: "A reunião para avaliar a saúde e propor diretrizes é a Conferência. O novo programa custa R$ 6 mil a mais e evita quatro internações adicionais. A razão incremental é R$ 1.500 por internação adicional evitada.",
          feedback: [
            "A finalidade do encontro e a comparação entre os dois programas sustentam as duas partes.",
            "O custo adicional está correto. A reunião de delegados para propor as diretrizes do ciclo é a Conferência.",
            "O encontro está correto. R$ 1.000 sai de 24 mil divididos por 24 e representa o custo médio do programa novo.",
            "A descrição remete à Conferência. Dividir custo e efeito totais do novo programa deixa a alternativa atual fora da conta."
          ]
        },
        {
          id: "final-controle-c",
          stem: "O Conselho Municipal de Saúde já deliberou. A ata precisa registrar quem homologa a decisão. No mesmo processo, duas rotinas atenderam grupos equivalentes por um ano. A atual custou R$ 52 mil e evitou 18 reinternações. A nova custou R$ 50 mil e evitou 20. Como preencher as duas conclusões?",
          choices: [
            "A Conferência Municipal homologa. A nova rotina é dominante.",
            "O chefe do Executivo municipal homologa. A nova rotina é dominante.",
            "O chefe do Executivo municipal homologa. A economia da nova rotina exige abrir mão de benefício.",
            "A Conferência Municipal homologa. A economia da nova rotina exige abrir mão de benefício."
          ],
          correct: 1,
          why: "O conselho delibera e o chefe do Executivo, nessa esfera, homologa. A nova rotina economizou R$ 2 mil e evitou duas reinternações a mais. Uma opção com custo menor e resultado melhor é dominante nessa comparação.",
          feedback: [
            "A comparação econômica está certa. A conferência avalia a saúde e propõe diretrizes, enquanto a homologação cabe ao chefe do Executivo municipal.",
            "A resposta respeita as duas funções e compara tanto o gasto quanto as reinternações evitadas.",
            "A autoridade está certa. O benefício aumentou de 18 para 20 reinternações evitadas ao mesmo tempo que o gasto diminuiu.",
            "A conferência tem outra função. Os dados mostram economia e ganho de benefício ao mesmo tempo."
          ]
        }
      ]
    },
    {
      id: "final-plano",
      topic: "Planejamento e saldo utilizável",
      source: planning,
      sources: [stock],
      card: {
        front: "Em que período a gestão está trabalhando e que parte do estoque pode cobrir a demanda?",
        back: "A PAS detalha um ano do Plano de Saúde. O RDQA acompanha o quadrimestre encerrado. Na farmácia, compare o consumo do período com a quantidade liberada que poderá ser usada dentro da validade.",
        cue: "Uma caixa pode estar na prateleira e já não servir para o dia planejado."
      },
      variants: [
        {
          id: "final-plano-a",
          stem: "A secretaria vai detalhar para o próximo ano as ações e a verba de uma meta do Plano de Saúde. Na farmácia, 30 caixas vencem em três semanas. A ala usa seis por semana, e outra ala aproveitaria o excedente a tempo. Qual instrumento usar e quantas caixas remanejar para evitar perdas sem desabastecer a primeira ala?",
          choices: [
            "Relatório de Gestão e remanejamento de 12 caixas.",
            "Programação Anual de Saúde e remanejamento de 18 caixas.",
            "Relatório de Gestão e remanejamento de 18 caixas.",
            "Programação Anual de Saúde e remanejamento de 12 caixas."
          ],
          correct: 3,
          why: "A PAS anualiza a meta do plano e os recursos previstos. A primeira ala usará 6 × 3 = 18 caixas até o vencimento. Das 30, as 12 restantes podem atender a outra ala.",
          feedback: [
            "A quantidade está correta. O Relatório de Gestão examina um exercício já executado.",
            "O instrumento está correto. Dezoito é a quantidade que precisa permanecer na primeira ala.",
            "A secretaria está planejando um ano futuro. Remanejar 18 deixaria apenas 12 para um consumo previsto de 18.",
            "A PAS detalha o próximo ano, e transferir o excedente preserva a cobertura da primeira ala."
          ]
        },
        {
          id: "final-plano-b",
          stem: "Na audiência pública de setembro, a gestora apresenta os gastos de maio a agosto. Ela também precisa cobrir os próximos cinco dias, com consumo de quatro caixas por dia. Há 24 caixas na central, das quais oito estão bloqueadas. Sem entregas previstas, qual relatório levar e quantas caixas liberadas faltam?",
          choices: [
            "Relatório de Gestão anual e nenhuma caixa adicional.",
            "Relatório Detalhado do Quadrimestre Anterior e quatro caixas adicionais.",
            "Relatório de Gestão anual e quatro caixas adicionais.",
            "Relatório Detalhado do Quadrimestre Anterior e nenhuma caixa adicional."
          ],
          correct: 1,
          why: "A prestação de contas de maio a agosto integra o RDQA. Restam 24 − 8 = 16 caixas disponíveis para uma demanda de 4 × 5 = 20. Faltam quatro caixas liberadas.",
          feedback: [
            "O gasto apresentado é quadrimestral. Usar o saldo físico de 24 para calcular a cobertura incluiria as caixas bloqueadas.",
            "O documento corresponde aos quatro meses. A conta usa apenas o material disponível para a ala.",
            "A quantidade está correta. O Relatório de Gestão anual consolida o exercício inteiro.",
            "O relatório está correto. A segregação reduz o saldo utilizável a 16, abaixo das 20 caixas necessárias."
          ]
        },
        {
          id: "final-plano-c",
          stem: "A secretaria quer apresentar os resultados de um ano já encerrado. A farmácia precisa explicar uma perda. De um lote com 18 frascos, foram usados 4, depois 5 e depois 3. Os restantes venceram e foram separados. A ficha só registrou as saídas por uso. Qual documento recebe o balanço do ano e qual registro falta na ficha?",
          choices: [
            "Relatório de Gestão. Registrar os seis frascos restantes como consumo dos pacientes.",
            "Programação Anual de Saúde. Registrar os seis frascos restantes como perda por validade.",
            "Programação Anual de Saúde. Registrar os seis frascos restantes como consumo dos pacientes.",
            "Relatório de Gestão. Registrar os seis frascos restantes como perda por validade."
          ],
          correct: 3,
          why: "O Relatório de Gestão reúne os resultados do exercício. O consumo foi de 12 frascos. A diferença entre os 18 iniciais e os 12 usados corresponde aos seis vencidos, que precisam aparecer como perda.",
          feedback: [
            "O relatório é o adequado. Lançar os seis como consumo sugeriria que os pacientes usaram todos os 18 frascos.",
            "A classificação da perda está certa. A programação estabelece ações do ano, e aqui a equipe já está avaliando seus resultados.",
            "A secretaria precisa prestar contas do período encerrado. Somente os 12 frascos que chegaram ao uso devem integrar o consumo.",
            "O documento corresponde ao período. O registro da perda explica para onde foram os seis frascos e protege o histórico de consumo."
          ]
        }
      ]
    },
    {
      id: "final-fluxo",
      topic: "Comissões do SUS e distribuição hospitalar",
      source: commissions,
      sources: [scope, distribution],
      card: {
        front: "Como ler a composição de uma comissão e o destinatário de uma entrega?",
        back: "Nas comissões intersetoriais, saúde e outros setores articulam políticas. Nas intergestores, governos pactuam a operação do SUS. Na farmácia, observe como cada setor é abastecido. Um hospital pode combinar os sistemas coletivo e individualizado.",
        cue: "A etiqueta de um lote rastreia o produto. A prescrição mostra se a saída foi organizada para uma pessoa."
      },
      variants: [
        {
          id: "final-fluxo-a",
          stem: "O Conselho Nacional de Saúde quer formar uma comissão com órgãos de saneamento e entidades da sociedade para articular suas políticas. No hospital-piloto, cada caixa tem código de lote, mas o pedido à farmácia soma o consumo da ala. A enfermagem separa o material por paciente depois. Que comissão e que saída da farmácia aparecem no caso?",
          choices: [
            "Comissão intersetorial e distribuição coletiva.",
            "Comissão Intergestores Tripartite e distribuição coletiva.",
            "Comissão intersetorial e distribuição individualizada.",
            "Comissão Intergestores Tripartite e distribuição individualizada."
          ],
          correct: 0,
          why: "O Conselho articula áreas que vão além do setor saúde, tarefa de uma comissão intersetorial. A saída da farmácia atende a uma requisição da ala e caracteriza o sistema coletivo.",
          feedback: [
            "A composição da comissão e o destinatário do pedido sustentam as duas classificações.",
            "A distribuição está correta. A tripartite reúne gestores das três esferas para pactuar a gestão do SUS.",
            "A comissão está correta. O código de lote rastreia o produto, enquanto o pedido continua em nome da ala.",
            "Participar de um projeto nacional não transforma órgãos de saneamento em gestores do SUS. A farmácia também não separou a remessa por paciente."
          ]
        },
        {
          id: "final-fluxo-b",
          stem: "Estado e municípios vão pactuar uma regra de distribuição para todo o estado. Na enfermaria do hospital, a farmácia entrega embalagens em nome de cada paciente, e a equipe mede cada tomada. Na radiologia, repõe um armário por requisição do setor. Qual instância pactua a regra e qual sistema o hospital usa no conjunto?",
          choices: [
            "Comissão Intergestores Regional e sistema individualizado.",
            "Comissão Intergestores Regional e sistema misto.",
            "Comissão Intergestores Bipartite e sistema individualizado.",
            "Comissão Intergestores Bipartite e sistema misto."
          ],
          correct: 3,
          why: "O acordo estadual entre as duas esferas cabe à CIB. A enfermaria recebe distribuição individualizada e a radiologia, coletiva. A coexistência desses fluxos caracteriza o sistema misto.",
          feedback: [
            "O pacto abrange todo o estado e a radiologia recebe por setor. A proposta considera apenas uma região e um dos fluxos.",
            "O sistema misto está correto. A CIR pactua em uma Região de Saúde, e esta regra alcança o estado inteiro.",
            "A bipartite está correta. O envio nominal explica somente o fluxo da enfermaria.",
            "O parecer combina a escala estadual do acordo com o que ocorre nos dois setores."
          ]
        },
        {
          id: "final-fluxo-c",
          stem: "A União negocia com representantes dos gestores estaduais e municipais as diretrizes gerais para instituir Regiões de Saúde. No hospital, um carrinho reúne envios para a ala toda. Dentro dele, cada dose está identificada por paciente e horário, pronta para uma única administração. Qual comissão pactua essas diretrizes e qual é o sistema mais específico da farmácia?",
          choices: [
            "Comissão Intergestores Bipartite e distribuição por dose unitária.",
            "Comissão Intergestores Tripartite e distribuição coletiva.",
            "Comissão Intergestores Tripartite e distribuição por dose unitária.",
            "Comissão Intergestores Bipartite e distribuição coletiva."
          ],
          correct: 2,
          why: "A tripartite reúne as três esferas para essa pactuação. Na farmácia, a dose já sai individualmente identificada e pronta para administrar. Reunir os envios no carrinho é uma escolha de transporte.",
          feedback: [
            "A distribuição está certa. A presença da União na pactuação nacional exige considerar a terceira esfera de gestão.",
            "A comissão está certa. Na distribuição coletiva, o setor requisita a reposição de seu estoque. Aqui cada dose já saiu ligada a uma administração.",
            "A resposta acompanha quem participa da decisão e como o medicamento sai da farmácia.",
            "A bipartite pactua entre estado e municípios. O carrinho compartilhado transporta doses prontas organizadas para pessoas e horários específicos."
          ]
        }
      ]
    }
  ]
};

export {finalBlock};
