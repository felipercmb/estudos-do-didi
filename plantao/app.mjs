import {overview,trail,team,station,celebration,studio} from "./bairro.mjs";
import {study,cardBook,cardPage} from "./casos.mjs";
import {activity} from "./atividades.mjs";
import {crewIds,crewKey,puzzleHint,cargoPlan,cellsAt,availableCargo} from "./tabuleiro.mjs";
import {starter,restore,reviewKey,money,startRun,answer,advance,practiceMistake,openGame,play} from "./trilha.mjs";
import {routeFor,tokenLabel,unavailable} from "./ui.mjs";
import {grupoDoClipe,urlDoClipe,liberarClipe} from "./narracao.mjs";
import {bancosDisponiveis} from "./vozes/catalogo.mjs";

const storageKey="estudos-do-didi.plantao-ipe.v1";
const main=document.getElementById("principal"), announcer=document.getElementById("mensagem");
const audio=document.getElementById("narrador"), note=document.getElementById("save-note");
let persistent=true, state=starter(), generation=0, flip="", hint=null, gameNotice="", motion=null;
let queue=[], audioKey="", clipIndex=0, audioGeneration=0;
const silencioInicial="./vozes/inicio.wav";
let audioHabilitado=false;
let falaAtiva;
let latestWrite=Promise.resolve();
function announce(text) { announcer.textContent=text; }
function storageUnavailable() {
  persistent=false;
  note.textContent="Seu navegador permite guardar esta partida apenas enquanto a página estiver aberta.";
}
function readStore() {
  if (!persistent) return state;
  let raw;
  try { raw=localStorage.getItem(storageKey); } catch { storageUnavailable(); return state; }
  if (!raw) return starter();
  try { return restore(JSON.parse(raw)); } catch { return starter(); }
}
state=readStore();

async function commit(operation) {
  const update=()=>{
    const fresh=readStore();
    const result=operation(fresh);
    state=fresh;
    if (result && !result.error && !result.invalid && persistent) {
      try { localStorage.setItem(storageKey,JSON.stringify(state)); } catch { storageUnavailable(); }
    }
    return result;
  };
  const work=async()=>{
    if (persistent && navigator.locks?.request) {
      try { return await navigator.locks.request(storageKey,update); } catch(error) {
        if (error.name!=="SecurityError" && error.name!=="NotSupportedError") throw error;
      }
    }
    return update();
  };
  const pending=latestWrite.then(work,work);
  latestWrite=pending.catch(()=>{});
  return pending;
}
function route() {
  const [page="bairro",id=""]=(location.hash.slice(1)||"bairro").split("/");
  return {page,id:(page==="jogo"||page==="posto")?(crewKey(id)??id):id};
}
function go(destination) {
  if (location.hash.slice(1)===destination) void render(true);
  else location.hash=destination;
}
function syncAudioButtons() {
  main.querySelectorAll("[data-clips]").forEach(button=>{
    const active=button.dataset.clips===audioKey;
    button.setAttribute("aria-pressed",String(active));
    button.lastElementChild.textContent=active?"Parar áudio":button.dataset.label;
  });
}
function stopAudio() {
  audioGeneration++;
  if (falaAtiva) {
    falaAtiva.onend=null;falaAtiva.onerror=null;
    window.speechSynthesis.cancel();falaAtiva=null;
  }
  audio.pause();
  queue=[]; clipIndex=0; audioKey="";
  const anterior=audio.getAttribute("src");
  audio.removeAttribute("src");
  liberarClipe(anterior);
  syncAudioButtons();
}
async function playClip() {
  if (!audioKey || !queue[clipIndex]) { stopAudio(); return; }
  const stamp=audioGeneration;
  try {
    const recurso=urlDoClipe(queue[clipIndex]);
    const nova=typeof recurso?.then==="function"?await recurso:recurso;
    if (stamp!==audioGeneration) {liberarClipe(nova);return;}
    if (nova?.texto) {
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) throw Error("Voz indisponível.");
      falaAtiva=new SpeechSynthesisUtterance(nova.texto);
      falaAtiva.lang="pt-BR";
      const voz=window.speechSynthesis.getVoices().find(v=>v.lang.replace("_","-").toLowerCase()==="pt-br");
      if (voz) falaAtiva.voice=voz;
      falaAtiva.onend=()=>{
        if (stamp!==audioGeneration) return;
        falaAtiva=null;clipIndex++;void playClip();
      };
      falaAtiva.onerror=()=>{
        if (stamp!==audioGeneration) return;
        stopAudio();announce("A voz deste aparelho não está disponível. A explicação está na tela.");
      };
      window.speechSynthesis.speak(falaAtiva);
      return;
    }
    const anterior=audio.getAttribute("src");
    audio.src=nova;
    liberarClipe(anterior);
    await audio.play();
    audioHabilitado=true;
  } catch (error) {
    if (stamp!==audioGeneration || error.name==="AbortError") return;
    stopAudio();
    announce("Áudio indisponível nesta tentativa. Toque em Ouvir para tentar novamente.");
  }
}
audio.addEventListener("ended",()=>{
  if (audio.getAttribute("src")===silencioInicial || !audioKey) return;
  clipIndex++;void playClip();
});
audio.addEventListener("error",()=>{
  if (!audioKey || audio.getAttribute("src")===silencioInicial) return;
  stopAudio(); announce("O áudio não carregou. Tente ouvir novamente.");
});
document.addEventListener("visibilitychange",()=>{
  if (document.hidden && audioKey) stopAudio();
});
window.addEventListener("pagehide",stopAudio);
main.addEventListener("toggle",event=>{
  const details=event.target;
  if (audioKey && details instanceof HTMLDetailsElement && !details.open &&
      [...details.querySelectorAll("[data-clips]")].some(button=>button.dataset.clips===audioKey)) stopAudio();
},true);
function listen(button) {
  const signature=button.dataset.clips;
  if (signature===audioKey) {stopAudio();return;}
  stopAudio();
  queue=signature.split(" ");
  audioKey=signature;
  // Inicia o elemento durante o toque, antes de aguardar a rede no navegador móvel.
  if (!audioHabilitado && bancosDisponiveis.has(grupoDoClipe(queue[0]))) {
    audio.src=silencioInicial;
    void audio.play().then(()=>{audioHabilitado=true;}).catch(()=>{});
  }
  syncAudioButtons(); void playClip();
}
function focusElement(selector,scroll) {
  const el=selector?main.querySelector(selector):null;
  if (el) el.focus({preventScroll:true});
  if (scroll) window.scrollTo({top:0,behavior:"instant"});
}

async function render(focus=false, target=null, entering=true) {
  const epoch=++generation;
  const {page,id}=route();
  const key=page==="revisar"?reviewKey(id):id;
  if (entering && (page==="bloco"||page==="revisar") && (!state.runs[key] || state.lastStudy!==key)) {
    await commit(s=>startRun(s,key));
  } else if (entering && page==="jogo"&&crewIds.includes(id)&&money(state)>0&&!state.games[id]) {
    await commit(s=>openGame(s,id));
  }
  if (epoch!==generation) return;
  let markup,nav="bairro";
  if (page==="bairro") markup=overview(state);
  else if (page==="trilha") {markup=trail(state,id);nav="trilha";}
  else if (page==="bloco"||page==="revisar") {markup=study(state,key);nav=page==="bloco"?"trilha":"cartas";}
  else if (page==="cartas") {markup=cardBook(state,id);nav="cartas";}
  else if (page==="carta") {markup=cardPage(state,id,flip===id);nav="cartas";}
  else if (page==="equipe") {markup=team(state);nav="equipe";}
  else if (page==="posto") markup=station(state,id);
  else if (page==="jogo") {markup=activity(state,id,hint,gameNotice,motion);motion=null;nav="equipe";}
  else if (page==="entrega") markup=celebration(state,id);
  else if (page==="radio") markup=studio(state);
  else markup=unavailable("Página não encontrada","Escolha onde continuar no bairro.","bairro","Voltar ao bairro");
  main.innerHTML=markup;
  const current=main.querySelector("h1")?.textContent??"Plantão Ipê";
  document.title=(page==="bairro"?"Plantão Ipê":({"bloco":"Plantão de estudo","revisar":"Revisão de um caso"}[page]||current))+" · Estudos do Didi";
  document.body.dataset.tela=page;
  for (const el of document.querySelectorAll("[data-nav],.wallet")) {
    if ((el.dataset.nav||"equipe")===nav) el.setAttribute("aria-current","page"); else el.removeAttribute("aria-current");
  }
  document.getElementById("carteira").textContent=tokenLabel(money(state));
  syncAudioButtons();
  if (focus || target) focusElement(target??"h1",focus);
}

main.addEventListener("submit",async event=>{
  const form=event.target;
  if (form.id!=="escolha") return;
  event.preventDefault();
  const choice=new FormData(form).get("opcao");
  if (choice===null) return;
  stopAudio();
  const {key,run,at}=form.dataset;
  const changed=await commit(s=>answer(s,key,run,Number(at),Number(choice)));
  if (changed) announce("Resposta registrada.");
  await render(true);
});

main.addEventListener("click",async event=>{
  const button=event.target.closest("button");
  if (!button || !main.contains(button) || button.disabled || button.getAttribute("aria-disabled")==="true") return;
  if (button.hasAttribute("data-clips")) {listen(button);return;}
  const {action:command,value,key,run,at,move}=button.dataset;
  if (command || move) stopAudio();
  if (command==="next-case"||command==="next-play") {
    const ok=await commit(s=>advance(s,key,run,Number(at)));
    if (ok && command==="next-play") go("equipe"); else await render(true);
  } else if (command==="practice-mistake") {
    const target=await commit(s=>practiceMistake(s,key,run,Number(at)));
    if (target) go(routeFor(target)); else await render(true);
  } else if (command==="new-run"||command==="test-card") {
    const target=command==="test-card"?reviewKey(value):value;
    const ok=await commit(s=>startRun(s,target,true));
    if (ok) go(routeFor(target));
  } else if (command==="flip-card") {
    flip=flip===value?"":value;
    await render(false,'[data-action="flip-card"]');
    announce(flip?"Verso do cartão aberto.":"Frente do cartão aberta.");
  } else if (move||command==="hint") {
    const shell=button.closest("[data-game]");
    if (!shell) return;
    const {game:who,id,rev}=shell.dataset;
    if (command==="hint") {
      if (!state.games[who]) return;
      hint=puzzleHint(state.games[who]); gameNotice="";
      await render(false,'[data-action="hint"]');
      announce(hint.text); return;
    }
    const arg=move==="select"?value:Number(value);
    const updated=await commit(s=>play(s,who,id,Number(rev),move,arg));
    if (["select","rotate"].includes(move) && hint && state.games[who]) hint=puzzleHint(state.games[who]);
    else hint=null;
    gameNotice=updated?.error??"";
    motion=updated && !updated.invalid && !updated.error ? {move,cell:arg} : null;
    if (updated?.won || (!updated && state.lastDelivery?.id===id)) {
      announce("Serviço concluído. O bairro avançou.");
      go("entrega/"+id);
    } else {
      const selector=button.matches("[data-cell]")?`[data-cell="${button.dataset.cell}"]`:
        `[data-move="${move}"]${move==="select"?`[data-value="${value}"]`:""}`;
      await render(false,selector,false);
      if (gameNotice) announce(gameNotice);
      else if (updated&&!updated.invalid) {
        const g=state.games[who];
        if (who==="minho"&&g) announce(main.querySelector(".bench-head strong").textContent+". "+main.querySelector(".bench-head span").textContent);
        if (who==="hana"&&g) announce(main.querySelector(`[data-cell="${arg}"]`).getAttribute("aria-label"));
        if (who==="yuna"&&g) announce(move==="rotate"?`Volume ${g.selected} girado.`:`${g.placements.length} volumes encaixados. Volume ${g.selected} selecionado.`);
      }
    }
  }
});
function previewCargo(cell) {
  for (const el of main.querySelectorAll(".preview-fit,.preview-block")) el.classList.remove("preview-fit","preview-block");
  if (!cell?.matches('[data-move="place"][aria-disabled="false"]')) return;
  const g=state.games.yuna;
  if (!g?.selected) return;
  const plan=cargoPlan(g.seed,g.round), anchor=Number(cell.dataset.cell);
  const fit=availableCargo(plan,g.placements,g.selected,g.turns,anchor);
  const cells=cellsAt(plan,g.selected,g.turns,anchor);
  for (const i of (cells.length?cells:[anchor])) {
    cell.parentElement.querySelector(`[data-cell="${i}"]`)?.classList.add(fit?"preview-fit":"preview-block");
  }
}
main.addEventListener("pointerover",e=>{if(e.pointerType!=="touch")previewCargo(e.target.closest("[data-move=place]"));});
main.addEventListener("focusin",e=>previewCargo(e.target.closest("[data-move=place]")));
main.addEventListener("pointerleave",()=>previewCargo(null));
main.addEventListener("focusout",e=>{if(e.target.closest("[data-move=place]"))previewCargo(null);});
main.addEventListener("keydown",event=>{
  const cell=event.target.closest("[data-cell]"), board=cell?.closest("[data-board]");
  if (!board||!["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].includes(event.key)) return;
  const pos=Number(cell.dataset.cell), width=Number(board.dataset.width), size=board.querySelectorAll("[data-cell]").length;
  const delta={ArrowUp:-width,ArrowRight:1,ArrowDown:width,ArrowLeft:-1}[event.key], dest=pos+delta;
  if (dest<0||dest>=size||(Math.abs(delta)===1&&Math.floor(dest/width)!==Math.floor(pos/width))) return;
  event.preventDefault();
  board.querySelector(`[data-cell="${dest}"]`)?.focus();
});
window.addEventListener("hashchange",()=>{
  stopAudio(); hint=null; gameNotice=""; flip=""; motion=null; void render(true);
});
window.addEventListener("storage",event=>{
  if (event.key!==storageKey && event.key!==null) return;
  const old=state,{page,id}=route(),key=page==="revisar"?reviewKey(id):id;
  state=readStore();
  document.getElementById("carteira").textContent=tokenLabel(money(state));
  if (page==="bloco"||page==="revisar") {
    if (JSON.stringify(old.runs[key])===JSON.stringify(state.runs[key]) && main.querySelector(".study-workspace")) return;
    stopAudio();
  }
  if (page==="jogo") {
    const game=old.games[id];
    const shown=main.querySelector("[data-game]")?.dataset.id??game?.id;
    if (shown && state.lastDelivery?.id===shown) {
      go("entrega/"+shown);return;
    }
    if (money(state)>0 && JSON.stringify(game)===JSON.stringify(state.games[id]) && main.querySelector("[data-game]")) return;
    stopAudio();hint=null;gameNotice="";motion=null;
  }
  void render(false,null,false);
});
document.querySelector(".skip").addEventListener("click",event=>{
  event.preventDefault();main.focus();main.scrollIntoView({block:"start"});
});
void render();
