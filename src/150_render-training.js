/* ---------- Render: Training ---------- */
const $=id=>document.getElementById(id);
const srcLinks=ids=>(ids||[]).filter(i=>SRC[i]&&SRC[i].u).map(i=>`<a href="${SRC[i].u}" target="_blank" rel="noopener">${esc(SRC[i].t.split(":")[0])}</a>`).join(" · ");

let ACH=null;
function accHist(){if(ACH)return ACH;const H=[];for(let x=1;x<=15;x++)plan(x).days.forEach((dd,y)=>dd.items.forEach(it=>{if(it.t==="acc"&&it.ex)H.push({w:x,d:y,k:it.k,slot:it.slot,ex:it.ex,reps:String(it.reps)})}));return ACH=H}
/* zuletzt trainierte Einheit derselben Übung – wochen- und tagunabhängig (gleicher Slot oder gleiche Wdh-Spanne) */
/* Hilfsübungen: Vorwochen-Satz kompakt, Steigerung erkennen */
const secOnly=it=>!!(POOL[it.ex]&&POOL[it.ex].secOnly);
const noKg=it=>!!(POOL[it.ex]&&POOL[it.ex].noKg);
function pvCell(ps,so){if(!ps||!(ps.w||ps.rp))return`<small>–</small>`;return`<b>${so?esc(ps.rp||"?")+" s":(ps.w?esc(ps.w):"")+(ps.w&&ps.rp?"×":"")+esc(ps.rp||"")}</b>${!so&&ps.rpe?`<small>@${esc(ps.rpe)}</small>`:""}`}
/* gleiches Gewicht, gleiche Wdh, aber niedrigere RPE als letztes Mal → minimal hervorheben (stärker, ohne PR) */
function accStr(st,ps){if(!st||!ps)return false;const kg=num(st.w),pk=num(ps.w),r=num(st.rp),pr=num(ps.rp),e=num(st.rpe),pe=num(ps.rpe);
  return isFinite(r)&&isFinite(pr)&&r===pr&&isFinite(e)&&isFinite(pe)&&e<pe&&((isFinite(kg)&&isFinite(pk)&&kg===pk)||(!isFinite(kg)&&!isFinite(pk)))}
function e1PR(it,w,d,s,v){if(!isFinite(v))return false;const b=bestE1Before(it,w,d,s);return isFinite(b)&&v>b+0.01}
function dayAllDone(w,d,D){if((peek(w,d,"_day")||{}).fin)return true;const L=D.items.filter(i=>i.t!=="prep"&&i.t!=="att");if(!L.length)return false;
  return L.every(it=>{const e=peek(w,d,it.k);if(!e||!e.s)return false;return[...Array(it.sets).keys()].every(s=>{const q=e.s[s];return q&&(strk(it,q)||(it.t==="acc"?!!q.rp:!!(q.w&&(q.rpe||q.mv))))})})}
function accUp(st,ps){if(!st||!ps)return false;const kg=num(st.w),pk=num(ps.w),r=num(st.rp),pr=num(ps.rp);
  if(isFinite(kg)&&isFinite(pk)){if(kg>pk)return isFinite(r)||true;return kg===pk&&isFinite(r)&&isFinite(pr)&&r>pr}
  if(!isFinite(kg)&&!isFinite(pk))return isFinite(r)&&isFinite(pr)&&r>pr;return false}
/* Notiz aus einer früheren Woche über der Übung – bis sie weggeklickt wird; bearbeitbar */
function carryNote(w,d,it){const n=lastNote(w,d,it.k);if(!n||!String(n.t).trim())return"";const key=n.w+"|"+d+"|"+it.k;if((S.noteOff||{})[key])return"";
  return`<div class="cnote"><div class="cnh"><b>✎ Notiz aus Woche ${n.w}</b><button class="lnk" data-pinfrom="${esc(it.k)}">📌 anheften</button><button class="cnx" data-cnoff="${esc(key)}" aria-label="Notiz ausblenden">✕</button></div><textarea data-cnote="${esc(key)}" rows="2" aria-label="Notiz bearbeiten">${esc(n.t)}</textarea></div>`}
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||t.dataset.cnote===undefined)return;const[x,d,...k]=t.dataset.cnote.split("|");const E=ex(+x,+d,k.join("|"));E.note=t.value;queue("w"+x)});
document.addEventListener("click",e=>{const b=e.target.closest("[data-cnoff],[data-exed]");if(!b)return;
  if(b.dataset.cnoff){S.noteOff=S.noteOff||{};S.noteOff[b.dataset.cnoff]=1;queue("state");const c=b.closest(".cnote");if(c)c.remove();return}
  const key="n:"+b.dataset.exed;if(!EDIT){const eb=$("editBtn");if(eb)eb.click()}
  setTimeout(()=>{const sp=[...document.querySelectorAll("h3 [data-tx]")].find(x=>x.dataset.tx===key);if(sp){sp.focus();const r=document.createRange();r.selectNodeContents(sp);const sl=getSelection();sl.removeAllRanges();sl.addRange(r)}},60)});
/* Endkarte: PRs und Steigerungen des Tages */
let DGN=0;
function dayGains(w,d,D){const prs=[],ups=[],tops=[];const pos=w*10+d;
  for(const it of D.items){const e=peek(w,d,it.k);if(!e||!e.s)continue;
    if(it.t==="top"){const q=e.s[0];if(q&&isFinite(num(q.w))){const v=setE1(q,it.reps,it.rir,it.k);tops.push(`<li><b>${esc(LIFT[it.lift].n)}</b><span>${fmt(num(q.w))} kg${q.rpe?" @"+esc(q.rpe):""}${isFinite(v)?" · e1RM "+fmt(r05(v))+" kg":""}</span></li>`)}}
    if(it.t==="top"||it.t==="bo"||it.t==="var"){let best=null;e.s.slice(0,it.sets).forEach((q,s)=>{if(!q)return;const v=setE1(q,it.reps,it.rir,it.k),b=bestE1Before(it,w,d,s);if(isFinite(v)&&isFinite(b)&&v>b+.01&&(!best||v>best.v))best={v,b,kg:num(q.w)}});
      if(best)prs.push(`<li><b>${esc(it.n)}</b><span>${fmt(best.kg)} kg · e1RM ${fmt(r05(best.v))} kg <em>+${fmt(r05(best.v-best.b))}</em></span></li>`)}
    if(it.t==="acc"){const so=secOnly(it),sc=q=>{const kg=num(q&&q.w),r=num(q&&q.rp);return so?r:isFinite(kg)?kg*(1+(isFinite(r)?r:0)/30):r};
      /* bisherige Bestwerte dieser Übung (alle früheren Einheiten) */
      let pk=NaN,pe=NaN,had=false;for(const h of accHist()){if(h.ex!==it.ex||h.w*10+h.d>=pos)continue;const x=peek(h.w,h.d,h.k);(x&&x.s||[]).forEach(q=>{if(!q||!(q.w||q.rp))return;had=true;const kg=num(q.w),v=sc(q);if(isFinite(kg)&&!(kg<=pk))pk=kg;if(isFinite(v)&&!(v<=pe))pe=v})}
      let ck=NaN,cq=null,ce=NaN,eq=null;e.s.slice(0,it.sets).forEach(q=>{if(!q||!(q.w||q.rp))return;const kg=num(q.w),v=sc(q);if(isFinite(kg)&&!(kg<=ck)){ck=kg;cq=q}if(isFinite(v)&&!(v<=ce)){ce=v;eq=q}});
      const f=q=>so?esc(q.rp||"?")+" s":(q.w?esc(q.w)+" × ":"")+esc(q.rp||"?");let isPR=false;
      if(had&&!so&&isFinite(ck)&&isFinite(pk)&&ck>pk){prs.push(`<li><b>${esc(it.n)}</b><span>${f(cq)} <em>+${fmt(ck-pk)} kg</em> <small>Gewichts-PR</small></span></li>`);isPR=true}
      else if(had&&isFinite(ce)&&isFinite(pe)&&ce>pe+.01){prs.push(`<li><b>${esc(it.n)}</b><span>${f(eq)} <small>${so?"Zeit-PR":"Wdh-PR"}</small></span></li>`);isPR=true}
      if(isPR)continue;
      const pv=prevAcc(w,d,it);if(!pv)continue;let best=null;e.s.slice(0,it.sets).forEach((q,s)=>{const ps=pv.s[s];if(q&&accUp(q,ps)){const sc2=(num(q.w)||0)*1000+(num(q.rp)||0);if(!best||sc2>best.sc)best={q,ps,sc:sc2}}});
      if(best)ups.push(`<li><b>${esc(it.n)}</b><span>${f(best.q)} <small>vorher ${f(best.ps)}</small></span></li>`)}}
  DGN=prs.length;if(!tops.length&&!prs.length&&!ups.length)return"";
  return`<div class="sumgain">${tops.length?`<div><h4>Top-Single</h4><ul>${tops.join("")}</ul></div>`:""}${prs.length?`<div><h4>PRs</h4><ul>${prs.join("")}</ul></div>`:""}${ups.length?`<div><h4>Steigerungen</h4><ul>${ups.join("")}</ul></div>`:""}</div>`}
/* Ziele für Hilfsübungen: höchstes eingetragenes Gewicht */
const isXL=l=>typeof l==="string"&&l.slice(0,2)==="x:";
function exName(id){return((S.txt||{})["n:"+id])||(POOL[id]?POOL[id].n:id)}
function lnOf(l){return isXL(l)?exName(l.slice(2)):LN[l]}
function exMaxKg(id){let m=NaN;for(let x=1;x<=15;x++)plan(x).days.forEach((dd,y)=>dd.items.forEach(it=>{if(it.t!=="acc"||it.ex!==id)return;const e=peek(x,y,it.k);(e&&e.s||[]).forEach(q=>{const v=num(q&&q.w);if(isFinite(v)&&!(v<=m))m=v})}));return m}
function accOpts(sel){const ids=[...new Set(slotsNow(S.ui.w).map(o=>o.it.ex).filter(x=>POOL[x]&&!POOL[x].secOnly&&POOL[x].prog!==null))];return ids.length?`<optgroup label="Hilfsübung">${ids.map(id=>`<option value="x:${id}"${sel==="x:"+id?" selected":""}>${esc(exName(id))}</option>`).join("")}</optgroup>`:""}
function prevAcc(w,d,it){const pos=w*10+d;let best=null;for(const h of accHist()){if(h.ex!==it.ex)continue;if(h.slot!==it.slot&&h.reps!==String(it.reps))continue;const p=h.w*10+h.d;if(p>=pos||(best&&p<=best.p))continue;
  const e=peek(h.w,h.d,h.k);if(e&&e.s&&e.s.some(x=>x&&(x.w||x.rp)))best={p,w:h.w,d:h.d,s:e.s,mode:e.mode}}return best}
const pvLbl=pv=>"Woche "+pv.w+" · "+DAYN[pv.d].split(" ")[0];
/* Doppelte Progression: obere Wdh-Zahl in allen Sätzen bei RPE ≤ 9 (bzw. ohne RPE-Angabe) → nächstes Mal mehr Gewicht */
function dpUp(done,top){const all=done.length&&done.every(x=>num(x.rp)>=top),rs=done.map(x=>num(x.rpe)).filter(isFinite),mx=rs.length?Math.max(...rs):NaN;return{up:all&&!(mx>9),hard:all&&mx>9,mx:isFinite(mx)?mx:0}}
function dpNow(w,d,it,e){if(it.prog!=="dp"||noKg(it))return"";const top=num(String(it.reps).split("–").pop());if(!isFinite(top))return"";const st=(e.s||[]).slice(0,it.sets);if(st.length<it.sets)return"";const done=st.filter(x=>x&&x.w!==""&&x.w!==undefined&&x.rp);if(done.length<it.sets)return"";
  const q=dpUp(done,top),db=!!(POOL[it.ex]&&POOL[it.ex].db);if(q.up)return`<div class="dpNow up">↑ Ausgereizt: alle Sätze ${top} Wdh${q.mx?" bei RPE ≤ "+fmt(q.mx):""} – nächstes Mal ${db?"nächste Hantel (+2 kg)":"+2,5 kg"}</div>`;
  if(q.hard)return`<div class="dpNow">${top} Wdh geschafft, aber RPE ${fmt(q.mx)} – nächstes Mal Gewicht halten</div>`;return""}
function dpInfo(w,d,it){const top=num(String(it.reps).split("–").pop()),low=String(it.reps).split("–")[0];
  const pu=isBW(it),db=!!(POOL[it.ex]&&POOL[it.ex].db),step=db?"nächste Hantel (+2 kg)":"+2,5 kg";const pv=prevAcc(w,d,it);
  if(pv){const done=pv.s.filter(x=>x&&x.w!==""&&x.w!==undefined);const ks=done.map(x=>num(x.w)).filter(isFinite);
    if(ks.length){const kg=Math.max(...ks),q=dpUp(done,top),next=q.up?(db?kg+2:kg+2.5):kg;
      return{kg:(pu&&next>=0?"+":"")+fmt(next)+" kg",up:q.up,txt:pvLbl(pv)+": "+(q.up?"alle Sätze "+top+" Wdh"+(q.mx?" bei max. RPE "+fmt(q.mx):"")+" → "+step:q.hard?"alle Sätze "+top+" Wdh, aber RPE "+fmt(q.mx)+" → Gewicht halten, bis es bei RPE 9 oder leichter geht":"noch nicht alle Sätze "+top+" Wdh → Gewicht halten, Wdh steigern")}}}
  return{kg:null,txt:"Start: "+(pu?"Zusatzgewicht":"Gewicht")+" für "+low+" saubere Wdh @ RPE "+it.rpeR+" wählen. Alle Sätze "+top+" Wdh → "+step}}
const vids=it=>{const L=VID[it.v||it.k]||VID[vidKey(it.k)];return L?`<div class="vids">${L.map(x=>`<a href="${x.u}" target="_blank" rel="noopener">▶ ${esc(x.l)}</a>`).join("")}</div>`:""};
function targetBox(target){if(!isFinite(target))return"";const r=r25(target);return`<div class="target"><span>Spanne</span><b class="num">${fmt(r-2.5)}–${fmt(r+2.5)} kg</b><span>Ziel ~${fmt(r)} kg</span></div>`}

