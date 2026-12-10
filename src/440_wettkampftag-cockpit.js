/* ---------- Wettkampftag-Cockpit (Heber & Betreuer) ---------- */
const MD_L={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"};
const MD_WU0={sq:"20x5, 40x5, 55x3, 70x2, 80x1, 90x1",bp:"20x8, 40x5, 55x3, 70x2, 80x1, 90x1",dl:"40x3, 55x2, 70x1, 80x1, 90x1"};
const MD_PL=[[25,"#c8262c"],[20,"#2453a6"],[15,"#e2b822"],[10,"#2f8a4a"],[5,"#f2f0ea"],[2.5,"#222"],[1.25,"#b9bcc2"],[.5,"#b9bcc2"],[.25,"#b9bcc2"]];
let MDU=null,MDT=null;
const mdR25=v=>Math.round(v/2.5)*2.5;
function mdCueBest(l){const agg={};for(const k in(S.cueLog||{})){const x=S.cueLog[k];if(x&&x.r)(agg[x.id]=agg[x.id]||[]).push(x.r)}let best=null,bm=-1;for(const c of CUES[l]||[]){const a=agg[c.id];if(!a)continue;const m=a.reduce((p,q)=>p+q,0)/a.length;if(m>bm){bm=m;best=c}}return best?best.t:""}
function mdCues(){const o={},C=(S.md||{}).cue||{};for(const l of["sq","bp","dl"])o[l]=(C[l]&&C[l].trim())||mdCueBest(l);return o}
function mdMine(){const md=S.md||{},att={},mx={};
  const E1=bestAll(),e1={};for(const l of["sq","bp","dl"]){const B=vpBase(l),e=E1[l];mx[l]=isFinite(B.v)?r05(B.v):null;e1[l]=isFinite(e)?r05(e):null;att[l]=ATTP[l].map(([p])=>{if(!isFinite(B.v))return null;const kg=mdR25(B.v*p);return{kg,pe:isFinite(e)&&e>0?Math.round(kg/e*100):null}})}
  const L=bwSorted(),last=L[L.length-1];
  return{comp:S.comp||{},att,mx,e1,cue:mdCues(),rack:md.rack||{},wu:md.wu||{},sch:md.sch||{},bw:last?last.v:num(S.set.bw),cls:normCls(),sex:SEX(),t:Date.now()}}
function mdData(uid){if(!uid||uid==="me")return{name:(S.prof&&S.prof.name)||"Ich",own:1,...mdMine()};const f=(BD.friends||[]).find(x=>x.uid===uid);if(!f)return null;return{name:f.name,img:f.img,own:0,...(f.meet||{})}}
function mdCid(D){const c=D.comp||{};return(c.date||"")+"|"+(c.name||"")}
function mdLive(uid,D){S.md=S.md||{};S.md.live=S.md.live||{};let L=S.md.live[uid];const cid=mdCid(D);if(!L||L.cid!==cid){L=S.md.live[uid]={cid,sq:[{},{},{}],bp:[{},{},{}],dl:[{},{},{}]}}return L}
function mdSch(uid,D){S.md=S.md||{};S.md.schL=S.md.schL||{};const own=uid==="me";return Object.assign({start:"",N:10,F:1,g:1,p:5,gap:8,shift:0,bp:"",dl:""},own?{}:(D.sch||{}),own?(S.md.sch||{}):(S.md.schL[uid]||{}))}
function mdWu(D,l){const w=(D.wu||{})[l];return(w&&String(w).trim())||MD_WU0[l]}
function mdPlates(kg,bar){if(!isFinite(kg))return"";let r=(kg-bar)/2;if(r<0)return`<span class="mdpn">unter Stangengewicht</span>`;if(r<.01)return`<span class="mdpn">nur Stange</span>`;const out=[];for(const[p,c]of MD_PL){while(r>=p-1e-6){out.push([p,c]);r-=p}}
  const H={25:44,20:44,15:40,10:34,5:26,2.5:20,1.25:16,.5:12,.25:10},Wd={25:9,20:8,15:7,10:6,5:5,2.5:5,1.25:4,.5:3,.25:3},hm=44;let x=4,g="";
  for(const[p,c]of out){const h=H[p],w=Wd[p];g+=`<rect x="${x}" y="${(hm-h)/2+2}" width="${w}" height="${h}" rx="1.5" fill="${c}" stroke="${p===5||p<2?"#0006":"#ffffff40"}" stroke-width=".8"/>`;x+=w+1}
  const sw=x+10;return`<span class="mdPs"><svg width="${sw}" height="${hm+4}" viewBox="0 0 ${sw} ${hm+4}" aria-hidden="true"><rect x="0" y="${hm/2}" width="${sw}" height="4" rx="2" fill="#9a9da4"/><rect x="0" y="${hm/2-6}" width="3" height="16" rx="1" fill="#c4c6cb"/>${g}<rect x="${x}" y="${hm/2-5}" width="4" height="14" rx="1" fill="#c4c6cb"/></svg><small>${out.map(([p])=>String(p).replace(".",",")).join(" + ")}${r>.01?` <span class="mdpn">+${fmt(r*2)}?</span>`:""}</small></span>`}
const mdHM=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0")};
const mdMin=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(s||"");return m?+m[1]*60+ +m[2]:NaN};
function mdTimes(sc){const st=mdMin(sc.start),N=Math.max(1,num(sc.N)||10),F=Math.max(1,num(sc.F)||1),g=Math.min(F,Math.max(1,num(sc.g)||1)),p=Math.max(1,num(sc.p)||1),blk=F*N*3,sh=num(sc.shift)||0;
  const L={sq:st,bp:isFinite(mdMin(sc.bp))?mdMin(sc.bp):st+blk+10,dl:NaN};L.dl=isFinite(mdMin(sc.dl))?mdMin(sc.dl):L.bp+blk+10;
  const o={};for(const l of["sq","bp","dl"])o[l]=isFinite(L[l])?L[l]+(g-1)*N*3+(p-1)+sh:NaN;return o}
function mdWuRows(D,l,op,tOp,gap){const R=mdWu(D,l).split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean).map(x=>{const m=/^(\d+(?:[.,]\d+)?)\s*[x×*]\s*(\d+)/i.exec(x);if(!m)return null;let v=num(m[1]);const kg=v<=20&&/^20(?![\d.,])/.test(x)?20:v>100?v:mdR25(op*v/100);return{kg:Math.max(20,kg),r:+m[2],pc:v}}).filter(Boolean);
  if(isFinite(tOp)){let t=tOp-gap;for(let i=R.length-1;i>=0;i--){R[i].t=t;t-=(R[i].kg>=op*.6?5:3)}}return R}
function mdSug(D,L,l,i){const P=(D.att||{})[l]||[],A=L[l],prev=A[i-1];if(!prev||prev.ok==null)return null;const base=num(prev.kg),plan=P[i]&&P[i].kg;
  if(prev.ok==="0")return{kg:base,txt:"Fehlversuch → gleiches Gewicht wiederholen, wenn es ein Technik- oder Kommandofehler war. Leichter geht nach Regeln nicht."};
  const f=prev.f||"ok";let kg=isFinite(plan)?plan:base+(i===1?10:5);if(f==="easy")kg+=2.5;if(f==="hard")kg=Math.min(kg-2.5,base+(i===1?5:2.5));kg=Math.max(kg,base+2.5);
  return{kg:mdR25(kg),txt:f==="easy"?"Ging leicht → 2,5 kg über Plan.":f==="hard"?"War schwer → kleiner Sprung, unter Plan.":"Lief wie geplant → Plan."}}
function mdBest(L,l){let b=NaN;for(const a of L[l])if(a.ok==="1"&&isFinite(num(a.kg))&&!(num(a.kg)<=b))b=num(a.kg);return b}
function mdOpen(uid){MDU=uid||"me";let m=$("mdM");if(!m){m=document.createElement("div");m.id="mdM";m.className="mdM";document.body.appendChild(m)}m.hidden=false;document.body.classList.add("mdOn");mdRender();clearInterval(MDT);MDT=setInterval(mdTick,1000)}
function mdClose(){const m=$("mdM");if(m)m.hidden=true;document.body.classList.remove("mdOn");clearInterval(MDT)}
function mdTick(){const m=$("mdM");if(!m||m.hidden){clearInterval(MDT);return}const now=Date.now();
  m.querySelectorAll("[data-cd]").forEach(e=>{const t=+e.dataset.cd,s=Math.round((t-now)/1000);e.textContent=s>0?Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):"jetzt";e.classList.toggle("due",s<=0)});
  m.querySelectorAll("[data-mdclk]").forEach(e=>e.textContent=mdHM(new Date().getHours()*60+new Date().getMinutes()))}
function mdRender(){const m=$("mdM");if(!m||m.hidden)return;const uid=MDU,D=mdData(uid);const sy=m.scrollTop;
  const chips=[["me",(S.prof&&S.prof.name)||"Ich"]].concat((BD.friends||[]).map(f=>[f.uid,f.name||"?"])).map(([u,n])=>`<button class="mdch${u===uid?" on":""}" data-mdu="${u}">${esc(n)}</button>`).join("");
  let h=`<div class="mdTop"><b>Wettkampftag</b><span class="meta" data-mdclk></span><button class="mdX" data-mdx aria-label="Schließen">✕</button></div><div class="mdChips">${chips}</div>`;
  if(!D||(!D.own&&!D.att)){h+=`<div class="card"><p>${esc(D?D.name:"Buddy")} hat noch keine Wettkampfdaten in der App. Sobald im Saison-Tab ein Wettkampf und der Versuchsplaner ausgefüllt sind und die App einmal offen war, erscheinen sie hier.</p></div>`+mdHelp();m.innerHTML=h;return}
  const L=mdLive(uid,D),sc=mdSch(uid,D),T=mdTimes(sc),gap=num(sc.gap)||8,c=D.comp||{},dd=c.date?Math.round((pDate(c.date)-new Date(today()))/864e5):null;
  const tot=["sq","bp","dl"].map(l=>mdBest(L,l)),tt=tot.every(isFinite)?tot.reduce((a,b)=>a+b,0):NaN,plan3=["sq","bp","dl"].map(l=>((D.att||{})[l]||[])[2]),p3=plan3.every(x=>x&&isFinite(x.kg))?plan3.reduce((a,b)=>a+b.kg,0):NaN;
  const sub=tot.reduce((a,b)=>a+(isFinite(b)?b:0),0);
  h+=`<div class="card mdHead"><div class="mdHN">${esc(D.name)}${D.own?"":` <small class="meta">· du betreust</small>`}</div><p class="meta">${c.name?esc(c.name):"Kein Wettkampf eingetragen"}${c.date?" · "+fDate(pDate(c.date))+(dd>0?` · in ${dd} Tagen`:dd===0?" · <b>heute</b>":""):""}</p>
   <div class="mdKpi"><div><small>Klasse</small><b>${D.cls?esc(String(D.cls))+" kg":"–"}</b></div><div><small>Körpergew.</small><b>${isFinite(num(D.bw))?fmt(num(D.bw)):"–"}</b></div><div><small>${isFinite(tt)?"Total":"Zwischenstand"}</small><b>${sub?fmt(sub):"–"}</b></div><div><small>Plan 3. Vers.</small><b>${isFinite(p3)?fmt(p3):"–"}</b></div></div></div>`;
  /* Als Nächstes */
  {const now=new Date(),nm=now.getHours()*60+now.getMinutes()+now.getSeconds()/60,ev=[];
   for(const l of["sq","bp","dl"]){const op=num(L[l][0].kg)||(((D.att||{})[l]||[])[0]||{}).kg;if(!isFinite(T[l])||!isFinite(op))continue;mdWuRows(D,l,op,T[l],gap).forEach(r=>ev.push({t:r.t,txt:`Aufwärmen ${MD_L[l]}: <b>${fmt(r.kg)} × ${r.r}</b>`}));ev.push({t:T[l],txt:`<b>Opener ${MD_L[l]}: ${fmt(op)} kg</b> (geschätzt)`})}
   const nx=ev.filter(e=>e.t>=nm-1).sort((a,b)=>a.t-b.t)[0];
   if(nx){const ms=new Date();ms.setHours(0,0,0,0);h+=`<div class="card mdNext"><small>ALS NÄCHSTES · ${mdHM(nx.t)} Uhr</small><p>${nx.txt}</p><b class="mdCd" data-cd="${+ms+nx.t*6e4}"></b></div>`}
   else if(!isFinite(mdMin(sc.start)))h+=`<p class="meta mdHint">Trag unten bei <b>Zeitplan</b> die Startzeit ein – dann zeigt die App hier, was als Nächstes dran ist.</p>`}
  /* Versuche live */
  h+=`<div class="card"><h3>Versuche</h3><p class="meta">Nach jedem Versuch Ergebnis antippen. Ab dann läuft <b>1 Minute</b>: so lange hat man, um den nächsten Versuch zu melden.</p>`;
  for(const l of["sq","bp","dl"]){const P=(D.att||{})[l]||[],A=L[l],b=mdBest(L,l);
    const cu=(D.cue||{})[l];h+=`<div class="mdLift"><div class="mdLH"><b>${MD_L[l]}</b><span>${isFinite(b)?"bester heute: "+fmt(b)+" kg":D.e1&&D.e1[l]?"e1RM "+fmt(D.e1[l])+" kg":D.mx&&D.mx[l]?"erw. Max "+fmt(D.mx[l]):""}</span></div>${cu?`<p class="mdCue"><small>Cue</small>${esc(cu)}</p>`:""}`;
    for(let i=0;i<3;i++){const a=A[i],p=P[i],sg=i?mdSug(D,L,l,i):null,kg=num(a.kg),val=isFinite(kg)?kg:sg?sg.kg:p?p.kg:NaN;
      h+=`<div class="mdAt${a.ok==="1"?" ok":a.ok==="0"?" no":""}"><div class="mdAtH"><small>${i+1}. Versuch${p?` · Plan ${fmt(p.kg)} kg${Number.isFinite(p.pe)?" · "+p.pe+" % e1RM":""}`:""}</small>
       <input inputmode="decimal" data-mdkg="${l}|${i}" value="${isFinite(kg)?fmt(kg):""}" placeholder="${isFinite(val)?fmt(val):"kg"}" aria-label="${MD_L[l]} ${i+1}. Versuch kg"></div>
       ${sg&&!isFinite(kg)&&a.ok==null?`<p class="mdSg">Vorschlag <b>${fmt(sg.kg)} kg</b> – ${sg.txt}</p>`:""}
       <div class="mdRes"><button class="mdB${a.ok==="1"?" on":""}" data-mdok="${l}|${i}|1">✓ gültig</button><button class="mdB${a.ok==="0"?" on":""}" data-mdok="${l}|${i}|0">✗ ungültig</button>${a.ok==="1"&&i<2?["easy|leicht","ok|passend","hard|schwer"].map(x=>{const[k,n]=x.split("|");return`<button class="mdB f${(a.f||"ok")===k?" on":""}" data-mdf="${l}|${i}|${k}">${n}</button>`}).join(""):""}</div>
       ${a.tr&&Date.now()-a.tr<6e4&&i<2?`<p class="mdTmr">Nächsten Versuch melden: <b data-cd="${a.tr+6e4}"></b></p>`:""}</div>`}
    if(l==="dl")h+=`<p class="meta">Den 3. Kreuzheben-Versuch darf man zweimal ändern, solange die Stange noch nicht geladen ist. Bei Kniebeuge und Bank ist der gemeldete 2./3. Versuch fix.</p>`;
    h+=`</div>`}
  h+=`<button class="lnk" data-mdreset>Versuche zurücksetzen</button></div>`;
  /* Zeitplan + Aufwärmen */
  const fld=(k,lab,ph,typ)=>`<label><small>${lab}</small><input ${typ==="time"?'type="time"':'inputmode="numeric"'} data-mdsc="${k}" value="${esc(sc[k]??"")}" placeholder="${ph}"></label>`;
  h+=`<details class="card mdSec"${isFinite(mdMin(sc.start))?"":" open"}><summary><h3>Zeitplan & Aufwärmen</h3><small>${isFinite(mdMin(sc.start))?"Start "+esc(sc.start):"Startzeit fehlt"}</small></summary>
   <div class="mdF">${fld("start","Start Kniebeuge","10:00","time")}${fld("N","Lifter*innen pro Gruppe","10")}${fld("F","Gruppen im Block","1")}${fld("g","Gruppe von "+esc(D.name),"1")}${fld("p","Position in der Runde","5")}${fld("gap","Min. letzter Aufwärmsatz → Opener","8")}${fld("bp","Start Bank (falls bekannt)","","time")}${fld("dl","Start Kreuzheben (falls bekannt)","","time")}</div>
   <div class="mdShift"><span>Zeitverzug: <b>${(num(sc.shift)||0)>0?"+":""}${num(sc.shift)||0} min</b></span><button class="mdB" data-mdsh="-5">−5</button><button class="mdB" data-mdsh="5">+5</button><button class="mdB" data-mdsh="0">0</button></div>
   <p class="meta">Gerechnet wird mit etwa 1 Minute pro Versuch, 3 Runden pro Gruppe und 10 Minuten Pause zwischen den Disziplinen. Wettkämpfe starten oft später – dann einfach den Verzug anpassen. Die Position in der Runde hängt vom gemeldeten Gewicht ab, deshalb nur ungefähr.</p>`;
  for(const l of["sq","bp","dl"]){const op=num(L[l][0].kg)||(((D.att||{})[l]||[])[0]||{}).kg;const R=isFinite(op)?mdWuRows(D,l,op,T[l],gap):[];
    h+=`<div class="mdWu"><div class="mdLH"><b>${MD_L[l]}</b><span>Opener ${isFinite(op)?fmt(op)+" kg":"–"}${isFinite(T[l])?" · ca. "+mdHM(T[l])+" Uhr":""}</span></div>
     ${R.length?`<table class="mdT"><tbody>${R.map(r=>`<tr><td>${isFinite(r.t)?mdHM(r.t):""}</td><td><b>${fmt(r.kg)}</b> × ${r.r}</td><td class="mdPl sm">${mdPlates(r.kg,20)}</td></tr>`).join("")}<tr class="op"><td>${isFinite(T[l])?mdHM(T[l]):""}</td><td><b>${fmt(op)}</b> Opener</td><td class="mdPl sm">${mdPlates(op,25)}</td></tr></tbody></table>`:`<p class="meta">Kein Opener geplant.</p>`}
     ${D.own?`<label class="mdWuE"><small>Deine Aufwärmleiter in % vom Opener (20 = Stange)</small><input data-mdwu="${l}" value="${esc(mdWu(D,l))}"></label>`:""}</div>`}
  h+=`<p class="meta">Aufwärmscheiben: Stange 20 kg ohne Verschlüsse. Versuche: Wettkampfstange 20 kg + 2 × 2,5 kg Verschlüsse.</p></details>`;
  /* Setup */
  const R=D.rack||{},rf=(k,lab,ph)=>D.own?`<label><small>${lab}</small><input data-mdrk="${k}" value="${esc(R[k]||"")}" placeholder="${ph}"></label>`:`<div><small>${lab}</small><b>${R[k]?esc(R[k]):"–"}</b></div>`;
  h+=`<details class="card mdSec"${D.own?"":" open"}><summary><h3>Setup & Cues</h3><small>Rackhöhen, Bank, Kommandos</small></summary><div class="mdF ${D.own?"":"ro"}">${rf("sqH","Rackhöhe Kniebeuge","z. B. 12")}${rf("sqS","Safety Kniebeuge","z. B. 6")}${rf("bpH","Ablage Bank","z. B. 9")}${rf("bpS","Safety Bank","")}${rf("bpB","Fußblöcke Bank","nein / 5 cm")}${rf("grip","Griff Bank","Zeigefinger am Ring")}${rf("ho","Ausheben Bank","selbst / Handoff")}${rf("pump","Pusht mich vorm Versuch","z. B. „Komm jetzt!“")}${rf("calm","Beruhigt mich","z. B. ruhig, Atmung")}${rf("no","Bitte nicht","z. B. Technik-Tipps zwischen Versuchen")}</div>
   <div class="mdCues"><b>Cues für die Plattform</b>${["sq","bp","dl"].map(l=>{const cur=(D.cue||{})[l]||"",own=D.own?(((S.md||{}).cue||{})[l]||""):"";if(!D.own)return`<div><small>${MD_L[l]}</small><b>${cur?esc(cur):"–"}</b></div>`;
     const agg={};for(const k in(S.cueLog||{})){const x=S.cueLog[k];if(x&&x.r)(agg[x.id]=agg[x.id]||[]).push(x.r)}const R2=(CUES[l]||[]).map(c=>({c,a:agg[c.id]})).filter(x=>x.a).map(x=>({t:x.c.t,m:x.a.reduce((p,q)=>p+q,0)/x.a.length})).sort((a,b)=>b.m-a.m);
     return`<label><small>${MD_L[l]}</small><select data-mdcs="${l}"><option value="">${R2.length?"Bester bewerteter Cue (automatisch)":"– noch kein Cue bewertet –"}</option>${R2.map(x=>`<option value="${esc(x.t)}"${own===x.t?" selected":""}>${esc(x.t)} · Ø ${fmt(Math.round(x.m*10)/10)}</option>`).join("")}<option value="__own"${own&&!R2.some(x=>x.t===own)?" selected":""}>Eigener Cue …</option></select>${own&&!R2.some(x=>x.t===own)?`<input data-mdco="${l}" value="${esc(own)}" placeholder="Eigener Cue">`:""}<em>Aktuell: ${cur?esc(cur):"–"}</em></label>`}).join("")}</div>
   ${D.own?`<p class="meta">Rackhöhen am Probe-Rack beim Wiegen <b>in Wettkampfschuhen</b> einstellen. Buddies sehen diese Angaben, wenn sie dich betreuen.</p>`:""}</details>`;
  h+=mdHelp(uid,D);
  m.innerHTML=h;m.scrollTop=sy;mdTick()}
/* Betreuer-Wissen + Checklisten (paraphrasiert: elitefts Handler-Guides, teamhogan66, USAPL/fitnessvolt-Packlisten, IPF-Regeln) */
const MD_TIPS=[
 ["Wochen vorher",["Schau dir die schwersten Sätze der letzten Wochen an (Videos). Nur so kannst du am Tag einschätzen, was drin ist.","Klärt das Ziel: Total, Norm, Platzierung oder einfach 9/9. Wenn ein riskanter 3. Versuch das Ziel gefährdet, erinnere daran.","Lerne die Aufwärmroutine, die üblichen Sprünge und wie lange er/sie zum Aufwärmen braucht.","Fragt ab, welche Ansagen pushen und welche beruhigen (steht unter Setup & Cues).","Bank-Ausheben vorher zusammen üben, falls du aushebst.","Regeln kennen: Kommandos, 1-Minute-Frist, Opener-Änderung, Kreuzheben-Sonderregel."]],
 ["Wiegen",["Rackhöhen am Probe-Rack einstellen – in Wettkampfschuhen – und notieren.","Opener melden. Ausrüstung zur Kontrolle mitnehmen.","Direkt nach dem Wiegen: essen und trinken, was er/sie kennt."]],
 ["Aufwärmraum",["Früh einen Platz sichern: Rack und Bank, die nicht mitten im Durchgang stehen. Scheiben vorher zusammensuchen.","Tempo mitzählen: grob 1 Minute pro Versuch. Lieber etwas zu früh fertig als gehetzt.","Die schweren Aufwärmsätze brauchen ca. 5 Minuten Abstand, die leichten weniger.","Kann man die Plattform nicht sehen: jemanden bitten, Bescheid zu geben, wo die Runde steht.","Wasser anreichen, warm halten, nicht auf andere Heber schauen lassen."]],
 ["An der Plattform",["Position in der Runde laufend ansagen („noch 3 vor dir“).","Nach jedem Versuch: innerhalb 1 Minute den nächsten melden. Das ist dein Job, nicht der der Athlet*in.","Vor jedem Versuch kurz prüfen: Rack-/Bankhöhe richtig eingestellt? Gewicht und Verschlüsse richtig geladen?","Ehrlich bei der Versuchswahl, aber die Athlet*in entscheidet. Schlechter Tag → konservativ bleiben, am Plan nicht herumexperimentieren.","Nach einem Fehlversuch: kein Technikvortrag, im Moment bleiben, nächsten Versuch fokussieren.","Zwischen-Total mitrechnen – entscheidet oft den 3. Kreuzheben-Versuch."]],
 ["Danach",["Erinnern: den Kampfrichtern die Hand geben.","Ehrliches, ausgewogenes Feedback – am nächsten Tag, nicht direkt nach dem letzten Versuch.","Aufräumen und Platz so hinterlassen, wie ihr ihn vorgefunden habt."]]];
const MD_CHK=[
 ["Packliste",["Startpass / Lizenz","Lichtbildausweis","Einteiler (Singlet)","T-Shirt für unter den Einteiler","Zugelassene Unterwäsche","Gürtel","Kniebandagen","Handgelenkbandagen","Schuhe Kniebeuge (+ Kreuzheben)","Kniestrümpfe fürs Kreuzheben","Ersatzsocken, Wechselkleidung","Magnesia, Babypuder fürs Kreuzheben","Handtuch","Wasser, bekanntes Essen, Koffein","Powerbank, Ladekabel","Faszienball / Bänder","Ausrüstung auf Zulassung geprüft (bei IPF-/BVDK-Meisterschaften: IPF-Liste)"]],
 ["Am Wettkampftag",["Anmeldung erledigt","Gewogen – Gewicht notiert","Rackhöhen notiert und gemeldet","Opener gemeldet","Ausrüstungskontrolle bestanden","Regelbesprechung gehört","Nach dem Wiegen gegessen und getrunken"]],
 ["Vor jedem Versuch",["Gemeldetes Gewicht stimmt","Rack-/Bankhöhe eingestellt","Stange richtig geladen, Verschlüsse dran","Gürtel / Bandagen sitzen","Nächster Versuch innerhalb 1 Minute gemeldet"]]];
function mdHelp(uid,D){const cid=uid+"|"+(D?mdCid(D):""),C=((S.md||{}).chk||{})[cid]||{};
  return`<details class="card mdSec"><summary><h3>Für Betreuer</h3><small>Tipps & Checklisten</small></summary>
   <p class="meta">Zusammengefasst aus Handler-Guides erfahrener Powerlifting-Coaches und den IPF-Regeln. Für eure Meisterschaft die aktuelle BVDK-Ausschreibung prüfen.</p>
   ${MD_TIPS.map(([t,L])=>`<details class="mdTip"><summary>${t}</summary><ul>${L.map(x=>`<li>${x}</li>`).join("")}</ul></details>`).join("")}
   ${MD_CHK.map(([t,L],gi)=>{const n=L.filter((_,i)=>C[gi+"."+i]).length;return`<details class="mdTip"${gi===0?"":""}><summary>☑ ${t} <small class="meta">${n}/${L.length}</small></summary><div class="mdChk">${L.map((x,i)=>`<label><input type="checkbox" data-mdck="${esc(cid)}|${gi}.${i}"${C[gi+"."+i]?" checked":""}><span>${x}</span></label>`).join("")}</div>${gi===2?`<button class="lnk" data-mdckr="${esc(cid)}|2">für nächsten Versuch zurücksetzen</button>`:""}</details>`}).join("")}</details>`}
function mdSaveSch(k,v){const uid=MDU;S.md=S.md||{};if(uid==="me"){S.md.sch=S.md.sch||{};S.md.sch[k]=v;bdPublish()}else{S.md.schL=S.md.schL||{};const D=mdData(uid);S.md.schL[uid]=S.md.schL[uid]||{};S.md.schL[uid][k]=v}queue("state")}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const op=t.closest("[data-mdopen]");if(op){mdOpen(op.dataset.mdopen);return}
  if(!t.closest("#mdM"))return;
  if(t.closest("[data-mdx]")){mdClose();return}
  const u=t.closest("[data-mdu]");if(u){MDU=u.dataset.mdu;$("mdM").scrollTop=0;mdRender();return}
  const ok=t.closest("[data-mdok]");if(ok){const[l,i,v]=ok.dataset.mdok.split("|"),D=mdData(MDU),L=mdLive(MDU,D),a=L[l][+i];
    if(!isFinite(num(a.kg))){const inp=document.querySelector(`[data-mdkg="${l}|${i}"]`);const pv=num(inp&&(inp.value||inp.placeholder));if(isFinite(pv))a.kg=pv}
    if(a.ok===v){a.ok=null;a.tr=0}else{a.ok=v;a.tr=Date.now();if(v==="1")a.f=a.f||"ok"}queue("state");mdRender();return}
  const f=t.closest("[data-mdf]");if(f){const[l,i,k]=f.dataset.mdf.split("|"),L=mdLive(MDU,mdData(MDU));L[l][+i].f=k;queue("state");mdRender();return}
  const sh=t.closest("[data-mdsh]");if(sh){const d=+sh.dataset.mdsh,sc=mdSch(MDU,mdData(MDU));mdSaveSch("shift",d===0?0:(num(sc.shift)||0)+d);mdRender();return}
  if(t.closest("[data-mdreset]")){if(!confirm("Alle eingetragenen Versuche für diese Athlet*in löschen?"))return;const D=mdData(MDU);S.md.live[MDU]=null;mdLive(MDU,D);queue("state");mdRender();return}
  const cr=t.closest("[data-mdckr]");if(cr){const[cid,g]=cr.dataset.mdckr.split(/\|(?=[^|]*$)/);const C=((S.md||{}).chk||{})[cid]||{};for(const k of Object.keys(C))if(k.startsWith(g+"."))delete C[k];queue("state");mdRender();return}});
document.addEventListener("change",e=>{const t=e.target;if(!t.closest||!t.closest("#mdM"))return;
  if(t.dataset.mdkg){const[l,i]=t.dataset.mdkg.split("|"),L=mdLive(MDU,mdData(MDU)),v=num(t.value);L[l][+i].kg=isFinite(v)?mdR25(v):null;queue("state");mdRender();return}
  if(t.dataset.mdsc){mdSaveSch(t.dataset.mdsc,t.value);mdRender();return}
  if(t.dataset.mdwu){S.md=S.md||{};S.md.wu=S.md.wu||{};S.md.wu[t.dataset.mdwu]=t.value;queue("state");bdPublish();mdRender();return}
  if(t.dataset.mdcs){const l=t.dataset.mdcs;S.md=S.md||{};S.md.cue=S.md.cue||{};if(t.value==="__own"){S.md.cue[l]=S.md.cue[l]&&!CUES[l].some(c=>c.t===S.md.cue[l])?S.md.cue[l]:" "}else S.md.cue[l]=t.value;queue("state");bdPublish();mdRender();if(t.value==="__own"){const n=document.querySelector(`[data-mdco="${l}"]`);if(n){n.value="";n.focus()}}return}
  if(t.dataset.mdco){S.md=S.md||{};S.md.cue=S.md.cue||{};S.md.cue[t.dataset.mdco]=t.value.trim();queue("state");bdPublish();mdRender();return}
  if(t.dataset.mdrk){S.md=S.md||{};S.md.rack=S.md.rack||{};S.md.rack[t.dataset.mdrk]=t.value.trim();queue("state");bdPublish();return}
  if(t.dataset.mdck){const[cid,k]=t.dataset.mdck.split(/\|(?=[^|]*$)/);S.md=S.md||{};S.md.chk=S.md.chk||{};S.md.chk[cid]=S.md.chk[cid]||{};if(t.checked)S.md.chk[cid][k]=1;else delete S.md.chk[cid][k];queue("state");
    const s=t.closest("details").querySelector("summary small");if(s){const all=t.closest(".mdChk").querySelectorAll("input");s.textContent=[...all].filter(x=>x.checked).length+"/"+all.length}}});
function mdCard(){const c=S.comp||{};return`<div class="card mdOpenC"><div><h3>Wettkampftag-Cockpit</h3><p class="meta">Versuche live, Aufwärm-Zeitplan mit Uhrzeiten, Scheiben pro Seite, Rackhöhen, Cues – für dich und zum Betreuen deiner Buddies. Plus Betreuer-Tipps und Checklisten.</p></div><div class="mdOB"><button class="btn" data-mdopen="me">Öffnen</button><button class="lnk" data-gorules="1">Regeln nachschlagen</button></div></div>`}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-gorules]");if(!t)return;S.ui.knv="rg";const m=$("mdM");if(m&&!m.hidden)m.hidden=true;const b=document.querySelector('#tabs button[data-tab="know"]');if(b)b.click();setTimeout(()=>{const i=$("rgQ");if(i)i.focus()},80)});
