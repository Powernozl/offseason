/* ---------- Körpergewicht ---------- */
let BODY={log:[],meas:[],goal:{}};
const CLS={m:[59,66,74,83,93,105,120],w:[47,52,57,63,69,76,84]};
function bwSorted(){return(BODY.log||[]).filter(x=>isFinite(num(x.kg))).slice().sort((a,b)=>a.d<b.d?-1:1)}
function bwAvg(L,end,days){const e=pDate(end),s=addDays(e,-(days-1));const v=L.filter(x=>{const t=pDate(x.d);return t>=s&&t<=e}).map(x=>num(x.kg));return v.length?v.reduce((a,b)=>a+b,0)/v.length:NaN}
function bwClass(kg,sex){const C=CLS[sex]||CLS.m;for(const c of C)if(kg<=c)return{c,lim:c,txt:c+" kg"};return{c:C[C.length-1],lim:Infinity,txt:C[C.length-1]+"+ kg"}}
function bwSync(){const L=bwSorted();if(L.length){const last=L[L.length-1];const a=bwAvg(L,last.d,7);const v=isFinite(a)?Math.round(a*10)/10:num(last.kg);if(num(S.set.bw)!==v){S.set.bw=v;queue("state")}}}
/* Wochenschnitt je Kalenderwoche (Mo–So), auch bei unregelmäßigem Wiegen; Vergleich mit der Vorwoche gegen das Aufbau-Ziel */
function wkMon(dt){const d=new Date(dt);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
function kwOf(dt){const d=new Date(Date.UTC(dt.getFullYear(),dt.getMonth(),dt.getDate()));const n=d.getUTCDay()||7;d.setUTCDate(d.getUTCDate()+4-n);const y=new Date(Date.UTC(d.getUTCFullYear(),0,1));return Math.ceil(((d-y)/864e5+1)/7)}
function bwWeeks(L){const M={};for(const x of L){const t=pDate(x.d);if(!t)continue;const m=wkMon(t),k=fISO(m);(M[k]=M[k]||{m,v:[]}).v.push(num(x.kg))}
  return Object.values(M).map(o=>({m:o.m,n:o.v.length,avg:o.v.reduce((a,b)=>a+b,0)/o.v.length,kw:kwOf(o.m)})).sort((a,b)=>b.m-a.m)}
function bwRange(){const W=BODY.wk||{},lo=num(W.lo),hi=num(W.hi);return{lo:isFinite(lo)?lo:.2,hi:isFinite(hi)?hi:.3}}
function bwVerdict(dw){const{lo,hi}=bwRange(),mid=(lo+hi)/2;if(!isFinite(dw))return null;
  const kc=Math.max(-400,Math.min(400,Math.round((mid-dw)*7700/7/50)*50));
  if(dw>hi+.0001)return{c:"hi",t:"etwas zu viel",a:`Kalorien leicht senken – grob ${fmt(Math.abs(kc))} kcal pro Tag weniger`};
  if(dw<lo-.0001)return{c:"lo",t:"etwas zu wenig",a:`Kalorien leicht erhöhen – grob ${fmt(Math.abs(kc))} kcal pro Tag mehr`};
  return{c:"ok",t:"im Ziel ✓",a:"So weitermachen."}}
function bwWeekCard(L){const Wk=bwWeeks(L);if(!Wk.length)return"";const{lo,hi}=bwRange(),thisMon=fISO(wkMon(new Date()));
  const delta=(a,b)=>{if(!a||!b)return NaN;const gap=Math.max(1,Math.round((a.m-b.m)/6048e5));return(a.avg-b.avg)/gap};
  let cur=Wk[0],prev=Wk[1],note="";
  if(fISO(cur.m)===thisMon&&cur.n<3&&Wk.length>2){note=`Diese Woche erst ${cur.n}× gewogen – bewertet werden die letzten beiden vollständigen Wochen.`;cur=Wk[1];prev=Wk[2]}
  const dw=delta(cur,prev),V=bwVerdict(dw),g=x=>(x>0?"+":x<0?"−":"±")+fmt(Math.abs(Math.round(x*1000)))+" g";
  let h=`<div class="card bwwk"><h3>Wochenschnitt · Aufbau</h3>`;
  h+=`<div class="bwv ${V?V.c:""}"><div><small>KW ${cur.kw}${fISO(cur.m)===thisMon?" (läuft)":""} · ${cur.n}× gewogen</small><b>${fmt(Math.round(cur.avg*10)/10)}<span> kg</span></b></div>${V?`<div><small>ggü. KW ${prev.kw}</small><b class="bwd">${g(dw)}</b><em>${V.t}</em></div>`:`<div><small>Vergleich</small><b class="bwd">–</b><em>ab der 2. Woche</em></div>`}</div>`;
  if(V)h+=`<p class="bwa"><b>${esc(V.a)}</b></p>`;if(note)h+=`<p class="meta">${esc(note)}</p>`;
  h+=`<table class="bwt"><thead><tr><th>KW</th><th>Ø kg</th><th>gewogen</th><th>Δ / Woche</th></tr></thead><tbody>${Wk.slice(0,8).map((x,i)=>{const d=delta(x,Wk[i+1]),v=bwVerdict(d);return`<tr><td>${x.kw}</td><td>${fmt(Math.round(x.avg*10)/10)}</td><td>${x.n}×</td><td class="${v?v.c:""}">${isFinite(d)?g(d):"–"}</td></tr>`}).join("")}</tbody></table>`;
  h+=`<div class="bwr"><label>Ziel pro Woche</label><input inputmode="numeric" data-bwk="lo" value="${Math.round(lo*1000)}" aria-label="Zunahme mindestens (g)"><span>–</span><input inputmode="numeric" data-bwk="hi" value="${Math.round(hi*1000)}" aria-label="Zunahme höchstens (g)"><span>g</span></div>`;
  h+=`<p class="meta">Wasser, Salz und Kohlenhydrate lassen das Tagesgewicht stark schwanken, deshalb zählt der Wochenschnitt. Die kcal-Angabe ist eine grobe Richtung (1 kg ≈ 7.700 kcal) – lieber in kleinen Schritten anpassen und eine Woche beobachten.</p></div>`;
  return h}
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset||t.dataset.bwk===undefined)return;const v=num(t.value);BODY.wk=BODY.wk||{};if(isFinite(v)&&v>=0)BODY.wk[t.dataset.bwk]=v/1000;else delete BODY.wk[t.dataset.bwk];queue("body");renderBW()});
function renderBW(){MZI=null;clearInterval(MZT);const L=bwSorted(),last=L[L.length-1],sex=BODY.sex||DEFSEX,g=BODY.goal||{};
  const a7=last?bwAvg(L,last.d,7):NaN,a7p=last?bwAvg(L,fISO(addDays(pDate(last.d),-7)),7):NaN,dW=a7-a7p;
  let h=`<div class="card bwtop"><div class="bwnow"><small>Ø 7 Tage</small><b>${isFinite(a7)?fmt(a7):"–"}<span> kg</span></b>${isFinite(dW)?`<em class="${dW>0?"up":"dn"}">${dW>0?"▲":"▼"} ${fmt(Math.abs(dW))} kg / Woche</em>`:""}</div>
   <div class="bwin"><input type="date" id="bwD" value="${today()}" aria-label="Datum"><input id="bwK" inputmode="decimal" placeholder="kg" aria-label="Gewicht in kg" value="${esc((L.find(x=>x.d===today())||{}).kg??"")}"><button class="btn" id="bwAdd">Eintragen</button></div></div>`;
  h+=bwWeekCard(L);
  if(isFinite(a7)){const k=bwClass(a7,sex),C=CLS[sex]||CLS.m,i=C.indexOf(k.c),lower=i>0?C[i-1]:null;
    h+=`<div class="card"><h3>Gewichtsklasse</h3><div class="clsrow">${C.map(c=>`<span class="cls${c===k.c&&isFinite(k.lim)?" on":""}">${c}</span>`).join("")}<span class="cls${!isFinite(k.lim)?" on":""}">${C[C.length-1]}+</span></div>
     <p class="meta">${isFinite(k.lim)?`Aktuell Klasse <b>${k.c} kg</b> – noch ${fmt(k.lim-a7)} kg Luft nach oben`:`Aktuell Klasse <b>${C[C.length-1]}+ kg</b>`}${lower?` · ${fmt(a7-lower)} kg über der ${lower}-kg-Klasse`:""}.</p></div>`}
  h+=`<div class="card"><h3>Verlauf</h3><div class="fig bwfig"><svg id="bwSvg" role="img" aria-label="Körpergewicht der letzten 90 Tage"></svg></div><p class="meta">Punkte = Tageswerte, Linie = 7-Tage-Schnitt${isFinite(num(g.kg))?", gestrichelt = Ziel":""}.</p></div>`;
  let gl="";if(isFinite(num(g.kg))&&isFinite(a7)){const diff=num(g.kg)-a7,gd=pDate(g.date);let r="";if(gd){const wk=(gd-new Date())/6048e5;if(wk>0)r=` · nötig: ${diff>0?"+":"−"}${fmt(Math.abs(diff/wk))} kg pro Woche bis ${fDate(gd)}`}const st0=num((L[0]||{}).kg),tot=st0-num(g.kg),pcg=Math.abs(tot)>.05?Math.max(0,Math.min(100,(st0-a7)/tot*100)):(Math.abs(diff)<.3?100:0);gl=`<div class="gb" style="--lc:var(--acc);margin:8px 0"><div class="gbh"><b>Weg zum Ziel</b><span class="gpc">${Math.round(pcg)} %</span></div><div class="gtr"><i style="width:${pcg.toFixed(1)}%"></i></div><div class="gbf"><small>seit dem ersten Eintrag (${fmt(st0)} kg)</small></div></div><p><b>${Math.abs(diff)<.3?"Ziel erreicht ✓":(diff>0?"+":"−")+fmt(Math.abs(diff))+" kg bis zum Ziel"}</b>${r}</p>`}
  h+=`<div class="card"><h3>Ziel</h3><div class="fld"><label for="bgK">Zielgewicht (kg)</label><input id="bgK" inputmode="decimal" data-bg="kg" value="${esc(g.kg??"")}"></div><div class="fld"><label for="bgD">bis</label><input id="bgD" type="date" data-bg="date" value="${esc(g.date??"")}"></div><div class="fld"><label for="bgS">Klassen</label><select id="bgS" data-bg="sex"><option value="m"${sex==="m"?" selected":""}>Männer (IPF)</option><option value="w"${sex==="w"?" selected":""}>Frauen (IPF)</option></select></div>${gl}</div>`;
  const M=(BODY.meas||[]).slice().sort((a,b)=>a.d<b.d?-1:1),lm=M[M.length-1],pm=M[M.length-2],F=[["taille","Taille"],["huefte","Hüfte"],["brust","Brust"],["arm","Oberarm"],["bein","Oberschenkel"]];
  h+=kcalCard(a7,dW)+wcBox(a7,dW,sex)+mzCard();
  const td=M.find(x=>x.d===today())||{},lastOf=k=>{const Q=M.filter(x=>isFinite(num(x[k])));return{v:Q[Q.length-1],p:Q[Q.length-2]}};
  h+=`<details class="card mez"${MZO?" open":""}><summary><h3>Umfänge</h3><small>${lm?"zuletzt "+fDate(pDate(lm.d)):"noch nichts eingetragen"}</small></summary>
   ${lm?`<div class="mgrid">${F.map(([k,n])=>{const{v:e,p:q}=lastOf(k);if(!e)return"";const v=num(e[k]),p=q?num(q[k]):NaN;return`<div><small>${n}${e.d!==lm.d?" · "+fDate(pDate(e.d)):""}</small><b>${fmt(v)} cm</b>${isFinite(p)?`<em>${v-p>=0?"+":"−"}${fmt(Math.abs(v-p))}</em>`:""}</div>`}).join("")}</div>`:""}
   <p class="meta">Heute eintragen – jeder Wert wird sofort beim Tippen gespeichert, auch einzeln.</p>
   <div class="mgrid in">${F.map(([k,n])=>`<label><small>${n} (cm)</small><input inputmode="decimal" data-mz="${k}" value="${isFinite(num(td[k]))?esc(fmt(num(td[k]))):""}"></label>`).join("")}</div><button class="btn sec" id="mzAdd">Fertig</button>
   ${M.length?`<details class="mzHist"><summary>Alle Messungen (${M.length})</summary>${M.slice().reverse().map(x=>`<div class="prow"><span>${fDate(pDate(x.d))}</span><span>${F.filter(([k])=>isFinite(num(x[k]))).map(([k,n])=>`${n} <b>${fmt(num(x[k]))}</b>`).join(" · ")} <button class="lnk" data-mzdel="${x.d}" aria-label="Messung löschen">✕</button></span></div>`).join("")}</details>`:""}</details>`;
  h+=`<details class="card"><summary><h3>Alle Einträge</h3><small>${L.length} Tage</small></summary>${L.slice().reverse().slice(0,60).map(x=>`<div class="prow"><span>${fDate(pDate(x.d))}</span><span><b>${fmt(num(x.kg))} kg</b> <button class="lnk" data-bwdel="${x.d}" aria-label="Eintrag löschen">✕</button></span></div>`).join("")}</details>`;
  $("bwBody").innerHTML=h;drawBW()}
function drawBW(){const s=$("bwSvg");if(!s)return;const Wd=s.clientWidth,H=s.clientHeight;if(!Wd)return;const L=bwSorted().filter(x=>pDate(x.d)>=addDays(new Date(),-90));
  if(L.length<2){s.innerHTML=`<text x="${Wd/2}" y="${H/2}" text-anchor="middle" font-size="14" fill="var(--mut)">Ab 2 Einträgen erscheint hier dein Verlauf</text>`;return}
  const g=num((BODY.goal||{}).kg),vals=L.map(x=>num(x.kg)).concat(isFinite(g)?[g]:[]),lo=Math.floor(Math.min(...vals)-.5),hi=Math.ceil(Math.max(...vals)+.5),t0=pDate(L[0].d),t1=pDate(L[L.length-1].d),span=Math.max(1,(t1-t0)/864e5);
  const pad={l:36,r:10,t:10,b:22},x=d=>pad.l+((pDate(d)-t0)/864e5)/span*(Wd-pad.l-pad.r),y=v=>pad.t+(1-(v-lo)/(hi-lo))*(H-pad.t-pad.b);let o="";
  for(let v=lo;v<=hi;v+=Math.max(1,Math.round((hi-lo)/4)))o+=`<line x1="${pad.l}" x2="${Wd-pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pad.l-6}" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--mut)">${v}</text>`;
  if(isFinite(g))o+=`<line x1="${pad.l}" x2="${Wd-pad.r}" y1="${y(g)}" y2="${y(g)}" stroke="var(--ok)" stroke-dasharray="5 4"/>`;
  o+=L.map(p=>`<circle cx="${x(p.d)}" cy="${y(num(p.kg))}" r="3" fill="var(--mut)" opacity=".7"/>`).join("");
  let pth="";L.forEach(p=>{const a=bwAvg(L,p.d,7);if(isFinite(a))pth+=(pth?"L":"M")+x(p.d)+","+y(a)});o+=`<path d="${pth}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;
  o+=`<text x="${pad.l}" y="${H-5}" font-size="11" fill="var(--mut)">${t0.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})}</text><text x="${Wd-pad.r}" y="${H-5}" text-anchor="end" font-size="11" fill="var(--mut)">${t1.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})}</text>`;s.innerHTML=o}
let bwRO=null;
document.addEventListener("click",e=>{const t=e.target.closest("#bwAdd,[data-bwdel],#mzAdd");if(!t)return;
  if(t.id==="bwAdd"){const d=$("bwD").value||today(),kg=num($("bwK").value);if(!isFinite(kg))return;BODY.log=(BODY.log||[]).filter(x=>x.d!==d);BODY.log.push({d,kg});queue("body");bwSync();renderBW();toast("Eingetragen",fmt(kg)+" kg");return}
  if(t.dataset.bwdel){BODY.log=(BODY.log||[]).filter(x=>x.d!==t.dataset.bwdel);queue("body");bwSync();renderBW();return}
  if(t.id==="mzAdd"){MZO=true;renderBW();toast("Umfänge gespeichert","");return}
  if(t.dataset&&t.dataset.mzdel){if(!confirm("Messung vom "+fDate(pDate(t.dataset.mzdel))+" löschen?"))return;BODY.meas=(BODY.meas||[]).filter(x=>x.d!==t.dataset.mzdel);queue("body");MZO=true;renderBW()}});
/* Umfänge: jeder Wert sofort in den heutigen Eintrag (zusammengeführt, nie überschrieben) */
let MZO=false;
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||!t.dataset.mz)return;MZO=true;BODY.meas=BODY.meas||[];const d=today();let o=BODY.meas.find(x=>x.d===d);if(!o){o={d};BODY.meas.push(o)}
  const v=num(t.value);if(isFinite(v)&&v>0)o[t.dataset.mz]=v;else delete o[t.dataset.mz];if(Object.keys(o).length===1)BODY.meas=BODY.meas.filter(x=>x!==o);queue("body")});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.bg===undefined)return;BODY.goal=BODY.goal||{};if(t.dataset.bg==="sex")BODY.sex=t.value;else BODY.goal[t.dataset.bg]=t.dataset.bg==="kg"?num(t.value):t.value;queue("body");renderBW()});
function wcBox(a7,dW,sex){const G=BODY.wc||{},C=CLS[sex]||CLS.m,k=isFinite(a7)?bwClass(a7,sex):null,cls=num(G.c)||(isFinite(num(normCls()))&&C.includes(num(normCls()))?num(normCls()):k&&isFinite(k.lim)?k.c:C[C.length-1]),dt=G.d||(S.comp||{}).date||"",D=pDate(dt),now=new Date();now.setHours(0,0,0,0);
  let h=`<details class="card fx" data-fs="wc"${foldO("wc",false)?" open":""}><summary><h3>Gewichtsklasse bis zum Wiegen</h3><small>Fun-Tool</small></summary>
  <div class="wcin"><label><small>Zielklasse</small><select data-wc="c">${C.map(c=>`<option value="${c}"${c===cls?" selected":""}>−${c} kg</option>`).join("")}</select></label><label><small>Wiegetag</small><input type="date" data-wc="d" value="${esc(dt)}"></label></div>`;
  if(!isFinite(a7)||!D||D<=now)return h+`<p class="meta">${!isFinite(a7)?"Trag erst ein paar Tage Körpergewicht ein.":"Wähl einen Wiegetag in der Zukunft (Standard: dein nächster Wettkampf)."}</p></details>`;
  const wk=(D-now)/6048e5,need=a7-cls,rate=need>0?need/wk:0,rp=rate/a7*100,proj=isFinite(dW)?a7+dW*wk:NaN,lvl=need<=0?"ok":rp<=.5?"ok":rp<=1?"mid":"bad";
  h+=`<div class="wcres ${lvl}"><div><small>Jetzt (Ø 7 Tage)</small><b>${fmt(a7)} kg</b></div><div><small>${need>0?"Abzunehmen":"Luft bis "+cls+" kg"}</small><b>${fmt(Math.abs(Math.round(need*10)/10))} kg</b></div><div><small>${need>0?"Nötiges Tempo":"Zeit bis zum Wiegen"}</small><b>${need>0?(rate<.05?"&lt;0,05":fmt(Math.round(rate*100)/100))+" kg/Wo":Math.round(wk*10)/10+" Wo"}</b>${need>0?`<em>${rp<.05?"&lt;0,05":fmt(Math.round(rp*100)/100)} % pro Woche</em>`:""}</div></div>
  <p class="wcmsg">${need<=0?(isFinite(proj)&&proj>cls?`Aktuell passt es – aber bei deinem Trend (${dW>0?"+":"−"}${fmt(Math.abs(dW))} kg/Woche) wärst du am Wiegetag bei <b>${fmt(Math.round(proj*10)/10)} kg</b>, also drüber.`:"Du bist in der Klasse. Halten reicht."):lvl==="ok"?"Entspannt machbar – bis 0,5 % pro Woche bleibt die Kraft meist stabil.":lvl==="mid"?"Machbar, aber eng: 0,5–1 % pro Woche kann schon Kraft kosten.":"Zu schnell: über 1 % pro Woche kostet sehr wahrscheinlich Kraft. Lieber die nächste Klasse oder später abnehmen."}${need>0&&isFinite(proj)?` Bei deinem aktuellen Trend wärst du am Wiegetag bei <b>${fmt(Math.round(proj*10)/10)} kg</b>${proj<=cls?" ✓":" – also drüber, der Trend muss sich drehen"}.`:""}</p>
  <p class="meta">Richtwert 0,5–1 % Körpergewicht pro Woche nach Helms, Aragon &amp; Fitschen (2014). Im BVDK/IPF wird 2 Stunden vor dem Start gewogen – kaum Zeit zum Auffüllen, also nicht aufs Wasser-Abkochen am Ende setzen.</p></details>`;
  return h}
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset.wc)return;BODY.wc=BODY.wc||{};BODY.wc[t.dataset.wc]=t.value;queue("body");renderBW()});
