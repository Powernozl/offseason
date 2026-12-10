/* ---------- Render: VBT ---------- */
function renderVBT(){
  const groups=Object.keys(VNAME);
  const vHow=`<details class="card"${isSv()&&!S.vbtHowSeen?" open":""}><summary><b>So misst die App dich (VBT richtig eintragen)</b></summary>
   <p>Die App lernt <b>nur aus deinen eigenen Sätzen</b>: aus allem, was du im Training bei M/S und RPE einträgst, und aus deinen Importen hier. Daraus entsteht pro Übung deine Kurve „Geschwindigkeit → RPE“. Fremde Daten sind nicht drin.</p>
   <p><b>Was ins Feld M/S gehört:</b> die <b>mittlere Geschwindigkeit (Mean Velocity) der letzten Wdh</b> des Satzes. In deiner VBT-App: Satz öffnen → Tabelle „Repetitions“ → Spalte VEL → <b>letzte Zeile</b>. Nicht die erste Wdh, nicht die schnellste, nicht den Peak.</p>
   <p><b>Dazu immer die RPE eintragen</b>, die du gefühlt hast – wenigstens bei den ersten ~10 Sätzen pro Übung. Nur mit beiden Werten kann die Kurve entstehen. Ist eine Kurve noch unsicher oder unplausibel (unten in der Tabelle „Kurve brauchbar?“), zeigt die App keine Prognose und keinen „ggü. erwartet“-Wert.</p>
   <p class="meta">Wenn früher mal Werte von der ersten Wdh drin sind: die Sätze im Training korrigieren (M/S der letzten Wdh) oder hier unten bei den Importen löschen.</p></details>`;
  let h=vHow+`<div class="card vaCard"><h3>Video auswerten <small class="meta">Beta</small></h3><p class="meta"><b>Noch ungenauer als Qwik</b> – zum groben Schätzen ok, für die Kurve lieber Qwik-Werte nutzen. Satz-Video laden – die App verfolgt die Hantelscheibe, zählt die Wiederholungen und misst die Geschwindigkeit jeder Wdh. Bei Kniebeugen prüft sie zusätzlich die Tiefe.</p><button class="btn" data-vaopen="1">🎥 Video wählen</button></div>`+vaEvalHTML()+`<div class="card"><h3>RPE ↔ Geschwindigkeit</h3><p class="meta">Pro Übung entsteht aus deinen Paaren (mittlere Geschwindigkeit der <b>letzten Wdh</b> + deine RPE) eine eigene Linie. Ab 6 Paaren zeigt der Plan beim Eintragen der m/s die durchschnittliche RPE dafür. Deine eigene RPE kannst du trotzdem eintragen – sie hat Vorrang.</p></div>
  <div class="card"><h3>Qwik-Export laden</h3><p class="meta">JSON-Export aus Qwik VBT auswählen. Übernommen werden Sätze mit RPE; als Geschwindigkeit zählt die mittlere Geschwindigkeit der letzten Wdh. Schon importierte Sätze werden nicht doppelt übernommen.</p>
   <input type="file" id="qfile" style="font-size:16px;max-width:100%">
   <div id="qmap"></div><p class="meta" id="qmsg"></p></div>
  <div class="card"><h3>Daten übertragen</h3>
   <div class="fld"><label for="vg">Übung</label><select id="vg">${groups.map(g=>`<option value="${g}">${esc(VNAME[g])}</option>`).join("")}</select></div>
   <div class="vin"><label>kg<input id="vkg" inputmode="decimal"></label><label>Wdh<input id="vrp" inputmode="numeric"></label><label>m/s<input id="vmv" inputmode="decimal"></label><label>RPE<input id="vrpe" inputmode="decimal"></label><label>Datum<input id="vdt" type="date"></label></div>
   <div class="seg" style="margin-top:8px"><button class="btn" id="vadd">Satz hinzufügen</button></div>
   <details style="margin-top:10px"><summary class="meta" style="cursor:pointer">Viele Sätze auf einmal einfügen</summary>
   <p class="meta">Eine Zeile pro Satz: <b>kg; Wdh; m/s; RPE</b> (optional <b>; Datum</b>). Komma oder Tab geht auch. Gilt für die oben gewählte Übung.</p>
   <textarea id="vpaste" style="width:100%;min-height:110px;font-size:15px;border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:8px" placeholder="200; 3; 0.42; 7.5&#10;215; 1; 0.31; 8"></textarea>
   <div class="seg"><button class="btn sec" id="vpasteBtn">Einfügen</button></div></details>
   <p class="meta" id="vmsg"></p></div>`;
  for(const g of groups){
    const p=vbtPoints(g);if(!p.length&&!(VBT.list||[]).some(e=>e.g===g))continue;
    const f2=x=>x.toFixed(2).replace(".",",");
    const line=(lab,m)=>`<tr><td>${lab}</td><td>${m.n}</td><td>${m.b?fmt(Math.round(m.r2*100)/100):"–"}</td><td>${m.b?"±"+fmt(Math.round(m.err*10)/10):"–"}</td><td>${m.b&&m.b<=-2&&m.r2>=.2?"ja":m.n<6?"zu wenig":m.b>-2?"nein – Kurve unplausibel":"nein"}</td></tr>`;
    const m1=vbtModel(g,"1"),mm=vbtModel(g,"m");
    const tab=(m,cls,cap)=>{if(!m.b||m.b>-2||m.r2<.2)return"";const xs=vbtPoints(g,cls).map(q=>q.mv),mn=Math.min(...xs)-.05,mx=Math.max(...xs)+.05;const rows=[6,6.5,7,7.5,8,8.5,9,9.5,10].map(r=>{const mv=(r-m.a)/m.b;return isFinite(mv)&&mv>=mn&&mv<=mx?`<tr><td>RPE ${fmt(r)}</td><td>${f2(mv)} m/s</td></tr>`:""}).join("");return rows?`<p class="meta" style="margin:8px 0 0"><b>${cap}</b>: RPE → Geschwindigkeit letzte Wdh</p><table class="vt"><tbody>${rows}</tbody></table>`:""};
    const body=`<table class="vt"><thead><tr><td>Modell</td><td>Paare</td><td>R²</td><td>Abw.</td><td>genutzt</td></tr></thead><tbody>${line("Singles",m1)}${line("Mehr-Wdh",mm)}</tbody></table>
      <div class="vfig fig" data-g="${g}"><svg role="img" aria-label="Geschwindigkeit gegen RPE"></svg></div><p class="meta">Blau = Singles, grau = Mehr-Wdh-Sätze. Der Plan schätzt nur, wenn R² ≥ 0,2.</p>${tab(m1,"1","Singles")}${tab(mm,"m","Mehr-Wdh-Sätze")}`;
    const own=(VBT.list||[]).filter(e=>e.g===g);
    h+=`<div class="card"><h3>${esc(VNAME[g])}</h3>${body}${own.length?`<details><summary class="meta" style="cursor:pointer">Übertragene Sätze (${own.length})</summary><div class="vlist">${own.map(e=>`<div><span>${esc(e.dt||"")} · ${esc(e.kg)} kg × ${esc(e.rp)} · ${esc(e.mv)} m/s · RPE ${esc(e.rpe)}</span><button class="nb" data-vdel="${esc(e.id)}" aria-label="Löschen">×</button></div>`).join("")}</div></details>`:""}</div>`;
  }
  $("vbtBody").innerHTML=h;vaEvalFill();
  for(const f of document.querySelectorAll(".vfig")){const g=f.dataset.g,sv=f.querySelector("svg");const pts=vbtPoints(g);if(!pts.length)continue;
    const Wd=sv.clientWidth||320,H=sv.clientHeight||220,pad={l:36,r:10,t:10,b:28};
    const xs=pts.map(p=>p.mv),lo=Math.max(0,Math.min(...xs)-.05),hi=Math.max(...xs)+.05;
    const X=v=>pad.l+(v-lo)/(hi-lo)*(Wd-pad.l-pad.r),Y=r=>pad.t+(10-r)/5*(H-pad.t-pad.b);
    let o="";for(let r=5;r<=10;r++)o+=`<line x1="${pad.l}" x2="${Wd-pad.r}" y1="${Y(r)}" y2="${Y(r)}" stroke="var(--line)"/><text x="${pad.l-6}" y="${Y(r)+4}" font-size="12" text-anchor="end" fill="var(--mut)">${r}</text>`;
    o+=`<text x="${(Wd)/2}" y="${H-6}" font-size="12" text-anchor="middle" fill="var(--mut)">m/s ${lo.toFixed(2).replace(".",",")} – ${hi.toFixed(2).replace(".",",")}</text>`;
    o+=pts.map(p=>`<circle cx="${X(p.mv)}" cy="${Y(Math.max(5,p.rpe))}" r="4" fill="${p.rp>1?"var(--mut)":"var(--bp)"}" opacity=".8"/>`).join("");
    for(const[cls,col]of[["1","var(--bp)"],["m","var(--mut)"]]){const q=vbtModel(g,cls);if(q.b&&q.r2>=.2){const y1=Math.max(5,Math.min(10,q.a+q.b*lo)),y2=Math.max(5,Math.min(10,q.a+q.b*hi));o+=`<line x1="${X(lo)}" y1="${Y(y1)}" x2="${X(hi)}" y2="${Y(y2)}" stroke="${col}" stroke-width="2.5"/>`}}
    sv.innerHTML=o}
}
let QW=null;
document.getElementById("v-vbt").addEventListener("change",async e=>{
  if(e.target.id!=="qfile"||!e.target.files[0])return;
  try{const txt=await e.target.files[0].text();let data=JSON.parse(txt);if(!Array.isArray(data)){const f=o=>{if(Array.isArray(o)&&o.some(x=>x&&x.exercise_name))return o;if(o&&typeof o==="object")for(const v of Object.values(o)){const r=f(v);if(r)return r}return null};data=f(data)}if(!Array.isArray(data)||!data.length)throw 0;
    const qkey=x=>x.exercise_name+(x.exercise_sets_tags&&x.exercise_sets_tags.length?" · "+[...x.exercise_sets_tags].map(String).sort().join(" + "):"");
    QW=data.filter(x=>x&&x.exercise_name).map(x=>({...x,_k:qkey(x)}));const names=[...new Set(QW.map(x=>x._k))].sort();
    const def={"Squat":"sq","Squat · Competition":"sq","Squat · Paused + Tempo":"tpSq","Squat · Paused":"sqP","Bench Press":"bp","Bench Press · Competition":"bp","Bench Press · Tempo":"tempoBp","Bench Press · Paused":"bpP","Bench Press · Larsen Press":"larsen","Bench Press · Larsen Press + Paused":"larsen","Deadlift":"dl","Deadlift · Competition":"dl","Deadlift · Paused":"sumoP","Sumo Deadlift":"dl","Sumo Deadlift · Paused":"sumoP"};
    $("qmap").innerHTML=`<p class="meta">${QW.length} Sätze gefunden (Übung · Qwik-Tags). Zuordnung prüfen:</p>`+names.map(n=>{const c=QW.filter(x=>x._k===n).length,r=QW.filter(x=>x._k===n&&x.rpe!=null&&x.rpe!=="").length;return`<div class="fld"><label>${esc(n)} <span class="meta">(${c} Sätze, ${r} mit RPE)</span></label><select data-qmap="${esc(n)}"><option value="">nicht übernehmen</option>${Object.keys(VNAME).map(g=>`<option value="${g}"${def[n]===g?" selected":""}>${esc(VNAME[g])}</option>`).join("")}</select></div>`}).join("")+`<div class="seg"><button class="btn" id="qgo">Importieren</button></div>`;
    $("qmsg").textContent="";
  }catch(_){$("qmsg").textContent="Datei nicht lesbar – ist es der JSON-Export aus Qwik?"}
});
document.getElementById("v-vbt").addEventListener("click",e=>{
  if(e.target.id==="qgo"&&QW){const map={};for(const sel of document.querySelectorAll("[data-qmap]"))map[sel.dataset.qmap]=sel.value;
    VBT.list=VBT.list||[];const have=new Set(VBT.list.map(x=>x.qid).filter(Boolean));let ok=0,skip=0,dup=0;
    for(const x of QW){const g=map[x._k];if(!g){skip++;continue}if(have.has(x.id)){const old=VBT.list.find(y=>y.qid===x.id);if(old&&old.g!==g){old.g=g;ok++}else dup++;continue}
      const reps=(x.exercise_repetitions||[]).map(r=>r&&r.concentricRepetition).filter(Boolean).sort((a,b)=>a.rep_number-b.rep_number);
      const r=num(x.rpe);if(!reps.length||!isFinite(r)){skip++;continue}
      const mv=reps[reps.length-1].average_velocity;if(!isFinite(num(mv))){skip++;continue}
      VBT.list.push({id:"q"+String(x.id).slice(0,12),qid:x.id,g,kg:String(x.weight??""),rp:String(reps.length),mv:String(mv),rpe:String(r),dt:String(x.date_performed||x.date||"").slice(0,10)});ok++}
    queue("vbt");QW=null;renderVBT();$("vmsg").textContent=`Qwik-Import: ${ok} Sätze übernommen, ${dup} schon vorhanden, ${skip} ohne RPE/Zuordnung übersprungen.`;return}
  const t=e.target;
  if(t.id==="vadd"){const v=id=>$(id).value.trim();const en={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),g:v("vg"),kg:v("vkg"),rp:v("vrp"),mv:v("vmv").replace(",","."),rpe:v("vrpe").replace(",","."),dt:v("vdt")};
    if(!isFinite(num(en.mv))||!isFinite(num(en.rpe))){$("vmsg").textContent="Bitte mindestens m/s und RPE eintragen.";return}
    VBT.list=VBT.list||[];VBT.list.push(en);queue("vbt");renderVBT();$("vmsg").textContent="Hinzugefügt."}
  if(t.id==="vpasteBtn"){const g=$("vg").value;let ok=0,bad=0;VBT.list=VBT.list||[];
    for(const line of $("vpaste").value.split(/\n/)){const c=line.split(/[;\t]|,(?=\s)|,(?=\d+[.,]?\d*\s*[;,\t]?)/).map(x=>x.trim()).filter(Boolean);if(!c.length)continue;
      const [kg,rp,mv,r,dt]=c;if(isFinite(num(mv))&&isFinite(num(r))){VBT.list.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),g,kg,rp,mv:String(mv).replace(",","."),rpe:String(r).replace(",","."),dt:dt||""});ok++}else bad++}
    queue("vbt");renderVBT();$("vmsg").textContent=ok+" Sätze übernommen"+(bad?", "+bad+" Zeilen nicht lesbar":"")+"."}
  const del=t.closest("[data-vdel]");if(del){VBT.list=(VBT.list||[]).filter(x=>x.id!==del.dataset.vdel);queue("vbt");renderVBT()}
});

