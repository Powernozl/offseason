/* ---------- Render: Training ---------- */
function auHint(){if(!(typeof isSv==="function"&&isSv())||S.auHint)return"";
  return`<div class="card auHint"><button class="lnk" data-auhx="1" aria-label="Hinweis schließen" style="float:right">✕</button><h3>Neu: deine Analyse</h3>
  <p>Im Tab <b>„Analyse“</b> kannst du deine alten Pläne auswerten lassen – wie bei Noah: Bei welcher Satzzahl und welcher Intensität bist du am stärksten geworden?</p>
  <ol class="ialist"><li>Alte Pläne als <b>Excel</b> (RNG-Format mit Blättern „Woche 1“ …) aufs Handy oder Tablet laden.</li>
  <li>Analyse → <b>„Excel-Pläne hinzufügen“</b> → Dateien wählen (mehrere auf einmal geht).</li>
  <li>Pläne mit ▲▼ <b>von alt nach neu</b> sortieren, Namen bei Bedarf ändern.</li>
  <li>Die App rechnet sofort: e1RM-Verlauf, deine guten vs. schwachen Blöcke, Intensitätsbereiche, Varianten und deine persönlichen Learnings. Wichtig ist, dass in den Excel-Plänen Gewicht und Ist-RIR eingetragen sind.</li>
  <li>Ab jetzt rechnen deine Trainingstage aus der App automatisch mit.</li></ol>
  <div class="seg"><button class="btn" data-auhgo="1">Zur Analyse</button></div></div>`}
document.addEventListener("click",ev=>{const x=ev.target.closest("[data-auhx],[data-auhgo]");if(!x)return;S.auHint=1;queue("state");if(x.dataset.auhgo)show("ana");else renderPlan()});
function painBar(w,d){d=d||0;
  const P=plan(w),blockEnd=P.b*5,act=activePains(w,d);
  const sel=k=>{const c=painAt(k,w,d);return`<label class="pz"><span>${esc(PAIN[k].n)}</span><select data-pain="${k}"><option value="0"${c===0?" selected":""}>ok</option><option value="1"${c===1?" selected":""}>leicht</option><option value="2"${c===2?" selected":""}>deutlich</option></select></label>`};
  return`<details class="painbox"><summary>${act.length?"Angepasst wegen: "+esc(act.map(a=>PAIN[a.k].n+(a.lvl===2?" (deutlich)":" (leicht)")).join(", ")):"Belastung anpassen"}</summary>
  <div class="pgrid">${Object.keys(PAIN).map(sel).join("")}</div>${act.some(a=>a.k==="hip")?`<label class="pz" style="margin-top:8px"><span>Hüfte betrifft</span><select data-painsc="hip"><option value="sq"${hipScope()==="sq"?" selected":""}>nur Kniebeuge & Hackenschmidt</option><option value="all"${hipScope()==="all"?" selected":""}>Beugen, Heben & Hüftübungen</option></select></label>`:""}
  <p class="meta">Gilt ab diesem Tag (Woche ${w} · Tag ${d+1}) für alle folgenden Tage bis Blockende (Woche ${blockEnd}). Frühere Tage bleiben, wie sie waren. Ändert es sich, an dem Tag einfach neu einstellen. Leicht: RPE −1 und 1 Satz weniger bei betroffenen Übungen. Deutlich: RPE −2, weniger Sätze, schonendere Ersatzübungen.</p></details>`}

function stagNote(I,it){if(!it.ex)return"";const st=exStat(I,it.ex);if(st.maxed)return`<div class="stag">Als ausgereizt markiert – Zeit zu wechseln?</div>`;return st.stag?`<div class="stag">Seit 3 Einheiten keine Steigerung – ausgereizt? Zeit zu wechseln.</div>`:""}
function swapBox(I,it){if(!it.slot||!POOL[it.ex0])return"";const cat=POOL[it.ex0].cat;const opts=Object.keys(POOL).filter(k=>POOL[k].cat===cat&&(!POOL_HIDE.has(k)||k===it.ex));
  return`<details class="swap"><summary>⇄ Übung wechseln <small>(${esc(CAT[cat])})</small></summary><div class="opts">${opts.map(k=>{const st=exStat(I,k),cur=k===it.ex;
    const info=cur?"aktuell":st.maxed?"ausgereizt (Woche "+st.maxed+")":st.n?"zuletzt Woche "+st.last.w+(st.stag?" · stagniert":""):"noch nie gemacht";
    return`<button data-swap="${it.slot}|${k}" ${cur?'aria-pressed="true"':""}><b>${esc(POOL[k].n)}</b><small>${esc(info)}</small></button>`}).join("")}</div><p class="meta">Gilt ab dieser Woche. Frühere Wochen bleiben, wie sie waren.</p></details>`}
function renderPlan(){PIN_SEEN=new Set();try{qwLastFix()}catch(_){}
  const w=S.ui.w,P=plan(w);if(S.ui.d>=P.days.length)S.ui.d=0;const d=S.ui.d,B=curPlan()==="vena"?(P.deload?{n:"Deload",d:"3 leichte Sätze, Assistenzen nur 1 Satz bei RPE 7–8."}:VE_PH[P.b]):isIn()?INBLOCK[w===15?4:P.b]:BLOCK[P.b];
  $("wSel").value=w;
  $("blockinfo").innerHTML=(!iaOwner()&&curPlan()==="off5"&&(BODY.sex==="w"||/svea/i.test((S.prof||{}).name||""))?`<div class="svHint"><b>Ist das dein Plan?</b> Gerade läuft Noahs Plan (schweres Heben an Tag 3). <button class="btn" data-svswitch="1">Auf Sveas Plan umstellen</button></div>`:"")+`<h2>${esc(P.deload?"Woche "+w+" · Deload":"Woche "+w+" · "+B.n.split("· ")[1])}</h2><p>${esc(P.deload?"Erholen: weniger Sätze, RPE niedriger. Top-Single locker (RPE 6). Danach Block-Check.":B.d)}</p>`;
  $("days").innerHTML=P.days.map((dd,ix)=>{const done=dd.items.some(it=>{const e=peek(w,ix,it.k);return e&&e.s&&e.s.some(s=>s&&(s.w||s.d))});return`<button data-day="${ix}" aria-pressed="${ix===d}" class="${done?"done":""}"><b>${dd.s.replace("Tag ","T")}</b><span>${esc(dd.sh||dd.n)}</span></button>`}).join("");
  const D=P.days[d];
  const todays={},todaysBo={};
  ACH=null;let h=auHint()+guestCard()+dayHead(w,d,D)+"<!--FBTOP-->"+painBar(w,d)+cueBox(w,d),preHead=0,doneW=[];const XI=exIndex();
  const preIt=D.items.filter(x=>x.t==="prep"),preDone=preIt.filter(x=>{const q=peek(w,d,x.k);return q&&q.s&&q.s[0]&&q.s[0].d}).length,wk=w+"|"+d,wOpen=WARM.has(wk)?WARM.get(wk):preDone<preIt.length;
  let gridOpen=0;{const vk=w+"|"+d;FRESH=VIEWK!==vk;if(FRESH){VIEWK=vk;DAO=new Set()}}
  for(const it of D.items){
    if(gridOpen&&it.t!=="prep"){h+=`</div>${doneW.length?`<details class="wdone"><summary>✓ ${doneW.length} abgehakt/ausgelassen · zurückholen</summary>${doneW.map(x=>{const q=(peek(w,d,x.k)||{}).s;const sk=q&&q[0]&&q[0].x;return`<button class="wback${sk?" skip":""}" data-unprep="${x.k}">↩ ${sk?"<s>"+esc(x.n)+"</s> ausgelassen":esc(x.n)}</button>`}).join("")}</details>`:""}${preDone===preIt.length?`<p class="meta wall">Aufwärmen komplett ✓</p>`:""}</div>`;gridOpen=0}
    const e=ex(w,d,it.k);
    const prevN=lastNote(w,d,it.k);
    const painTag=it.pain?`<span class="ptag">angepasst: ${esc(it.pain)}</span>`:"";
    const exEdBtn=it.pain?"":`<button class="exed" data-exed="${esc(it.nk)}" aria-label="Übung bearbeiten (Name, Infos)">✎</button>`;
    const noteBlock=`<details class="exnote"${e.note?" open":""}><summary>${e.note?"Deine Notiz":"Notiz zur Übung"}</summary><textarea data-note="${it.k}" placeholder="Technik-Gefühl, Video-Erkenntnis …">${esc(e.note)}</textarea><button class="lnk" data-pinnote="${it.k}">📌 über dieser Übung anheften (gilt für alle Wochen)</button></details>`;
    const setNote=(s,st,ph)=>st.n||st.open?`<div class="setnote"><textarea data-k="${it.k}" data-s="${s}" data-f="n" placeholder="${ph}">${esc(st.n)}</textarea></div>`:"";
    if(it.t==="prep"){
      const chk=e.s[0]&&(e.s[0].d||e.s[0].x);
      if(!gridOpen){gridOpen=1;doneW=[];h+=`<div class="warm"><div class="warmh"><b>Aufwärmen & Prehab</b><button class="lnk" data-goto="pre">anpassen</button></div><div class="warmin">`}
      if(chk){doneW.push(it);continue}
      h+=`<div class="card${tagCls(it)}${chk?" ok":""}"><div class="prepRow"><label class="prep"><input type="checkbox" data-prep="${it.k}"${chk?" checked":""}><span class="t">${tagChip(it)}<b>${TX("n:"+it.nk,it.n,it.n0)}</b><div class="meta">${esc(it.d)}</div></span></label><button class="prepX" data-prepx="${it.k}" aria-label="${esc(it.n)} auslassen" title="ausgelassen">✕</button></div>${vids(it)}${it.cue||EDIT?`<div class="cue">${TX("c:"+it.nk,it.cue||"",it.c0||"")}</div>`:""}</div>`;
      continue;
    }
    const pv=it.t==="acc"?prevAcc(w,d,it):prevSets(w,d,it.k);
    if(it.t==="acc"){
      const so=secOnly(it);
      const hold=!!(POOL[it.ex]&&POOL[it.ex].hold);
      let rows=hold?`<div class="row acc hd"><span>#</span><span>${pv?"W"+pv.w:"vorher"}</span><span>Wdh</span><span>Pause</span><span>RPE</span><span></span><span></span></div>`:`<div class="row acc hd"><span>#</span><span>${pv?"W"+pv.w:"vorher"}</span><span>${so?"":"kg"}</span><span>${so?"Sek":"Wdh"}</span><span>${so?"":"RPE"}</span><span></span><span></span></div>`;
      {let mv=false;for(const q of e.s||[])if(q&&q.n&&String(q.n).trim()){const t=String(q.n).trim();if(!String(e.note||"").includes(t)){e.note=(e.note?e.note+"\n":"")+t}delete q.n;mv=true}if(mv)queue("w"+w)}
      for(let s=0;s<it.sets;s++){const st=e.s[s]||{};const ps=pv&&pv.s[s];
        if(hold){rows+=`<div class="row acc${st.rp||strk(it,st)?" filled":""}${strk(it,st)?" struck":""}" data-row="${it.k}|${s}"><span class="lbl">${s+1}</span><span class="pvc">${ps&&ps.rp?`<b>${esc(ps.rp)}${ps.hp?" · "+esc(ps.hp)+" s":""}</b>${ps.rpe?`<small>@${esc(ps.rpe)}</small>`:""}`:"<small>–</small>"}</span><input inputmode="numeric" data-k="${it.k}" data-s="${s}" data-f="rp" value="${esc(st.rp)}" placeholder="${ps&&ps.rp?esc(ps.rp):"Wdh"}" aria-label="Satz ${s+1} Wiederholungen"><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="hp" value="${esc(st.hp)}" placeholder="Pause" aria-label="Satz ${s+1} Pause unten in Sekunden"><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="rpe" value="${esc(st.rpe)}" placeholder="@${esc(String(it.rpeR).split("–").pop())}" aria-label="Satz ${s+1} RPE"><span></span><span></span><span class="bd wide"></span></div>`;continue}
        rows+=`<div class="row acc${st.rp||strk(it,st)?" filled":""}${strk(it,st)?" struck":""}${accUp(st,ps)?" rup":accStr(st,ps)?" rstr":""}" data-row="${it.k}|${s}" data-pw="${ps?esc(ps.w||""):""}" data-prp="${ps?esc(ps.rp||""):""}" data-prpe="${ps?esc(ps.rpe||""):""}"><span class="lbl">${s+1}</span><span class="pvc">${pvCell(ps,so)}</span>${so||noKg(it)?"<span></span>":`<input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="w" value="${esc(st.w)}" placeholder="${ps&&ps.w?esc(ps.w):(isBW(it)?"+kg":"kg")}" aria-label="Satz ${s+1} kg">`}<input inputmode="numeric" data-k="${it.k}" data-s="${s}" data-f="rp" value="${esc(st.rp)}" placeholder="${ps&&ps.rp?esc(ps.rp):(/ s/.test(String(it.reps))?"Sek":"Wdh")}" aria-label="Satz ${s+1} ${so?"Sekunden":"Wiederholungen"}">${so?"<span></span>":`<input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="rpe" value="${esc(st.rpe)}" placeholder="@${esc(String(it.rpeR).split("–").pop())}" aria-label="Satz ${s+1} RPE">`}${!so&&ps&&(ps.w||ps.rpe)?`<button class="cp" data-cp="${it.k}|${s}" aria-label="Satz ${s+1} übernehmen: ${esc(ps.w||"")} kg @ ${esc(ps.rpe||"")}">↺</button>`:"<span></span>"}<span></span><span class="bd wide">${badgeAcc(it,w,d,st)}</span></div>`}
      const dp=it.prog==="dp"&&!noKg(it)?dpInfo(w,d,it):null;
      const doneA=it.sets>0&&[...Array(it.sets).keys()].every(s=>{const q=e.s[s];return q&&(q.rp||q.w)});
      const akey=w+"|"+d+"|"+it.k;if(FRESH&&doneA)DAO.add(akey);
      if(doneA&&DAO.has(akey)&&!OPENC.has(akey)){h+=doneCard(it,w,d,e,"acc");continue}
      h+=`<div class="card acc2${tagCls(it)} gx g-${grpOf2(it)}">${doneA?`<button class="lnk fold" data-fold="${it.k}">✓ einklappen</button>`:""}<i class="bgfig bf-${figOf(it)}" aria-hidden="true"></i><i class="bgspray" aria-hidden="true">${SPRW[grpOf2(it)]||""}</i>${tapeChip(it)}${exEdBtn}${pinBlock(it)}<h3>${it.pain?esc(it.n):TX("n:"+it.nk,it.n,it.n0)}</h3>${painTag}<div class="meta">${it.sets} × ${esc(it.reps)}${so?"":` @ RPE ${esc(it.rpeR)}`}${dp&&dp.kg?` · <b class="today">heute ${esc(dp.kg)}</b>`:""}${pv?` · <span class="pvl">${esc(pvLbl(pv))}</span>`:""}</div>${stagNote(XI,it)}${cabBox(it)}${rackBox(it)}${setupBox(it)}${holdMode(w,d,it,e)}<div class="sets">${rows}</div>${dpNow(w,d,it,e)}
      <details class="more"><summary>Infos · Video · Tauschen · Notiz${e.note||lastNote(w,d,it.k)?" ✎":""}</summary>${carryNote(w,d,it)}${dp?`<div class="prev">${esc(dp.txt)}</div>`:""}${it.cue||EDIT?`<div class="cue">${TX("c:"+it.nk,it.cue||"",it.c0||"")}</div>`:""}${vids(it)}${mlSelHTML(it,d)}${recBox(it)}${pedBox(it)}${setsBox(it,e)}${cabUndo(it)}${swapBox(XI,it)}${it.extra?`<button class="lnk" data-xrm="${it.extra}">✕ aus dem Plan nehmen (ab dieser Woche)</button>`:`<div class="xsb"><button class="lnk" data-xoff="${it.k}|d">✕ heute streichen</button><button class="lnk" data-xoff="${it.k}|p">✕ ab dieser Woche aus dem Plan</button></div>`}${noteBlock}</details></div>`;
      continue;
    }
    if(it.t==="att"){const ref=(()=>{const l=lastTopE1(w+1,it.lift);return isFinite(l)?l:orm(3,it.lift)})();let rows=`<div class="row att hd"><span>#</span><span>Vorschlag</span><span>kg</span><span>gültig</span></div>`;
      for(let s=0;s<it.sets;s++){const st=e.s[s]||{};rows+=`<div class="row att" data-row="${it.k}|${s}"><span class="lbl">${s+1}.</span><span class="sug">${isFinite(ref)?"~"+fmt(r25(ref*it.att[s]))+" kg":"–"}</span><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="w" value="${esc(st.w)}" placeholder="kg" aria-label="${s+1}. Versuch kg"><select data-k="${it.k}" data-s="${s}" data-f="ok" aria-label="${s+1}. Versuch gültig"><option value=""${!st.ok?" selected":""}>–</option><option value="1"${st.ok==="1"?" selected":""}>✓</option><option value="0"${st.ok==="0"?" selected":""}>✗</option></select></div>`}
      h+=`<div class="card main" style="--lc:${LIFT[it.lift].c}"><h3>${esc(it.n)}</h3><div class="meta">Vorschläge aus deinem letzten e1RM (${isFinite(ref)?fmt(r05(ref))+" kg":"–"}): Opener sicher, 2. Versuch solide, 3. Versuch PR-Chance.</div><div class="sets">${rows}</div></div>`;continue}
    /* top / bo / var */
    let base,baseTxt;
    const TPo=curPlan()==="off5t"&&it.lift!=="bp";
    if(it.t==="top"&&TPo){const tb=todaysBo[it.lift],pb=P.days[d].items.some(x=>x.t==="bo"&&x.lift===it.lift&&x.f),FT=pb?TOPRED:1;base=(isFinite(tb)?tb:orm(P.b,it.lift))*FT;baseTxt=(isFinite(tb)?`aus deinen heutigen Backoffs (e1RM ${fmt(tb)} kg)`:`Basis-1RM ${fmt(orm(P.b,it.lift))} kg`)+(pb?` − ${fmt(Math.round((1-TOPRED)*1000)/10)} % wegen der pausierten Backoffs davor`:"")}
    else if(it.t==="top"){base=orm(P.b,it.lift);baseTxt=`Basis-1RM ${fmt(base)} kg`}
    else if(it.t==="bo"&&TPo){const l=lastTopE1(w,it.lift);base=(isFinite(l)?l:orm(P.b,it.lift))*(it.f||1);baseTxt=(isFinite(l)?`aus deinem letzten e1RM (${fmt(l)} kg)`:`Basis-1RM ${fmt(orm(P.b,it.lift))} kg`)+(it.f?` × ${Math.round(it.f*100)} % wegen Pause`:"")}
    else if(it.t==="bo"){const t=todays[it.lift];base=(isFinite(t)?t:orm(P.b,it.lift))*(it.f||1);baseTxt=(isFinite(t)?`aus heutigem Top-Single (e1RM ${fmt(t)} kg)`:`noch kein Top-Single – Basis-1RM ${fmt(orm(P.b,it.lift))} kg`)+(it.f?` × ${Math.round(it.f*100)} % wegen Pause`:"")}
    else{const lv=lastVarE1(w,d,it);base=isFinite(lv)?lv:orm(P.b,it.lift)*it.f;baseTxt=isFinite(lv)?`aus deinem letzten e1RM dieser Übung: ${fmt(lv)} kg`:`Startschätzung ${Math.round(it.f*100)} % vom Wettkampf-1RM`}
    let target=base*pct(it.reps+it.rir);let wuH="";
    const TFI=TPo?(it.t==="bo"&&!todaysBo["_"+it.lift]?P.days[d].items.find(x=>x.t==="top"&&x.lift===it.lift):null):(it.t==="top"?it:null);
    if(TFI&&!P.deload&&S.set.tf!==false){todaysBo["_"+it.lift]=1;const bf=TPo&&it.t==="bo",wp=bf?"b"+TFB:TFP,rk=bf?r25(TFB/100*target):r25(TFP/100*orm(P.b,it.lift)),R0=readiness(w,d,TFI,wp);if(R0.shift)target+=R0.shift;
      wuH=`<div class="wu"><span>Tagesform-Check: letzter Aufwärmsatz <b>${isFinite(rk)?fmt(rk)+" kg":TFP+" %"}</b>${isFinite(rk)?(bf?" ("+TFB+" % vom 1. Satz)":" ("+TFP+" % 1RM)"):""} × 1 · m/s</span><button class="lnk tfx" data-tfoff="1" aria-label="Tagesform-Check ausblenden">✕ ausblenden</button><input inputmode="decimal" data-wu="${TFI.k}" data-wp="${wp}" value="${esc((peek(w,d,TFI.k)||{}).wu??"")}" placeholder="m/s" aria-label="Tagesform m/s">${isFinite(R0.mv)?(R0.n<3?`<small>noch ${3-R0.n} Messung${3-R0.n>1?"en":""} bis zur Auswertung</small>`:`<small class="${R0.pc>=5?"tf-up":R0.pc<=-5?"tf-dn":""}">${R0.pc>=0?"+":"−"}${fmt(Math.abs(R0.pc))} % ggü. deinem Schnitt${R0.shift?` → Spanne ${R0.shift>0?"+":"−"}${fmt(Math.abs(R0.shift))} kg`:" → Spanne bleibt"}</small>`):""}</div>`}
    const g=vgroup(it.k.replace(/Alt$/,""));
    let rows=`<div class="row hd"><span>#</span><span>kg</span><span>RPE</span><span class="mvh" title="Geschwindigkeit der letzten Wdh – sie zeigt, wie nah du am Versagen warst">m/s letzte</span><span style="text-align:right">e1RM</span><span></span></div>`;
    let best=NaN;
    for(let s=0;s<it.sets;s++){const st=e.s[s]||{};const v=setE1(st,it.reps,it.rir,it.k);if(isFinite(v)&&!(v<=best))best=v;const ps=pv&&pv.s[s];
      const pr=g?vbtPredict(g,num(st.mv),it.reps):NaN;
      rows+=`<div class="row${st.w&&(st.rpe||st.mv)||strk(it,st)?" filled":""}${strk(it,st)?" struck":""}" data-row="${it.k}|${s}"><span class="lbl">${s+1}</span><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="w" value="${esc(st.w)}" placeholder="${ps&&ps.w?esc(ps.w):"kg"}" aria-label="Satz ${s+1} kg"><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="rpe" value="${esc(st.rpe)}" placeholder="${isFinite(pr)?"≈"+fmt(pr):it.pc?"RPE":"@"+rpe(it.rir)}" aria-label="Satz ${s+1} RPE"><input inputmode="decimal" data-k="${it.k}" data-s="${s}" data-f="mv" value="${esc(st.mv)}" placeholder="${(()=>{const x=expMv(it,isFinite(num(st.rpe))?num(st.rpe):rpe(it.rir));return isFinite(x)?"~"+f2(x):"m/s"})()}" aria-label="Satz ${s+1} Geschwindigkeit letzte Wdh"><div class="e1${e1PR(it,w,d,s,v)?" prE":""}">${isFinite(v)?fmt(r05(v)):"–"}<small>${isFinite(pr)&&!st.rpe?"VBT ≈ RPE "+fmt(pr):"kg"}</small></div><button class="nb${st.n?" has":""}" data-tn="${it.k}|${s}" aria-label="Satznotiz">✎</button>${it.t==="top"||it.t==="bo"||it.t==="var"?`<span class="pzW">${isFinite(pzTarget(it))?pzIn(it,s,st,w,d):`<button class="lnk qwB qwI" data-qwocr="${w}|${d}|${it.k}|${s}">📷 Qwik-Screenshot</button>`}${qwBadge(st,it)}</span>`:""}<span class="bd wide">${badgeMain(it,w,d,s,v)}${badgeMv(it,w,d,s,st)}${brakeBadge(it,w,d,s,st)}</span>${setNote(s,st,"Wie hat sich der Satz angefühlt? Spannung, Bar Path, Cue …")}</div>`}
    if(it.t==="top"&&isFinite(best))todays[it.lift]=best;
    if(it.t==="bo"&&isFinite(best)){const c=best/(it.f||1);if(!(c<=todaysBo[it.lift]))todaysBo[it.lift]=c}
    const tcq=it.t==="top"&&!P.deload?cueFor(w,d).c:null;/* Top-Satz: Cue des Tages statt Wochentext */
    const ck=it.t==="top"?(tcq?"cue:"+tcq.id:"c:"+it.k+":d"):"c:"+it.nk,c0=it.t==="top"?(tcq?tcq.t:"Deload: locker bleiben, nur Technik."):(it.c0||"");
    const cue=it.t==="top"?((S.txt||{})[ck]||c0):it.cue||"";
    const src=it.t==="top"?TOPSRC[it.lift]:it.src;
    const pvTxt=pv?`<div class="prev">Woche ${pv.w}: <b>${pv.s.filter(s=>s&&s.w).map(s=>esc(s.w+" kg"+(s.rpe?" @"+s.rpe:"")+(s.mv?" · "+s.mv+" m/s":""))).join(" · ")}</b></div>`:"";
    const doneM=it.sets>0&&[...Array(it.sets).keys()].every(s=>{const q=e.s[s];return q&&(strk(it,q)||(q.w&&(q.rpe||q.mv)))});const ckey=w+"|"+d+"|"+it.k;if(FRESH&&doneM)DAO.add(ckey);
    if(doneM&&DAO.has(ckey)&&!OPENC.has(ckey)){h+=doneCard(it,w,d,e,"main");continue}
    h+=`<div class="card main${it.t==="top"?" topc":""}" style="--lc:${LIFT[it.lift].c}">${exEdBtn}${pinBlock(it)}${carryNote(w,d,it)}<h3>${it.pain?esc(it.n):TX("n:"+it.nk,it.n,it.n0)}</h3>${doneM?`<button class="lnk fold" data-fold="${it.k}">✓ einklappen</button>`:""}${painTag}<div class="vgb"><b class="vgSR">${it.sets} × ${esc(String(it.reps))}</b>${targetBox(target)}</div><div class="meta">@ ${it.pc?Math.round(it.pc*100)+" %"+(it.f&&it.f!==1?" (der Variante)":"")+" · ~"+Math.round(it.rir)+" Wdh Reserve":"RPE "+rpe(it.rir)} · ${esc(baseTxt)}</div>${pvTxt}${wuH}<div class="sets">${rows}</div>${isFinite(pzTarget(it))?`<div class="pzEnd">${pzBox(w,d,it,e,1)}</div>`:""}${(S.set.vbt!==false&&(e.s||[]).some(q=>q&&q.mv))?mvNeed(it):""}${cue||EDIT?`<div class="cue">${TX(ck,cue,c0)}</div>`:""}${rackBox(it)}${pzBox(w,d,it,e)}<details class="more"${e.note?" open":""}><summary>Video · Sätze · Streichen${e.note?" · Notiz":""}</summary>${g?`<button class="lnk vaBtn" data-va="${w}|${d}|${it.k}|${g}">🎥 Satz-Video auswerten</button>`:""}${vids(it)}${mlSelHTML(it,d)}${recBox(it)}${pedBox(it)}${it.t!=="top"?setsBox(it,e):""}<div class="xsb"><button class="lnk" data-xoff="${it.k}|d">✕ heute streichen</button><button class="lnk" data-xoff="${it.k}|p">✕ ab dieser Woche aus dem Plan</button></div>${noteBlock}</details></div>`;
  }
  const cnt={sq:0,bp:0,dl:0,ham:0};
  P.days.forEach(dd=>dd.items.forEach(it=>{if(it.lift)cnt[it.lift]+=it.sets;if(it.k==="hack")cnt.sq+=it.sets;if(it.k==="incl")cnt.bp+=it.sets;if(it.k==="hip")cnt.dl+=it.sets*.5;if(/^curl/.test(it.k))cnt.ham+=it.sets}));
  h+=`<p class="vol">Wochenvolumen (Sätze): Kniebeuge <b>${fmt(cnt.sq)}</b> (inkl. Hackenschmidt) · Bank <b>${fmt(cnt.bp)}</b> (inkl. Schrägbank) · Kreuzheben <b>${fmt(cnt.dl)}</b> · Beinbeuger <b>${fmt(cnt.ham)}</b>. Letzter Block: 11 / 14 / 11.</p>`;
  if(gridOpen)h+=`</div>${doneW.length?`<details class="wdone"><summary>✓ ${doneW.length} abgehakt/ausgelassen · zurückholen</summary>${doneW.map(x=>{const q=(peek(w,d,x.k)||{}).s;const sk=q&&q[0]&&q[0].x;return`<button class="wback${sk?" skip":""}" data-unprep="${x.k}">↩ ${sk?"<s>"+esc(x.n)+"</s> ausgelassen":esc(x.n)}</button>`}).join("")}</details>`:""}${preDone===preIt.length?`<p class="meta wall">Aufwärmen komplett ✓</p>`:""}</div>`;
  {let fb="";try{fb=fbHTML(w,d,D)}catch(_){fb=""}if(fb&&dayAllDone(w,d,D))h=h.replace("<!--FBTOP-->",fb);else h+=fb}
  h+=`<button class="lnk ordLnk" data-gotoord="1">↕ Reihenfolge der Assistenzen ändern</button>`;
  if(D.off&&D.off.length)h+=`<details class="card xoffc"><summary>✕ ${D.off.length} ${D.off.length===1?"Übung":"Übungen"} gestrichen · zurückholen</summary>${D.off.map(x=>`<div class="xoffr"><span>${esc(x.n)}<small class="meta"> · ${x.from?"ab Woche "+x.from:"nur heute"}</small></span><button class="lnk" data-xon="${x.k}|${x.from?"p":"d"}">↩ zurückholen</button></div>`).join("")}</details>`;
  $("day").innerHTML=h;
}
function liveCalc(t){/* Zeile aktualisieren ohne Fokusverlust */
  const row=t.closest("[data-row]");if(!row)return;const[k,sx]=row.dataset.row.split("|");const s=+sx,w=S.ui.w,d=S.ui.d;
  const it=plan(w).days[d].items.find(i=>i.k===k);if(!it||it.t==="att")return;const st=ex(w,d,k).s[s]||{};row.classList.toggle("filled",strk(it,st)||(it.t==="acc"?!!st.rp:!!(st.w&&(st.rpe||st.mv))));row.classList.toggle("struck",strk(it,st));
  if(it.t==="acc"){row.querySelector(".bd").innerHTML=badgeAcc(it,w,d,st);{const P0={w:row.dataset.pw,rp:row.dataset.prp,rpe:row.dataset.prpe},u=accUp(st,P0);row.classList.toggle("rup",u);row.classList.toggle("rstr",!u&&accStr(st,P0))}return}
  const v=setE1(st,it.reps,it.rir,it.k);const g=vgroup(k.replace(/Alt$/,""));const pr=g?vbtPredict(g,num(st.mv),it.reps):NaN;
  const E1=row.querySelector(".e1");E1.classList.toggle("prE",e1PR(it,w,d,s,v));E1.innerHTML=(isFinite(v)?fmt(r05(v)):"–")+`<small>${isFinite(pr)&&!st.rpe?"VBT ≈ RPE "+fmt(pr):"kg"}</small>`;
  const ri=row.querySelector('input[data-f="rpe"]');if(ri)ri.placeholder=isFinite(pr)?"≈"+fmt(pr):it.pc?"RPE":"@"+rpe(it.rir);
  const mi=row.querySelector('input[data-f="mv"]');if(mi){const x=expMv(it,isFinite(num(st.rpe))?num(st.rpe):rpe(it.rir));mi.placeholder=isFinite(x)?"~"+f2(x):"m/s"}
  row.querySelector(".bd").innerHTML=badgeMain(it,w,d,s,v)+badgeMv(it,w,d,s,st)+brakeBadge(it,w,d,s,st)}

