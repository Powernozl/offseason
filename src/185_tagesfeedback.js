/* ---------- Tagesfeedback: was ist heute von den Erwartungen abgewichen + Learnings (automatisch und selbst eingetragen) ---------- */
function fbHold(w,d,it){if(it.t!=="acc"||!(POOL[it.ex]&&POOL[it.ex].hold))return null;const e=peek(w,d,it.k);if(!e||!e.s)return null;const av=s=>{const L=(s||[]).map(q=>num(q&&q.hp)).filter(isFinite);return L.length?L.reduce((a,b)=>a+b,0)/L.length:NaN};
  const a=av(e.s);if(!isFinite(a))return null;const pv=prevAcc(w,d,it),b=pv?av(pv.s):NaN;return{it,a,b,mode:e.mode,pmode:pv&&pv.mode}}
function fbItem(w,d,it){if(!(it.t==="top"||it.t==="bo"||it.t==="var"))return null;const e=peek(w,d,it.k);if(!e||!e.s)return null;
  const L=e.s.slice(0,it.sets).filter(q=>q&&q.w&&!strk(it,q));if(!L.length)return null;
  const tgt=10-it.rir,R=L.map(q=>num(q.rpe)).filter(isFinite),rpe=R.length?R.reduce((a,b)=>a+b,0)/R.length:NaN;
  const E=L.map(q=>setE1(q,it.reps,it.rir,it.k)).filter(isFinite),e1=E.length?Math.max(...E):NaN,base=itemBase(w,d,it);
  const V=L.map(q=>{const mv=num(q.mv),xm=expMvLoad(w,d,it,num(q.w));return isFinite(mv)&&isFinite(xm)?(mv/xm-1)*100:NaN}).filter(isFinite),vd=V.length?V.reduce((a,b)=>a+b,0)/V.length:NaN;
  const T=pzTarget(it),P=isFinite(T)?pzAvg(e,it.sets):null;
  const Q=L.map(q=>qwStats(q,it)).filter(Boolean),vl=Q.length?Q.reduce((a,b)=>a+b.vl,0)/Q.length:NaN,rs=Q.length?Math.max(...Q.map(q=>isFinite(q.rs)?q.rs:0)):NaN,near=Q.filter(q=>q.near).length,
    f1=L.map(q=>q.qw&&q.qw.v&&q.qw.v[0]).filter(x=>x>0),fd=f1.length>=2?(f1[0]-f1[f1.length-1])/f1[0]*100:NaN;
  return{it,n:L.length,plan:it.sets,tgt,rpe,vl,rs,near,nq:Q.length,fd,dR:rpe-tgt,e1,base,dE:isFinite(e1)&&isFinite(base)&&base>0?(e1/base-1)*100:NaN,vd,pT:T,pA:P&&P.L.length?P.v:NaN}}
function fbHTML(w,d,D){const F=D.items.map(it=>fbItem(w,d,it)).filter(Boolean);const prev=lastNote(w,d,"_fb"),e=peek(w,d,"_fb")||{};
  if(!F.length&&!e.note&&!prev)return"";const pts=[],lrn=[];
  for(const f of F){const n=esc(f.it.n),x=[];
    if(isFinite(f.dR)&&Math.abs(f.dR)>=.75)x.push(f.dR>0?`<span class="fbS">RPE ${fmt(Math.round(f.rpe*10)/10)} statt ${fmt(f.tgt)} – schwerer als geplant</span>`:`<span class="fbF">RPE ${fmt(Math.round(f.rpe*10)/10)} statt ${fmt(f.tgt)} – leichter als geplant</span>`);
    if(isFinite(f.dE)&&Math.abs(f.dE)>=3)x.push(f.dE>0?`<span class="fbF">e1RM ${fmt(r05(f.e1))} kg (+${fmt(Math.round(f.dE*10)/10)} % ggü. Erwartung)</span>`:`<span class="fbS">e1RM ${fmt(r05(f.e1))} kg (−${fmt(Math.round(-f.dE*10)/10)} % ggü. Erwartung)</span>`);
    if(isFinite(f.vd)&&Math.abs(f.vd)>=5)x.push(f.vd>0?`<span class="fbF">Ø ${fmt(Math.round(f.vd))} % schneller als erwartet</span>`:`<span class="fbS">Ø ${fmt(Math.round(-f.vd))} % langsamer als erwartet</span>`);
    if(isFinite(f.pA)&&Math.abs(f.pA-f.pT)>.5)x.push(`<span class="fbS">Pause Ø ${fmt(Math.round(f.pA*10)/10)} s statt ${fmt(f.pT)} s</span>`);
    if(f.n<f.plan)x.push(`<span class="fbS">${f.n} von ${f.plan} Sätzen</span>`);
    if(isFinite(f.vl)&&(f.vl>=25||f.vl<=8))x.push(f.vl>=25?`<span class="fbS">Velocity Loss Ø ${fmt(Math.round(f.vl))} % – viel Ermüdung im Satz</span>`:`<span class="fbF">Velocity Loss Ø ${fmt(Math.round(f.vl))} % – kaum Ermüdung</span>`);
    if(f.it.lift==="sq"&&isFinite(f.rs)&&f.rs>3)x.push(`<span class="fbS">Bewegungsweg schwankt um bis zu ${fmt(Math.round(f.rs))} cm – Tiefe uneinheitlich</span>`);
    if(f.near)x.push(`<span class="fbS">${f.near}× letzte Wdh nah an der Grenzgeschwindigkeit</span>`);
    if(isFinite(f.fd)&&f.fd>=10)x.push(`<span class="fbS">1. Wdh im letzten Satz ${fmt(Math.round(f.fd))} % langsamer als im ersten</span>`);
    if(x.length)pts.push(`<li><b>${n}:</b> ${x.join(" · ")}</li>`);
    /* automatische Learnings */
    if(isFinite(f.dR)&&f.dR>=1&&!(f.vd>=5))lrn.push(isFinite(f.dE)&&f.dE>=3?`${n}: mehr Gewicht als geplant – deshalb die höhere RPE, dein e1RM ist gestiegen. Trotzdem lieber in der Spanne bleiben, damit die RPE-Welle des Blocks aufgeht.`:`${n}: schwerer als geplant bei ähnlichem Gewicht – Tagesform. Nächstes Mal am unteren Ende der Spanne starten; Schlaf, Essen und Stress im Blick behalten.`);
    if(isFinite(f.dR)&&f.dR<=-1&&!(f.vd<=-5))lrn.push(isFinite(f.dE)&&f.dE<=-3?`${n}: weniger Gewicht als geplant gewählt – nächstes Mal mutiger in die Spanne gehen.`:`${n}: viel Reserve – nächstes Mal ans obere Ende der Spanne gehen.`);
    if(isFinite(f.vd)&&f.vd>=8&&!(f.dR>=.75))lrn.push(`${n}: die Stange war schneller als erwartet – RPE eventuell zu hoch geschätzt (du unterschätzt deine RIR oft).`);
    if(isFinite(f.vd)&&f.vd<=-8&&!(f.dR>=.75))lrn.push(`${n}: langsamer als erwartet, die RPE fühlte sich aber normal an – auf Ermüdung achten oder RPE ehrlicher einschätzen.`);
    if(isFinite(f.pA)&&f.pA<f.pT-.5)lrn.push(`${n}: Pause zu kurz – das macht die Sätze leichter als geplant. Nächstes Mal bewusst ${fmt(f.pT)} s zählen.`);
    if(isFinite(f.vl)&&f.vl>=25&&f.it.t!=="top")lrn.push(`${n}: hoher Velocity Loss – für Kraft reichen meist 10–20 %. Wenn das öfter vorkommt: Gewicht leicht runter oder weniger Wdh, dann bleibt mehr Qualität.`);
    if(f.it.lift==="sq"&&isFinite(f.rs)&&f.rs>3)lrn.push(`${n}: Tiefe schwankt – mit Pins oder Box auf Wettkampftiefe gegensteuern (zu tief kostet dich Kilos).`);
    if(f.near&&isFinite(f.dR)&&f.dR<.5)lrn.push(`${n}: die letzte Wdh war nah an deiner Grenzgeschwindigkeit, die RPE aber niedrig eingetragen – du hattest vermutlich weniger Reserve als gedacht.`);
    if(isFinite(f.fd)&&f.fd>=10)lrn.push(`${n}: die Sätze wurden von Satz zu Satz langsamer – längere Satzpausen könnten helfen.`);
    if(isFinite(f.dE)&&f.dE>=5&&!(f.dR>=.75)&&f.it.t!=="var")lrn.push(`${n}: starker Tag – wenn es sich wiederholt, liegt dein echtes Niveau über der aktuellen Schätzung.`)}
  for(const h of D.items.map(it=>fbHold(w,d,it)).filter(Boolean)){const x=[];if(isFinite(h.b)&&Math.abs(h.a-h.b)>=1)x.push(`<span class="${h.a<h.b?"fbS":"fbF"}">Pause unten Ø ${fmt(Math.round(h.a*10)/10)} s (letztes Mal ${fmt(Math.round(h.b*10)/10)} s)</span>`);if(h.pmode&&h.mode&&h.mode!==h.pmode)x.push(`<span class="fbF">${esc(h.pmode)} → ${esc(h.mode)}</span>`);if(x.length)pts.push(`<li><b>${esc(h.it.n)}:</b> ${x.join(" · ")}</li>`)}
  const ok=F.length&&!pts.length?`<p class="meta">Alles im Rahmen der Erwartung ✓</p>`:"";
  return`<details class="card fbC"${F.length?" open":""}><summary><h3>Tagesfeedback</h3><small>${F.length?`${F.length} Hauptübung${F.length>1?"en":""} ausgewertet`:"Learnings"}</small></summary>
   ${prev?`<p class="fbPrev"><b>Letztes Mal notiert (W${prev.w}):</b> ${esc(prev.t)}</p>`:""}
   ${pts.length?`<p class="fbH">Abweichungen von der Erwartung</p><ul class="fbL">${pts.join("")}</ul>`:ok}
   ${lrn.length?`<p class="fbH">Learnings (automatisch)</p><ul class="fbL">${lrn.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}
   <p class="fbH">Deine Learnings</p><textarea data-note="_fb" placeholder="Was nimmst du von heute mit? Erscheint nächste Woche an diesem Tag wieder.">${esc(e.note||"")}</textarea></details>`}
