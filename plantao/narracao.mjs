import {bancosDisponiveis} from "./vozes/catalogo.mjs";
import {textoDoClipe} from "./texto-falado.mjs";

export function grupoDoClipe(nome) {
  return nome.match(/-(alvo-[a-z]+(?:-[abc])?|foco-[a-z]+)(?:-\d)?$/)?.[1];
}

// O cabeçalho lista o tamanho de cada MP3, na mesma ordem em que aparece no arquivo.
export function lerBanco(bytes) {
  const tamanho=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength).getUint32(0);
  const inicio=4+tamanho;
  const lista=JSON.parse(new TextDecoder().decode(bytes.subarray(4,inicio)));
  const clipes=new Map();
  let posicao=inicio;
  for (const [nome,quantidade] of lista) {
    if (!Number.isSafeInteger(quantidade)||quantidade<=0||posicao+quantidade>bytes.length) throw Error("Trecho de áudio incompleto.");
    clipes.set(nome,bytes.subarray(posicao,posicao+quantidade));
    posicao+=quantidade;
  }
  if (posicao!==bytes.length) throw Error("Banco de áudio incompleto.");
  return clipes;
}

let grupoAtual, bancoAtual;
export function urlDoClipe(nome) {
  const grupo=grupoDoClipe(nome);
  if (!grupo) return "../audio/"+encodeURIComponent(nome)+".mp3";
  if (!bancosDisponiveis.has(grupo)) return {texto:textoDoClipe(nome)};
  return carregarTrecho(grupo,nome).catch(()=>({texto:textoDoClipe(nome)}));
}
async function carregarTrecho(grupo,nome) {
  if (grupo!==grupoAtual || !bancoAtual) {
    grupoAtual=grupo;
    bancoAtual=fetch(new URL("./vozes/"+grupo+".bin",import.meta.url)).then(async resposta=>{
      if (!resposta.ok) throw Error("Áudio indisponível.");
      return lerBanco(new Uint8Array(await resposta.arrayBuffer()));
    });
  }
  const pendente=bancoAtual;
  try {
    const trecho=(await pendente).get(nome);
    if (!trecho) throw Error("Trecho indisponível.");
    return URL.createObjectURL(new Blob([trecho],{type:"audio/mpeg"}));
  } catch (erro) {
    if (bancoAtual===pendente) bancoAtual=null;
    throw erro;
  }
}
export function liberarClipe(url) {
  if (typeof url==="string" && url.startsWith("blob:")) URL.revokeObjectURL(url);
}
