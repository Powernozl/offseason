/* ---------- Alle Texte bearbeitbar ---------- */
const ATX="#tabs button,h2,h3,h4,.sub,.fld>label,.q>label,.sech>b,.warmh b,.sumh,.duebn b,.btn,.dayhd .dt,.gbh b,.cred em,summary>b";
function autoTx(){const T=S.txt||{};for(const el of document.querySelectorAll(ATX)){if(el.children.length||el.closest("[data-tx]")||el.id==="ttl"||el.id==="status")continue;const o=el.textContent.replace(/\s+/g," ").trim();if(!o||o.length>70)continue;
  const k="a:"+o,sp=document.createElement("span");sp.dataset.tx=k;sp.dataset.def=o;sp.textContent=T[k]||o;el.textContent="";el.appendChild(sp);if(EDIT)sp.setAttribute("contenteditable","true")}}
let ATQ=false;new MutationObserver(()=>{if(ATQ)return;ATQ=true;queueMicrotask(()=>{ATQ=false;autoTx()})}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",e=>{if(EDIT&&e.target.closest("[data-tx]")&&e.target.closest(".btn,.lnk,.days button,summary")){e.preventDefault();e.stopPropagation()}},true);
