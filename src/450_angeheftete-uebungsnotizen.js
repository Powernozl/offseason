/* ---------- Angeheftete Übungsnotizen ---------- */
const pinKey=it=>(["top","bo","var","att"].includes(it.t)&&it.lift)?"L:"+it.lift:"X:"+(it.nk||it.k);
let PIN_SEEN=new Set();
function pinBlock(it){const k=pinKey(it),P=(S.pins||{})[k];if(!P||!String(P.t).trim()||PIN_SEEN.has(k))return"";PIN_SEEN.add(k);
  return`<div class="cnote pin"><div class="cnh"><b>📌 Angeheftet${k.startsWith("L:")?" · gilt für alle "+esc(LIFT[it.lift].n.split(" ")[0])+"-Sätze":""}</b><button class="cnx" data-unpin="${esc(k)}" aria-label="Lösen">✕</button></div><textarea data-pin="${esc(k)}" rows="2" aria-label="Angeheftete Notiz">${esc(P.t)}</textarea></div>`}
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||t.dataset.pin===undefined)return;S.pins=S.pins||{};S.pins[t.dataset.pin]={t:t.value,d:today()};queue("state")});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-unpin],[data-pinnote],[data-pinfrom]");if(!b)return;S.pins=S.pins||{};
  if(b.dataset.unpin){if(!confirm("Notiz lösen? Sie verschwindet dann über der Übung."))return;delete S.pins[b.dataset.unpin];queue("state");const y=window.scrollY;renderPlan();window.scrollTo(0,y);return}
  const k=b.dataset.pinnote||b.dataset.pinfrom,it=(plan(S.ui.w).days[S.ui.d]||{items:[]}).items.find(i=>i.k===k);if(!it)return;
  const ta=b.dataset.pinnote?b.closest(".exnote").querySelector("textarea"):b.closest(".cnote").querySelector("textarea");const txt=(ta&&ta.value||"").trim();if(!txt){toast("Erst etwas eintragen","");return}
  S.pins[pinKey(it)]={t:txt,d:today()};queue("state");toast("📌 Angeheftet","steht jetzt immer über dieser Übung");const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
