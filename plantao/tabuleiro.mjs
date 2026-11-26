const crew = {
  yuna: {
    name: "Yuna", koreanName: "유나", role: "Farmacêutica", game: "Montar a carga", place: "Armazém",
    pose: "Yuna confere uma etiqueta junto à caixa de madeira.", donePose: "Yuna fecha a caixa da feira e prende o lacre na tampa.",
    intro: "Encaixe os volumes no estrado para a carga seguir inteira.",
    instruction: "Escolha um volume. Gire se precisar e toque na casa onde ficará o pino.",
    advanced: "O estrado agora leva quatro volumes. Escolha uma peça, gire se precisar e toque na casa do pino.",
    unlock: "Estrados de quatro volumes",
    messageTitle: "Do armazém para a praça",
    message: "Aqui é a Yuna, falando do armazém. Os volumes chegaram inteiros. Abri a caixa da última bancada e encontrei as mudas de ipê. Quando a feira terminar, cada rua vai levar uma muda para casa.",
    milestones: ["Primeira carga", "Prateleiras abastecidas", "Banca de mudas pronta"],
    finish: ["Yuna lacrou os volumes. A primeira carga está a caminho da praça.", "As caixas encaixaram. Yuna liberou mais uma remessa para a feira."],
  },
  minho: {
    name: "Minho", koreanName: "민호", role: "Ciclista da rede", game: "Pedalar a entrega", place: "Ciclovia",
    pose: "Minho pedala uma bicicleta amarela com um malote no cesto.", donePose: "Minho estaciona a bicicleta e entrega o malote em mãos.",
    intro: "Busque o malote e encontre um caminho pelas ruas abertas.",
    instruction: "Toque numa rua vizinha para pedalar. Passe pelo malote antes de chegar ao posto.",
    advanced: "Agora há dois malotes. Escolha a ordem das coletas e leve os dois ao posto. Toque em ruas vizinhas para pedalar.",
    unlock: "Entregas com dois malotes",
    messageTitle: "A última volta de bicicleta",
    message: "Sou o Minho. Hoje passei pelo posto com os dois malotes. Na volta, um menino perguntou se a bicicleta também entrava na feira. Entrou. Está aqui do lado, com o cesto cheio de flores amarelas.",
    milestones: ["Primeira entrega", "Circuito de entregas", "Bicicletário da praça"],
    finish: ["Minho entregou o primeiro malote no posto do bairro.", "O malote chegou. Minho já conhece mais uma rota pelo bairro."],
  },
  hana: {
    name: "Hana", koreanName: "하나", role: "Articuladora da rede", game: "Ligar o rádio", place: "Rádio",
    pose: "Hana ajusta os fones enquanto fala no rádio portátil.", donePose: "Hana recebe o sinal e levanta o polegar para confirmar.",
    intro: "Vire as conexões para levar a voz da praça até o receptor.",
    instruction: "Toque nas peças para girá-las. Ligue a entrada da esquerda à saída da direita.",
    advanced: "A rádio ganhou uma segunda antena. Gire as peças, inclusive a que se divide em três, para ligar a entrada às duas saídas.",
    unlock: "Transmissões para duas antenas",
    messageTitle: "O som da feira",
    message: "Rádio Ipê no ar! Aqui é a Hana. Passei a manhã ligando os fios, e agora o bairro inteiro ouve a praça. Se chegou até aqui, esse plantão também é seu. Vou deixar o microfone aberto para a próxima história.",
    milestones: ["Primeira chamada", "Antena do bairro", "Palco da rádio pronto"],
    finish: ["A primeira chamada da praça chegou à rádio de Hana.", "Hana recebeu o recado. Mais uma transmissão chegou à praça."],
  },
};
const crewIds = Object.keys(crew);
const previousCrew = {yuna:"iara",minho:"nilo",hana:"cora"};
function crewKey(id) {
  return crewIds.includes(id) ? id : crewIds.find(who=>previousCrew[who]===id);
}
const thresholds = [1, 3, 5];
const totalServices = world => crewIds.reduce((sum, who) => sum + world[who], 0);
const fairReady = world => crewIds.every(who => world[who] >= thresholds.at(-1));
const completedStages = count => thresholds.filter(limit => count >= limit).length;

function randomFrom(seed) {
  let n = seed >>> 0;
  return () => {
    n += 0x6D2B79F5;
    let x = Math.imul(n ^ (n >>> 15), n | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(items, random = Math.random) {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function adjacent(index, width, height) {
  const x = index % width, y = Math.floor(index / width);
  return [[x, y - 1], [x + 1, y], [x, y + 1], [x - 1, y]].map(([col, row]) =>
    col < 0 || row < 0 || col >= width || row >= height ? -1 : row * width + col);
}

const streets = [
  ["B..#", ".#.P", ".M#.", "...."],
  ["B#..", "...M", ".#..", ".P#."],
  ["#..P", "...#", "M#..", "...B"],
  ["...M", ".#..", ".P#.", "B..#"],
  ["B.#.", "#..M", "..#.", "P..."],
  ["B..P", ".##.", "...#", ".M.."],
];

function streetMap(seed, round) {
  const random = randomFrom(seed), template = streets[round % streets.length];
  const turns = Math.floor(random() * 4), mirror = random() > .5;
  const grid = Array(16).fill(".");
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    let [col, row] = [mirror ? 3 - x : x, y];
    for (let i = 0; i < turns; i++) [col, row] = [3 - row, col];
    grid[row * 4 + col] = template[y][x];
  }
  const start=grid.indexOf("B"), pickup=grid.indexOf("M"), end=grid.indexOf("P");
  let second=null;
  if (round>=3) {
    const sideStreets=grid.map((v,i)=>v==="."?i:-1).filter(i=>i>=0 && routeTo(grid,start,i).length>1);
    const farthest=[...sideStreets].sort((a,b)=>routeTo(grid,pickup,b).length-routeTo(grid,pickup,a).length);
    second=farthest[Math.floor(random()*Math.min(3,farthest.length))];
  }
  return {grid,start,pickup,second,end};
}
function remainingStops(map,history) {
  return [map.pickup,map.second].filter(i=>i!==null && !history.includes(i));
}
function nextStop(map,history) {
  const remaining=remainingStops(map,history), at=history.at(-1);
  if (remaining.length<2) return remaining[0]??map.end;
  const [a,b]=remaining;
  const distance=(from,to)=>routeTo(map.grid,from,to).length-1;
  return distance(at,a)+distance(b,map.end)<=distance(at,b)+distance(a,map.end)?a:b;
}

function routeTo(grid, from, goal) {
  const queue = [[from]], seen = new Set([from]);
  for (const path of queue) {
    if (path.at(-1) === goal) return path;
    for (const cell of adjacent(path.at(-1), 4, 4)) {
      if (cell < 0 || grid[cell] === "#" || seen.has(cell)) continue;
      seen.add(cell);
      queue.push([...path, cell]);
    }
  }
  return [];
}

const cargoPlans = [
  ["AAB", "ACB", "CCB"],
  ["AAC", "BAC", "BBC"],
  ["AAB.", "ACBB", ".CC."],
  ["AABC", "DABC", "DDCC"],
  ["AABB", "ACBD", "CCDD"],
  ["AABC", "ABBC", "DDDC"],
];

function normalizeShape(points) {
  const left = Math.min(...points.map(p => p[0]));
  const top = Math.min(...points.map(p => p[1]));
  return points.map(([x,y]) => [x-left, y-top]).sort((a,b) => a[1]-b[1] || a[0]-b[0]);
}

function cargoPlan(seed, round) {
  const random = randomFrom(seed), grid = cargoPlans[round<3?round:3+(round-3)%(cargoPlans.length-3)];
  const width = grid[0].length, height = grid.length;
  const mirror = random() > .5, flip = random() > .5;
  const blocks = [], pieces = {};
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const letter = grid[y][x], col = mirror ? width-1-x : x, row = flip ? height-1-y : y;
    if (letter === ".") blocks.push(row*width + col);
    else (pieces[letter] ??= []).push([col, row]);
  }
  for (const key of Object.keys(pieces)) pieces[key] = normalizeShape(pieces[key]);
  return {width, height, blocks, pieces, keys: Object.keys(pieces).sort()};
}

function shapeAt(points, turns = 0) {
  let shape = points;
  for (let i = 0; i < turns % 4; i++) shape = normalizeShape(shape.map(([x,y]) => [-y,x]));
  return shape;
}

function cellsAt(plan, key, turns, anchor) {
  const shape = shapeAt(plan.pieces[key], turns), firstX = shape[0][0];
  const col = anchor % plan.width, row = Math.floor(anchor / plan.width);
  const coords = shape.map(([x,y]) => [col + x - firstX, row + y]);
  if (coords.some(([x,y]) => x < 0 || x >= plan.width || y < 0 || y >= plan.height)) return [];
  return coords.map(([x,y]) => y*plan.width+x);
}

function availableCargo(plan, placements, key, turns, anchor) {
  if (!plan.pieces[key] || placements.some(p => p.key === key)) return false;
  const reserved = new Set([...plan.blocks, ...placements.flatMap(p => cellsAt(plan, p.key, p.turns, p.anchor))]);
  const cells = cellsAt(plan, key, turns, anchor);
  return cells.length > 0 && cells.every(i => !reserved.has(i));
}

function packingSolution(plan, placements) {
  if (placements.length === plan.keys.length) return [];
  const key = plan.keys.find(k => !placements.some(p => p.key === k));
  for (let turns = 0; turns < 4; turns++) for (let anchor = 0; anchor < plan.width*plan.height; anchor++) {
    if (!availableCargo(plan, placements, key, turns, anchor)) continue;
    const move = {key, turns, anchor};
    const rest = packingSolution(plan, [...placements, move]);
    if (rest !== null) return [move, ...rest];
  }
  return null;
}

const wirePaths = [
  [3, 0, 1, 4, 5], [0, 3, 4, 1, 2], [6, 7, 4, 5, 2],
  [3, 4, 7, 8, 5], [0, 1, 4, 7, 8], [6, 3, 0, 1, 4, 5, 8],
];
const broadcasts = [
  {main:[3,4,5], branch:[4,1], exit:1},
  {main:[6,3,4,5], branch:[4,1,2], exit:1},
  {main:[0,1,4,5,8], branch:[4,7,6], exit:4},
  {main:[3,0,1,2], branch:[1,4,7], exit:4},
  {main:[6,7,4,5,2], branch:[7,8], exit:4},
];
const ports = [1, 2, 4, 8];
const opposite = [4, 8, 1, 2];
const turnWire = mask => ((mask << 1) & 15) | (mask >>> 3);

function radioPlan(seed, round) {
  const random = randomFrom(seed);
  const flip = random() > .5;
  const broadcast=round<3?null:broadcasts[(round-3)%broadcasts.length];
  const transform=i=>flip ? (2-Math.floor(i/3))*3+i%3 : i;
  const path=(broadcast?.main ?? wirePaths[round % wirePaths.length]).map(transform);
  const start = path[0], end = path.at(-1), target = Array(9);
  path.forEach((cell, i) => {
    const neighbors = adjacent(cell, 3, 3);
    const incoming = i === 0 ? 8 : ports[neighbors.indexOf(path[i - 1])];
    const outgoing = i === path.length-1 ? 2 : ports[neighbors.indexOf(path[i + 1])];
    target[cell] = incoming | outgoing;
  });
  let second=null,secondPort=null;
  if (broadcast) {
    const branch=broadcast.branch.map(transform);
    second=branch.at(-1);
    secondPort=flip?(broadcast.exit===1?4:1):broadcast.exit;
    for (let i=0;i<branch.length;i++) {
      const cell=branch[i],near=adjacent(cell,3,3);
      const from=i===0?0:ports[near.indexOf(branch[i-1])];
      const to=i===branch.length-1?secondPort:ports[near.indexOf(branch[i+1])];
      target[cell]=(target[cell]??0)|from|to;
      if (!path.includes(cell)) path.push(cell);
    }
  }
  const initial = Array.from({length:9}, (_, i) => {
    let mask = target[i] ?? (random() > .5 ? 5 : 3);
    const turns = 1 + Math.floor(random() * 3);
    for (let t=0; t<turns; t++) mask=turnWire(mask);
    return mask;
  });
  // A new board always needs at least the two end pieces to be tuned.
  while (initial[start] & 8) initial[start] = turnWire(initial[start]);
  while (initial[end] & 2) initial[end] = turnWire(initial[end]);
  return {start,end,second,secondPort,path,target,initial};
}

function signal(board, wires) {
  const live = new Set();
  if (!(wires[board.start] & 8)) return {live,connected:false,mainOn:false,secondOn:false};
  const queue = [board.start];
  live.add(board.start);
  for (const cell of queue) {
    adjacent(cell,3,3).forEach((neighbor,direction) => {
      if (neighbor < 0 || live.has(neighbor) || !(wires[cell] & ports[direction]) || !(wires[neighbor] & opposite[direction])) return;
      live.add(neighbor);
      queue.push(neighbor);
    });
  }
  const mainOn=live.has(board.end) && Boolean(wires[board.end]&2);
  const secondOn=board.second!==null && live.has(board.second) && Boolean(wires[board.second]&board.secondPort);
  return {live,mainOn,secondOn,connected:mainOn && (board.second===null || secondOn)};
}

function newPuzzle(who, seed, round) {
  const common = {who, seed, round, rev:0};
  if (who === "yuna") {
    const plan = cargoPlan(seed, round);
    return {...common, placements:[], selected:plan.keys[0], turns:0};
  }
  if (who === "minho") return {...common, history:[streetMap(seed, round).start]};
  return {...common, wires:radioPlan(seed, round).initial, clicks:0};
}

function puzzleMove(game, action, value) {
  if (game.who === "yuna") {
    const plan = cargoPlan(game.seed, game.round);
    if (action === "select" && plan.keys.includes(value) && !game.placements.some(p => p.key === value)) {
      game.selected = value; game.turns = 0;
    } else if (action === "rotate") {
      game.turns = (game.turns + 1) % 4;
    } else if (action === "undo" && game.placements.length) {
      const removed = game.placements.pop();
      game.selected = removed.key; game.turns = removed.turns;
    } else if (action === "place" && Number.isInteger(value) && value >= 0 && value < plan.width * plan.height) {
      if (!availableCargo(plan, game.placements, game.selected, game.turns, value)) return {error:"O volume encosta no limite, em outra caixa ou em um vão. Tente girar ou escolher outra casa."};
      game.placements.push({key:game.selected, turns:game.turns, anchor:value});
      game.selected = plan.keys.find(k => !game.placements.some(p => p.key === k)) ?? "";
      game.turns = 0;
    } else return {invalid:true};
    return {won:game.placements.length === plan.keys.length};
  }
  if (game.who === "minho") {
    const board = streetMap(game.seed, game.round), at = game.history.at(-1);
    if (action === "undo" && game.history.length > 1) game.history.pop();
    else if (action === "ride" && adjacent(at,4,4).includes(value) && value >= 0 && board.grid[value] !== "#") game.history.push(value);
    else return {invalid:true};
    return {won:game.history.at(-1) === board.end && remainingStops(board,game.history).length===0};
  }
  if (action !== "tune" || !Number.isInteger(value) || value < 0 || value >= 9) return {invalid:true};
  game.wires[value] = turnWire(game.wires[value]);
  game.clicks++;
  return {won:signal(radioPlan(game.seed, game.round), game.wires).connected};
}

function coordinate(index, width) {
  return `linha ${Math.floor(index/width)+1}, coluna ${index%width+1}`;
}

function puzzleHint(game) {
  if (game.who === "minho") {
    const map = streetMap(game.seed, game.round);
    const target = nextStop(map,game.history);
    const next = routeTo(map.grid, game.history.at(-1), target)[1];
    return {cell:next, text:`Pedale para a ${coordinate(next,4)}. A rua indicada aproxima você ${target===map.end ? "do posto" : "do malote"}.`};
  }
  if (game.who === "hana") {
    const board = radioPlan(game.seed, game.round);
    const cell = board.path.find(i => game.wires[i] !== board.target[i]);
    if (cell === undefined) return {text:"O sinal chegou ao receptor."};
    let mask = game.wires[cell], turns = 0;
    while (mask !== board.target[cell] && turns < 4) { mask = turnWire(mask); turns++; }
    return {cell,text:`Gire a peça da ${coordinate(cell,3)} ${turns === 1 ? "uma vez" : turns+" vezes"}.`};
  }
  const plan = cargoPlan(game.seed, game.round), solution = packingSolution(plan, game.placements);
  if (!solution?.length) return {text:"Com essa posição, falta espaço para o restante. Use Desfazer e tente outra montagem."};
  const {key,turns,anchor} = solution[0];
  const extraTurns = (turns - (game.selected === key ? game.turns : 0) + 4) % 4;
  const rotation = extraTurns ? ` Gire ${extraTurns === 1 ? "uma vez" : extraTurns+" vezes"}.` : "";
  return {cell:anchor, text:`Use o volume ${key}.${rotation} Coloque o pino na ${coordinate(anchor,plan.width)}.`};
}

export {crew, crewIds, previousCrew, crewKey, thresholds, totalServices, fairReady, completedStages, randomFrom, shuffle, adjacent, streetMap, remainingStops, nextStop, routeTo, cargoPlan, shapeAt, cellsAt, availableCargo, packingSolution, radioPlan, signal, ports, turnWire, newPuzzle, puzzleMove, coordinate, puzzleHint};
