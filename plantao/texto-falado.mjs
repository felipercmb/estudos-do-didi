import {questions,concepts} from "./trilha.mjs";
import {briefings} from "./preparo.mjs";
import {leituras} from "./leituras.mjs";

export function textoDoClipe(nome) {
  const [,tipo,alvo]=nome.match(/^ipe-([^-]+)-(.+)$/)??[];
  if (tipo==="exemplo"||tipo==="raciocinio") return briefings[alvo]?.[tipo==="exemplo"?"scene":"reasoning"];
  if (tipo==="leitura") {
    const l=leituras[alvo];
    return l&&[l.title,...l.passages.map(p=>p.join(". "))].join(". ");
  }
  if (tipo==="frente"||tipo==="verso") {
    const c=concepts.get(alvo)?.card;
    return c&&(tipo==="frente"?c.front:c.back+" "+c.cue);
  }
  const [,questao,indice]=alvo?.match(/^(.+?)(?:-([0-3]))?$/)??[];
  const q=questions.get(questao);
  if (!q) return;
  if (tipo==="caso") return q.stem;
  if (tipo==="opcao") return q.choices[Number(indice)];
  if (tipo==="resposta") return "Resposta correta. "+q.choices[q.correct]+". "+q.why;
  if (tipo==="revisao") return q.feedback[Number(indice)];
}
