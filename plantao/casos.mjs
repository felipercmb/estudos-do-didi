import {crew} from "./tabuleiro.mjs";
import {cadernos} from "../conteudo.mjs";
import {briefings} from "./preparo.mjs";
import {leituras,leituraDoCaso} from "./leituras.mjs";
import {blockById,questions,concepts,levels,tracks,trackOf,originOf,unlocks,requiredBlock,score,money,passing,nextBlock,cardsByStatus,reviewKey,radioOpen} from "./trilha.mjs";
import {safe,action,navLink,sound,sources,routeFor,titulo,portrait,tokenLabel,pips,unavailable} from "./ui.mjs";

const letters = ["A","B","C","D"];
const provaDoPlantao={
  "sus-1":[2024,8,3,"Instrumentos de planejamento"],
  "sus-2":[2025,9,4,"Comissões intersetoriais"],
  "sus-3":[2024,7,3,"Planejamento ascendente"],
  "sus-4":[2025,1,2,"Atribuições do Conselho de Saúde"],
  "farm-1":[2024,40,8,"Distribuição hospitalar e registro por paciente"],
  "farm-2":[2024,29,7,"Interpretação de um desfecho em farmacoeconomia"],
  "farm-3":[2024,45,9,"Custo do capital investido no estoque"],
  "farm-4":[2025,44,11,"Validade e controle do estoque"],
  "final-ipe":[2025,27,8,"Comparação dos custos de tratamentos"],
};
function provaOficial(key) {
  const [year,number,page,topic]=provaDoPlantao[key],book=cadernos[year];
  return `<details class="exam-bridge"><summary>Praticar com a prova original do HC-UFG</summary>
    <div><strong>${safe(topic)}</strong><p>Farmácia · ingresso ${year} · questão ${number}, página ${page}. Resolva no caderno e depois confira sua escolha.</p>
    <div class="exam-links"><a href="${safe(book.prova)}#page=${page}" target="_blank" rel="noopener noreferrer">Abrir a questão no PDF</a>
    <a href="${safe(book.gabarito)}" target="_blank" rel="noopener noreferrer">Conferir o gabarito oficial</a></div></div></details>`;
}
const notasDeProva={
  "2024-8":"A prova aplicada em 2023 cobrava Plano de Saúde, Programação Anual e Relatório de Gestão. A redação de 2026 do art. 96 também enumera o Relatório Detalhado do Quadrimestre Anterior (RDQA).",
  "2024-23":"O enunciado remete à Lei 8.666/1993. Convite era uma modalidade daquela lei. As modalidades da Lei 14.133/2021 estão no art. 28.",
  "2024-40":"A banca considerou o estoque descentralizado no contexto da conta aberta. No exercício, observe se a saída pode ser atribuída a um paciente.",
  "2025-20":"A banca pediu o objetivo específico da promoção da alimentação adequada e saudável. Procure o cuidado com os agravos nutricionais, das carências alimentares ao sobrepeso.",
  "2025-42":"A alternativa D reúne os dois achados cobrados pela banca. Na bula da apresentação intravenosa convencional, a intensidade e a persistência importam. Mielossupressão persistente e insuficiência hepática grave são contraindicações.",
  "2025-44":"O gabarito usa PEPS para a falha descrita. Quando a decisão depende de qual lote vence antes, o critério específico é PVPS, primeiro que vence, primeiro que sai.",
};
function originaisDoFoco(block,topic) {
  const refs=block.units.filter(([id])=>!topic||topic===id).flatMap(([,items])=>items);
  const anos=[...new Set(refs.map(([year])=>year))].sort();
  return `<details class="exam-bridge focus-exams"><summary>${topic?"Onde este tema caiu no HC-UFG":"Praticar com as questões originais deste plantão"}</summary>
    <div>${anos.map(year=>{
      const book=cadernos[year], items=refs.filter(r=>r[0]===year).sort((a,b)=>a[1]-b[1]);
      return `<section><h3>Farmácia · ingresso ${year}</h3><ul>${items.map(([ano,n,p,title])=>{
        const note=notasDeProva[ano+"-"+n];
        return `<li><a href="${safe(book.prova)}#page=${p}" target="_blank" rel="noopener noreferrer">Q${n} · ${safe(title)}</a><span>Página ${p}</span>${note?`<p>${safe(note)}</p>`:""}</li>`;
      }).join("")}</ul><a href="${safe(book.gabarito)}" target="_blank" rel="noopener noreferrer">Gabarito oficial de ${year}</a></section>`;
    }).join("")}</div></details>`;
}
function example(block) {
  const brief=briefings[block.id];
  if (!brief) return "";
  return `<details class="briefing"><summary>Estudar um exemplo de 1 minuto</summary>
    <div class="briefing-body"><h2>${safe(brief.title)}</h2><p>${safe(brief.scene)}</p>
    ${sound("Ouvir o exemplo",["ipe-exemplo-"+block.id])}
    <details class="guided-reason"><summary>Ver o raciocínio</summary><p>${safe(brief.reasoning)}</p>
    ${sound("Ouvir o raciocínio",["ipe-raciocinio-"+block.id])}</details></div></details>`;
}
function context(s,key) {
  const isReview=key.startsWith("rever.");
  const concept = isReview ? concepts.get(key.slice(6)) : null;
  const block = originOf(s,key);
  return {isReview,block,concept};
}
function navigatorSide(s,key,run) {
  const {isReview,block}=context(s,key);
  const track=tracks[trackOf(block)], who=track.guide;
  const qty=run.ids.length;
  return `<aside class="case-aside tone-${who}">
    <div class="guide">${portrait(who)}<div><strong>${crew[who].name}</strong><span>${safe(block.subject??track.title)}</span></div></div>
    <span class="divider"></span>
    <p class="subject">${isReview?"Revisão aplicada":block.position?`Plantão ${block.position} · ${levels[block.level-1]}`:`Nível ${block.level} · ${levels[block.level-1]}`}</p>
    <h2>${safe(isReview?"Outro caso":block.title)}</h2>
    <p>${safe(isReview?"Aplique a regra do cartão a uma situação diferente.":block.intro)}</p>
    <div class="round-state">${run.answers.map((a,i)=>{
      const word=a===null?(i===run.at?"Atual":"A responder"):a===questions.get(run.ids[i]).correct?"Acerto":"Revisão";
      return `<span class="step ${a===null?(i===run.at?"active":""):a===questions.get(run.ids[i]).correct?"right":"wrong"}" aria-label="Caso ${i+1}. ${word}">${i+1}</span>`;
    }).join("")}</div>
    <span class="aside-hint">${isReview?"Uma nova decisão":`Acerte ${passing} de ${qty} para concluir`}</span>
  </aside>`;
}
function roundResult(s,key,run) {
  const {isReview,block}=context(s,key), hits=score(run), pass=isReview?hits===1:hits>=passing;
  const origem=isReview?s.runs[block.id]:null;
  const next=block.id==="final-ipe"?null:nextBlock(s,block.position?"provas":"complementar");
  const toReview=!isReview && run.ids.map(id=>questions.get(id)).find((q,i)=>q.correct!==run.answers[i] && s.cards[q.concept] && !s.cards[q.concept].known);
  const kicker=isReview?"Revisão do flashcard":block.title;
  const title=isReview?(pass?"Regra aplicada":"Cartão para retomar"):(pass?"Plantão concluído":"Hora de outra rodada");
  const lead=isReview?(pass?"Você usou a regra em um caso diferente. O cartão está entre os consolidados.":"O cartão guarda a última escolha e a explicação para a próxima tentativa."):
    (pass?block.id==="final-ipe"?"Você aplicou conceitos de Saúde Pública e de Farmácia Hospitalar no plantão de integração.":`Você acertou ${hits} dos 3 casos desta rodada.`:`Você acertou ${hits} de 3. Na próxima rodada, a equipe traz outra situação para cada conceito.`);
  return `<section class="case-result"><div class="result-mark ${pass?"success":""}" aria-hidden="true">${pass?"✓":"↻"}</div>${titulo(title,lead,kicker)}
    <ul class="result-list">${run.ids.map((id,i)=>{
      const q=questions.get(id), c=concepts.get(q.concept), hit=q.correct===run.answers[i];
      return `<li><span class="outcome ${hit?"hit":"miss"}">${hit?"Acerto":"Revisão"}</span><span>${safe(c.topic)}</span>${!hit?`<a href="#carta/${c.id}">Ver cartão</a>`:""}</li>`;
    }).join("")}</ul>
    <div class="actions">
      ${!pass&&!isReview?action("Praticar outros três casos","new-run",key,"primary")
        :isReview?navLink("Voltar aos cartões","cartas","primary")
        :next ? navLink("Abrir próximo plantão",routeFor(next),"primary") : navLink("Ver a trilha","trilha","primary")}
      ${origem?navLink(origem.at<origem.ids.length?"Continuar o plantão de origem":"Ver resultado do plantão de origem",routeFor(block.id),"secondary"):""}
      ${money(s)>0?navLink(`Jogar no bairro (${money(s)})`,"equipe","secondary"):""}
      ${pass&&!isReview?action("Refazer com outros casos","new-run",key,"text"):""}
    </div>
    ${toReview?`<div class="review-invite"><span><strong>Mais um caso sobre o que você errou</strong><br>${safe(concepts.get(toReview.concept).topic)}</span>${action("Testar em outra situação","test-card",toReview.concept,"secondary")}</div>`:""}
    ${!isReview&&block.id==="final-ipe"&&radioOpen(s)?`<div class="review-invite"><strong>A edição especial da feira está no ar.</strong>${navLink("Abrir a Rádio da Feira","radio","gold")}</div>`:""}
    ${!isReview&&block.level>=3?example(block):""}
    ${!isReview?(block.position?originaisDoFoco(block):provaOficial(key)):""}
    <a href="#bairro" class="pause-link">Pausar e voltar ao bairro</a></section>`;
}
function prompt(s,key,run) {
  const i=run.at, id=run.ids[i], q=questions.get(id), order=run.orders[i];
  const audio=["ipe-caso-"+id];
  order.forEach((idx,pos)=>audio.push("ipe-letra-"+letters[pos],"ipe-opcao-"+id+"-"+idx));
  const cut=q.stem.match(/^(.*[.!?])\s+([^.!?]+\?)$/s);
  const scene=cut?.[1]??"", ask=cut?.[2]??q.stem;
  return `<div class="case-sheet"><div class="case-topline"><span class="kicker">Caso ${i+1} de ${run.ids.length}</span>${sound("Ouvir questão",audio)}</div>
    ${scene?`<p class="case-scene" id="cenario">${safe(scene)}</p>`:""}
    <h1 class="case-prompt" tabindex="-1" id="enunciado" ${scene?'aria-describedby="cenario"':""}>${safe(ask)}</h1>
    <form id="escolha" data-key="${safe(key)}" data-run="${safe(run.id)}" data-at="${i}">
      <fieldset aria-labelledby="enunciado" ${scene?'aria-describedby="cenario"':""}><legend class="sr">Escolha uma alternativa</legend>
      ${order.map((canonical,pos)=>`<label class="choice">
        <input type="radio" name="opcao" value="${canonical}" required><span class="letter" aria-hidden="true">${letters[pos]}</span><span><span class="sr">Alternativa ${letters[pos]}. </span>${safe(q.choices[canonical])}</span>
      </label>`).join("")}</fieldset>
      <div class="actions"><button type="submit" class="bt primary">Conferir resposta</button><a class="bt text" href="#bairro">Pausar</a></div>
    </form></div>`;
}
function miniCard(c,ctx) {
  return `<details class="saved-flash"><summary>Virar o flashcard salvo</summary><div class="flash-paper">
    <strong>${safe(c.card.front)}</strong><p>${safe(c.card.back)}</p><p class="cue">${safe(c.card.cue)}</p>
    ${sound("Ouvir cartão",["ipe-verso-"+c.id])}
    ${action("Aplicar a regra em outro caso","practice-mistake","","secondary",ctx)}</div></details>`;
}
function referenciaComentada(caso) {
  const id=leituraDoCaso(caso.concept,caso.id);
  if (!id) return "";
  const leitura=leituras[id], fonte=concepts.get(id).source;
  return `<details class="rule-reader"><summary>${safe(leitura.label??"Entender a norma em palavras simples")}</summary>
    <div class="rule-page"><h2>${safe(leitura.title)}</h2>
      <dl>${leitura.passages.map(([ref,text])=>`<div><dt>${safe(ref)}</dt><dd>${safe(text)}</dd></div>`).join("")}</dl>
      <div class="rule-foot">${sound("Ouvir o comentário",["ipe-leitura-"+id])}
        <a href="${safe(fonte.url)}" target="_blank" rel="noopener noreferrer">Texto oficial · ${safe(fonte.label)}</a></div>
    </div></details>`;
}
function feedback(s,key,run) {
  const i=run.at, q=questions.get(run.ids[i]), pick=run.answers[i], c=concepts.get(q.concept), hit=pick===q.correct;
  const origin=originOf(s,key);
  const audio=hit ? ["ipe-resposta-"+q.id] : ["ipe-revisao-"+q.id+"-"+pick,"ipe-resposta-"+q.id];
  const ctx=`data-key="${safe(key)}" data-run="${safe(run.id)}" data-at="${i}"`;
  return `<article class="case-sheet feedback ${hit?"correct":"incorrect"}">
    <div class="case-topline"><span class="kicker">Caso ${i+1} de ${run.ids.length}</span>${sound("Ouvir explicação",audio)}</div>
    <h1 tabindex="-1">${hit?"Acertou!":"Vamos rever a decisão"}</h1>
    <div class="answer-explainer"><span class="subject">Resposta correta</span>
      <h2>${safe(q.choices[q.correct])}</h2><p>${safe(q.why)}</p></div>
    ${hit?`<div class="earned"><span class="token-icon" aria-hidden="true"></span><strong>Você ganhou uma jogada no bairro.</strong></div>`
      : `<div class="your-pick"><strong>Sua escolha</strong><p>${safe(q.choices[pick])}</p><p>${safe(q.feedback[pick])}</p></div>${miniCard(c,ctx)}`}
    <div class="actions">${hit?action("Escolher uma ação","next-play","","gold",ctx):""}
      ${action(hit?"Guardar jogada e seguir":(i===run.ids.length-1?"Ver resultado":"Continuar o plantão"),"next-case","",hit?"secondary":"primary",ctx)}</div>
    ${referenciaComentada(q)}
    <details class="reason-list"><summary>Conferir as alternativas e a fonte</summary>
      <ol type="A">${run.orders[i].map(j=>`<li><strong>${safe(q.choices[j])}</strong><p>${safe(q.feedback[j])}</p></li>`).join("")}</ol>${sources(c)}</details>
    ${origin?.position?originaisDoFoco(origin,q.concept):""}
  </article>`;
}
function study(s,key) {
  const {block,isReview,concept}=context(s,key);
  if (!block) return unavailable("Plantão não encontrado","Escolha um plantão na trilha.");
  if (!isReview&&!unlocks(s,block)) return unavailable("Este plantão ainda está fechado",requiredBlock(block));
  if (isReview&&!s.cards[concept.id]) return unavailable("Cartão ainda não registrado","Os erros dos plantões formam seu caderno.","cartas","Ver flashcards");
  const run=s.runs[key];
  if (!run) return unavailable("O plantão está pronto","Abra a trilha para começar.");
  if (run.at===run.ids.length) return roundResult(s,key,run);
  const subtitle=block.position?`Revisão das provas · Plantão ${block.position}`:tracks[trackOf(block)].title;
  return `<div class="case-breadcrumb"><a href="#trilha${block.position?"":"/complementar"}">Plantões</a><span aria-hidden="true">/</span><span>${safe(subtitle)}</span></div>
    <div class="study-workspace"><div class="study-column">
      ${!isReview && run.at===0 && run.answers[0]===null && block.level<=2 ? example(block):""}
      ${run.answers[run.at]===null?prompt(s,key,run):feedback(s,key,run)}
      ${!isReview && run.answers[run.at]!==null && block.level>=3 ? example(block):""}
    </div>${navigatorSide(s,key,run)}</div>`;
}
function cardBook(s,filter) {
  const known=filter==="consolidados", pending=cardsByStatus(s), done=cardsByStatus(s,true), ids=known?done:pending;
  return `${titulo("Caderno de flashcards","Leia a frente, tente explicar a regra em voz alta e vire o cartão. Um acerto em outro caso consolida o conceito.","Trilha do Johnny")}
    <div class="switcher"><a href="#cartas" ${known?"":'aria-current="page"'}>Para praticar (${pending.length})</a><a href="#cartas/consolidados" ${known?'aria-current="page"':""}>Consolidados (${done.length})</a></div>
    ${ids.length?`<ul class="notebook-list">${ids.map(id=>{
      const c=concepts.get(id), block=originOf(s,reviewKey(id));
      return `<li><a href="#carta/${id}"><span class="notebook-tab" aria-hidden="true"></span><span class="entry-text"><span class="subject">${safe(block.subject??tracks[trackOf(block)].title)}</span><strong>${safe(c.topic)}</strong></span><span class="entry-open">Abrir</span></a></li>`;
    }).join("")}</ul>`:
      `<section class="notebook-empty"><h2>${known?"Nenhum cartão consolidado ainda":done.length?"Revisão em dia":"Seus cartões começam no plantão"}</h2>
        <p>${known?"Ao acertar outro caso sobre um erro, o cartão vem para cá.":"Quando uma resposta pedir revisão, você encontrará aqui a regra, a explicação e outra situação para resolver."}</p>
        ${navLink("Ver plantões","trilha","primary")}</section>`}`;
}
function cardPage(s,id,flipped) {
  const c=concepts.get(id), card=s.cards[id];
  if (!c || !card) return unavailable("Cartão ainda não registrado","Resolva um plantão para formar seu caderno.","cartas","Ver flashcards");
  const q=questions.get(card.question);
  const origem=originOf(s,reviewKey(id));
  return `<section class="reading-page">
    <div class="section-back"><a href="#cartas${card.known?"/consolidados":""}">Voltar aos flashcards</a></div>
    <div class="flash-sheet ${flipped?"flipped":""}">
      <div class="case-topline"><span class="kicker">${safe(c.topic)}</span>${sound(flipped?"Ouvir explicação":"Ouvir cartão",["ipe-"+(flipped?"verso-":"frente-")+id])}</div>
      <h1 tabindex="-1">${safe(c.card.front)}</h1>
      ${flipped?`<div class="flip-back"><p>${safe(c.card.back)}</p><p class="cue">${safe(c.card.cue)}</p></div>`:""}
      ${action(flipped?"Ver só a frente":"Virar cartão","flip-card",id,flipped?"secondary":"primary")}
    </div>
    ${flipped?`<details class="reason-list"><summary>Rever o caso que gerou este cartão</summary>
      <p>${safe(q.stem)}</p><p><strong>Você escolheu</strong> ${safe(q.choices[card.pick])}</p><p>${safe(q.feedback[card.pick])}</p>
      <p><strong>Resposta correta</strong> ${safe(q.choices[q.correct])}</p><p>${safe(q.why)}</p>${sources(c)}</details>`:""}
    <div class="actions">${action("Praticar em outro caso","test-card",id,"primary")}${navLink("Voltar ao caderno","cartas","text")}</div>
    ${flipped?referenciaComentada(q):""}
    ${flipped&&origem?.position?originaisDoFoco(origem,id):""}
  </section>`;
}

export {study,cardBook,cardPage};
