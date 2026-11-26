function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function action(label, name, value="", style="secondary", extra="") {
  return `<button type="button" class="bt ${style}" data-action="${safe(name)}" data-value="${safe(value)}" ${extra}>${safe(label)}</button>`;
}
function navLink(label, destination, style="secondary") {
  return `<a class="bt ${style}" href="#${safe(destination)}">${safe(label)}</a>`;
}
function sound(label, clips) {
  return `<button class="listen" type="button" data-clips="${safe(clips.join(" "))}" data-label="${safe(label)}" aria-pressed="false"><span class="speaker" aria-hidden="true"></span><span>${safe(label)}</span></button>`;
}
function sources(concept) {
  return `<div class="sources">${[concept.source,...concept.sources??[]].map(s=>`<a href="${safe(s.url)}" target="_blank" rel="noopener noreferrer">${safe(s.label)}</a>`).join("")}</div>`;
}
function routeFor(key) {
  return key.startsWith("rever.") ? `revisar/${key.slice(6)}` : `bloco/${key}`;
}
function titulo(title, text="", pre="") {
  return `<header class="screen-title">${pre ? `<p class="kicker">${safe(pre)}</p>` : ""}<h1 tabindex="-1">${safe(title)}</h1>${text ? `<p>${safe(text)}</p>` : ""}</header>`;
}
function portrait(who, ending=false, cls="", alt="") {
  return `<img class="person ${cls}" src="./arte/${who}${ending?"-fim":""}.webp" alt="${safe(alt)}" decoding="async">`;
}
function tokenLabel(n) { return `${n} ${n===1?"jogada":"jogadas"}`; }
function pips(total,done,cls="") {
  return `<span class="pips ${cls}" aria-hidden="true">${Array.from({length:total},(_,i)=>`<i class="${i<done?"inked":""}"></i>`).join("")}</span>`;
}
function unavailable(title, info, destination="trilha", label="Ver plantões") {
  return `<section class="quiet-page">${titulo(title,info)}${navLink(label,destination,"primary")}</section>`;
}

export {safe,action,navLink,sound,sources,routeFor,titulo,portrait,tokenLabel,pips,unavailable};
