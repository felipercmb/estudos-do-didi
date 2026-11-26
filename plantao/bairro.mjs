import {crew,crewIds,thresholds,completedStages,fairReady} from "./tabuleiro.mjs";
import {generalBlocks,focusBlocks,blockById,tracks,levels,trackOf,originOf,unlocks,passed,radioOpen,requiredBlock,money,nextBlock,cardsByStatus} from "./trilha.mjs";
import {safe,action,navLink,titulo,portrait,tokenLabel,pips,routeFor,sound,unavailable} from "./ui.mjs";

const topicsByStage={
  "sus-1":"Conselho, território e instrumentos de planejamento",
  "farm-1":"Distribuição, validade e rastreabilidade",
  "sus-2":"Comissões, competências e Alma-Ata",
  "farm-2":"Dose unitária, curva ABC e desfechos",
  "sus-3":"Mapa da Saúde, relatórios e promoção da saúde",
  "farm-3":"Reposição, custo do estoque e equivalência",
  "sus-4":"Controle social, paridade e humanização",
  "farm-4":"Saldo bloqueado, custo incremental e validação",
  "final-ipe":"Controle social, estoque e farmacoeconomia",
};

function mapFigure(s, interact=true) {
  const fair=fairReady(s.world);
  const illustrations=crewIds.map(who=>{
    const n=completedStages(s.world[who]);
    if (!n) return "";
    if (who==="yuna") return `<span class="map-boxes" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
    if (who==="minho") return `<span class="map-bike fleet-${n}" aria-hidden="true">${portrait("minho")}</span>`;
    return `<span class="map-signal" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
  }).join("");
  return `<figure class="map-view ${fair?"is-fair":""}">
    <img class="town" src="./arte/${fair?"feira":"diorama"}.webp" width="1440" height="960" fetchpriority="high"
      alt="${fair?"Feira aberta sob o ipê, com bancas, bandeirolas e moradores.":"Mapa ilustrado do bairro do Ipê. Caminhos ligam a praça, o hospital e o armazém."}">
    <div class="map-upgrades" aria-hidden="true">${illustrations}</div>
    ${interact ? `<div class="map-pins">${crewIds.map(who=>`<a class="map-pin pin-${who}" href="#posto/${who}" aria-label="Visitar ${safe(crew[who].place)} com ${crew[who].name}"><i aria-hidden="true"></i><span>${crew[who].place}</span></a>`).join("")}</div>`:""}
  </figure>`;
}
function deliveryMeter(s,who) {
  return `<span class="meter-row">${pips(5,Math.min(5,s.world[who]),who)}<span>${Math.min(5,s.world[who])}/5<span class="sr"> serviços para a feira</span></span></span>`;
}
function nextStudyLink(s) {
  const k=nextBlock(s);
  if (!k) return navLink("Escolher um novo caso","trilha","gold");
  const r=s.runs[k], partial=r&&r.at<r.ids.length;
  if (r && !partial && blockById.has(k) && !passed(s,k)) return action("Praticar outra rodada","new-run",k,"gold");
  return navLink(partial?"Retomar meu plantão":k===focusBlocks[0].id?"Começar por atenção primária":"Começar um plantão",routeFor(k),"gold");
}
function overview(s) {
  const fair=fairReady(s.world), n=money(s);
  const count=focusBlocks.filter(b=>passed(s,b.id)).length;
  const anterior=s.runs[s.lastStudy], blocoAnterior=originOf(s,s.lastStudy);
  return `<section class="district-intro">
    <div class="intro-copy">
      <p class="kicker">Trilha do Johnny</p>
      <h1 tabindex="-1">Plantão Ipê</h1>
      <p>Treine os assuntos das duas provas de Farmácia do HC-UFG. Cada acerto dá uma jogada para preparar a feira do bairro.</p>
      <div class="intro-buttons">${nextStudyLink(s)}${n ? navLink("Usar minhas jogadas","equipe","on-dark") : `<a class="on-dark-link" href="#trilha">Explorar os plantões</a>`}</div>
      <span class="intro-detail">${count ? `${count} de ${focusBlocks.length} plantões da revisão concluídos` : "3 casos por plantão · cerca de 5 a 8 min"}</span>
      ${anterior&&anterior.at<anterior.ids.length&&blocoAnterior&&!blocoAnterior.position&&s.lastStudy!==nextBlock(s)?`<a class="on-dark-link" href="#${safe(routeFor(s.lastStudy))}">Retomar meu plantão complementar</a>`:""}
    </div>
    ${mapFigure(s)}
  </section>
  <section class="fair-section" aria-labelledby="feira-titulo">
    <div class="section-heading"><div><h2 id="feira-titulo">${fair?"A feira está aberta":"Prepare a Feira do Ipê"}</h2>
    <p>${fair?"O bairro chegou à praça. Você pode continuar as entregas, chamadas e montagens.":"Faça cinco serviços com cada personagem para ver a praça se transformar."}</p></div>
    ${n ? navLink(`Usar ${tokenLabel(n)}`,"equipe","secondary"):""}</div>
    <div class="people-list">${personRow(s,"yuna")}${personRow(s,"minho")}${personRow(s,"hana")}</div>
  </section>
  ${fair?`<section class="studio-invite"><img src="./arte/radio.webp" alt=""><div><h2>Rádio da Feira</h2><p>${radioOpen(s)?"A edição especial está no ar. Escolha qual personagem ouvir.":"A praça está pronta. Conclua o plantão de integração para abrir o microfone da feira."}</p></div>${radioOpen(s)?navLink("Entrar no estúdio","radio","primary"):navLink("Ver os plantões","trilha","secondary")}</section>`:""}
  <section class="dashboard-foot">
    <div><h2>Seu caderno de erros</h2><p>${cardsByStatus(s).length ? `${cardsByStatus(s).length} ${cardsByStatus(s).length===1?"cartão para retomar":"cartões para retomar"}. A próxima tentativa traz outro caso.` : "Se uma escolha pedir revisão, o raciocínio fica aqui para você testar em outro caso."}</p></div>
    ${navLink("Abrir flashcards","cartas","text")}
  </section>`;
}
function personRow(s,who) {
  const p=crew[who];
  return `<a href="#posto/${who}" class="person-choice tone-${who}">
    <div class="person-window">${portrait(who)}</div>
    <div class="person-copy"><h3>${p.name}</h3><p>${p.game}</p>${deliveryMeter(s,who)}</div>
  </a>`;
}
function blockCard(s,b) {
  const available=unlocks(s,b), done=passed(s,b.id), run=s.runs[b.id];
  const partial=run&&run.at<run.ids.length;
  const status=done ? `Concluído · melhor ${s.best[b.id]}/3` : partial ? `Em andamento · caso ${run.at+1}/3` : available ? "Disponível" : requiredBlock(b);
  const markup=`<span class="subject">${safe(b.subject??tracks[trackOf(b)].title)}</span><strong>${safe(b.title)}</strong><span class="stage-topics">${safe(b.topics??topicsByStage[b.id])}</span><span class="block-status">${safe(status)}</span>`;
  return available ? `<a class="study-stop ${done?"passed":"open"}" href="#bloco/${b.id}">${markup}</a>` : `<div class="study-stop locked"><span class="sr">Bloqueado.</span>${markup}</div>`;
}
function trail(s,section="") {
  const extra=section==="complementar";
  const switches=`<nav class="switcher course-switch" aria-label="Escolha a trilha"><a href="#trilha" ${extra?"":'aria-current="page"'}>Revisão das duas provas</a><a href="#trilha/complementar" ${extra?'aria-current="page"':""}>Plantões complementares</a></nav>`;
  if (!extra) {
    const stages=["Acesso e distribuição","Leis do SUS e oncologia","Promoção da saúde e custos","Cuidado e segurança","Vigilância e farmacologia","Gestão farmacêutica"];
    return `${titulo("Revisão das duas provas","Comece por atenção primária e redes do SUS ou pela distribuição hospitalar. Cada plantão traz três casos. Dois acertos abrem o próximo plantão daquela área.","Trilha do Johnny")}
      ${switches}<div class="study-path">${stages.map((stage,i)=>`<section class="path-level"><div class="level-no"><span>${i+1}</span></div>
        <div class="level-body"><h2>${safe(stage)}</h2><div class="stop-pair">${focusBlocks.slice(i*2,i*2+2).map(b=>blockCard(s,b)).join("")}</div></div></section>`).join("")}</div>
      ${focusBlocks.every(b=>passed(s,b.id))?`<div class="review-invite"><strong>Revisão das duas provas concluída</strong>${navLink("Fazer o plantão de integração","bloco/final-ipe","primary")}</div>`:""}`;
  }
  return `${titulo("Plantões complementares","Reforce os assuntos em quatro níveis e faça o plantão de integração. Cada bloco tem três casos.","Trilha do Johnny")}
    ${switches}
    <div class="study-path">${levels.map((level,i)=>`<section class="path-level">
      <div class="level-no"><span>${i+1}</span></div>
      <div class="level-body"><h2>${safe(level)}</h2><div class="stop-pair">${generalBlocks.filter(b=>b.level===i+1).map(b=>blockCard(s,b)).join("")}</div></div>
    </section>`).join("")}</div>`;
}
function team(s) {
  const n=money(s);
  return `${titulo(n?"Escolha sua jogada":"Conheça a equipe",n?`Você tem ${tokenLabel(n)}. Escolha uma atividade. A jogada é usada quando você termina o serviço.`:"Acerte um caso para liberar uma atividade. Cada personagem faz uma parte da feira.","Plantão Ipê")}
    <div class="crew-pages">${crewIds.map(who=>{
      const p=crew[who], progress=s.world[who], next=thresholds.find(t=>t>progress);
      return `<article class="crew-page tone-${who}">
        <div class="crew-scene">${portrait(who,false,"",p.pose)}</div>
        <div class="crew-story"><p class="subject">${p.name} <span class="hangul" lang="ko">${p.koreanName}</span> · ${p.role}</p><h2>${p.game}</h2><p>${p.intro}</p>
        <div class="next-project">${deliveryMeter(s,who)}<span>${next?`Próxima conquista • ${p.milestones[thresholds.indexOf(next)]}`:"Posto preparado para a feira"}</span></div>
        ${n?navLink(s.games[who]?"Retomar atividade":"Jogar com "+p.name,"jogo/"+who,"primary"):navLink("Visitar o posto","posto/"+who,"secondary")}</div>
      </article>`;
    }).join("")}</div>
    ${!n?`<div class="section-actions">${nextStudyLink(s)}</div>`:""}`;
}
function station(s,who) {
  const p=crewIds.includes(who)?crew[who]:null;
  if (!p) return unavailable("Posto não encontrado","Escolha um dos três postos do bairro.","equipe","Ver equipe");
  return `<div class="section-back"><a href="#bairro">Voltar ao bairro</a></div>
    <section class="station tone-${who}">
      <div class="station-person">${portrait(who,false,"",p.pose)}</div>
      <div class="station-details">${titulo(p.place,p.intro,p.name+" · "+p.role)}
      <ul class="milestones">${thresholds.map((t,i)=>`<li class="${s.world[who]>=t?"achieved":""}"><span>${s.world[who]>=t?"Feito":`${t} ${t===1?"serviço":"serviços"}`}</span>${p.milestones[i]}</li>`).join("")}</ul>
      <p class="help-line">${s.world[who]>=3?"Desafio liberado":"Ao concluir três serviços"} · ${p.unlock}.</p>
      ${money(s)>0 ? navLink(s.games[who]?"Retomar a atividade":p.game,"jogo/"+who,"primary") : `<p class="help-line">Cada acerto em um caso libera uma jogada.</p>${nextStudyLink(s)}`}
      </div>
    </section>`;
}
function celebration(s,id) {
  const rec=s.lastDelivery;
  if (!rec || rec.id !== id) return overview(s);
  const p=crew[rec.who], tier=thresholds.indexOf(rec.round);
  const title=rec.fair?"A Feira do Ipê abriu!":tier>=0?p.milestones[tier]:{yuna:"Carga pronta",minho:"Entrega concluída",hana:"Sinal recebido"}[rec.who];
  const k=s.lastStudy ?? nextBlock(s);
  return `<section class="celebration tone-${rec.who} ${rec.fair?"final-party":""}">
    <div class="celebration-art">${rec.fair?mapFigure(s,false):portrait(rec.who,true,"",p.donePose)}</div>
    <div class="celebration-copy"><p class="kicker">${p.name} · serviço ${rec.round}</p><h1 tabindex="-1">${safe(title)}</h1>
    <p>${safe(rec.fair?"O armazém abasteceu a praça, os malotes chegaram e a rádio chamou o bairro. A feira tomou conta do ipê.":p.finish[rec.round===1?0:1])}</p>
    ${rec.round===3?`<p class="service-unlock"><strong>Novo desafio liberado</strong><br>${p.unlock}.</p>`:""}
    ${deliveryMeter(s,rec.who)}
    ${rec.fair&&radioOpen(s)?navLink("Abrir a Rádio da Feira","radio","gold"):""}
    <div class="actions">${k?navLink("Voltar ao plantão",routeFor(k),"primary"):navLink("Ver plantões","trilha","primary")}
    ${money(s)?navLink("Escolher outra jogada","equipe","secondary"):navLink("Ver o bairro","bairro","secondary")}</div></div>
  </section>`;
}

function studio(s) {
  if (!radioOpen(s)) return unavailable("Rádio da Feira","Prepare cinco serviços em cada posto e conclua o plantão de integração para ouvir a edição especial.","bairro","Ver meu bairro");
  return `<div class="section-back"><a href="#bairro">Voltar ao bairro</a></div>
    <section class="radio-studio"><div class="studio-heading"><img src="./arte/radio.webp" alt="">
    ${titulo("Rádio da Feira","O microfone é seu. Escolha uma história para ouvir ou ler.","Edição especial · Feira do Ipê")}</div>
    <div class="studio-guests">${crewIds.map(who=>{const p=crew[who];return `<article class="studio-guest tone-${who}"><div class="studio-face">${portrait(who,true)}</div><div class="studio-voice">
      <p class="subject">${p.name}</p><h2>${safe(p.messageTitle)}</h2>${sound("Ouvir "+p.name,["ipe-radio-"+who])}
      <details><summary>Ler a mensagem</summary><p>${safe(p.message)}</p></details></div></article>`;}).join("")}</div></section>`;
}

export {overview,trail,team,station,celebration,studio};
