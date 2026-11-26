import {susBlocks} from "./sus.mjs";
import {farmBlocks} from "./farmacia.mjs";
import {transferSus} from "./transferencia-sus.mjs";
import {transferFarm} from "./transferencia-farm.mjs";
import {finalBlock} from "./final.mjs";
import {roteiro} from "./roteiro.mjs";
import {novosSus} from "./foco-sus.mjs";
import {novosHospital} from "./foco-hospital.mjs";
import {novosAplicada} from "./foco-aplicada.mjs";
import {crewIds, previousCrew, crewKey, totalServices, fairReady, shuffle, newPuzzle, puzzleMove, streetMap, cargoPlan, radioPlan, turnWire, availableCargo, adjacent} from "./tabuleiro.mjs";

const tracks = {
  sus: {title:"Leis do SUS", brief:"Participação, planejamento e decisões de gestão.", guide:"hana"},
  farm: {title:"Farmácia hospitalar", brief:"Distribuição, estoques e escolhas no hospital.", guide:"yuna"},
  final: {title:"Plantão de integração", brief:"As duas áreas no mesmo caso.", guide:"minho"},
};
const levels = ["Reconhecer", "Distinguir", "Aplicar", "Decidir", "Integrar"];
const extraCases={...transferSus,...transferFarm};
const generalBlocks = [...susBlocks, ...farmBlocks, finalBlock].map(b=>({...b,concepts:b.concepts.map(c=>
  extraCases[c.id] ? {...c,variants:[...c.variants,extraCases[c.id]]} : c
)}));
const catalog=new Map([...generalBlocks.flatMap(b=>b.concepts),...novosSus,...novosHospital,...novosAplicada].map(c=>[c.id,c]));
const previousInTrack=new Map();
const focusBlocks=roteiro.map((b,i)=>{
  const prerequisite=previousInTrack.get(b.track);
  previousInTrack.set(b.track,b.id);
  const subject=b.subject??(b.track==="sus"?"Saúde Pública":"Farmácia hospitalar");
  return {...b, subject, position:i+1, prerequisite, concepts:b.units.map(([id])=>{
    const concept=catalog.get(id);
    if (!concept) throw new Error(`Tema ausente no roteiro: ${id}`);
    return concept;
  })};
});
const blocks=[...generalBlocks,...focusBlocks];
const blockById = new Map(blocks.map(b => [b.id,b]));
const concepts = new Map();
const questions = new Map();
for (const block of blocks) {
  for (const concept of block.concepts) {
    if (concepts.has(concept.id)) continue;
    concepts.set(concept.id, {...concept, block:block.id});
    for (const v of concept.variants) questions.set(v.id, {...v, concept:concept.id, block:block.id});
  }
}
const studyOrder = susBlocks.flatMap((b,i) => [b.id, farmBlocks[i].id]).concat(finalBlock.id);
const focusOrder=focusBlocks.map(b=>b.id).concat(finalBlock.id);
const trackOf = block => block.track??block.id.split("-")[0];
const reviewKey = conceptId => "rever." + conceptId;
const passing = 2;
const worldInitial = () => ({yuna:0, minho:0, hana:0});
const money = state => Object.values(state.seen).reduce((sum, fact) => sum + fact.hits, 0) - totalServices(state.world);
const answeredCount = state => Object.values(state.seen).reduce((sum,fact) => sum + fact.times,0);
const passed = (state,id) => (state.best[id] ?? 0) >= passing;
const radioOpen = state => fairReady(state.world) && passed(state,finalBlock.id);

function unlocks(state, block) {
  if (block.position) return !block.prerequisite || passed(state,block.prerequisite);
  if (block.id === finalBlock.id) return (passed(state,"sus-4") && passed(state,"farm-4")) || focusBlocks.every(b=>passed(state,b.id));
  return block.level === 1 || passed(state,`${trackOf(block)}-${block.level-1}`);
}
function requiredBlock(block) {
  if (block.prerequisite) return "Conclua “"+blockById.get(block.prerequisite).title+"”.";
  if (block.id === finalBlock.id) return "Conclua a revisão das duas provas ou o nível 4 das duas trilhas complementares.";
  return `Conclua o nível ${block.level-1} de ${tracks[trackOf(block)].title}.`;
}
function starter() {
  return {version:1, seen:{}, best:{}, cards:{}, runs:{}, world:worldInitial(), games:{}, lastDelivery:null, lastStudy:null};
}
const nonnegative = x => Number.isSafeInteger(x) && x >= 0;
function validRun(key, r) {
  const conceptId = key.startsWith("rever.") ? key.slice(6) : null;
  const block = blockById.get(key);
  if (!r || typeof r.id !== "string" || !Array.isArray(r.ids) || !Array.isArray(r.orders) || !Array.isArray(r.answers)) return false;
  const size = conceptId ? 1 : block?.concepts.length;
  if (!size || r.ids.length !== size || r.answers.length !== size || r.orders.length !== size) return false;
  if (!r.ids.every((id,i) => {
    const q = questions.get(id);
    const order = r.orders[i];
    return q && q.concept === (conceptId ?? block.concepts[i].id) && Array.isArray(order) &&
      order.length === 4 && [...order].sort().join("") === "0123" && order.every(Number.isInteger);
  })) return false;
  if (!nonnegative(r.at) || r.at > size) return false;
  return r.answers.every((a,i) =>
    (a === null || (Number.isInteger(a) && a >= 0 && a < 4)) &&
    (i >= r.at || a !== null) && (i <= r.at || a === null));
}
function validGame(who, game) {
  if (!game || game.who !== who || typeof game.id !== "string" ||
      !nonnegative(game.seed) || !nonnegative(game.round) || !nonnegative(game.rev)) return false;
  if (who === "minho") {
    const board = streetMap(game.seed,game.round);
    return Array.isArray(game.history) && game.history[0] === board.start &&
      game.history.every((v,i,a) => nonnegative(v) && v < 16 && board.grid[v] !== "#" &&
        (!i || adjacent(a[i-1],4,4).includes(v)));
  }
  if (who === "hana") {
    const pattern=radioPlan(game.seed,game.round).initial;
    return nonnegative(game.clicks) && Array.isArray(game.wires) && game.wires.length===9 &&
      game.wires.every((m,i)=>{
        let v=pattern[i];
        for(let t=0;t<4;t++){if(v===m)return true;v=turnWire(v);}
        return false;
      });
  }
  const plan = cargoPlan(game.seed,game.round);
  if (!Array.isArray(game.placements) || game.placements.length >= plan.keys.length ||
      !plan.keys.includes(game.selected) || !nonnegative(game.turns) || game.turns > 3) return false;
  const placed = [];
  for (const piece of game.placements) {
    if (!piece || !plan.keys.includes(piece.key) || !nonnegative(piece.turns) || piece.turns>3 ||
        !nonnegative(piece.anchor) || piece.anchor >= plan.width * plan.height ||
        !availableCargo(plan, placed, piece.key, piece.turns, piece.anchor)) return false;
    placed.push(piece);
  }
  return !placed.some(p => p.key === game.selected);
}

function restore(raw) {
  const s = starter();
  if (!raw || raw.version !== 1) return s;
  for (const [id,v] of Object.entries(raw.seen ?? {})) {
    if (questions.has(id) && v && nonnegative(v.times) && nonnegative(v.hits) && v.hits <= v.times && nonnegative(v.last)) s.seen[id] = v;
  }
  for (const [id,v] of Object.entries(raw.best ?? {})) if (blockById.has(id) && nonnegative(v) && v <= 3) s.best[id] = v;
  for (const [id,c] of Object.entries(raw.cards ?? {})) {
    const q=questions.get(c?.question);
    if (q?.concept === id && nonnegative(c.pick) && c.pick < 4 && nonnegative(c.order)) {
      const card={...c};
      if (!blockById.get(card.origin)?.concepts.some(topic=>topic.id===id)) delete card.origin;
      s.cards[id]=card;
    }
  }
  for (const [id,r] of Object.entries(raw.runs ?? {})) if (validRun(id,r)) s.runs[id] = r;
  if (Object.hasOwn(s.runs, raw.lastStudy)) s.lastStudy = raw.lastStudy;
  for (const who of crewIds) {
    const count=raw.world?.[who]??raw.world?.[previousCrew[who]];
    if (nonnegative(count)) s.world[who]=count;
  }
  if (money(s) < 0) s.world=worldInitial();
  for (const who of crewIds) {
    const saved=raw.games?.[who]??raw.games?.[previousCrew[who]];
    if (!saved || crewKey(saved.who)!==who) continue;
    const game={...saved,who};
    if (validGame(who,game) && game.round===s.world[who]) s.games[who]=game;
  }
  const deliveryWho=crewKey(raw.lastDelivery?.who);
  if (deliveryWho && typeof raw.lastDelivery.id === "string" && raw.lastDelivery.round === s.world[deliveryWho]) {
    s.lastDelivery={...raw.lastDelivery,who:deliveryWho};
  }
  return s;
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function nextQuestion(state, concept, avoid, preferred=0) {
  const variants=concept.variants;
  const candidates=[...variants.slice(preferred),...variants.slice(0,preferred)].filter(q=>q.id!==avoid);
  return candidates.sort((a,b) => {
    const aSeen=state.seen[a.id], bSeen=state.seen[b.id];
    return (aSeen?.times ?? 0)-(bSeen?.times ?? 0) || (aSeen?.last ?? 0)-(bSeen?.last ?? 0);
  })[0].id;
}

function startRun(state, key, again = false) {
  const isReview = key.startsWith("rever.");
  const concept = isReview ? concepts.get(key.slice(6)) : null;
  const block = blockById.get(key);
  if (isReview ? !concept || !state.cards[concept.id] : !block || !unlocks(state,block)) return false;
  const previous = state.runs[key];
  const repeatsMistake = isReview && previous?.answers[0]===null &&
    !state.cards[concept.id].known && previous.ids[0]===state.cards[concept.id].question;
  if (previous && !repeatsMistake && (!again || previous.answers.some(a=>a===null))) {
    state.lastStudy = key;
    return true;
  }
  const selected = isReview ? [concept] : block.concepts;
  const preferred=block?.position ? (block.level===4?2:Number(block.level>1)) : 0;
  const ids = selected.map((c,i) => {
    const card = state.cards[c.id];
    const avoid = isReview ? (card.known && previous ? previous.ids[i] : card.question) : previous?.ids[i]??(!card?.known?card?.question:undefined);
    return nextQuestion(state,c,avoid,preferred);
  });
  state.runs[key]={id:makeId(), ids, at:0, orders:ids.map(() => shuffle([0,1,2,3])), answers:ids.map(() => null)};
  state.lastStudy=key;
  return true;
}

function score(run) {
  return run.answers.reduce((n,pick,i) => n + Number(pick !== null && pick === questions.get(run.ids[i]).correct),0);
}

function answer(state, key, runId, position, choice) {
  const run = state.runs[key];
  if (!run || run.id !== runId || run.at !== position || run.at >= run.ids.length || run.answers[position] !== null ||
      !Number.isInteger(choice) || choice < 0 || choice > 3) return false;
  const q = questions.get(run.ids[position]), correct = choice === q.correct;
  const sequence = answeredCount(state) + 1;
  const count = state.seen[q.id] ?? {times:0,hits:0,last:0};
  state.seen[q.id]={times:count.times+1,hits:count.hits+Number(correct),last:sequence};
  run.answers[position]=choice;
  state.lastStudy=key;
  const old = state.cards[q.concept];
  if (!correct) state.cards[q.concept]={question:q.id,pick:choice,order:sequence,known:false,
    origin:blockById.has(key)?key:(old?.origin??q.block)};
  else if (old && old.question !== q.id) old.known=true;
  if (blockById.has(key) && run.answers.every(a => a !== null)) state.best[key]=Math.max(state.best[key] ?? 0,score(run));
  return true;
}

function advance(state, key, runId, pos) {
  const run = state.runs[key];
  if (!run || run.id !== runId || run.at !== pos || run.at >= run.ids.length || run.answers[pos] === null) return false;
  run.at++;
  state.lastStudy=key;
  return true;
}

function practiceMistake(state,key,runId,position) {
  const run=state.runs[key], question=questions.get(run?.ids[position]);
  if (!question || !state.cards[question.concept] || run.answers[position]===question.correct) return false;
  if (!advance(state,key,runId,position)) return false;
  const target=reviewKey(question.concept);
  return startRun(state,target,true) ? target : false;
}

function openGame(state, who) {
  if (!crewIds.includes(who) || money(state) < 1) return false;
  if (!state.games[who]) {
    const seed = Math.floor(Math.random()*0x100000000);
    state.games[who]={...newPuzzle(who,seed,state.world[who]),id:makeId()};
  }
  return true;
}
function play(state, who, id, rev, action, value) {
  const game=state.games[who];
  if (!game || game.id !== id || game.rev !== rev || money(state) < 1) return false;
  const result = puzzleMove(game,action,value);
  if (result.error || result.invalid) return result;
  game.rev++;
  if (result.won) {
    const before=fairReady(state.world);
    const round=++state.world[who];
    state.lastDelivery={id,who,round,fair:!before && fairReady(state.world)};
    delete state.games[who];
    return {won:true,id};
  }
  return {won:false};
}

function originOf(state,key) {
  if (!key?.startsWith("rever.")) return blockById.get(key);
  const id=key.slice(6);
  return blockById.get(state.cards[id]?.origin??concepts.get(id)?.block);
}
function nextBlock(state,course="provas") {
  const order=course==="complementar"?studyOrder:focusOrder;
  const ongoing=key=>state.runs[key] && state.runs[key].at<state.runs[key].ids.length;
  if (ongoing(state.lastStudy) && order.includes(originOf(state,state.lastStudy)?.id)) return state.lastStudy;
  return order.find(id => !passed(state,id) && ongoing(id)) ??
    order.find(id => !passed(state,id) && unlocks(state,blockById.get(id))) ?? null;
}
function cardsByStatus(state,known = false) {
  return Object.entries(state.cards).filter(([,c]) => Boolean(c.known)===known)
    .sort((a,b) => b[1].order-a[1].order).map(([id]) => id);
}

export {tracks, levels, blocks, generalBlocks, focusBlocks, blockById, concepts, questions, studyOrder, trackOf, originOf, reviewKey, passing, money, passed, radioOpen, unlocks, requiredBlock, starter, restore, startRun, score, answer, advance, practiceMistake, openGame, play, nextBlock, cardsByStatus};
