/* ---------- Render: Übungen (Prehab & Pool) ---------- */
let DAYN=["T1","T2","T3","T4","T5"];
function renderEx(){cexApply();
  const v=S.ui.exv||"pre",w=S.ui.w,D0=S.ui.pd??S.ui.d,dS=i=>DAYN[i].split(" ")[0];
  let h=`<div class="exTabs">${[["main","Haupt\u00adübungen"],["pre","Auf\u00adwärmen"],["pool","Übungs\u00adpool"],["ord","Reihen\u00adfolge"],["depth","Tiefe-Messer"]].map(([k,n])=>`<button class="${v===k?"on":""}" data-exv="${k}">${n}</button>`).join("")}</div>`;
  if(v==="depth"){$("exBody").innerHTML=h+depthHTML();dpInit();return}
  const days=`<div class="exDays">${DAYN.map((n,i)=>`<button class="${i===D0?"on":""}" data-pday="${i}"><b>${dS(i)}</b><small>${esc(n.split(" ").slice(1).join(" "))}</small></button>`).join("")}</div>`;
  if(v==="main"){h+=days+mainHTML(D0,w);$("exBody").innerHTML=h;return}
  if(v==="pre"){const d=D0,ids=preList(w,d),q=(S.ui.preq||"").trim().toLowerCase(),rf=S.ui.prer||"";
    h+=days+`<div class="card exMine"><div class="exMH"><b>Dein Aufwärmen · ${esc(DAYN[d])}</b><small>ab Woche ${w}</small></div>
     ${ids.length?`<ol class="exOl">${ids.map((id,i)=>`<li><span class="exN">${i+1}</span><div><b>${esc(PRE[id].n.replace("Schulter-Mobility: ",""))}</b><small>${esc(PRE[id].d)}</small></div><span class="exBt"><button data-preop="up|${i}" aria-label="nach oben"${i?"":" disabled"}>↑</button><button data-preop="dn|${i}" aria-label="nach unten"${i<ids.length-1?"":" disabled"}>↓</button><button data-preop="rm|${i}" aria-label="entfernen">✕</button></span></li>`).join("")}</ol>`:`<p class="meta">Noch nichts ausgewählt – unten antippen und hinzufügen.</p>`}
     <p class="meta">Gilt ab der Woche, die im Training gewählt ist. Der Leg-Drive-Drill ist Technik und bleibt fest im Plan.</p></div>
     <div class="exFind"><input type="search" id="preQ" placeholder="Aufwärmübung suchen …" value="${esc(S.ui.preq||"")}" aria-label="Aufwärmübung suchen"><div class="exChips"><button class="${rf?"":"on"}" data-prer="">Alle</button>${Object.keys(REG).map(r=>`<button class="${rf===r?"on":""}" data-prer="${r}">${esc(REG[r])}</button>`).join("")}</div></div><div class="card exList" id="preL">`;
    for(const r in REG){if(rf&&rf!==r)continue;const L=Object.keys(PRE).filter(id=>PRE[id].reg===r&&(!q||(PRE[id].n+" "+PRE[id].d+" "+(PRE[id].g||"")).toLowerCase().includes(q)));if(!L.length)continue;
      h+=`<div class="exGrp">${esc(REG[r])}</div>`;
      for(const id of L){const p=PRE[id],inn=ids.includes(id);
        h+=`<details class="exRow${inn?" in":""}"><summary><div><b>${esc(p.n.replace("Schulter-Mobility: ",""))}${p.src?` <span class="src0">${esc(p.src)}</span>`:""}</b><small>${esc(p.d)}</small></div><button class="exAdd${inn?" on":""}" data-preadd="${id}" aria-label="${inn?"schon drin":"zu "+dS(d)+" hinzufügen"}"${inn?" disabled":""}>${inn?"✓":"+"}</button></summary><div class="exDet">${p.g?`<p><b>Wofür:</b> ${esc(p.g)}</p>`:""}${p.cue?`<p><b>So geht's:</b> ${esc(p.cue)}</p>`:""}${VID[id]?vids({k:id}):""}</div></details>`}}
    h+=`</div>`}
  else if(v==="ord"){const d=D0,P=plan(w).days[d]||{items:[]},its=P.items.filter(it=>it.t!=="prep");
    h+=days+`<div class="card exMine"><div class="exMH"><b>Reihenfolge · ${esc(DAYN[d])}</b><small>gilt für alle Wochen</small></div>
     <ol class="exOl">${its.map(it=>{const acc=it.t==="acc",A=its.filter(x=>x.t==="acc"),j=A.indexOf(it);return`<li class="${acc?"":"fix"}"><span class="exN">${acc?"≡":"●"}</span><div><b>${esc(it.n)}</b><small>${acc?(it.sets+" × "+esc(it.reps)):"Hauptübung · fest"}</small></div>${acc?`<span class="exBt"><button data-ordop="up|${it.k}" aria-label="nach oben"${j?"":" disabled"}>↑</button><button data-ordop="dn|${it.k}" aria-label="nach unten"${j<A.length-1?"":" disabled"}>↓</button></span>`:""}</li>`}).join("")}</ol>
     ${((S.ord||{})[curPlan()]||{})[d]?`<button class="lnk" data-ordreset="${d}">Ursprüngliche Reihenfolge wiederherstellen</button>`:""}<p class="meta">Die Hauptübungen sortierst du unter „Hauptübungen“. Assistenzen kannst du frei sortieren – zum Beispiel die wichtigste zuerst, solange du frisch bist.</p></div>`}
  else{const I=exIndex(),slots=slotsNow(w),q=(S.ui.poolq||"").trim().toLowerCase(),only=!!S.ui.poolin;
    h+=`<div class="exFind"><input type="search" id="poolQ" placeholder="Übung suchen …" value="${esc(S.ui.poolq||"")}" aria-label="Übung suchen"><div class="exChips"><button class="${only?"":"on"}" data-poolin="0">Alle Übungen</button><button class="${only?"on":""}" data-poolin="1">Nur im Plan</button></div></div>
     <p class="meta exHint">Übung antippen → Infos, Video und <b>Einplanen</b> (tauschen oder zusätzlich, ab Woche ${w}).</p>`;
    let any=false;
    for(const c in CAT){const sl=slots.filter(o=>POOL[o.it.ex0]&&POOL[o.it.ex0].cat===c),inK=new Set(sl.map(o=>o.it.ex));
      let exs=Object.keys(POOL).filter(k=>POOL[k].cat===c&&(!POOL_HIDE.has(k)||inK.has(k))&&(!q||(POOL[k].n+" "+(POOL[k].cue||"")+" "+CAT[c]).toLowerCase().includes(q))&&(!only||inK.has(k)));if(!exs.length)continue;any=true;
      exs.sort((a,b)=>(inK.has(b)-inK.has(a)));const co=q||only?true:(S.ui.co||{})[c];
      h+=`<details class="catd exCat" data-cat="${c}"${co?" open":""}><summary><div><b>${esc(CAT[c])}</b><small>${inK.size?"im Plan: "+esc([...new Set(sl.map(o=>dS(o.d)))].join(", ")):"nicht im Plan"}</small></div><em>${exs.length}</em></summary><div class="card exList">${CATG[c]?`<p class="exGoal">${esc(CATG[c])}</p>`:""}`;
      for(const k of exs){const st=exStat(I,k),act=sl.filter(o=>o.it.ex===k).map(o=>dS(o.d)),T0=S.txt||{},cu=T0["c:"+k]||POOL[k].cue||"";
        const tag=act.length?`<span class="exTag in">${act.join(" · ")}</span>`:st.maxed?`<span class="exTag mx">ausgereizt</span>`:st.n?`<span class="exTag">zuletzt W${st.last.w}</span>`:`<span class="exTag nw">neu</span>`;
        const prog=st.n?`${st.n}× gemacht · Start ${st.first.top}${st.n>1?" → zuletzt "+st.last.top+(isFinite(st.gain)?" ("+(st.gain>=0?"+":"")+fmt(st.gain)+" %)":""):""}`:"noch nie gemacht";
        h+=`<details class="exRow${act.length?" in":""}"><summary><div><b>${esc(T0["n:"+k]||POOL[k].n)}${POOL[k].src?` <span class="src0">${esc(POOL[k].src)}</span>`:""}${POOL[k].own?` <span class="src0 own">eigene</span>`:""}</b><small>${esc(prog)}</small></div>${tag}</summary><div class="exDet">
          ${cu||EDIT?`<p class="cue">${TX("c:"+k,cu,POOL[k].cue||"")}</p>`:""}${EDIT?`<p><small>Name:</small> ${TX("n:"+k,T0["n:"+k]||POOL[k].n,POOL[k].n)}</p>`:""}${POOL[k].own&&!act.length?`<button class="lnk" data-cexdel="${k}">Eigene Übung löschen</button>`:""}
          <details class="recB"><summary>💡 Empfehlungen</summary>${accRecHTML(k)}</details>${st.stag&&!st.maxed?`<p class="stag">stagniert seit 3 Einheiten – Zeit zu wechseln?</p>`:""}${vids({k})}
          <div class="exPlan"><small>Einplanen ab Woche ${w}</small>${sl.filter(o=>o.it.ex!==k).map(o=>`<button data-explan="${k}|s|${o.it.slot}">${dS(o.d)}: statt ${esc(POOL[o.it.ex]?POOL[o.it.ex].n:o.it.n)}</button>`).join("")}<div class="exAddD"><span>zusätzlich an</span>${DAYN.map((_,i)=>`<button data-explan="${k}|a|${i}">${dS(i)}</button>`).join("")}</div></div>
          <button class="lnk" data-maxed="${k}">${st.maxed?"Markierung „ausgereizt“ entfernen":"als ausgereizt markieren"}</button></div></details>`}
      h+=`<div class="cexAdd">${S.ui.cexc===c?`<input id="cexN" placeholder="Name der Übung" maxlength="60" aria-label="Name der Übung"><input id="cexC" placeholder="Technik-Hinweis (optional)" maxlength="140" aria-label="Technik-Hinweis"><div class="cexB"><button class="btn" data-cexsave="${c}">Speichern</button><button class="btn sec" data-cexc="">Abbrechen</button></div>`:`<button class="lnk" data-cexc="${c}">＋ Eigene Übung in „${esc(CAT[c])}“</button>`}</div></div></details>`}
    if(!any)h+=`<p class="meta">Keine Übung gefunden.</p>`}
  $("exBody").innerHTML=h;
}
function exPlanDo(ex,m,v){if(m==="s")setSwap(v,ex);else{S.extra=S.extra||[];const id=S.extra.reduce((a,e)=>Math.max(a,e.id),0)+1;S.extra.push({id,d:+v,ex,w:S.ui.w,plan:curPlan()});queue("state")}
  status(m==="s"?"Getauscht ab Woche "+S.ui.w:"Hinzugefügt ab Woche "+S.ui.w);toast(m==="s"?"Getauscht":"Hinzugefügt",POOL[ex]?POOL[ex].n:"");render()}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-prer],[data-poolin],[data-explan],[data-ordop],[data-ordreset]");if(!t)return;
  if(t.dataset.prer!==undefined){S.ui.prer=t.dataset.prer;queue("state");renderEx();return}
  if(t.dataset.poolin!==undefined){S.ui.poolin=t.dataset.poolin==="1";queue("state");renderEx();return}
  if(t.dataset.explan){e.preventDefault();const[k,m,v]=t.dataset.explan.split("|");exPlanDo(k,m,v);return}
  if(t.dataset.ordreset!==undefined){const P=curPlan();if(S.ord&&S.ord[P])delete S.ord[P][t.dataset.ordreset];queue("state");render();return}
  if(t.dataset.ordop){const[op,k]=t.dataset.ordop.split("|"),d=S.ui.pd??S.ui.d,A=(plan(S.ui.w).days[d]||{items:[]}).items.filter(x=>x.t==="acc").map(x=>x.k),i=A.indexOf(k),j=op==="up"?i-1:i+1;if(i<0||j<0||j>=A.length)return;[A[i],A[j]]=[A[j],A[i]];
    const P=curPlan();S.ord=S.ord||{};S.ord[P]=S.ord[P]||{};S.ord[P][d]=A;queue("state");render();return}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".exRow summary [data-preadd]");if(b)e.preventDefault()},true);
document.addEventListener("input",e=>{const t=e.target;if(t.id!=="preQ"&&t.id!=="poolQ")return;const k=t.id==="preQ"?"preq":"poolq",pos=t.selectionStart;S.ui[k]=t.value;renderEx();const n=$(t.id);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}});
document.addEventListener("click",e=>{const t=e.target.closest("[data-exv],[data-pday],[data-preop],[data-preadd],[data-maxed],[data-swap],[data-goto],[data-xrm],[data-gotoord]");if(!t)return;
  if(t.dataset.gotoord){S.ui.exv="ord";S.ui.pd=S.ui.d;show("ex");window.scrollTo({top:0});return}
  if(t.dataset.exv){S.ui.exv=t.dataset.exv;queue("state");renderEx();return}
  if(t.dataset.pday){S.ui.pd=+t.dataset.pday;queue("state");renderEx();return}
  if(t.dataset.goto){S.ui.exv="pre";S.ui.pd=S.ui.d;show("ex");window.scrollTo({top:0});return}
  if(t.dataset.preop){const[op,i0]=t.dataset.preop.split("|"),i=+i0,d=S.ui.pd??S.ui.d,ids=[...preList(S.ui.w,d)];
    if(op==="rm")ids.splice(i,1);else{const j=op==="up"?i-1:i+1;if(j<0||j>=ids.length)return;[ids[i],ids[j]]=[ids[j],ids[i]]}setPre(d,ids);renderEx();return}
  if(t.dataset.preadd){const d=S.ui.pd??S.ui.d,ids=[...preList(S.ui.w,d)];if(!ids.includes(t.dataset.preadd))ids.push(t.dataset.preadd);setPre(d,ids);renderEx();return}
  if(t.dataset.maxed){const k=t.dataset.maxed;S.maxed=S.maxed||{};if(S.maxed[k])delete S.maxed[k];else S.maxed[k]=S.ui.w;queue("state");render();return}
  if(t.dataset.swap){const[slot,ex]=t.dataset.swap.split("|");setSwap(slot,ex);render();return}
  if(t.dataset.xrm){const id=+t.dataset.xrm,w=S.ui.w;S.extra=(S.extra||[]).filter(e=>!(e.id===id&&e.w>=w)).map(e=>e.id===id?{...e,to:w-1}:e);queue("state");render();return}
});
document.addEventListener("toggle",e=>{const t=e.target;if(t.classList&&t.classList.contains("catd")){S.ui.co=S.ui.co||{};S.ui.co[t.dataset.cat]=t.open}},true);
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset)return;if(t.dataset.swapsel){setSwap(t.dataset.swapsel,t.value);render()}
  if(t.dataset.plan&&t.value){const[m,v]=t.value.split("|"),ex=t.dataset.plan;
    if(m==="s")setSwap(v,ex);else{S.extra=S.extra||[];const id=S.extra.reduce((a,e)=>Math.max(a,e.id),0)+1;S.extra.push({id,d:+v,ex,w:S.ui.w,plan:curPlan()});queue("state")}
    status(m==="s"?"Getauscht ab Woche "+S.ui.w:"Hinzugefügt ab Woche "+S.ui.w);render()}});

