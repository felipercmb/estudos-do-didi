import {crew,crewIds,adjacent,streetMap,remainingStops,cargoPlan,shapeAt,cellsAt,radioPlan,signal,ports,coordinate} from "./tabuleiro.mjs";
import {money,nextBlock} from "./trilha.mjs";
import {safe,navLink,sound,routeFor,titulo,portrait,unavailable} from "./ui.mjs";

function control(label,move,value="",disabled=false) {
  return `<button type="button" class="puzzle-control" data-move="${move}" data-value="${safe(value)}"${disabled?" disabled":""}>${safe(label)}</button>`;
}
function hintBtn() {
  return '<button type="button" class="puzzle-control hint-control" data-action="hint">Pedir uma pista</button>';
}
function miniShape(shape) {
  const width=Math.max(...shape.map(([x])=>x))+1, height=Math.max(...shape.map(([,y])=>y))+1;
  return `<span class="mini-shape" aria-hidden="true" style="--w:${width};--h:${height}">${shape.map(([x,y],i)=>`<i class="${i===0?"peg":""}" style="grid-column:${x+1};grid-row:${y+1}"></i>`).join("")}</span>`;
}
function describeShape(shape) {
  const [pinX]=shape[0];
  return shape.slice(1).map(([x,y])=>{
    const dx=x-pinX, parts=[];
    if (y) parts.push((y===1?"uma casa":y+" casas")+" abaixo");
    if (dx) parts.push((Math.abs(dx)===1?"uma casa":Math.abs(dx)+" casas")+(dx>0?" à direita":" à esquerda"));
    return parts.join(" e ");
  }).join("; ");
}
function cargo(g,hint,motion) {
  const p=cargoPlan(g.seed,g.round), filled={};
  for (const piece of g.placements) for (const pos of cellsAt(p,piece.key,piece.turns,piece.anchor)) filled[pos] = piece.key;
  return `<div class="workbench cargo-work">
    <div class="bench-head"><strong>Estrado de carga</strong><span>${g.placements.length}/${p.keys.length} volumes</span></div>
    <div class="crates" role="group" aria-label="Volumes para encaixar">${p.keys.map(key=>{
      const placed=g.placements.some(p=>p.key===key), selected=g.selected===key;
      const shape=shapeAt(p.pieces[key],selected?g.turns:0);
      return `<button class="crate-choice crate-${key} ${selected?"selected":""}" type="button" data-move="select" data-value="${key}" ${placed?"disabled":""} aria-pressed="${selected}" aria-label="Volume ${key}${placed?", encaixado":""}. Outras casas a partir do pino: ${describeShape(shape)}.">
        ${miniShape(shape)}<span>${placed?"✓ ":""}${key}</span></button>`;
    }).join("")}</div>
    <div class="wood-frame"><div class="packing-grid" role="group" aria-label="Casas do estrado" aria-describedby="teclas-do-jogo" data-board="yuna" data-width="${p.width}" style="--cols:${p.width}">
    ${Array.from({length:p.width*p.height},(_,i)=>{
      const blocked=p.blocks.includes(i), piece=filled[i], occupied=Boolean(blocked||piece);
      const name=coordinate(i,p.width);
      const arriving=piece && motion?.move==="place" && g.placements.at(-1)?.key===piece;
      return `<button type="button" data-move="place" data-value="${i}" data-cell="${i}" class="packing-cell ${blocked?"hole":""} ${piece?"crate-"+piece+" placed":""} ${arriving?"arriving":""} ${hint?.cell===i?"hint-cell":""}" aria-disabled="${occupied}" ${occupied?'tabindex="-1"':""} aria-label="${safe(name)}, ${blocked?"vão do estrado":piece?"ocupada pelo volume "+piece:"livre"}">${piece?`<b aria-hidden="true">${piece}</b>`:blocked?"":'<i aria-hidden="true"></i>'}</button>`;
    }).join("")}</div></div>
    <p class="board-caption peg-explanation"><i aria-hidden="true"></i> O ponto escuro é o pino. Toque na casa onde ele deve ficar.</p>
    <div class="puzzle-tools">${control("Girar volume","rotate")}${control("Desfazer","undo","",g.placements.length===0)}${hintBtn()}</div>
  </div>`;
}
function road(g,hint,motion) {
  const p=streetMap(g.seed,g.round), at=g.history.at(-1), prev=g.history.at(-2)??at;
  const left=remainingStops(p,g.history), double=p.second!==null, neighbors=adjacent(at,4,4);
  const cellNames={"B":"Base","P":"Posto"};
  const routeText=left.length ? double?(left.length===2?"Busque os dois malotes":"Falta um malote"):"Busque o malote" : double?"Leve os dois malotes ao posto":"Leve o malote ao posto";
  return `<div class="workbench road-work">
    <div class="bench-head"><strong>${routeText}</strong><span>${g.history.length-1} ${g.history.length===2?"rua":"ruas"}</span></div>
    <div class="street-frame"><div class="street-grid" role="group" aria-label="Ruas do bairro" aria-describedby="teclas-do-jogo" data-board="minho" data-width="4">
    ${p.grid.map((type,i)=>{
      const possible=neighbors.includes(i)&&type!=="#", here=i===at;
      const parcel=i===p.pickup||i===p.second;
      const label=parcel ? (g.history.includes(i)?"Retirado":double?(i===p.pickup?"Malote 1":"Malote 2"):"Malote") : cellNames[type]??"";
      const prop=type==="#"?"obra":i===p.end?"posto":parcel&&!g.history.includes(i)?"malote":"";
      const paths=type==="#"?"":adjacent(i,4,4).map((next,dir)=>{
        if(next<0||p.grid[next]==="#") return "";
        const ridden=g.history.some((v,t)=>t>0&&((g.history[t-1]===i&&v===next)||(g.history[t-1]===next&&v===i)));
        return `<i class="street-track track-${dir}${ridden?" ridden":""}"></i>`;
      }).join("");
      return `<button type="button" class="street-cell ${type==="#"?"closed":"open-street"} ${possible?"neighbor":""} ${here?"bike-here":""} ${g.history.includes(i)?"visited":""} ${hint?.cell===i?"hint-cell":""}" data-cell="${i}" data-move="ride" data-value="${i}" aria-disabled="${!possible}" ${possible?"":'tabindex="-1"'} aria-label="${coordinate(i,4)}, ${here?"Minho está aqui, ":""}${type==="#"?"rua fechada":label||"rua"}${possible?", pode pedalar":""}">
        <span class="street-network" aria-hidden="true">${paths}</span>${prop?`<img class="street-prop prop-${prop}" src="./arte/${prop}.webp" alt="">`:""}
        ${label?`<span class="street-sign" aria-hidden="true">${safe(label)}</span>`:""}${possible&&!label?'<span class="road-dot" aria-hidden="true"></span>':""}</button>`;
    }).join("")}
    <span class="bike-piece ${motion?"pedaling":""}" style="--x:${at%4};--y:${Math.floor(at/4)};--dx:${prev%4-at%4};--dy:${Math.floor(prev/4)-Math.floor(at/4)}" aria-hidden="true">${portrait("minho")}</span>
    </div></div>
    <div class="puzzle-tools">${control("Voltar uma rua","undo","",g.history.length<=1)}${hintBtn()}</div>
  </div>`;
}
function radio(g,hint,motion) {
  const p=radioPlan(g.seed,g.round), {live,secondOn,mainOn}=signal(p,g.wires), dirs=["norte","leste","sul","oeste"];
  const side=p.secondPort===1?"superior":"inferior";
  const antennas=Number(mainOn)+Number(secondOn), all=p.second===null?1:2;
  return `<div class="workbench radio-work"><div class="bench-head"><strong class="radio-title"><img src="./arte/radio.webp" alt="">Mesa de sintonia</strong><span>${g.clicks} ${g.clicks===1?"giro":"giros"}</span></div>
    <div class="radio-case"><div class="radio-port source-port" style="--row:${Math.floor(p.start/3)}" aria-hidden="true"><i></i></div>
    <div class="radio-port receiver-port ${mainOn?"on":""}" style="--row:${Math.floor(p.end/3)}" aria-hidden="true"><i></i></div>
    ${p.second!==null?`<div class="extra-port extra-${side} ${secondOn?"on":""}" style="--col:${p.second%3}" aria-hidden="true"></div>`:""}
    <div class="wire-grid" data-board="hana" data-width="3" role="group" aria-label="Conexões do rádio" aria-describedby="teclas-do-jogo">
    ${g.wires.map((mask,i)=>{
      const active=live.has(i);
      const pipe=ports.map((bit,j)=>mask&bit?`<i class="arm arm-${j}"></i>`:"").join("");
      return `<button type="button" data-cell="${i}" data-move="tune" data-value="${i}" class="wire-cell ${active?"live":""} ${motion?.cell===i?"turning":""} ${hint?.cell===i?"hint-cell":""}" aria-label="${coordinate(i,3)}, ${dirs.filter((_,j)=>mask&ports[j]).join(" e ")}${active?", com sinal":""}${i===p.start?", entrada pela esquerda":""}${i===p.end?", saída pela direita":""}${i===p.second?", segunda saída "+side:""}. Girar"><span aria-hidden="true">${pipe}<i class="hub"></i></span></button>`;
    }).join("")}</div></div>
    <div class="signal-readout"><span class="${live.size?"receiving":""}">Sinal em ${live.size} ${live.size===1?"peça":"peças"}</span><strong>${antennas}/${all} ${all===1?"antena":"antenas"} no ar</strong></div>
    <p class="board-caption">Entrada na linha ${Math.floor(p.start/3)+1} · saída na linha ${Math.floor(p.end/3)+1}${p.second===null?"":` · segunda saída ${side} na coluna ${p.second%3+1}`}</p>
    <div class="puzzle-tools">${hintBtn()}</div>
  </div>`;
}
function activity(s,who,hint=null,notice="",motion=null) {
  const p=crewIds.includes(who)?crew[who]:null;
  if (!p) return unavailable("Atividade não encontrada","Escolha quem vai fazer o próximo serviço.","equipe","Ver equipe");
  if (!money(s) || !s.games[who]) {
    const k=nextBlock(s);
    return unavailable("Ganhe uma jogada no plantão","Cada resposta certa dá uma jogada. Você pode guardar várias e escolher a atividade depois.",k?routeFor(k):"trilha",k?"Abrir meu plantão":"Ver plantões");
  }
  const g=s.games[who];
  return `<div class="section-back"><a href="#equipe">Ver as três atividades</a></div>
    <article class="game-layout tone-${who}" data-game="${who}" data-id="${safe(g.id)}" data-rev="${g.rev}">
      <div class="game-brief"><p class="kicker">${p.name} · serviço ${g.round+1}</p><h1 tabindex="-1">${p.game}</h1>
        <p>${g.round>=3?p.advanced:p.instruction}</p>${sound("Ouvir instruções",["ipe-jogo-"+who+(g.round>=3?"-avancado":"")])}<div class="game-portrait">${portrait(who,false,"",p.pose)}</div>
      </div>
      <div class="game-play">${({yuna:cargo,minho:road,hana:radio})[who](g,hint,motion)}
      <p id="game-notice" class="play-notice ${notice||hint?.text?"visible":""}" tabindex="-1">${safe(notice||hint?.text||"")}</p>
      <p id="teclas-do-jogo" class="board-keys">No teclado, percorra as casas com as setas. Pressione Enter ou Espaço para jogar na casa escolhida.</p></div>
    </article>`;
}

export {activity};
