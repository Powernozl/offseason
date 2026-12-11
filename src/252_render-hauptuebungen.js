/* ---------- Render: Hauptübungen (Varianten wählen, Sätze/Wdh/RPE, Reihenfolge, Bibliothek mit Empfehlungen) ---------- */
const MLCATN={sq:"Squat (pressen)",bp:"Bench (pressen)",dl:"Deadlift (pressen)"};/* nur im Übungen-Tab, im Plan bleiben die normalen Namen */
function mlRPE(it){return it.t==="acc"?it.rpeR:fmt(10-it.rir)}
function mlOrigName(it){return it.orig||it.n0||it.n}
function mlSelHTML(it,d){if(it.t!=="var"||it.mlx||it.mlrow)return"";const k0=it.mlb||it.slot0||it.k,sw=it.k!==(it.slot0||it.k),L=Object.keys(MLV).filter(k=>MLV[k].lift===it.lift&&k!==(MLALIAS[k0]||k0));
 return`<label class="mlSel"><small>Variante (ab Woche ${S.ui.w})</small><select data-mlvsel="${d}|${esc(k0)}"><option value="">Plan: ${esc(sw?it.orig||"Original":mlOrigName(it))}</option>${L.map(k=>`<option value="${k}"${sw&&it.mlv===k?" selected":""}>${esc(mlName(k))}</option>`).join("")}</select></label>`}
let MLLOG=null;
function mlLogs(){if(MLLOG&&MLLOG.t===S.ui.w+"|"+curPlan())return MLLOG.m;const m={};for(let x=1;x<=15;x++){let P;try{P=plan(x)}catch(_){continue}P.days.forEach((dd,di)=>dd.items.forEach(it=>{if(it.t!=="var"||!it.mlv)return;const v=exE1(x,di,it.k,it.reps,it.rir);if(isFinite(v))m[it.mlv]={w:x,v,n:(m[it.mlv]?m[it.mlv].n:0)+1}}))}MLLOG={t:S.ui.w+"|"+curPlan(),m};return m}
function mlLog(k){const r=mlLogs()[k];if(!r)return`<p class="meta">Noch nicht geloggt – Startgewicht aus ${Math.round(MLV[k].f*100)} % deines Wettkampf-1RM.</p>`;const c=orm(wkInfo(S.ui.w).b,MLV[k].lift);
 return`<p class="meta">Dein letzter e1RM: <b>${fmt(r.v)} kg</b> (Woche ${r.w})${isFinite(c)&&c>0?` · ${Math.round(r.v/c*100)} % vom Wettkampf-1RM`:""}</p>`}
function mainHTML(d,w){const P=plan(w),D=P.days[d]||{items:[]},its=D.items.filter(it=>it.t!=="acc"),dS=i=>DAYN[i].split(" ")[0],op=S.ui.mlOpen,PL=curPlan();MLLOG=null;
 let h=`<div class="card exMine"><div class="exMH"><b>Hauptübungen · ${esc(DAYN[d])}</b><small>ab Woche ${w}</small></div>`;
 its.forEach((it,i)=>{const key=d+"-"+it.k,k0=it.slot0||it.k,sw=it.t==="var"&&it.k!==k0&&!it.mlx;
  const typ=it.t==="prep"?"Aufwärmen":it.t==="top"?"Top-Single":it.t==="bo"?"Backoffs":it.mlx?"zusätzlich":sw?"getauscht":"Variante";
  h+=`<details class="exRow mlR in"${op===key?" open":""}><summary><span class="exN" style="color:${LIFT[it.lift]?LIFT[it.lift].c:"inherit"}">${i+1}</span><div><b>${TX("n:"+it.nk,it.n,it.n0)}</b><small>${it.t==="prep"?esc(it.d||"")+" · "+typ:`${it.sets} × ${esc(String(it.reps))} @ RPE ${mlRPE(it)} · ${typ}`}</small></div><span class="exBt"><button data-mordop="up|${d}|${esc(k0)}"${i?"":" disabled"} aria-label="nach oben">↑</button><button data-mordop="dn|${d}|${esc(k0)}"${i<its.length-1?"":" disabled"} aria-label="nach unten">↓</button></span></summary><div class="exDet">
   ${mlSelHTML(it,d)}${recBox(it)}${pedBox(it,d)}${it.mlx?`<button class="lnk" data-mlxrm="${it.mlx}">✕ Variante aus dem Plan nehmen (ab Woche ${w})</button>`:""}</div></details>`});
 h+=`<div class="mlAdd"><select data-mlxadd="${d}" aria-label="Variante hinzufügen"><option value="">＋ Variante an ${dS(d)} hinzufügen …</option>${["sq","bp","dl"].map(l=>`<optgroup label="${esc((S.txt||{})["n:mlcat:"+l]||MLCATN[l])}">${Object.keys(MLV).filter(k=>MLV[k].lift===l).map(k=>`<option value="${k}">${esc(mlName(k))}</option>`).join("")}</optgroup>`).join("")}</select></div>
  ${((S.mord||{})[PL]||{})[d]?`<button class="lnk" data-mordreset="${d}">Ursprüngliche Reihenfolge wiederherstellen</button>`:""}
  <p class="meta">Mit ↑↓ verschiebst du auch Aufwärmübungen, z. B. den Leg-Drive-Drill direkt vor das Bankdrücken. Übung antippen → Variante tauschen, Sätze, Wdh und RPE ändern. Gilt ab Woche ${w} bis Planende. Beim Tauschen bleibt das Satzschema des Plans (wie bei Pascal: der Slot bleibt, nur die Variante wechselt); beim Hinzufügen gilt Pascals Vorgabe der Variante. Neue Varianten starten mit Pascals Faustregel (Variante ≈ 90 % vom Wettkampf-1RM, je nach Übung angepasst) – sobald du sie geloggt hast, rechnet die App mit deinem e1RM.</p></div>`;
 const slots=[];P.days.forEach((dd,di)=>dd.items.forEach(it=>{if(it.t==="var"&&!it.mlx)slots.push({d:di,it})}));
 h+=`<h3 class="mlH">Varianten-Bibliothek</h3><p class="meta">Alle Haupt-Varianten aus Pascals Plänen mit seinen Vorgaben (Sätze, Wdh, Intensität, RIR) und Empfehlungen aus deinen Analysen.</p>`;
 for(const l of ["sq","bp","dl"]){const ks=Object.keys(MLV).filter(k=>MLV[k].lift===l),co=(S.ui.mlco||{})[l],r=MLREC[l];
  h+=`<details class="catd exCat" data-mlcat="${l}"${co?" open":""}><summary><div><b>${TX("n:mlcat:"+l,(S.txt||{})["n:mlcat:"+l]||MLCATN[l],MLCATN[l])}</b><small>Wettkampf-Empfehlungen + ${ks.length} Varianten</small></div><em>${ks.length}</em></summary><div class="card exList">
   <details class="exRow"><summary><div><b>💡 ${TX("a:"+r.n,(S.txt||{})["a:"+r.n]||r.n,r.n)}</b><small>Empfehlungen für Top-Single und Backoffs</small></div></summary><div class="exDet">${recHTML({t:"top",lift:l})}</div></details>`;
  for(const k of ks){const V=MLV[k],inP=[];P.days.forEach((dd,di)=>{if(dd.items.some(it=>it.t==="var"&&it.mlv===k))inP.push(dS(di))});
   const sl=slots.filter(o=>o.it.lift===l&&o.it.mlv!==k&&!o.it.mlrow);
   h+=`<details class="exRow${inP.length?" in":""}"><summary><div><b>${TX("n:ml:"+k,mlName(k),V.n)}${(V.src||[]).map(s=>` <span class="src0">${esc(MLSRC[s])}</span>`).join("")}</b><small>${esc(MLSLOTN[V.slot]||"")} · Start ~${Math.round(V.f*100)} % vom Wettkampf-1RM</small></div>${inP.length?`<span class="exTag in">${inP.join(" · ")}</span>`:`<span class="exTag nw">frei</span>`}</summary><div class="exDet">
    ${V.cue||EDIT?`<p class="cue">${TX("c:ml:"+k,(S.txt||{})["c:ml:"+k]||V.cue||"",V.cue||"")}</p>`:""}${recHTML({t:"var",mlv:k,lift:l})}${mlLog(k)}
    <div class="exPlan"><small>Einplanen ab Woche ${w}</small>${sl.map(o=>`<button data-mlvset="${o.d}|${esc(o.it.mlb||o.it.slot0||o.it.k)}|${k}">${dS(o.d)}: statt ${esc(o.it.n)}</button>`).join("")}<div class="exAddD"><span>zusätzlich an</span>${DAYN.map((_,i)=>`<button data-mlxnew="${k}|${i}">${dS(i)}</button>`).join("")}</div></div></div></details>`}
  h+=`</div></details>`}
 return h}
function mlRe(el){if(el&&el.closest&&el.closest("#exBody"))renderEx();else render()}
function mlxAdd(v,d){S.mlx=S.mlx||[];const id=S.mlx.reduce((a,e)=>Math.max(a,e.id),0)+1;S.mlx.push({id,d:+d,v,w:S.ui.w,plan:curPlan()});S.ui.mlOpen=d+"-mx"+id;queue("state");toast("Hinzugefügt",mlName(v)+" ab Woche "+S.ui.w)}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-mordop]");if(!t)return;e.preventDefault();e.stopPropagation();
 const[op,d0,k0]=t.dataset.mordop.split("|"),d=+d0,A=(plan(S.ui.w).days[d]||{items:[]}).items.filter(x=>x.t!=="acc").map(x=>x.slot0||x.k),i=A.indexOf(k0),j=op==="up"?i-1:i+1;if(i<0||j<0||j>=A.length)return;[A[i],A[j]]=[A[j],A[i]];
 const P=curPlan();S.mord=S.mord||{};S.mord[P]=S.mord[P]||{};S.mord[P][d]=A;queue("state");renderEx()},true);
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-mlvset],[data-mlxnew],[data-mlxrm],[data-mordreset]");if(!t)return;
 if(t.dataset.mlvset){const[d,k0,v]=t.dataset.mlvset.split("|");mlvSet(+d,k0,v);S.ui.mlOpen=null;toast("Getauscht",mlName(v)+" ab Woche "+S.ui.w);mlRe(t);return}
 if(t.dataset.mlxnew){const[v,d]=t.dataset.mlxnew.split("|");mlxAdd(v,d);mlRe(t);return}
 if(t.dataset.mlxrm){const id=+t.dataset.mlxrm,w=S.ui.w;S.mlx=(S.mlx||[]).filter(x=>!(x.id===id&&x.w>=w)).map(x=>x.id===id?{...x,to:w-1}:x);queue("state");toast("Entfernt","ab Woche "+w);mlRe(t);return}
 if(t.dataset.mordreset!==undefined){const P=curPlan();if(S.mord&&S.mord[P])delete S.mord[P][t.dataset.mordreset];queue("state");renderEx();return}});
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset)return;
 if(t.dataset.mlvsel){const[d,k0]=t.dataset.mlvsel.split("|");mlvSet(+d,k0,t.value);S.ui.mlOpen=d+"-"+(t.value?k0+"~"+t.value:k0);toast(t.value?"Getauscht":"Zurück zum Plan",(t.value?mlName(t.value):"Original")+" ab Woche "+S.ui.w);mlRe(t);return}
 if(t.dataset.mlxadd!==undefined&&t.value){mlxAdd(t.value,t.dataset.mlxadd);renderEx()}});
document.addEventListener("toggle",e=>{const t=e.target;if(t.dataset&&t.dataset.mlcat){S.ui.mlco=S.ui.mlco||{};S.ui.mlco[t.dataset.mlcat]=t.open}},true);

/* VBT-Gruppen für alle Bibliotheks-Varianten benennen */
for(const k in MLV)if(!VNAME[k])VNAME[k]=MLV[k].n;
