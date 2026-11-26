import { cadernos, fontes, gruposDeProva, leis, licoes } from "./conteudo.mjs";
import { perguntas, temasDoSimulado } from "./perguntas.mjs";
import { provas } from "./provas.mjs";

const letras = ["A", "B", "C", "D"];
const storageKey = "estudos-do-didi.progresso.v1";
const main = document.getElementById("conteudo");
const player = document.getElementById("player");
const status = document.getElementById("status");
const porId = new Map(perguntas.map(pergunta => [pergunta.id, pergunta]));
const porTema = new Map(licoes.map(licao => [licao.id, perguntas.filter(pergunta => pergunta.tema === licao.id)]));
const porLicao = new Map(licoes.map(licao => [licao.id, licao]));
const rotas = ["inicio", "aprender", "leis", "treino", "flashcards", "provas", "fontes"];
let estado = carregarProgresso();
let mostrarMenu = false;
let cartaAtiva = null;
let cartaVirada = false;
let mostrarRevisados = false;
let amostraVirada = false;
let anoAtivo = "2025";
let grupoAtivo = "todos";
let faixaDeAudio = "";

function texto(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);
}

function carregarProgresso() {
  let salvo = {};
  try { salvo = JSON.parse(localStorage.getItem(storageKey) || "{}") || {}; }
  catch { /* O estudo continua disponível na sessão atual. */ }
  const cartaSalva = salvo.cartas && typeof salvo.cartas === "object" ? salvo.cartas : {};
  const cartas = Object.fromEntries(Object.entries(cartaSalva).filter(([id, carta]) =>
    porId.has(id) && carta && Number.isInteger(carta.escolhida) && carta.escolhida >= 0 && carta.escolhida < 4
  ).map(([id, carta]) => [id, {
    escolhida: carta.escolhida,
    revisada: carta.revisada === true,
    ordem: Number.isFinite(carta.ordem) ? carta.ordem : 0,
  }]));
  const treinoSalvo = salvo.treino;
  let treino = null;
  if (["licao", "rapido", "tema", "simulado"].includes(treinoSalvo?.tipo) &&
      Array.isArray(treinoSalvo.ids) && treinoSalvo.ids.length >= 1 && treinoSalvo.ids.length <= 10 &&
      treinoSalvo.ids.every(id => porId.has(id))) {
    const respostas = treinoSalvo.ids.map((_, i) => {
      const resposta = treinoSalvo.respostas?.[i];
      return Number.isInteger(resposta) && resposta >= 0 && resposta < 4 ? resposta : null;
    });
    const limite = respostas.includes(null) ? respostas.indexOf(null) : respostas.length;
    const posicao = Number.isInteger(treinoSalvo.posicao) ? Math.min(limite, Math.max(0, treinoSalvo.posicao)) : 0;
    treino = { tipo: treinoSalvo.tipo, ids: treinoSalvo.ids, respostas, posicao };
  }
  return {
    licao: porLicao.has(salvo.licao) ? salvo.licao : licoes[0].id,
    concluidas: Array.isArray(salvo.concluidas) ? [...new Set(salvo.concluidas.filter(id => porLicao.has(id)))] : [],
    tema: porTema.has(salvo.tema) ? salvo.tema : "todos",
    cartas,
    treino,
  };
}

function salvar() {
  try { localStorage.setItem(storageKey, JSON.stringify(estado)); }
  catch { /* A progressão no documento continua em memória. */ }
}

function rotaAtual() {
  const fragmento = location.hash.slice(1);
  return rotas.includes(fragmento) ? fragmento : "inicio";
}

function navegar(rota) {
  if (rota === rotaAtual()) {
    renderizar(true);
    return;
  }
  location.hash = rota;
}

function anunciar(mensagem) {
  status.textContent = mensagem;
}

function button(label, action, value = "", variant = "") {
  return `<button type="button" class="button ${variant}" data-acao="${action}" data-valor="${texto(value)}">${texto(label)}</button>`;
}

function link(label, url, className = "") {
  return `<a class="${className}" href="${texto(url)}" target="_blank" rel="noopener noreferrer">${texto(label)}</a>`;
}

function ouvir(clip) {
  return `<button class="button" type="button" data-audio="${texto(clip)}">
    <span class="audio-icon" aria-hidden="true">🔊</span> <span data-audio-label>Ouvir</span>
  </button>`;
}

function linksDasFontes(ids) {
  return `<div class="row source-links">${ids.map(id => link(...fontes[id])).join("")}</div>`;
}

function heading(title, subtitle = "") {
  return `<header class="page-heading"><h1 tabindex="-1">${texto(title)}</h1>
    ${subtitle ? `<p class="muted measure">${texto(subtitle)}</p>` : ""}</header>`;
}

function cartasPendentes() {
  return Object.values(estado.cartas).filter(carta => !carta.revisada).length;
}

function inicio() {
  const emAndamento = estado.treino && estado.treino.posicao < estado.treino.ids.length;
  const titulo = estado.concluidas.length ? "Continuar as lições" : "Começar uma lição";
  return `<section class="hero">
    <div class="hero-copy stack">
      <p class="context">Residência em Farmácia do HC-UFG</p>
      <h1 tabindex="-1"><span>Saúde Pública,</span> <span>um assunto por vez</span></h1>
      <p>Ouça um exemplo e pratique com uma pergunta. Cinco minutos já dão para começar.</p>
      <div class="row actions">
        <a class="button gold" href="./plantao/">Jogar a trilha do Johnny</a>
        ${emAndamento ? button("Continuar o treino", "retomar") : `<a class="button" href="#aprender">${titulo}</a>`}
      </div>
    </div>
    <div class="demo">
      <div class="demo-card" data-lado="${amostraVirada ? "resposta" : "pergunta"}" aria-live="polite">
        <p><strong>Experimente um flashcard</strong></p>
        <h2>${amostraVirada ? "Conselho de Saúde" : "Quem acompanha a aplicação dos recursos do SUS?"}</h2>
        ${amostraVirada ? "<p>O Conselho é permanente e deliberativo. Ele acompanha a execução da política de saúde, incluindo os gastos.</p>" : ""}
        ${button(amostraVirada ? "Ver a pergunta" : "Virar cartão", "amostra")}
      </div>
    </div>
  </section>
  <div class="progress-line">
    <label for="progresso">${estado.concluidas.length} de ${licoes.length} lições concluídas</label>
    <progress id="progresso" value="${estado.concluidas.length}" max="${licoes.length}"></progress>
  </div>
  <h2 class="section-top">O que você quer estudar?</h2>
  <ul class="shortcut-list">
    <li><a class="shortcut" href="#leis"><h3>Consultar uma lei</h3><p>Artigos em linguagem simples e questões ligadas a cada norma.</p></a></li>
    <li><a class="shortcut" href="#treino"><h3>Fazer questões</h3><p>Treino rápido por tema e simulado com 10 perguntas.</p></a></li>
    <li><a class="shortcut" href="#flashcards"><h3>Rever flashcards</h3><p>${cartasPendentes() ? `${cartasPendentes()} para revisar agora.` : "Retome os conceitos das questões que pediram revisão."}</p></a></li>
  </ul>`;
}

function aprender() {
  const licao = porLicao.get(estado.licao);
  const indice = licoes.indexOf(licao);
  const concluida = estado.concluidas.includes(licao.id);
  return heading("Lições curtas", "Cada lição tem um exemplo, a ideia para guardar e uma pergunta.") + `
    <div class="study-layout">
      <article class="surface stack wide-gap" aria-labelledby="licao-titulo">
        <div class="stack">
          <p class="muted small">Lição ${indice + 1} de ${licoes.length}${concluida ? " · Concluída" : ""}</p>
          <h2 id="licao-titulo">${texto(licao.title)}</h2>
          <div class="row">${ouvir("licao-" + licao.id)}</div>
          <p class="measure">${texto(licao.scene)}</p>
          <p class="cue"><strong>${texto(licao.key)}</strong></p>
        </div>
        <details class="study-details">
          <summary>Aprofundar este assunto</summary>
          <ul>${licao.details.map(([titulo, detalhe]) => `<li><strong>${texto(titulo)}</strong><br>${texto(detalhe)}</li>`).join("")}</ul>
          ${linksDasFontes(licao.sources)}
        </details>
        <div class="row">
          ${button("Praticar uma pergunta", "praticar-licao", licao.id, "primary")}
          <a class="button quiet" href="#inicio">Pausar por agora</a>
        </div>
      </article>
      <details class="surface lesson-index">
        <summary>Escolher uma lição</summary>
        <ol>${licoes.map(item => `<li><button type="button" data-acao="mudar-licao" data-valor="${item.id}"
          ${item.id === licao.id ? 'aria-current="step"' : ""}>
          ${texto(item.short)}${estado.concluidas.includes(item.id) ? ' <span class="checkmark" aria-label="Concluída">✓</span>' : ""}
        </button></li>`).join("")}</ol>
      </details>
    </div>`;
}

function normalizar(str) {
  return str.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

function buscaChave(texto) {
  return normalizar(texto).replace(/(?<=\d)[.\s](?=\d)/g, "");
}

function listaDeLeis(filtro = "") {
  const palavras = buscaChave(filtro).trim().split(/\s+/);
  const encontradas = leis.filter(lei => {
    const indice = buscaChave([lei.title, lei.articles, lei.use, lei.clue, ...lei.points.flat()].join(" "));
    return palavras.every(palavra => indice.includes(palavra));
  });
  if (!encontradas.length) return '<p class="surface">Tente o número da lei ou um assunto, como conselho ou vigilância.</p>';
  return encontradas.map(lei => `<details class="law">
    <summary><span class="law-heading"><strong>${texto(lei.title)}</strong><span class="small muted">${texto(lei.articles)}</span></span></summary>
    <div class="law-body stack">
      <p class="measure">${texto(lei.use)}</p>
      <div class="row">${ouvir("lei-" + lei.id)}${button("Treinar esta norma", "praticar-lei", lei.lesson)}</div>
      <dl class="law-points">${lei.points.map(([artigo, detalhe]) => `<div><dt>${texto(artigo)}</dt><dd>${texto(detalhe)}</dd></div>`).join("")}</dl>
      <p class="cue"><strong>Pista para a prova</strong><br>${texto(lei.clue)}</p>
      ${linksDasFontes(porLicao.get(lei.lesson).sources)}
    </div>
  </details>`).join("");
}

function biblioteca() {
  return heading("Leis do SUS", "Abra uma norma, veja os artigos em linguagem simples e pratique o assunto.") + `
    <div class="field"><label for="busca-lei">Buscar lei ou assunto</label>
      <input id="busca-lei" type="search" placeholder="Ex.: 8.142, Conselho ou RENAME" autocomplete="off">
    </div>
    <div id="lista-leis" class="law-list">${listaDeLeis()}</div>`;
}

function seletorDeTemas(id, value) {
  return `<select id="${id}"><option value="todos">Misturar assuntos</option>
    ${licoes.map(licao => `<option value="${licao.id}" ${value === licao.id ? "selected" : ""}>${texto(licao.short)}</option>`).join("")}</select>`;
}

function menuDeTreino() {
  const retomavel = estado.treino && estado.treino.posicao < estado.treino.ids.length;
  return heading("Questões de Saúde Pública", "Responda uma por vez. Cada resposta que pedir revisão vai para os flashcards.") + `
    <div class="game-entry"><div><h2>Plantão Ipê</h2><p>Onze plantões com novos casos sobre os temas das duas provas de Farmácia do HC-UFG.</p></div><a class="button" href="./plantao/">Jogar a trilha do Johnny</a></div>
    <div class="surface reader stack wide-gap">
      <div class="field"><label for="tema-treino">Assunto do treino</label>${seletorDeTemas("tema-treino", estado.tema)}</div>
      <div class="row">
        ${button("Treinar 3 questões", "treino-rapido", "", "primary")}
        ${button("Treinar 4 questões", "treino-tema")}
        ${retomavel ? button("Retomar treino anterior", "retomar") : ""}
      </div>
    </div>
    <div class="surface reader stack practice-extra">
      <h2>Simulado de 10 questões</h2>
      <p class="measure">Assuntos variados e dois pontos por acerto, como no bloco de Saúde Pública do edital.</p>
      <div class="row">${button("Iniciar simulado", "simulado", "", "primary")}<a class="button" href="#provas">Provas da Verbena</a></div>
    </div>`;
}

function explicacao(pergunta, mostrarRotulo = false) {
  return `<p class="card-answer">${mostrarRotulo ? '<span class="small">Resposta certa</span><br>' : ""}<strong>${texto(pergunta.opcoes[pergunta.correta])}</strong></p>
    <p class="measure">${texto(pergunta.explicacao)}</p>
    <p class="measure"><strong>Pista para lembrar</strong><br>${texto(pergunta.pista)}</p>
    <div class="row">${ouvir("resposta-" + pergunta.id)}
      ${link(fontes[pergunta.fonte][0] + " · " + pergunta.artigo, fontes[pergunta.fonte][1])}</div>`;
}

function questaoAtual(treino) {
  const pergunta = porId.get(treino.ids[treino.posicao]);
  const resposta = treino.respostas[treino.posicao];
  const respondida = resposta !== null;
  const certa = resposta === pergunta.correta;
  const nome = treino.tipo === "simulado" ? "Simulado" : treino.tipo === "licao" ? "Prática da lição" : "Treino";
  return heading(nome, porLicao.get(pergunta.tema).short) + `
    <div class="question-pane stack">
      <div class="row split">
        <p class="card-counter">Questão ${treino.posicao + 1} de ${treino.ids.length}</p>
        ${button("Opções de treino", "opcoes-treino", "", "quiet")}
      </div>
      ${respondida ? `
        <section class="answer-card stack ${certa ? "correct" : ""}" aria-labelledby="retorno">
          <h2 id="retorno" tabindex="-1">${certa ? "Resposta certa" : "Flashcard salvo"}</h2>
          <p class="measure muted">${texto(pergunta.enunciado)}</p>
          ${certa ? "" : `<p>Você marcou <strong>${texto(pergunta.opcoes[resposta])}</strong>.</p>`}
          ${explicacao(pergunta, !certa)}
        </section>
        <div class="row">
          ${button(treino.tipo === "licao" ? "Concluir lição" : treino.posicao === treino.ids.length - 1 ? "Ver resultado" : "Próxima questão", "avancar-treino", "", "primary")}
          ${certa ? "" : button("Ver flashcard", "abrir-carta", pergunta.id)}
          <a class="button quiet" href="#inicio">Pausar por agora</a>
        </div>` : `
        <form id="responder" class="surface stack">
          <div class="row">${ouvir("pergunta-" + pergunta.id)}</div>
          <fieldset>
            <legend tabindex="-1" id="enunciado">${texto(pergunta.enunciado)}</legend>
            <div class="options">${pergunta.opcoes.map((opcao, indice) => `<label class="option">
              <input type="radio" name="resposta" value="${indice}" required>
              <b aria-hidden="true">${letras[indice]}.</b><span>${texto(opcao)}</span>
            </label>`).join("")}</div>
          </fieldset>
          <div class="row">
            <button class="button primary" type="submit">Conferir resposta</button>
            <a class="button quiet" href="#inicio">Pausar por agora</a>
          </div>
        </form>`}
    </div>`;
}

function resultado(treino) {
  const acertos = treino.ids.filter((id, indice) => porId.get(id).correta === treino.respostas[indice]).length;
  return heading("Treino concluído") + `<section class="surface reader stack">
    <p class="result-value">${acertos} de ${treino.ids.length} respostas certas</p>
    ${treino.tipo === "simulado" ? `<p>${acertos * 2} de 20 pontos</p>` : ""}
    <div class="row">
      ${cartasPendentes() ? '<a class="button primary" href="#flashcards">Rever flashcards</a>' : ""}
      ${button("Escolher outro treino", "opcoes-treino")}
      <a class="button quiet" href="#aprender">Voltar às lições</a>
    </div>
  </section>`;
}

function treino() {
  if (mostrarMenu || !estado.treino) return menuDeTreino();
  return estado.treino.posicao === estado.treino.ids.length
    ? resultado(estado.treino) : questaoAtual(estado.treino);
}

function flashcards() {
  const pendentes = cartasPendentes();
  const revisados = Object.keys(estado.cartas).length - pendentes;
  const opcoes = Object.entries(estado.cartas)
    .filter(([, carta]) => carta.revisada === mostrarRevisados)
    .sort((a, b) => a[1].ordem - b[1].ordem);
  if (!opcoes.some(([id]) => id === cartaAtiva)) {
    cartaAtiva = opcoes[0]?.[0] ?? null;
    cartaVirada = false;
  }
  const pergunta = porId.get(cartaAtiva);
  const introducao = heading("Seus flashcards", "Tente lembrar a resposta e depois vire o cartão.") +
    '<p class="game-deck-link"><a href="./plantao/#cartas">Abrir os flashcards do Plantão Ipê</a></p>';
  const controle = `<div class="row split">
    <p class="card-counter">${pendentes} para rever · ${revisados} revisados</p>
    ${revisados ? button(mostrarRevisados ? "Ver pendentes" : "Ver revisados", "alternar-cartas") : ""}
  </div>`;
  if (!pergunta) return introducao + `<div class="surface reader stack">${controle}
    <p>${pendentes + revisados ? "Você revisou todos os cartões pendentes." : "Quando uma questão pedir revisão, ela aparece aqui com a resposta explicada."}</p>
    <div><a class="button primary" href="#treino">Ir para as questões</a></div>
  </div>`;
  const ficha = estado.cartas[cartaAtiva];
  return introducao + `<div class="reader stack">${controle}
    <article class="${cartaVirada ? "answer-card" : "surface card-front"} stack">
      <p class="muted small">${texto(porLicao.get(pergunta.tema).short)}</p>
      <h2 id="lado-carta" tabindex="-1">${cartaVirada ? "Resposta certa" : texto(pergunta.enunciado)}</h2>
      ${cartaVirada
        ? `<p class="measure">${texto(pergunta.enunciado)}</p><p>Você marcou <strong>${texto(pergunta.opcoes[ficha.escolhida])}</strong>.</p>${explicacao(pergunta)}`
        : `<div class="row">${ouvir("pergunta-" + pergunta.id)}${button("Virar cartão", "virar-carta", "", "primary")}</div>`}
    </article>
    ${cartaVirada ? `<div class="row">
      ${mostrarRevisados ? "" : button("Já entendi", "entendi", cartaAtiva, "primary")}
      ${button(mostrarRevisados ? "Próximo cartão" : "Rever depois", "adiar", cartaAtiva)}
      ${button("Ver a pergunta", "virar-carta")}
    </div>` : ""}
  </div>`;
}

function materiais() {
  const lista = provas.filter(([ano, , grupo]) => String(ano) === anoAtivo && (grupoAtivo === "todos" || grupo === grupoAtivo));
  return heading("Provas da Verbena", "Questões de Saúde Pública comentadas das turmas de 2023 a 2025, com o gabarito final.") + `
    <div class="fields">
      <div class="field"><label for="ano-prova">Ano de ingresso</label><select id="ano-prova">
        ${Object.keys(cadernos).reverse().map(ano => `<option ${ano === anoAtivo ? "selected" : ""}>${ano}</option>`).join("")}
      </select></div>
      <div class="field"><label for="grupo-prova">Tema da prova</label><select id="grupo-prova">
        <option value="todos">Todos os temas</option>
        ${Object.entries(gruposDeProva).map(([grupo, nome]) => `<option value="${grupo}" ${grupo === grupoAtivo ? "selected" : ""}>${texto(nome)}</option>`).join("")}
      </select></div>
    </div>
    <div class="archive-list">${lista.length ? lista.map(([ano, numero, , pagina, gabarito, titulo, comentario]) => `
      <details class="archive">
        <summary><span class="archive-year">Q${String(numero).padStart(2, "0")}</span> ${texto(titulo)}</summary>
        <div class="law-body stack">
          <p><strong>${gabarito === "X" ? "Questão anulada" : "Gabarito oficial " + gabarito}</strong></p>
          <p class="measure">${texto(comentario)}</p>
          <div class="row">${ouvir(`prova-${ano}-${numero}`)}
            ${link("Abrir caderno", cadernos[ano].prova + "#page=" + pagina)}
            ${link("Gabarito final", cadernos[ano].gabarito)}
          </div>
        </div>
      </details>`).join("") : '<p class="surface">Escolha outro ano ou tema para ver as questões.</p>'}</div>`;
}

function bibliografia() {
  return heading("Fontes do estudo") + `
    <section class="surface reader stack">
      <h2>O edital do HC-UFG</h2>
      <p class="measure">As lições seguem os assuntos de Saúde Pública do Anexo IV. O item 7.1.3 explica o recorte para alterações legislativas. Em uma questão que nomeie uma norma, leia a versão indicada.</p>
      ${linksDasFontes(["edital","processo"])}
      <h2>Textos oficiais</h2>
      <ul>${Object.entries(fontes).filter(([id]) => !["edital", "processo"].includes(id)).map(([, fonte]) => `<li>${link(...fonte)}</li>`).join("")}</ul>
      <p class="muted measure">Seu progresso e os flashcards ficam neste navegador.</p>
    </section>`;
}

function renderizar(foco = false) {
  const rota = rotaAtual();
  const tela = { inicio, aprender, leis: biblioteca, treino, flashcards, provas: materiais, fontes: bibliografia }[rota];
  player.pause();
  main.innerHTML = tela();
  for (const item of document.querySelectorAll("[data-nav]")) {
    if (item.dataset.nav === (rota === "provas" ? "treino" : rota)) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }
  const badge = document.getElementById("card-count");
  badge.hidden = cartasPendentes() === 0;
  badge.textContent = cartasPendentes();
  atualizarBotoesDeAudio();
  if (foco) {
    main.querySelector("h1")?.focus({preventScroll:true});
    window.scrollTo({top:0});
  }
}

function iniciarTreino(itens, tipo) {
  estado.treino = {tipo, ids: itens.map(item => item.id), posicao: 0, respostas: itens.map(() => null)};
  mostrarMenu = false;
  salvar();
  navegar("treino");
}

function embaralhar(itens) {
  const resultado = [...itens];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
}

function proximaQuestao() {
  const treino = estado.treino;
  if (!treino || treino.respostas[treino.posicao] === null) return;
  if (treino.tipo === "licao") {
    const id = porId.get(treino.ids[0]).tema;
    if (!estado.concluidas.includes(id)) estado.concluidas.push(id);
    estado.licao = licoes[licoes.findIndex(licao => licao.id === id) + 1]?.id ?? id;
    estado.treino = null;
    salvar();
    anunciar("Lição concluída.");
    navegar("aprender");
    return;
  }
  treino.posicao += 1;
  salvar();
  renderizar();
  (document.getElementById("enunciado") ?? main.querySelector("h1"))?.focus();
}

function atualizarBotoesDeAudio() {
  for (const controle of main.querySelectorAll("[data-audio]")) {
    controle.querySelector("[data-audio-label]").textContent = controle.dataset.audio === faixaDeAudio && !player.paused
      ? "Pausar áudio" : "Ouvir";
  }
}

async function tocar(clip) {
  if (faixaDeAudio === clip && !player.paused) {
    player.pause();
    return;
  }
  if (faixaDeAudio !== clip) {
    faixaDeAudio = clip;
    player.src = "./audio/" + encodeURIComponent(clip) + ".mp3";
  }
  if (player.ended) player.currentTime = 0;
  try { await player.play(); }
  catch (error) {
    if (error.name === "AbortError") return;
    anunciar("Áudio indisponível nesta tentativa. Toque em Ouvir para tentar novamente.");
    atualizarBotoesDeAudio();
  }
}

for (const evento of ["play", "pause", "ended"]) player.addEventListener(evento, atualizarBotoesDeAudio);
document.addEventListener("visibilitychange",()=>{
  if (document.hidden) player.pause();
});
window.addEventListener("pagehide",()=>player.pause());
main.addEventListener("toggle",event=>{
  const painel=event.target;
  if (!player.paused && painel instanceof HTMLDetailsElement && !painel.open &&
      [...painel.querySelectorAll("[data-audio]")].some(botao=>botao.dataset.audio===faixaDeAudio)) player.pause();
},true);

function atualizarCartao(id, revisar) {
  const carta = estado.cartas[id];
  if (!carta) return;
  if (revisar) carta.revisada = true;
  carta.ordem = Date.now();
  cartaAtiva = null;
  cartaVirada = false;
  salvar();
  anunciar(revisar ? "Cartão revisado." : "Cartão movido para o fim da fila.");
  renderizar(true);
}

const acoes = {
  amostra() {
    amostraVirada = !amostraVirada;
    renderizar();
    main.querySelector('[data-acao="amostra"]').focus();
  },
  "mudar-licao"(id) {
    if (!porLicao.has(id)) return;
    estado.licao = id;
    salvar();
    renderizar(true);
  },
  "praticar-licao"(id) { iniciarTreino(porTema.get(id).slice(0, 1), "licao"); },
  "praticar-lei"(id) { iniciarTreino(porTema.get(id), "tema"); },
  "treino-rapido"() {
    iniciarTreino(embaralhar(porTema.get(estado.tema) ?? perguntas).slice(0, 3), "rapido");
  },
  "treino-tema"() {
    iniciarTreino(embaralhar(porTema.get(estado.tema) ?? perguntas).slice(0, 4), "tema");
  },
  simulado() {
    const selecao = temasDoSimulado.map(tema => embaralhar(porTema.get(tema))[0]);
    iniciarTreino(embaralhar(selecao), "simulado");
  },
  "opcoes-treino"() { mostrarMenu = true; renderizar(true); },
  retomar() { mostrarMenu = false; navegar("treino"); },
  "avancar-treino": proximaQuestao,
  "abrir-carta"(id) {
    cartaAtiva = id;
    cartaVirada = true;
    mostrarRevisados = false;
    navegar("flashcards");
  },
  "virar-carta"() {
    cartaVirada = !cartaVirada;
    renderizar();
    document.getElementById("lado-carta")?.focus();
  },
  "alternar-cartas"() {
    mostrarRevisados = !mostrarRevisados;
    cartaAtiva = null;
    renderizar(true);
  },
  entendi(id) { atualizarCartao(id, true); },
  adiar(id) { atualizarCartao(id, false); },
};

main.addEventListener("click", event => {
  const audio = event.target.closest("[data-audio]");
  if (audio) {
    void tocar(audio.dataset.audio);
    return;
  }
  const botao = event.target.closest("[data-acao]");
  if (botao) acoes[botao.dataset.acao]?.(botao.dataset.valor);
});

main.addEventListener("submit", event => {
  if (event.target.id !== "responder") return;
  event.preventDefault();
  const treino = estado.treino;
  const escolha = new FormData(event.target).get("resposta");
  if (!treino || escolha === null || treino.respostas[treino.posicao] !== null) return;
  const indice = Number(escolha);
  const pergunta = porId.get(treino.ids[treino.posicao]);
  treino.respostas[treino.posicao] = indice;
  if (indice !== pergunta.correta) {
    estado.cartas[pergunta.id] = { escolhida: indice, revisada: false, ordem: Date.now() };
    anunciar("A explicação foi salva nos seus flashcards.");
  } else anunciar("Resposta certa.");
  salvar();
  renderizar();
  document.getElementById("retorno")?.focus();
});

main.addEventListener("input", event => {
  if (event.target.id === "busca-lei") {
    player.pause();
    document.getElementById("lista-leis").innerHTML = listaDeLeis(event.target.value);
  }
});

main.addEventListener("change", event => {
  const { id, value } = event.target;
  if (id === "tema-treino") {
    estado.tema = value;
    salvar();
  }
  if (id === "ano-prova" || id === "grupo-prova") {
    if (id === "ano-prova") anoAtivo = value;
    else grupoAtivo = value;
    renderizar();
    document.getElementById(id)?.focus();
  }
});

document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({block:"start"});
});
window.addEventListener("hashchange", () => renderizar(true));
renderizar();
