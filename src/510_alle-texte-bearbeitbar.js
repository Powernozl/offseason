/* ---------- Alle Texte bearbeitbar ---------- */
const ATX="#tabs button,h2,h3,h4,.sub,.fld>label,.q>label,.sech>b,.warmh b,.sumh,.duebn b,.btn,.dayhd .dt,.gbh b,.cred em,summary>b";
/* Zusätzlich fast alle Fließtexte (Absätze, Listen, kleine Hinweise, Übungsnamen) – nur reine Textelemente ohne Kinder, nicht in Knöpfen/Eingaben */
const ATX2="main p,main li,main small,main .meta,main summary b,main summary small,main label>small,main dt,main dd,main em,main td,main th,main h5,.exOl b,.exRow b";
function autoTx(){const T=S.txt||{};const L=[...document.querySelectorAll(ATX)].map(e=>[e,70]).concat([...document.querySelectorAll(ATX2)].map(e=>[e,500]));for(const[el,mx] of L){if(el.children.length||el.closest("[data-tx]")||el.id==="ttl"||el.id==="status"||(mx>70&&(el.id||el.closest("button,select,input,textarea,.sets,#prt,[contenteditable],.toast"))))continue;const o=el.textContent.replace(/\s+/g," ").trim();if(!o||o.length>mx||/^[\d\s.,:×@%+−–\-/kg]+$/.test(o))continue;
  const k="a:"+o,sp=document.createElement("span");sp.dataset.tx=k;sp.dataset.def=o;sp.textContent=T[k]||o;el.textContent="";el.appendChild(sp);if(EDIT)sp.setAttribute("contenteditable","true")}}
let ATQ=false;new MutationObserver(()=>{if(ATQ)return;ATQ=true;queueMicrotask(()=>{ATQ=false;autoTx()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",e=>{if(EDIT&&e.target.closest("[data-tx]")&&e.target.closest(".btn,.lnk,.days button,summary")){e.preventDefault();e.stopPropagation()}},true);
