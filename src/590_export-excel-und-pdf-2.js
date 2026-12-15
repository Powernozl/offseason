day.addEventListener("click",e=>{const f=e.target.closest("[data-unfold],[data-fold]");if(!f)return;const k=w0d0()+"|"+(f.dataset.unfold||f.dataset.fold);if(f.dataset.unfold)OPENC.add(k);else{OPENC.delete(k);DAO.add(k)}const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
const w0d0=()=>S.ui.w+"|"+S.ui.d;
day.addEventListener("click",e=>{const u=e.target.closest("[data-unprep]");if(u){const E=ex(S.ui.w,S.ui.d,u.dataset.unprep);E.s[0]={d:false};queue("w"+S.ui.w);const y=window.scrollY;renderPlan();window.scrollTo(0,y);return}});
day.addEventListener("click",e=>{const b=e.target.closest("[data-cp]");if(!b)return;const[k,sx]=b.dataset.cp.split("|"),s=+sx,w=S.ui.w,d=S.ui.d;
  const it=plan(w).days[d].items.find(i=>i.k===k);if(!it||it.t!=="acc")return;
  const pv=prevAcc(w,d,it),ps=pv&&pv.s[s];if(!ps)return;const E=ex(w,d,k);E.s[s]=E.s[s]||{};
  if(ps.w)E.s[s].w=ps.w;if(ps.rpe)E.s[s].rpe=ps.rpe;queue("w"+w);
  const row=b.closest("[data-row]");for(const f of ["w","rpe"]){const i=row.querySelector(`input[data-f="${f}"]`);if(i)i.value=E.s[s][f]||""}liveCalc(row.querySelector("input"))});
day.addEventListener("change",e=>{const t=e.target;if(t.dataset.wu===undefined)return;const E=ex(S.ui.w,S.ui.d,t.dataset.wu);const v=num(t.value);if(isFinite(v)){E.wu=v;E.wp=t.dataset.wp&&t.dataset.wp[0]==="b"?t.dataset.wp:TFP}else{delete E.wu;delete E.wp}queue("w"+S.ui.w);const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
const TSTART=new Set();let TT=null,TEND=0,TTOT=0;
const cabKey=it=>String(it.n||"").replace(/\s+/g," ").trim();
/* Kabelrudern sitzend & Kabel-Curls: feste Höhe → keine Abfrage. Sonst per „nur eine Höhe“ ausblendbar (Wert "-") */
const CAB_FIX=/Kabelrudern.*sitzend|Kabel-?Curls|Curls? am Kabel/i;
const isCab0=it=>{const n=String(it.n||"");return /Facepull|Außenrotation|Kabel|Pallof|Seitheben/i.test(n)&&!/Kurzhantel|\bKH\b/i.test(n)&&!CAB_FIX.test(n)};
const isCab=it=>isCab0(it)&&((S.cableH||{})[cabKey(it)])!=="-";
function cabBox(it){if(!isCab(it))return"";const v=((S.cableH||{})[cabKey(it)])||"";return`<label class="cabh${v?"":" need"}"><span>${v?"Kabelturm-Höhe":"Höhe am Kabelturm eingeben"}</span><input inputmode="decimal" data-cabh="${esc(cabKey(it))}" value="${esc(v)}" placeholder="z. B. 12" aria-label="Höhe am Kabelturm"><button class="lnk cabx" data-cabfix="${esc(cabKey(it))}" title="Gerät hat nur eine Höhe">nur eine Höhe – ausblenden</button></label>`}
/* Rack-Einstellungen (Ablage/J-Hooks und Safeties/Pins) – pro Übung gemerkt, gelten für alle Wochen */
const isRack=it=>{if(it.t==="prep")return false;if(it.t!=="acc")return it.lift==="sq"||it.lift==="bp";const n=String(it.n||"");return /Kniebeuge|Squat|Bankdrücken|Bench/i.test(n)&&!/Kurzhantel|\bKH\b|Maschine|Hack|Beinpresse|Smith|Belt|Sissy|Split|Bulgar|Goblet|Leg/i.test(n)};
const RK_ALIAS={dbenchS:"dbench",veSq:"sqComp",veSq2:"sqComp",veSqS:"sqComp",veBp:"bpComp",veBpO:"bpComp",veBp3:"bpComp"},rackKey=it=>{const k=it.t==="top"||it.t==="bo"?it.lift+"Comp":it.mlv||it.ex||(it.slot0||it.k).replace(/\d+$/,"");return RK_ALIAS[k]||k};
function rackBox(it){if(!isRack(it))return"";const R=((S.rack||{})[rackKey(it)])||{},pin=/Pin|Dead Bench|Dead-Bench/i.test(String(it.n||"")+" "+(it.mlv||""));
  return`<div class="rackh"><span>Rack</span><label>Ablage<input inputmode="decimal" data-rk="${esc(rackKey(it))}|j" value="${esc(R.j||"")}" placeholder="–" aria-label="Höhe der Ablage"></label><label>${pin?"Pins":"Safeties"}<input inputmode="decimal" data-rk="${esc(rackKey(it))}|s" value="${esc(R.s||"")}" placeholder="–" aria-label="Höhe der ${pin?"Pins":"Safeties"}"></label></div>`}
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||!t.dataset.rk)return;const[k,f]=t.dataset.rk.split("|");S.rack=S.rack||{};S.rack[k]=S.rack[k]||{};S.rack[k][f]=t.value.trim();if(!S.rack[k].j&&!S.rack[k].s)delete S.rack[k];queue("state")});
/* Weitere Geräte-Einstellungen pro Übung (z. B. Bank beim Skullcrusher) – gelten für alle Wochen */
const SETUPF=[[/Skull/i,[["b","Bank"]]],[/Schrägbank|Incline/i,[["b","Bank"]]]];
function setupBox(it){const n=String(it.n||"");const F=(SETUPF.find(x=>x[0].test(n))||[])[1];if(!F)return"";const k="su:"+(it.ex||it.k),R=(S.rack||{})[k]||{};
  return`<div class="rackh"><span>Setup</span>${F.map(([f,l])=>`<label>${l}<input inputmode="decimal" data-rk="${esc(k)}|${f}" value="${esc(R[f]||"")}" placeholder="–" aria-label="${l}"></label>`).join("")}</div>`}
/* Ab Wheel & Co.: Ausführung wählen (z. B. auf Knien / Full Body) – letzte Wahl wird übernommen */
function holdMode(w,d,it,e){const P=POOL[it.ex];if(!P||!P.modes)return"";let m=e.mode;if(!m){const pv=prevAcc(w,d,it);m=pv&&pv.mode||P.modes[0]}
  return`<div class="seg abm">${P.modes.map(x=>`<button class="btn${x===m?"":" sec"}" data-abm="${esc(it.k)}|${esc(x)}">${esc(x)}</button>`).join("")}</div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-abm]");if(!b)return;e.preventDefault();const[k,m]=b.dataset.abm.split("|");ex(S.ui.w,S.ui.d,k).mode=m;queue("w"+S.ui.w);const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
function cabUndo(it){return isCab0(it)&&!isCab(it)?`<button class="lnk" data-cabfix="${esc(cabKey(it))}" data-on="1">Höhenangabe am Kabelturm wieder anzeigen</button>`:""}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-cabfix]");if(!b)return;e.preventDefault();S.cableH=S.cableH||{};const k=b.dataset.cabfix;if(b.dataset.on)delete S.cableH[k];else S.cableH[k]="-";queue("state");const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
function restFor(it){if(it.t==="top")return 300;if(it.t!=="acc")return 180;const t=tagOf(it);if(t)return 60;const n=String(it.n||"");return /Seitheb|Bizeps/i.test(n)||(/Curl/i.test(n)&&!/Bein|Leg|Nordic/i.test(n))?60:120}
function timerTick(){const el=$("rest");if(!el)return;const left=Math.round((TEND-Date.now())/1000);
  if(left>0){el.className="rest";el.textContent=`Pause ${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`;return}
  el.className="rest over";el.textContent="Pause vorbei ✓";if(left<-20){clearInterval(TT);TT=null;el.className="rest hide"}}
function startRest(it,key){if(S.set.timer===false||TSTART.has(key))return;TSTART.add(key);TTOT=restFor(it);TEND=Date.now()+TTOT*1000;clearInterval(TT);TT=setInterval(timerTick,1000);timerTick()}
day.addEventListener("change",e=>{const t=e.target;if(!t.dataset.k||t.dataset.f==="n")return;const w=S.ui.w,d=S.ui.d,k=t.dataset.k,s=+t.dataset.s;const it=plan(w).days[d].items.find(i=>i.k===k);if(!it)return;const q=ex(w,d,k).s[s]||{};
  prCheck(it,w,d,s,t.dataset.f);clearTimeout(window._gc);window._gc=setTimeout(()=>goalCheck(),900);const done=!strk(it,q)&&(it.t==="acc"?!!q.rp:!!(q.w&&(q.rpe||q.mv)));const dS=dayStats(w,d,plan(w).days[d]);if(dS.tot>0&&dS.done>=dS.tot)evDayCheck(w,d);if(done&&it.t!=="att"&&dS.done<dS.tot)startRest(it,w+"|"+d+"|"+k+"|"+s)});
document.addEventListener("click",e=>{if(e.target.id==="rest"){clearInterval(TT);TT=null;e.target.className="rest hide"}});
day.addEventListener("input",e=>{const t=e.target;const w=S.ui.w,d=S.ui.d;
  if(t.dataset.note!==undefined){ex(w,d,t.dataset.note).note=t.value;queue("w"+w);return}
  if(t.dataset.k){const E=ex(w,d,t.dataset.k);const s=+t.dataset.s;E.s[s]=E.s[s]||{};E.s[s][t.dataset.f]=t.value;if(t.dataset.f!=="n"&&t.value&&!E.s[s].dt)E.s[s].dt=fISO(new Date());queue("w"+w);if(t.dataset.f!=="n")liveCalc(t)}});
day.addEventListener("toggle",e=>{const t=e.target;if(t.classList&&t.classList.contains("warm"))WARM.set(t.dataset.wk,t.open)},true);
day.addEventListener("change",e=>{const t=e.target;if(t.dataset.prep){const E=ex(S.ui.w,S.ui.d,t.dataset.prep);E.s[0]={d:t.checked};queue("w"+S.ui.w);const y=window.scrollY;renderPlan();window.scrollTo(0,y)}
  if(t.dataset.k&&t.dataset.f!=="n"&&/Top$/.test(t.dataset.k)){const a=document.activeElement,id=a&&a.dataset?[a.dataset.k,a.dataset.s,a.dataset.f]:null;renderPlan();if(id&&id[0]){const n=day.querySelector(`input[data-k="${id[0]}"][data-s="${id[1]}"][data-f="${id[2]}"]`);if(n)n.focus()}}});

document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset.painsc){S.painScope=S.painScope||{};S.painScope[t.dataset.painsc]=t.value;VMC={};queue("state");renderPlan();return}
  if(t.dataset.pain){setPain(t.dataset.pain,S.ui.w,S.ui.d||0,+t.value);VMC={};queue("state");renderPlan();return}
  if(t.dataset.fb){const[b,qi]=t.dataset.fb.split("|");S.fb[b]=S.fb[b]||{q:[]};S.fb[b].q[+qi]=t.value;queue("state");renderCheck()}
  if(t.dataset.orm){const[b,l]=t.dataset.orm.split("|");S.set.orm[b]=S.set.orm[b]||{};const v=num(t.value);if(isFinite(v))S.set.orm[b][l]=v;else delete S.set.orm[b][l];queue("state")}
  if(t.dataset.vol){const[b,l]=t.dataset.vol.split("|");S.set.vol[b]=S.set.vol[b]||{};S.set.vol[b][l]=+t.value;queue("state")}
  if(t.dataset.tmr){S.set.timer=t.value==="1";queue("state")}
  if(t.dataset.bar){const v=num(t.value);if(isFinite(v)){S.set.bar=v;queue("state")}}
  if(t.dataset.bw){const v=num(t.value);if(isFinite(v)){S.set.bw=v;queue("state")}}});
document.addEventListener("click",async e=>{
  if(e.target.id==="expF"){try{const o=await fullBackup();await dlSave("Offseason-Backup-"+today()+".json",new Blob([JSON.stringify(o)],{type:"application/json"}));S.lastBak=today();queue("state");const m=$("ioMsg");if(m)m.textContent="Backup-Datei erstellt ("+Object.keys(o.C||{}).length+" Pläne)."}catch(x){const m=$("ioMsg");if(m)m.textContent="Backup fehlgeschlagen: "+(x&&x.message||x)}return}
  if(e.target.id==="exp"){const code=JSON.stringify(await fullBackup());S.lastBak=today();queue("state");$("io").value=code;try{await navigator.clipboard.writeText(code);$("ioMsg").textContent="Kopiert."}catch(_){$("io").select();$("ioMsg").textContent="Code markiert – bitte manuell kopieren."}}
  if(e.target.id==="imp"){try{const o=JSON.parse($("io").value);if(!o.S||!o.W)throw 0;svMap(o);S={...DEF,...o.S};if(o.VBT){VBT={list:[],...o.VBT};queue("vbt")}if(o.BODY){BODY={log:[],meas:[],goal:{},...o.BODY};queue("body")}for(let w=1;w<=15;w++){W[w]=o.W[w]||{};queue("w"+w)}if(o.C)await restoreCycles(o.C);queue("state");$("ioMsg").textContent="Backup geladen.";render()}catch(_){$("ioMsg").textContent="Code nicht lesbar."}}});


/* Aufwärmübung auslassen (zählt nicht als gemacht, verschwindet aber aus der Liste) */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-prepx]");if(!b)return;e.preventDefault();const E=ex(S.ui.w,S.ui.d,b.dataset.prepx);E.s[0]={d:false,x:true};queue("w"+S.ui.w);const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
