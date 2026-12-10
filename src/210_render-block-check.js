/* ---------- Render: Block-Check ---------- */
const QS=[["Wie ermüdet warst du über den Block?",["1 – frisch, hätte mehr gekonnt","2 – genau richtig","3 – ziemlich platt"]],["Schmerzen in Gelenken/Muskulatur (Knie, Hüfte, Schulter)?",["1 – keine","2 – ein wenig, nicht wild","3 – deutlich / wiederkehrend"]],["Konntest du dich regelmäßig steigern?",["1 – ja, deutlich","2 – langsam & stetig","3 – nein / stagniert"]],["Ist dein e1RM gestiegen?",["1 – ja","2 – nein"]]];
function renderCheck(){
  let h="";
  for(const b of [1,2]){
    const nb=b+1,fb=S.fb[b]||{q:[]};
    const best={};for(const l of ["sq","bp","dl"]){let m=NaN;for(let w=(b-1)*5+1;w<=b*5;w++){const v=topE1(w,l);if(isFinite(v)&&!(v<=m))m=v}best[l]=m}
    const score=fb.q.length===4&&fb.q.every(Boolean)?fb.q.reduce((a,c)=>a+Number(c),0):null;
    const rec=score===null?"Beantworte alle vier Fragen für eine Empfehlung.":score<=5?"Lief sehr gut: Du kannst bei einem Lift, der gut lief, das Volumen eine Stufe erhöhen (+1 Satz).":score<=8?"Passt: Volumen beibehalten. Nur wenn ein einzelner Lift klar hinterherhängt, dort +1.":"Zu viel: Volumen eine Stufe senken (−1 Satz) – besonders bei dem Lift, der Beschwerden macht.";
    const appl=S.set.orm[nb];
    h+=`<div class="card"><h3>Block-Check nach Block ${b} (Woche ${b*5})</h3><p class="meta">Wie die Feedback-Bögen in RNG4: Am Ende des Deloads ausfüllen, dann neue 1RMs und Volumen für Block ${nb} übernehmen.</p>`;
    QS.forEach((q,qi)=>{h+=`<div class="q"><label for="q${b}${qi}">${esc(q[0])}</label><select id="q${b}${qi}" data-fb="${b}|${qi}"><option value="">– wählen –</option>${q[1].map((o,oi)=>`<option value="${oi+1}"${String(fb.q[qi])===String(oi+1)?" selected":""}>${esc(o)}</option>`).join("")}</select></div>`});
    h+=`<div class="rec"><b>${score===null?"":"Punkte: "+score+" · "}</b>${esc(rec)}</div><h3 style="font-size:19px;margin-top:10px">Neue 1RM für Block ${nb}</h3>`;
    for(const l of ["sq","bp","dl"]){const sug=isFinite(best[l])?Math.floor(best[l]/2.5)*2.5:orm(b,l);const cur=appl&&appl[l]!==undefined?appl[l]:"";h+=`<div class="fld"><label for="o${b}${l}">${esc(LIFT[l].n)} <span class="meta">(bestes e1RM: ${isFinite(best[l])?fmt(r05(best[l])):"–"}, Vorschlag ${fmt(sug)})</span></label><input id="o${b}${l}" inputmode="decimal" data-orm="${nb}|${l}" value="${esc(cur)}" placeholder="${fmt(sug)}"></div>`}
    h+=`<h3 style="font-size:19px;margin-top:10px">Volumen in Block ${nb}</h3>`;
    for(const l of ["sq","bp","dl"]){const v=(S.set.vol[nb]||{})[l]||0;h+=`<div class="fld"><label for="v${b}${l}">${esc(LIFT[l].n)}</label><select id="v${b}${l}" data-vol="${nb}|${l}"><option value="-1"${v===-1?" selected":""}>Niedrig (−1 Satz)</option><option value="0"${v===0?" selected":""}>Mittel</option><option value="1"${v===1?" selected":""}>Höher (+1 Satz)</option></select></div>`}
    h+=`<p class="meta">Leere 1RM-Felder übernehmen automatisch die Werte aus Block ${b}. Änderungen gelten sofort für alle Wochen von Block ${nb}.</p></div>`;
  }
  $("checkBody").innerHTML=h;
}

