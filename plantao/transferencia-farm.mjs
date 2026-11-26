export const transferFarm = {
  "farm-validade": {
    id: "farm-validade-c",
    stem: "A central tem 5 caixas do lote A, que vence no dia 8, e 7 do B, que vence no dia 30 do mesmo mês. A Cirurgia usará 6 no dia 5, e a Hematologia, 4 no dia 15. Qual separação atende às duas alas e prioriza o primeiro vencimento?",
    choices: [
      "Cirurgia recebe 4 de A e 2 de B. Hematologia recebe 1 de A e 3 de B.",
      "Cirurgia recebe 5 de A e 1 de B. Hematologia recebe 4 de B.",
      "Cirurgia recebe 3 de A e 3 de B. Hematologia recebe 4 de B.",
      "Cirurgia recebe 2 de A e 4 de B. Hematologia recebe 3 de A e 1 de B."
    ],
    correct: 1,
    why: "No dia 5, os dois lotes ainda estão válidos. A Cirurgia pode usar todas as 5 caixas de A e completar com 1 de B. Para o dia 15, só o lote B serve.",
    feedback: [
      "A caixa de A reservada à Hematologia venceria sete dias antes do uso.",
      "As seis caixas da primeira ala aproveitam todo o lote curto e as quatro da segunda continuam válidas no seu dia de uso.",
      "Os pedidos seriam atendidos, mas duas caixas de A ficariam paradas enquanto a Cirurgia usaria caixas de validade mais longa.",
      "Três caixas de A chegariam ao dia de uso da Hematologia já vencidas."
    ]
  },
  "farm-rastreio": {
    id: "farm-rastreio-c",
    stem: "A central recebeu 30 caixas do lote Azul. Enviou 12 à Hematologia e 6 à Cirurgia. A Hematologia devolveu à central 3 caixas do Azul e 2 de outro lote. Sem consumo nem outras movimentações, qual saldo do Azul deve aparecer na central e na Hematologia, respectivamente?",
    choices: [
      "17 caixas na central e 7 na Hematologia.",
      "12 caixas na central e 12 na Hematologia.",
      "15 caixas na central e 7 na Hematologia.",
      "15 caixas na central e 9 na Hematologia."
    ],
    correct: 3,
    why: "Para o Azul, a central fica com 30 − 12 − 6 + 3 = 15. Na Hematologia ficam 12 − 3 = 9. As duas caixas do outro lote têm movimentação própria.",
    feedback: [
      "Esse saldo lança as cinco caixas devolvidas no Azul, embora só três tenham essa identificação.",
      "Esses eram os saldos logo depois das entregas. Falta lançar a devolução das três caixas do Azul.",
      "A central está correta. Na Hematologia, a saída do lote Azul foi de três caixas, não de cinco.",
      "Os dois saldos registram a devolução na origem e no destino, respeitando a identificação do lote."
    ]
  },
  "farm-dose": {
    id: "farm-dose-c",
    stem: "Dois pacotes têm nome de paciente. Em X, dois comprimidos juntos formam a quantidade prescrita para uma única tomada já identificada. Em Y, três comprimidos soltos cobrem três horários e ainda serão separados na enfermaria. Qual envio pode ser registrado como dose unitária?",
    choices: [
      "Somente X, pois a quantidade para uma tomada já está identificada e pronta.",
      "Somente Y, pois cada comprimido corresponde a um dos horários prescritos.",
      "Os dois, pois ambos os pacotes foram identificados com o nome do paciente.",
      "Nenhum, pois há mais de um comprimido dentro de cada pacote."
    ],
    correct: 0,
    why: "Uma dose pode reunir dois comprimidos. Em X, juntos, eles correspondem a uma administração pronta. Em Y, a enfermaria ainda precisa montar as tomadas.",
    feedback: [
      "Em X, o conjunto entregue corresponde à quantidade que a prescrição prevê para aquele horário.",
      "Y reúne tomadas futuras em um pacote e exige separação posterior por horário.",
      "O nome identifica o paciente. Só X também identifica e deixa pronta a tomada completa.",
      "O número de comprimidos depende do que foi prescrito para aquela administração."
    ]
  },
  "farm-capital": {
    id: "farm-capital-c",
    stem: "O hospital pode financiar um só projeto. Se escolher ampliar o estoque, deixa de fazer outro projeto. Entre as alternativas, uma evitaria R$ 4 mil de perdas e a outra, R$ 2.500, já descontadas as despesas de cada uma. O frete do estoque é R$ 700. Qual custo de oportunidade usar?",
    choices: [
      "R$ 700, pelo frete da ampliação escolhida.",
      "R$ 2.500, pelo menor dos ganhos alternativos.",
      "R$ 4.000, pelo maior ganho viável abandonado.",
      "R$ 6.500, pela soma dos ganhos dos dois projetos."
    ],
    correct: 2,
    why: "A melhor opção viável deixaria um ganho líquido de R$ 4 mil. O orçamento só permitiria uma alternativa à ampliação do estoque.",
    feedback: [
      "O frete é um desembolso do projeto escolhido. O custo de oportunidade mede um benefício que deixou de ser obtido.",
      "R$ 2.500 é o ganho da segunda opção. A primeira oferecia um ganho maior com a mesma verba disponível.",
      "O valor corresponde ao melhor uso alternativo que seria possível realizar.",
      "Somar os ganhos pressupõe que os dois projetos poderiam ser executados juntos, o que o orçamento impede."
    ]
  },
  "farm-equivalencia": {
    id: "farm-equivalencia-c",
    stem: "Dois processos de dispensação têm eficácia e segurança equivalentes demonstradas. O manual custa R$ 14 por atendimento. O automatizado custa R$ 300 fixos no mês mais R$ 8 por atendimento. Esses são os únicos custos que diferem. A partir de quantos atendimentos mensais o automatizado fica mais barato?",
    choices: ["22 atendimentos.", "51 atendimentos.", "38 atendimentos.", "50 atendimentos."],
    correct: 1,
    why: "Cada atendimento economiza R$ 6 no custo variável. Com 50, ambos custam R$ 700. No 51º, o automatizado passa a custar R$ 708 e o manual, R$ 714.",
    feedback: [
      "Com 22 atendimentos, o manual custa R$ 308 e o automatizado, R$ 476.",
      "No primeiro atendimento depois do empate, a economia variável já supera o custo fixo.",
      "Dividir o custo fixo por R$ 8 usa o custo de uma opção. A economia entre as duas é de R$ 6 por atendimento.",
      "Com 50 atendimentos há empate. A pergunta pede o primeiro volume em que o custo do automatizado é menor."
    ]
  },
  "farm-incremento": {
    id: "farm-incremento-c",
    stem: "Neste exercício, a comissão aceita pagar até R$ 2 mil por internação adicional evitada. Para grupos equivalentes no mesmo período, o cuidado atual custa R$ 10 mil e evita 10 internações. A custa R$ 14 mil e evita 14. B custa R$ 19 mil e evita 15. Em qual opção parar ao comparar os avanços sucessivos?",
    choices: [
      "Manter a atual. O avanço para A exigiria R$ 4 mil por internação adicional evitada.",
      "Adotar B. Comparada à atual, ela custa R$ 1.800 por internação adicional evitada.",
      "Adotar A. O primeiro avanço custa R$ 1 mil por ganho e o seguinte, R$ 5 mil.",
      "Adotar B. Passar de A para B acrescenta apenas R$ 1 mil por internação adicional evitada."
    ],
    correct: 2,
    why: "Da atual para A, gastar R$ 4 mil a mais evita quatro internações adicionais, a R$ 1 mil por internação. De A para B, os R$ 5 mil extras evitam apenas mais uma. Só o primeiro avanço cabe no limite do caso.",
    feedback: [
      "Os R$ 4 mil são o acréscimo total ao passar para A. É preciso dividi-los pelas quatro internações adicionais evitadas.",
      "R$ 1.800 é a comparação direta entre B e a atual. Ela esconde que, depois de A, cada ganho extra de B custa R$ 5 mil.",
      "A satisfaz o limite ao melhorar o cuidado atual. O ganho seguinte de B ultrapassa o teto deste exercício.",
      "R$ 1 mil é o custo por ganho do primeiro avanço. No segundo, a diferença de custo é R$ 5 mil para um único ganho."
    ]
  },
  "farm-destino": {
    id: "farm-destino-c",
    stem: "Na ala Norte, a farmácia atende à requisição do setor. O gasto só é atribuído aos pacientes depois da entrega. Na Sul, monta um pacote nominal com os vários horários de cada prescrição e transporta todos no mesmo carrinho. Como classificar as saídas para essas duas alas?",
    choices: [
      "Individualizadas nas duas alas.",
      "Coletivas nas duas alas.",
      "Individualizada na Norte e coletiva na Sul.",
      "Coletiva na Norte e individualizada na Sul."
    ],
    correct: 3,
    why: "Na Norte, o pedido original pertence ao setor. Na Sul, a separação já nasce da prescrição individual. O registro do gasto e o carrinho são etapas distintas da separação.",
    feedback: [
      "Na Norte, identificar quem usou o item depois da entrega não muda o destinatário da requisição da farmácia.",
      "Na Sul, o carrinho transporta vários pacotes, mas cada um foi separado para uma pessoa.",
      "A ordem está invertida. Norte pede por setor e Sul recebe pacotes separados por prescrição.",
      "A classificação acompanha quem originou a separação dos medicamentos em cada ala."
    ]
  },
  "farm-abc": {
    id: "farm-abc-c",
    stem: "Um item passou de caixas de 20 unidades a R$ 40 para caixas de 10 unidades a R$ 20. A farmácia consumiu 1.000 unidades em cada período, e o gasto com os demais itens permaneceu igual. O que acontece com a participação desse item na curva ABC de consumo?",
    choices: [
      "Dobra, porque o segundo período exige o dobro de caixas.",
      "Permanece igual, porque o total consumido continua valendo R$ 2.000.",
      "Cai à metade, porque cada caixa passou a custar R$ 20.",
      "Cai para um quarto, porque o preço e o conteúdo da caixa diminuíram."
    ],
    correct: 1,
    why: "Antes, foram 50 caixas × R$ 40. Depois, 100 caixas × R$ 20. O valor consumido continuou em R$ 2.000 e sua participação no gasto total ficou igual.",
    feedback: [
      "O número de caixas dobrou e o preço de cada caixa caiu à metade, mantendo o mesmo gasto.",
      "A troca de embalagem preservou o preço por unidade, o consumo do item e o gasto dos demais itens.",
      "Comparar apenas o preço de cada caixa desconsidera que agora são necessárias mais caixas.",
      "Multiplicar as duas reduções conta a embalagem duas vezes. O preço de uma unidade continuou em R$ 2."
    ]
  },
  "farm-desfecho": {
    id: "farm-desfecho-c",
    stem: "Em um exercício de custo-utilidade, A proporciona dois anos com índice de utilidade do estado de saúde de 0,75. B proporciona três anos com índice de 0,50. Os índices ficam constantes e o exercício não aplica desconto. Que comparação dos anos de vida ajustados pela qualidade (AVAQ) está correta?",
    choices: [
      "A ganha 0,25 AVAQ, pela diferença entre os índices de qualidade.",
      "B ganha 1 AVAQ, pela diferença entre os tempos de vida.",
      "Os dois geram 1,5 AVAQ ao ponderar o tempo pelo respectivo índice.",
      "B ganha 0,5 AVAQ porque o terceiro ano vale metade de um."
    ],
    correct: 2,
    why: "A gera 2 × 0,75 = 1,5 AVAQ. B gera 3 × 0,50 = 1,5 AVAQ. O ano adicional de B compensa, neste exemplo, o índice menor durante o período.",
    feedback: [
      "A diferença entre os índices é 0,25, mas a medida também incorpora o tempo vivido com cada índice.",
      "B tem um ano adicional de sobrevida bruta. A conta em AVAQ pondera todos os anos pela qualidade.",
      "A soma ajustada coincide, embora tempo e índice de qualidade sejam diferentes nos dois programas.",
      "O terceiro ano de B vale 0,5 AVAQ. Os primeiros dois também precisam ser comparados com os de A."
    ]
  },
  "farm-reposicao": {
    id: "farm-reposicao-c",
    stem: "Há 45 caixas disponíveis, sem pedidos em aberto. A ala usa 5 por dia. Do pedido até a entrega passam quatro dias completos de consumo. Para receber o material ainda com 10 caixas de reserva, quanto tempo a central pode esperar, no máximo, antes de pedir?",
    choices: [
      "Três dias. O pedido sai com 30 caixas disponíveis.",
      "Cinco dias. O pedido sai com 20 caixas disponíveis.",
      "Sete dias. O pedido sai com 10 caixas disponíveis.",
      "Quatro dias. O pedido sai com 25 caixas disponíveis."
    ],
    correct: 0,
    why: "A espera pela entrega consome 4 × 5 = 20 caixas. O pedido deve sair quando restarem 30, incluindo a reserva de 10. Para cair de 45 a 30 são três dias.",
    feedback: [
      "O saldo cai a 30 no terceiro dia. Depois de mais quatro dias de consumo, sobram exatamente as 10 caixas de reserva.",
      "Com 20 caixas no pedido, todo esse saldo acabaria durante a espera pela entrega.",
      "As 10 caixas são a reserva prevista para a chegada. Pedir quando restam só 10 seria tarde.",
      "Com 25 caixas ao emitir o pedido, sobrariam apenas 5 na chegada."
    ]
  },
  "farm-bloqueio": {
    id: "farm-bloqueio-c",
    stem: "A central conta 14 caixas liberadas e outras 5 segregadas por suspeita de dano, ainda em avaliação. Um técnico sugere dar baixa definitiva nas cinco para fazer o saldo físico coincidir com o saldo disponível. Como conciliar os registros enquanto a avaliação está pendente?",
    choices: [
      "Registrar 14 físicas e 14 disponíveis, retirando as segregadas da contagem.",
      "Registrar 19 físicas e 19 disponíveis, anotando a suspeita no histórico.",
      "Registrar 14 físicas e 9 disponíveis, subtraindo as segregadas dos dois saldos.",
      "Registrar 19 físicas e 14 disponíveis, identificando as cinco em avaliação."
    ],
    correct: 3,
    why: "As 19 caixas ainda estão na central. Cinco permanecem separadas até a decisão sobre a qualidade. A diferença entre os dois saldos é esperada e precisa ficar rastreável.",
    feedback: [
      "A contagem física deve encontrar também as cinco caixas que continuam na área segregada.",
      "A nota de suspeita no histórico não libera as cinco caixas para atender aos pedidos.",
      "Essa conta retira da contagem material presente e desconta o mesmo bloqueio mais de uma vez.",
      "Os dois registros conservam tanto a localização física quanto a condição de uso de cada caixa."
    ]
  },
  "farm-oncologia": {
    id: "farm-oncologia-c",
    stem: "Na revisão do cadastro hospitalar, o rótulo de um produto diz “doxorrubicina lipossomal”. A bula anexada à ficha identifica um pó liofilizado de doxorrubicina convencional. Que conferência deve anteceder a liberação dessa ficha?",
    choices: [
      "Confirmar o princípio ativo no rótulo e no documento, mantendo a bula anexada.",
      "Confrontar apresentação e registro do rótulo com a identificação na bula do produto.",
      "Confirmar que o lote está válido e conservar o documento mais recente da pasta.",
      "Comparar as vias citadas e aproveitar a bula convencional quando uma delas coincidir."
    ],
    correct: 1,
    why: "A bula anexada identifica um produto convencional específico. O cadastro precisa remeter à bula da apresentação efetivamente recebida, confirmada pelo rótulo e pelo registro.",
    feedback: [
      "O nome do princípio ativo pode coincidir entre apresentações diferentes.",
      "Conferir a identificação completa permite localizar o documento correspondente à apresentação recebida.",
      "Lote e validade ajudam a rastrear a caixa. Esses dados não demonstram que o documento anexado pertence ao produto.",
      "Uma via em comum também não comprova que as apresentações compartilham a mesma bula."
    ]
  }
};
