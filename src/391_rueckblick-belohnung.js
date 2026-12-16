/* ---------- Wochen-/Blockrückblick: Bilanz, Punkte & Rang, Abzeichen, Highlights, Learnings ---------- */
const RV_RANKS=[[0,"Prolet"],[150,"Steineschmeißer"],[400,"Barrikadenbauer"],[800,"Held der Arbeit"],[1400,"Rotgardist"],[2200,"Eiserner Genosse"],[3200,"Ewiger Held der Weltrevolution"]];
const RV_BDEF=[["🏭","Plan erfüllt","alle Trainingstage einer Woche geschafft"],["🥇","Bestwert","neuer e1RM-Bestwert in Kniebeuge, Bank oder Kreuzheben"],["🎯","Plan-treu","mind. 80 % der Hauptsätze (mind. 6) innerhalb ±0,5 der Ziel-RPE"],["⚡","VBT-Fleiß","mind. 10 Sätze mit m/s"],["📷","Qwik-Analyst","mind. 3 Hauptsätze mit Qwik-Wiederholungsdaten"],["⏸","Pausen-Profi","bei allen Pausen-Übungen Ø höchstens 0,3 s neben dem Ziel"],["📏","Tiefe sitzt","Bewegungsweg der Kniebeuge in mind. 2 Sätzen um höchstens 2 cm schwankend"],["🧠","Nachdenker","an mind. 2 Tagen eigene Learnings notiert"],["🔧","Assistenz-Maschine","mind. 5 Assistenzübungen gesteigert"],["🔥","Serie","mind. 2 Wochen am Stück alle Tage durchgezogen"],
 ["🪨","Rumpf der Revolution","alle Sätze aller Core-Übungen der Woche erledigt"],["🧹","Aufwärm-Brigade","jede Aufwärmübung der Woche wirklich gemacht (ausgelassene zählen nicht)"],
 /* legendär */
 ["☭","Sturm auf das Winterpalais","5 Bestwerte in einer einzigen Einheit",1],["🛡","Orden des stählernen Rumpfes","alle Core-Sätze eines kompletten Blocks erledigt",1],["✖2","Hennecke-Norm","+100 % Bestwert bei einer Assistenz – wie Adolf Hennecke, der seine Norm 1948 um 387 % übertraf",1],
 ["🚩","Roter Oktober","Bestwert in Kniebeuge, Bank UND Kreuzheben in derselben Woche",1],["⚒","Stachanow-Woche","wirklich jeder geplante Satz der Woche erledigt – kein Satz und keine Übung gestrichen (nach Alexei Stachanow, dem Bergmann, der 1935 in einer Schicht das 14-Fache der Norm förderte)",1],["🏗","Fünfjahresplan in fünf Wochen","alle Trainingstage eines kompletten Blocks",1],
 ["🧱","Eiserner Vorhang der RPE","jeder Hauptsatz der Woche (mind. 10) innerhalb ±0,5 der Ziel-RPE",1],["⏱","Genosse Stoppuhr","mind. 6 Pausen-Sätze, alle höchstens 0,1 s neben dem Ziel",1],["📐","VEB Präzisionstiefe","Kniebeuge-Weg in mind. 3 Sätzen um höchstens 1 cm schwankend",1],
 ["🏆","Planwirtschaftsmeister","3 Wochen am Stück „Plan-treu“",1],["⛓","Schwerindustrie","mind. 60 Tonnen in einer Woche bewegt",1],["🏚","Hausbesetzer","4 Wochen am Stück keine einzige Einheit ausgelassen – das Gym ist besetzt",1]];
const RV_LEG=new Set(RV_BDEF.filter(x=>x[3]).map(x=>x[1]));
const isCore=it=>it.t==="acc"&&POOL[it.ex]&&/^core/.test(POOL[it.ex].cat);
function rvAllDone(wa,wb,f){let n=0;for(let w=wa;w<=wb;w++)for(const[d,D]of plan(w).days.entries())for(const it of D.items){if(!f(it))continue;const e=peek(w,d,it.k);for(let s=0;s<(it.t==="prep"?1:it.sets);s++){const q=e&&e.s&&e.s[s];n++;if(!q)return false;if(it.t==="prep"?!q.d:(strk(it,q)||!(it.t==="acc"?q.rp:q.w)))return false}}return n>0}
/* gestrichene Übungen (heute oder ab Woche) im Zeitraum? */
function rvAnyOff(wa,wb){for(let w=wa;w<=wb;w++)if(plan(w).days.some(D=>D.off&&D.off.length))return true;return false}
function rvDayPRs(wa,wb){let mx=0;const best={},byDay=new Map();for(const x of rvSets(1,wb).sort((a,b)=>(a.w*10+a.d)-(b.w*10+b.d))){const it=x.it;let k=null,v=NaN;if((it.t==="top"||it.t==="bo")&&RV_L.includes(it.lift)){k=it.lift;v=setE1(x.q,it.reps,it.rir,it.k)}else if(it.t==="acc"&&it.ex){k="x:"+it.ex;v=secOnly(it)?rvSc(x.q,true):num(x.q.w)}if(!k||!isFinite(v))continue;
  const dk=x.w*10+x.d;if(!byDay.has(dk))byDay.set(dk,{w:x.w,v:{}});const D=byDay.get(dk);if(!(D.v[k]>=v))D.v[k]=v}
  for(const[,D]of byDay){let n=0;for(const k in D.v){if(best[k]!=null&&D.v[k]>best[k]+1e-6&&D.w>=wa&&D.w<=wb)n++}for(const k in D.v)if(!(best[k]>=D.v[k]))best[k]=D.v[k];mx=Math.max(mx,n)}return mx}
function rvWeekStats(w){const P=plan(w);let days=0,sets=0,reps=0,ton=0;P.days.forEach((D,d)=>{if(rvDayDone(w,d))days++;for(const it of D.items){if(it.t==="prep")continue;const e=peek(w,d,it.k);if(!e||!e.s)continue;
  e.s.slice(0,it.sets).forEach(q=>{if(!q||strk(it,q))return;const kg=num(q.w),r=it.t==="acc"?num(q.rp):(num(q.rp)||num(String(it.reps)));if(!(q.w||q.rp))return;sets++;if(isFinite(r))reps+=r;if(isFinite(kg)&&isFinite(r))ton+=kg*r})}});return{days,nd:P.days.length,sets,reps,ton}}
function rvBadges(wa,wb){const B=[],add=(i,t,x)=>B.push({i,t,x,leg:RV_LEG.has(t)});const sets=rvSets(wa,wb);
  const st=[...Array(wb-wa+1)].map((_,i)=>rvWeekStats(wa+i));if(st.every(s=>s.days>=s.nd))add("🏭","Plan erfüllt","alle Trainingstage geschafft");
  const e1N=rvE1(wa,wb),e1P=rvE1(1,wa-1),pr=RV_L.filter(l=>isFinite(e1N[l])&&isFinite(e1P[l])&&e1N[l]>e1P[l]+.01);if(pr.length)add("🥇","Bestwert",pr.map(l=>LN[l]).join(", "));
  const main=sets.filter(x=>x.it.t==="top"||x.it.t==="bo"||x.it.t==="var"),rpeOk=main.filter(x=>isFinite(num(x.q.rpe))),inR=rpeOk.filter(x=>Math.abs(num(x.q.rpe)-(10-x.it.rir))<=.5);
  if(rpeOk.length>=6&&inR.length/rpeOk.length>=.8)add("🎯","Plan-treu",`${Math.round(inR.length/rpeOk.length*100)} % der Sätze in der Ziel-RPE`);
  const mv=sets.filter(x=>isFinite(num(x.q.mv))).length;if(mv>=10)add("⚡","VBT-Fleiß",`${mv} Sätze mit m/s`);
  const qw=main.filter(x=>x.q.qw).length;if(qw>=3)add("📷","Qwik-Analyst",`${qw} Sätze mit Wdh-Daten`);
  const pzI=[];for(let w=wa;w<=wb;w++)plan(w).days.forEach((D,d)=>D.items.forEach(it=>{const T=pzTarget(it);if(!isFinite(T))return;const A=pzAvg(peek(w,d,it.k),it.sets);if(A&&A.L.length)pzI.push(Math.abs(A.v-T))}));
  if(pzI.length&&pzI.every(x=>x<=.3))add("⏸","Pausen-Profi","Pausenziel bei jeder Übung getroffen");
  const sq=main.filter(x=>x.it.lift==="sq"&&x.q.qw).map(x=>qwStats(x.q,x.it)).filter(q=>q&&isFinite(q.rs));if(sq.length>=2&&sq.every(q=>q.rs<=2))add("📏","Tiefe sitzt","Bewegungsweg der Kniebeuge schwankt ≤ 2 cm");
  let ln=0;for(let w=wa;w<=wb;w++)plan(w).days.forEach((_,d)=>{const e=peek(w,d,"_fb");if(e&&e.note&&e.note.trim())ln++});if(ln>=2)add("🧠","Nachdenker",`${ln} Learnings notiert`);
  const acc=rvAcc(wa,wb);if(acc.length>=5)add("🔧","Assistenz-Maschine",`${acc.length} Assistenzen gesteigert`);
  let streak=0;for(let w=wb;w>=1&&rvWeekDone(w);w--)streak++;if(streak>=2)add("🔥","Serie",`${streak} Wochen am Stück durchgezogen`);if(wa===wb&&streak>=4)add("🏚","Hausbesetzer",`${streak} Wochen am Stück keine Einheit ausgelassen – das Gym ist besetzt`);
  if(rvAllDone(wa,wb,isCore))add("🪨","Rumpf der Revolution","alle Core-Sätze erledigt");
  if(rvAllDone(wa,wb,it=>it.t==="prep"))add("🧹","Aufwärm-Brigade","jede Aufwärmübung abgehakt");
  /* legendär */
  const dp=rvDayPRs(wa,wb);if(dp>=5)add("☭","Sturm auf das Winterpalais",`${dp} Bestwerte in einer Einheit`);
  const bk=rvBlockOf(wb),b0=(bk-1)*5+1,b1=bk*5;if(wb===b1&&rvAllDone(b0,b1,isCore))add("🛡","Orden des stählernen Rumpfes",`alle Core-Sätze in Block ${bk}`);
  const dbl=acc.find(r=>r.pc>=100);if(dbl)add("✖2","Hennecke-Norm",`${dbl.n}: +${Math.round(dbl.pc)} %`);
  if(pr.length===3)add("🚩","Roter Oktober","Bestwert in allen drei Lifts");
  if(!rvAnyOff(wa,wb)&&rvAllDone(wa,wb,it=>it.t!=="prep"))add("⚒","Stachanow-Woche","jeder geplante Satz erledigt");
  if(wb===b1){let ok=true;for(let w=b0;w<=b1;w++){const x=rvWeekStats(w);if(x.days<x.nd)ok=false}if(ok)add("🏗","Fünfjahresplan in fünf Wochen",`Block ${bk} komplett`)}
  if(rpeOk.length>=10&&inR.length===rpeOk.length)add("🧱","Eiserner Vorhang der RPE",`alle ${rpeOk.length} Hauptsätze in der Ziel-RPE`);
  const pzS=[];for(let w=wa;w<=wb;w++)plan(w).days.forEach((D,d)=>D.items.forEach(it=>{const T=pzTarget(it);if(!isFinite(T))return;const e=peek(w,d,it.k);(e&&e.s||[]).slice(0,it.sets).forEach(q=>{const R=pzReps(q);if(R.length)pzS.push(Math.abs(R.reduce((a,b)=>a+b,0)/R.length-T))})}));
  if(pzS.length>=6&&pzS.every(x=>x<=.1))add("⏱","Genosse Stoppuhr",`${pzS.length} Pausen-Sätze auf den Punkt`);
  if(sq.length>=3&&sq.every(q=>q.rs<=1))add("📐","VEB Präzisionstiefe","Kniebeuge-Weg ±0,5 cm");
  if(wa===wb&&wa>=3){let k3=true;for(let w=wa-2;w<=wa;w++){const S2=rvSets(w,w).filter(x=>(x.it.t==="top"||x.it.t==="bo"||x.it.t==="var")&&isFinite(num(x.q.rpe)));if(S2.length<6||S2.filter(x=>Math.abs(num(x.q.rpe)-(10-x.it.rir))<=.5).length/S2.length<.8)k3=false}if(k3)add("🏆","Planwirtschaftsmeister","3 Wochen am Stück Plan-treu")}
  if(st.some(x=>x.ton>=60000))add("⛓","Schwerindustrie",`${fmt(Math.round(Math.max(...st.map(x=>x.ton))/100)/10)} t in einer Woche`);
  return B}
function rvPoints(wa,wb){let p=0;for(let w=wa;w<=wb;w++){const s=rvWeekStats(w);p+=s.sets+s.days*10}const e1N=rvE1(wa,wb),e1P=rvE1(1,wa-1);p+=RV_L.filter(l=>isFinite(e1N[l])&&isFinite(e1P[l])&&e1N[l]>e1P[l]+.01).length*25;p+=rvAcc(wa,wb).length*3;p+=rvVbt(wa,wb).length*10;p+=rvBadges(wa,wb).reduce((a,b)=>a+(b.leg?50:15),0);return p}
function rvTotal(upto){let t=0;for(let w=1;w<=upto;w++)t+=rvPoints(w,w);return t}
function rvRank(t){let i=0;RV_RANKS.forEach((r,j)=>{if(t>=r[0])i=j});const cur=RV_RANKS[i],nx=RV_RANKS[i+1];return{n:cur[1],i,next:nx,pc:nx?(t-cur[0])/(nx[0]-cur[0])*100:100}}
function rvHigh(wa,wb){const H={};for(const x of rvSets(wa,wb)){const it=x.it;if(!(it.t==="top"||it.t==="bo")||!RV_L.includes(it.lift))continue;const kg=num(x.q.w);if(!isFinite(kg))continue;const r=num(x.q.rp)||num(String(it.reps))||1,o=H[it.lift]=H[it.lift]||{};
  if(!o.kg||kg>o.kg||(kg===o.kg&&r>o.r)){o.kg=kg;o.r=r}const mv=num(x.q.mv);if(isFinite(mv)&&(!o.mv||mv>o.mv)){o.mv=mv;o.mkg=kg}}return H}
function rvReward(kind,n,wa,wb){const wk=kind==="w";const cur=[...Array(wb-wa+1)].map((_,i)=>rvWeekStats(wa+i)).reduce((a,s)=>({days:a.days+s.days,nd:a.nd+s.nd,sets:a.sets+s.sets,reps:a.reps+s.reps,ton:a.ton+s.ton}),{days:0,nd:0,sets:0,reps:0,ton:0});
  const len=wb-wa+1,prev=wa>1?[...Array(len)].map((_,i)=>wa-len+i).filter(x=>x>=1).map(rvWeekStats).reduce((a,s)=>({sets:a.sets+s.sets,ton:a.ton+s.ton}),{sets:0,ton:0}):null;
  const dl=(a,b)=>b>0?Math.round((a/b-1)*100):null,dT=prev?dl(cur.ton,prev.ton):null;
  const pts=rvPoints(wa,wb),tot=rvTotal(wb),rk=rvRank(tot),rk0=rvRank(tot-pts),up=rk.i>rk0.i,B=rvBadges(wa,wb),H=rvHigh(wa,wb);
  let h=`<section class="rvSec rvHero"><div class="rvStat"><div><b>${cur.days}/${cur.nd}</b><small>Einheiten</small></div><div><b>${cur.sets}</b><small>Sätze</small></div><div><b>${fmt(Math.round(cur.reps))}</b><small>Wdh</small></div><div><b>${fmt(Math.round(cur.ton/100)/10)} t</b><small>bewegt${dT!=null?` <em>${dT>=0?"+":""}${dT} %</em>`:""}</small></div></div></section>`;
  h+=`<section class="rvSec rvXp"><h4>+${pts} Punkte</h4><div class="rvRk"><b>${up?"⬆ Aufstieg: ":""}${esc(rk.n)}</b><small>${fmt(tot)} Punkte gesamt${rk.next?` · noch ${fmt(rk.next[0]-tot)} bis „${esc(rk.next[1])}“`:" · höchster Rang"}</small></div><i class="rvBar"><s style="width:${Math.max(3,Math.min(100,rk.pc))}%"></s></i></section>`;
  if(B.length)h+=`<section class="rvSec"><h4>Abzeichen</h4><div class="rvBd">${B.map(b=>`<div class="rvBg${b.leg?" leg":""}"><span>${b.i}</span><b>${esc(b.t)}</b><small>${esc(b.x)}</small></div>`).join("")}</div></section>`;
  const hl=RV_L.filter(l=>H[l]).map(l=>{const o=H[l];return`<li><b>${esc(LN[l])}</b><span>${fmt(o.kg)} kg × ${fmt(o.r)}${o.mv?` <small>· schnellster Satz ${vaF2(o.mv)} m/s bei ${fmt(o.mkg)} kg</small>`:""}</span></li>`}).join("");
  if(hl)h+=`<section class="rvSec"><h4>Highlights</h4><ul>${hl}</ul></section>`;
  const L=[];for(let w=wa;w<=wb;w++)plan(w).days.forEach((D,d)=>{const e=peek(w,d,"_fb");if(e&&e.note&&e.note.trim())L.push(`<li><b>${wk?"":"W"+w+" "}${esc(D.s||DAYN[d])}</b><span>${esc(e.note.trim())}</span></li>`)});
  if(L.length)h+=`<section class="rvSec rvLn"><h4>Deine Learnings</h4><ul>${L.join("")}</ul></section>`;
  /* Übersicht: alle Abzeichen (wie oft verdient) und die Rangleiter */
  const cnt={};for(let w=1;w<=wb;w++){let Bw=[];try{Bw=rvBadges(w,w)}catch(_){}for(const b of Bw)cnt[b.t]=(cnt[b.t]||0)+1}
  h+=`<details class="rvSec rvAll"><summary><h4>Alle Abzeichen &amp; Ränge</h4></summary><div class="rvBd">${RV_BDEF.map(([i,t,x,l])=>`<div class="rvBg${cnt[t]?"":" off"}${l?" leg":""}"><span>${i}</span><b>${esc(t)}${cnt[t]?` ×${cnt[t]}`:""}</b><small>${l?"Legendär · ":""}${esc(x)}</small></div>`).join("")}</div>
    <ul class="rvRl">${RV_RANKS.map(([p,n],i)=>`<li class="${i===rk.i?"on":i<rk.i?"done":""}"><b>${i<rk.i?"✓ ":i===rk.i?"▶ ":""}${esc(n)}</b><span>ab ${fmt(p)} Punkte</span></li>`).join("")}</ul>
    <p class="rvM">Punkte: 1 pro Satz · 10 pro geschafftem Tag · 25 pro Bestwert-Lift · 3 pro gesteigerter Assistenz · 10 pro schneller gewordener Übung (VBT) · 15 pro Abzeichen · 50 pro legendärem Abzeichen</p></details>`;
  return h}
