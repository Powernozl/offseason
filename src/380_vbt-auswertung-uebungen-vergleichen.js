/* ---------- VBT-Auswertung: Übungen vergleichen, Entwicklung über alle Wochen ---------- */
function vaAll(){const out=[],today=new Date(),cw=S.ui.w||1;
  for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((dd,di)=>dd.items.forEach(it=>{const g=vgroup(it.k.replace(/Alt$/,""));if(!g)return;const e=peek(w,di,it.k);if(!e)return;(e.s||[]).forEach((st,si)=>{if(!st)return;const mv=num(st.mv),kg=num(st.w);if(!isFinite(mv)||!isFinite(kg))return;
      const dt=st.dt||fISO(addDays(today,-(cw-w)*7));const rec=(VBT.list||[]).find(r=>r.inPlan===w+"|"+di+"|"+it.k+"|"+si);
      out.push({g,kg,mv,rpe:num(st.rpe),rp:isFinite(num(st.rp))?num(st.rp):it.reps,dt,src:"Plan W"+w,reps:rec&&rec.reps})})}))}
  for(const e of VBT.list||[]){if(e.inPlan)continue;const mv=num(e.mv),kg=num(e.kg);if(!isFinite(mv)||!isFinite(kg))continue;out.push({g:e.g,kg,mv,rpe:num(e.rpe),rp:isFinite(num(e.rp))?num(e.rp):1,dt:e.dt||"",src:e.src==="vid"?"Video":"Qwik",reps:e.reps,id:e.id})}
  return out.filter(p=>p.dt).sort((a,b)=>a.dt<b.dt?-1:1)}
const VA_COL=["var(--sq)","var(--bp)","var(--dl)","var(--gold)","var(--acc)","var(--mut)"];
function vaLin(P){const n=P.length;if(n<3)return null;const mx=P.reduce((a,p)=>a+p.kg,0)/n,my=P.reduce((a,p)=>a+p.mv,0)/n;let sxy=0,sxx=0;for(const p of P){sxy+=(p.kg-mx)*(p.mv-my);sxx+=(p.kg-mx)**2}if(sxx<1)return null;const b=sxy/sxx;return{b,a:my-b*mx,mx}}
function vaEvalHTML(){const u=S.ui;const all=vaAll(),have=[...new Set(all.map(p=>p.g))];if(!have.length)return"";
  let sel=(u.vaG||[]).filter(g=>have.includes(g));if(!sel.length)sel=[have.includes("sq")?"sq":have[0]];
  const rng=u.vaR||"12",rpf=u.vaRp||"all";
  return`<div class="card"><h3>Auswertung</h3><p class="meta">Übungen antippen zum Vergleichen. Geschwindigkeit = mittlere Geschwindigkeit der letzten Wdh.</p>
   <div class="vaChips">${have.map(g=>`<button class="vaChip${sel.includes(g)?" on":""}" data-vag="${g}" style="--cc:${VA_COL[sel.indexOf(g)]||"var(--mut)"}">${esc(VNAME[g])}</button>`).join("")}</div>
   <div class="vaF"><label>Zeitraum<select id="vaR">${[["6","6 Wochen"],["12","12 Wochen"],["all","alles"]].map(([v,l])=>`<option value="${v}"${rng===v?" selected":""}>${l}</option>`).join("")}</select></label>
   <label>Wdh pro Satz<select id="vaRp">${[["all","alle"],["1","Singles"],["23","2–3"],["4","4+"]].map(([v,l])=>`<option value="${v}"${rpf===v?" selected":""}>${l}</option>`).join("")}</select></label></div>
   <div id="vaEv"></div></div>`}
function vaEvalFill(){const box=$("vaEv");if(!box)return;const u=S.ui,all=vaAll(),have=[...new Set(all.map(p=>p.g))];let sel=(u.vaG||[]).filter(g=>have.includes(g));if(!sel.length)sel=[have.includes("sq")?"sq":have[0]];
  const rng=u.vaR||"12",rpf=u.vaRp||"all",from=rng==="all"?"":fISO(addDays(new Date(),-7*+rng));
  const okR=r=>rpf==="all"||(rpf==="1"?r===1:rpf==="23"?r>=2&&r<=3:r>=4);
  const P=all.filter(p=>sel.includes(p.g)&&p.dt>=from&&okR(p.rp));if(!P.length){box.innerHTML=`<p class="meta">Keine Sätze für diese Auswahl.</p>`;return}
  const cut=fISO(addDays(new Date(),-28));let h="";
  /* Kennzahl je Übung: Geschwindigkeit bei gleichem Gewicht jetzt vs. vorher */
  h+=`<div class="vaCmp">${sel.map((g,ci)=>{const Q=P.filter(p=>p.g===g),A=Q.filter(p=>p.dt<cut),B=Q.filter(p=>p.dt>=cut),L=vaLin(Q);if(!Q.length)return"";
    let txt="noch zu wenig Daten für einen Vergleich";if(L&&A.length>=2&&B.length>=2){const ra=A.reduce((s,p)=>s+(p.mv-(L.a+L.b*p.kg)),0)/A.length,rb=B.reduce((s,p)=>s+(p.mv-(L.a+L.b*p.kg)),0)/B.length,d=rb-ra,ref=Math.round(L.mx/2.5)*2.5;
      txt=`Bei ${fmt(ref)} kg letzte 4 Wochen <b>${vaF2(L.a+L.b*ref+rb)} m/s</b>, davor ${vaF2(L.a+L.b*ref+ra)} m/s · <b class="${d>=.01?"vaUp":d<=-.01?"vaDn":""}">${d>=0?"+":"−"}${vaF2(Math.abs(d))}</b>`}
    return`<div style="--cc:${VA_COL[ci]}"><b>${esc(VNAME[g])}</b> <span class="meta">${Q.length} Sätze</span><br><span>${txt}</span></div>`}).join("")}</div>`;
  h+=`<p class="meta" style="margin:10px 0 2px"><b>Entwicklung</b> – Wochenschnitt, auf gleiches Gewicht umgerechnet</p><div class="vaFig" id="vaTr"><svg></svg></div>`;
  h+=`<p class="meta" style="margin:10px 0 2px"><b>Gewicht ↔ Geschwindigkeit</b> – hell = älter, kräftig = letzte 4 Wochen</p><div class="vaFig" id="vaLv"><svg></svg></div>`;
  const rows=P.slice().reverse().slice(0,80);
  h+=`<details class="vaList"><summary class="meta">Alle Sätze (${P.length})</summary><table class="vt"><thead><tr><td>Datum</td><td>Übung</td><td>kg × Wdh</td><td>m/s</td><td>RPE</td></tr></thead><tbody>${rows.map(p=>`<tr><td>${esc(p.dt.slice(5).split("-").reverse().join("."))}</td><td>${esc(VNAME[p.g].replace(/ \(.*\)/,""))}</td><td>${fmt(p.kg)} × ${p.rp}</td><td><b>${vaF2(p.mv)}</b>${p.reps&&p.reps.length>1?`<small class="vaReps">${p.reps.map(r=>vaF2(r.mv)).join(" · ")}</small>`:""}</td><td>${isFinite(p.rpe)?fmt(p.rpe):"–"}</td></tr>`).join("")}</tbody></table></details>`;
  box.innerHTML=h;
  /* Trend */
  const tr=$("vaTr").querySelector("svg"),W=tr.clientWidth||320,H=180,pd={l:36,r:10,t:10,b:24};tr.setAttribute("viewBox",`0 0 ${W} ${H}`);tr.style.height=H+"px";
  const series=sel.map((g,ci)=>{const Q=P.filter(p=>p.g===g),L=vaLin(Q);if(!Q.length)return null;const ref=L?L.mx:0,M={};for(const p of Q){const k=fISO(wkMon(pDate(p.dt)));(M[k]=M[k]||[]).push(L?p.mv+L.b*(ref-p.kg):p.mv)}
    return{ci,pts:Object.entries(M).sort().map(([k,v])=>({d:pDate(k),v:v.reduce((a,b)=>a+b,0)/v.length,n:v.length}))}}).filter(Boolean);
  const ds=series.flatMap(s=>s.pts.map(p=>+p.d)),vs=series.flatMap(s=>s.pts.map(p=>p.v));const d0=Math.min(...ds),d1=Math.max(...ds,d0+864e5*7),v0=Math.min(...vs)-.03,v1=Math.max(...vs)+.03;
  const X=d=>pd.l+(d-d0)/(d1-d0)*(W-pd.l-pd.r),Y=v=>pd.t+(v1-v)/(v1-v0)*(H-pd.t-pd.b);let o="";
  for(let i=0;i<=4;i++){const v=v0+(v1-v0)*i/4;o+=`<line x1="${pd.l}" x2="${W-pd.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pd.l-4}" y="${Y(v)+4}" font-size="10" text-anchor="end" fill="var(--mut)">${vaF2(v)}</text>`}
  o+=`<text x="${pd.l}" y="${H-6}" font-size="10" fill="var(--mut)">KW ${kwOf(new Date(d0))}</text><text x="${W-pd.r}" y="${H-6}" font-size="10" text-anchor="end" fill="var(--mut)">KW ${kwOf(new Date(d1))}</text>`;
  for(const s of series){const c=VA_COL[s.ci];o+=`<path d="${s.pts.map((p,i)=>(i?"L":"M")+X(+p.d).toFixed(1)+" "+Y(p.v).toFixed(1)).join("")}" fill="none" stroke="${c}" stroke-width="2.2"/>`+s.pts.map(p=>`<circle cx="${X(+p.d)}" cy="${Y(p.v)}" r="${Math.min(6,2.5+p.n*.6)}" fill="${c}"><title>KW ${kwOf(p.d)}: ${vaF2(p.v)} m/s (${p.n} Sätze)</title></circle>`).join("")}
  tr.innerHTML=o;
  /* Gewicht-Geschwindigkeit */
  const lv=$("vaLv").querySelector("svg"),W2=lv.clientWidth||320;lv.setAttribute("viewBox",`0 0 ${W2} ${H}`);lv.style.height=H+"px";
  const ks=P.map(p=>p.kg),ms=P.map(p=>p.mv),k0=Math.min(...ks)-5,k1=Math.max(...ks)+5,m0=Math.max(0,Math.min(...ms)-.05),m1=Math.max(...ms)+.05;
  const X2=k=>pd.l+(k-k0)/(k1-k0)*(W2-pd.l-pd.r),Y2=m=>pd.t+(m1-m)/(m1-m0)*(H-pd.t-pd.b);o="";
  for(let i=0;i<=4;i++){const m=m0+(m1-m0)*i/4;o+=`<line x1="${pd.l}" x2="${W2-pd.r}" y1="${Y2(m)}" y2="${Y2(m)}" stroke="var(--line)"/><text x="${pd.l-4}" y="${Y2(m)+4}" font-size="10" text-anchor="end" fill="var(--mut)">${vaF2(m)}</text>`}
  o+=`<text x="${pd.l}" y="${H-6}" font-size="10" fill="var(--mut)">${fmt(Math.round(k0))} kg</text><text x="${W2-pd.r}" y="${H-6}" font-size="10" text-anchor="end" fill="var(--mut)">${fmt(Math.round(k1))} kg</text>`;
  sel.forEach((g,ci)=>{const c=VA_COL[ci],Q=P.filter(p=>p.g===g);for(const[part,op]of[[Q.filter(p=>p.dt<cut),.3],[Q.filter(p=>p.dt>=cut),.95]]){o+=part.map(p=>`<circle cx="${X2(p.kg)}" cy="${Y2(p.mv)}" r="3.5" fill="${c}" opacity="${op}"><title>${p.dt}: ${fmt(p.kg)} kg × ${p.rp} · ${vaF2(p.mv)} m/s</title></circle>`).join("");const L=vaLin(part);if(L){const a=Math.min(...part.map(p=>p.kg)),b=Math.max(...part.map(p=>p.kg));o+=`<line x1="${X2(a)}" y1="${Y2(L.a+L.b*a)}" x2="${X2(b)}" y2="${Y2(L.a+L.b*b)}" stroke="${c}" stroke-width="2" opacity="${op}"${op<.5?' stroke-dasharray="4 3"':""}/>`}}});
  lv.innerHTML=o}
document.addEventListener("click",e=>{const c=e.target.closest("[data-vag]");if(!c)return;const g=c.dataset.vag;let a=(S.ui.vaG||[]).slice();const have=[...new Set(vaAll().map(p=>p.g))];a=a.filter(x=>have.includes(x));if(!a.length)a=[have.includes("sq")?"sq":have[0]];
  a=a.includes(g)?a.filter(x=>x!==g):[...a,g].slice(-6);if(!a.length)a=[g];S.ui.vaG=a;queue("state");renderVBT()});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="vaR"||t.id==="vaRp"){S.ui[t.id]=t.value;queue("state");vaEvalFill()}});

