/* ---------- Wochen- & Blockrückblick (nur Steigerungen) ---------- */
const RV_L=["sq","bp","dl"];
function rvDayDone(w,d){const D=plan(w).days[d];if(!D)return false;const st=dayStats(w,d,D);return st.tot>0&&st.done>=st.tot*.6}
const rvWeekDone=w=>rvDayDone(w,4);
const rvBlockOf=w=>Math.ceil(w/5);
function rvSnapGoals(key){S.goalSnap=S.goalSnap||{};if(S.goalSnap[key])return;const V=goalVals();S.goalSnap[key]=Object.fromEntries(V.map(v=>[String(v.g.id),Math.round(v.pc*10)/10]));queue("state")}
function rvBanner(w){if(!rvWeekDone(w))return"";rvSnapGoals("w"+w);const blk=w%5===0;
  return`<div class="rvBn"><button class="btn rvB" data-rv="w|${w}">📜 Wochenrückblick einsehen</button>${blk?`<button class="btn rvB rvBk" data-rv="b|${rvBlockOf(w)}">★ Blockrückblick ${rvBlockOf(w)}</button>`:""}</div>`}
/* Daten sammeln */
function rvSets(wa,wb){const out=[];for(let w=wa;w<=wb;w++){const P=plan(w);P.days.forEach((D,d)=>D.items.forEach(it=>{if(it.t==="prep")return;const e=peek(w,d,it.k);if(!e||!e.s)return;e.s.slice(0,it.sets).forEach((q,s)=>{if(q&&(q.w||q.rp||q.ok)&&!strk(it,q))out.push({w,d,it,q,s})})}))}return out}
function rvE1(wa,wb){const m={};for(const x of rvSets(wa,wb)){const it=x.it;if(!(it.t==="top"||it.t==="bo")||!RV_L.includes(it.lift))continue;const v=setE1(x.q,it.reps,it.rir,it.k);if(isFinite(v)&&!(v<=(m[it.lift]??-1)))m[it.lift]=v}return m}
const rvSc=(q,so)=>{const kg=num(q&&q.w),r=num(q&&q.rp);return so?r:isFinite(kg)?kg*(1+(isFinite(r)?r:0)/30):r};
function rvAcc(wa,wb){const cur={},prev={};const all=rvSets(1,wb);for(const x of all){const it=x.it;if(it.t!=="acc"||!it.ex)continue;const so=secOnly(it),v=rvSc(x.q,so);if(!isFinite(v))continue;const T=x.w>=wa?cur:prev;const o=T[it.ex];if(!o||v>o.v)T[it.ex]={v,q:x.q,so,n:exName(it.ex)}}
  const r=[];for(const id in cur){const c=cur[id],p=prev[id];if(!p)continue;if(c.v>p.v+1e-6)r.push({n:c.n,c,p,pc:(c.v/p.v-1)*100})}return r.sort((a,b)=>b.pc-a.pc)}
function rvVbt(wa,wb){const G={};for(const x of rvSets(1,wb)){const it=x.it;const g=vgroup(String(it.k).replace(/Alt$/,""));if(!g)continue;const mv=num(x.q.mv),kg=num(x.q.w);if(!isFinite(mv)||!isFinite(kg))continue;(G[g]=G[g]||[]).push({kg,mv,cur:x.w>=wa})}
  const r=[];for(const g in G){const P=G[g],A=P.filter(p=>!p.cur),B=P.filter(p=>p.cur),L=vaLin(P);if(!L||A.length<2||B.length<1)continue;const res=Q=>Q.reduce((s,p)=>s+(p.mv-(L.a+L.b*p.kg)),0)/Q.length;const d=res(B)-res(A);if(d>=.02){const ref=Math.round(L.mx/2.5)*2.5;r.push({g,d,ref,now:L.a+L.b*ref+res(B)})}}return r.sort((a,b)=>b.d-a.d)}
function rvCount(wa,wb){const c={sq:0,bp:0,dl:0};for(const x of rvSets(wa,wb)){const l=x.it.lift;if(c[l]==null)continue;if(x.it.t==="att"?x.q.ok==="1":(x.q.w||x.q.rp))c[l]++}return c}
function rvGoals(key,prevKey,wa,wb){const V=goalVals(),P=(S.goalSnap||{})[prevKey]||null;
  return V.sort((a,b)=>gOrd(a.g)-gOrd(b.g)).map(v=>{const id=String(v.g.id),p=P&&isFinite(P[id])?P[id]:NaN;const hit=v.g.hit&&rvInRange(v.g.hit,wa,wb);return{v,d:isFinite(p)?v.pc-p:NaN,hit}})}
function rvInRange(dt,wa,wb){/* Treffer-Datum grob der Woche zuordnen: seit Beginn des Zeitraums */const days=(wb-wa+1)*7;return pDate(dt)>=addDays(new Date(),-days-2)}
/* Karte */
const RV_SLOG_W=["Plan übererfüllt!","Die Woche gehört der Arbeiterklasse","Fünf Einheiten, ein Wille","Stahl wird in der Woche geschmiedet","Genossen, die Scheiben warten","Solidarität mit der Hantel"];
const RV_SLOG_B=["Fünfjahresplan? Fünfwochenplan!","Der Block ist erfüllt – Ehre den Liftern","Vorwärts zum nächsten Block!","Planziel erreicht, Norm im Blick","Kraft dem Volke"];
function rvHTML(kind,n){const wk=kind==="w",wa=wk?n:(n-1)*5+1,wb=wk?n:n*5;const prevKey=wk?"w"+(n-1):"w"+(wa-1),key=wk?"w"+n:"w"+wb;rvSnapGoals(key);
  const e1N=rvE1(wa,wb),e1P=rvE1(1,wa-1),acc=rvAcc(wa,wb),vb=rvVbt(wa,wb),cnt=rvCount(wa,wb),gl=rvGoals(key,prevKey,wa,wb);
  const sl=wk?RV_SLOG_W[n%RV_SLOG_W.length]:RV_SLOG_B[n%RV_SLOG_B.length];
  let h=`<div class="rvP ${wk?"rvW":"rvK"}"><img src="img/${wk?"poster_week":"poster_block"}.jpg" alt="" decoding="async"><i class="rvCy" aria-hidden="true">${wk?"НЕДЕЛЯ":"ПЯТИЛЕТКА"}</i><div class="rvT"><small>${wk?"Wochenrückblick":"Blockrückblick"}</small><b>${wk?"Woche "+n:"Block "+n}</b></div><b class="rvS">${esc(sl)}</b></div>`;
  h+=rvReward(kind,n,wa,wb);
  const sec=(t,b)=>b?`<section class="rvSec"><h4>${t}</h4>${b}</section>`:"";
  const e1=RV_L.filter(l=>isFinite(e1N[l])&&isFinite(e1P[l])&&e1N[l]>e1P[l]+.01).map(l=>`<li><b>${esc(LN[l])}</b><span>${fmt(r05(e1N[l]))} kg <em>+${fmt(r05(e1N[l]-e1P[l]))} kg</em></span></li>`).join("");
  h+=sec("e1RM-Steigerung",e1?`<ul>${e1}</ul>`:"");
  const vbl=(wk?vb.slice(0,2):vb).map(r=>`<li><b>${esc(VNAME[r.g])}</b><span>bei ${fmt(r.ref)} kg ${vaF2(r.now)} m/s <em>+${vaF2(r.d)}</em></span></li>`).join("");
  h+=sec("Schneller geworden (VBT)",vbl?`<ul>${vbl}</ul><p class="rvM">gleiches Gewicht, schnellere Hantel = mehr Kraft</p>`:"");
  const f=(q,so)=>so?esc(q.rp)+" s":(q.w?fmt(num(q.w))+" × ":"")+esc(q.rp||"?");
  const al=(wk?acc.slice(0,4):acc).map(r=>`<li><b>${esc(r.n)}</b><span>${f(r.c.q,r.c.so)} <small>vorher ${f(r.p.q,r.p.so)}</small> <em>+${Math.max(1,Math.round(r.pc))} %</em></span></li>`).join("");
  h+=sec("Assistenz-Steigerungen",al?`<ul>${al}</ul>${wk&&acc.length>4?`<p class="rvM">+ ${acc.length-4} weitere</p>`:""}`:"");
  const gls=(wk?gl.filter(x=>x.d>0.05||x.hit):gl).map(x=>{const v=x.v,c=goalCol(v.g);return`<li class="rvG"><div><b>${esc(v.g.n||lnOf(v.g.lift))}</b><span>${x.hit?"<em>✓ erreicht!</em>":`${Math.round(v.pc)} %${x.d>0.05?` <em>+${fmt(Math.round(x.d*10)/10)} %</em>`:""}`}</span></div><i style="--c:${c}"><s style="width:${Math.min(100,v.pc)}%"></s>${x.d>0.05?`<u style="left:${Math.max(0,Math.min(100,v.pc)-x.d)}%;width:${x.d}%"></u>`:""}</i></li>`}).join("");
  h+=sec("Ziele",gls?`<ul class="rvGl">${gls}</ul>`:"");
  h+=sec("Sätze Wettkampf-Lifts",`<div class="rvCnt">${RV_L.map(l=>`<div><b>${cnt[l]}</b><small>${esc(LN[l])}</small></div>`).join("")}</div>`);
  if(!e1&&!vbl&&!al&&!gls)h+=`<p class="rvM" style="padding:0 14px">Diesmal keine neuen Bestwerte – Sätze zählen trotzdem. Weiter nach Plan.</p>`;
  return h}
function rvOpen(kind,n){let m=$("rvM");if(!m){m=document.createElement("div");m.id="rvM";m.className="vaM";m.innerHTML=`<div class="vaIn rvIn"><div class="vaHd"><b></b><button class="nb" id="rvX" aria-label="Schließen">✕</button></div><div id="rvBody"></div></div>`;document.body.appendChild(m)}
  m.querySelector(".vaHd b").textContent=kind==="w"?"Wochenrückblick":"Blockrückblick";$("rvBody").innerHTML=rvHTML(kind,n);m.hidden=false;m.scrollTop=0;document.documentElement.style.overflow="hidden"}
document.addEventListener("click",e=>{const b=e.target.closest("[data-rv]");if(b){const[k,n]=b.dataset.rv.split("|");rvOpen(k,+n);return}
  if(e.target.id==="rvX"||e.target.id==="rvM"){$("rvM").hidden=true;document.documentElement.style.overflow=""}});

