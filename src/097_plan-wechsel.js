/* ---------- Plan-Wechsel per Knopf (Kopfzeile „⇄ Plan“) ---------- */
function planPopHTML(inl){const C=(S.cycles&&S.cycles.length?S.cycles:[{id:1,plan:"off5",name:"Off-Season"}]),cur=S.cur||1;
  let h=inl?`<h3>⇄ Plan wechseln</h3><p class="meta">Tippen zum Wechseln – Einträge bleiben in jedem Plan erhalten.</p><div class="ppL">`:`<div class="ppHd"><b>Plan wechseln</b><button class="lnk" data-ppx="1" aria-label="Schließen">✕</button></div><div class="ppL">`;
  for(const c of C){const on=c.id===cur,st=pDate(c.start);
    h+=`<button class="ppI${on?" on":""}" data-pswitch="${c.id}"${on?' aria-current="true"':""}><b>${on?"✓ ":""}${esc(c.name||(PT[c.plan]||{}).n||"Plan")}</b><small>${esc((PT[c.plan]||{}).n||c.plan)}${st?" · ab "+st.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"2-digit"}):""}</small></button>`}
  h+=`</div>`;
  if(iaOwner()&&!C.some(c=>c.plan==="vena"))h+=`<button class="btn" data-pnew="vena">＋ Vena-Testplan anlegen</button><p class="meta">Neuer Plan parallel zu deinem jetzigen – der alte bleibt unverändert und ist hier jederzeit wieder auswählbar.</p>`;
  h+=`<p class="meta"><button class="lnk" data-ppmis="1">Pläne verwalten (Mission)</button></p>`;
  return h}
function planPop(open){let m=$("planPop");if(!m){m=document.createElement("div");m.id="planPop";m.className="planPop";m.setAttribute("role","dialog");m.setAttribute("aria-label","Plan wechseln");document.body.appendChild(m)}
  if(!open){m.hidden=true;return}m.innerHTML=planPopHTML();m.hidden=false;const f=m.querySelector(".ppI.on")||m.querySelector("button");f&&f.focus()}
function planBtnTxt(){const b=$("planBtn");if(!b)return;const c=curCyc();b.textContent="⇄ "+(c.plan==="vena"?"Vena":c.plan==="off5t"?"Testplan":c.plan==="sv5"?"Plan":(PT[c.plan]||{}).n?((PT[c.plan].n.split(" · ")[0])):"Plan")}
document.addEventListener("click",async e=>{const t=e.target.closest&&e.target.closest("#planBtn,[data-pswitch],[data-pnew],[data-ppx],[data-ppmis]");
  if(!t){const m=$("planPop");if(m&&!m.hidden&&!e.target.closest("#planPop"))planPop(false);return}
  if(t.id==="planBtn"){const m=$("planPop");planPop(!m||m.hidden);return}
  if(t.dataset.ppx){planPop(false);return}
  if(t.dataset.ppmis){planPop(false);show("saison");window.scrollTo(0,0);return}
  if(t.dataset.pswitch){const id=+t.dataset.pswitch;planPop(false);if(id!==(S.cur||1)){await switchCycle(id);toast("Plan gewechselt",curCyc().name||"");show("plan");window.scrollTo(0,0)}return}
  if(t.dataset.pnew==="vena"){planPop(false);S.cycles=S.cycles&&S.cycles.length?S.cycles:[{id:1,plan:"off5",name:"Off-Season"}];
    const d=new Date();d.setHours(0,0,0,0);const off=(8-d.getDay())%7;d.setDate(d.getDate()+(d.getDay()===1?0:off));/* nächster Montag (heute, falls Montag) */
    const id=Math.max(...S.cycles.map(x=>x.id))+1;S.cycles.push({id,plan:"vena",start:fISO(d),name:"Vena-Test"});await switchCycle(id);show("plan");window.scrollTo(0,0);toast("Vena-Testplan angelegt","Start "+fDate(d)+" – änderbar unter Mission")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const m=$("planPop");if(m&&!m.hidden){planPop(false);const b=$("planBtn");b&&b.focus()}}});
