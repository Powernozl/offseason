/* ---------- Verlauf / PRs ---------- */
function prevSets(w,d,k){for(let x=w-1;x>=1;x--){const e=peek(x,d,k);if(e&&e.s&&e.s.some(s=>s&&(s.w||s.rp)))return{w:x,s:e.s}}return null}
function bestE1Before(it,w,d,s){/* bestes e1RM dieser Gruppe außer dem aktuellen Satz */
  const gk=j=>j.t==="var"||j.f?j.k:j.lift;const g=gk(it);let m=NaN;
  for(let x=1;x<=15;x++){const P=plan(x);P.days.forEach((dd,di)=>dd.items.forEach(j=>{const gj=gk(j);if(!(j.t==="top"||j.t==="bo"||j.t==="var")||gj!==g)return;const e=peek(x,di,j.k);if(!e)return;(e.s||[]).forEach((st,si)=>{if(x===w&&di===d&&j.k===it.k&&si===s)return;const v=setE1(st,j.reps,j.rir,j.k);if(isFinite(v)&&!(v<=m))m=v})}))}
  return m}
const f2=x=>x.toFixed(2).replace(".",",");
function expMv(it,rpeT){const F=vbtFor(it);if(!F)return NaN;const m=F.m;const v=(rpeT-m.a)/m.b;return v>.05&&v<2?v:NaN}
function invPctN(p){let lo=1,hi=14;for(let k=0;k<30;k++){const m=(lo+hi)/2;if(pct(m)>p)lo=m;else hi=m}return(lo+hi)/2}
function lastTopE1(w,lift){for(let x=w-1;x>=1;x--){const v=topE1(x,lift);if(isFinite(v))return v}return NaN}
function itemBase(w,d,it){const P=plan(w);if(it.t==="top"){const l=lastTopE1(w,it.lift);return isFinite(l)?l:orm(P.b,it.lift)}
  if(it.t==="bo"){const T=P.days[d].items.find(x=>x.t==="top"&&x.lift===it.lift);const t=T?exE1(w,d,T.k,1,T.rir):NaN;return(isFinite(t)?t:orm(P.b,it.lift))*(it.f||1)}
  const lv=lastVarE1(w,d,it);return isFinite(lv)?lv:orm(P.b,it.lift)*it.f}
/* Pausen-Varianten: gehaltene Pause eintragen, mit Ziel vergleichen, Verlauf */
const pzTarget=it=>{if(!(it.t==="bo"||it.t==="var"))return NaN;if(it.mlv&&typeof MLV!=="undefined"&&MLV[it.mlv]&&MLV[it.mlv].pz)return MLV[it.mlv].pz;const n=String(it.n0||it.n||"");if(!/Paus/i.test(n))return NaN;const m=n.match(/\((\d(?:[.,]\d)?)\s*s\)/)||n.match(/(\d(?:[.,]\d)?)\s*s\b/);return m?num(m[1]):NaN};
/* gehaltene Pause: pro Satz (q.pz); ältere Einträge: ein Wert pro Übung (e.pz) */
/* Pausen pro Wiederholung (q.pz0, q.pz1 …); ältere Einträge: q.pz pro Satz bzw. e.pz pro Übung */
function pzReps(q){if(!q)return[];const R=[];for(let i=0;i<12;i++){const v=num(q["pz"+i]);if(isFinite(v))R.push(v)}if(!R.length&&isFinite(num(q.pz)))R.push(num(q.pz));return R}
function pzAvg(e,n){const S=(e&&e.s||[]).slice(0,n).map(pzReps),L=S.flat();if(L.length){const v=L.reduce((a,b)=>a+b,0)/L.length,sd=Math.sqrt(L.reduce((a,b)=>a+(b-v)**2,0)/L.length);return{v,L,S,sd,sets:S.filter(x=>x.length).length}}return isFinite(num(e&&e.pz))?{v:num(e.pz),L:[],S:[],sd:0,sets:0}:null}
function pzHist(w,d,it){const out=[];for(let x=1;x<=w;x++)plan(x).days.forEach((dd,y)=>{if(x*10+y>w*10+d)return;dd.items.forEach(j=>{if(j.k!==it.k)return;const e=peek(x,y,j.k),A=pzAvg(e,j.sets);if(!A)return;let b=NaN;(e.s||[]).slice(0,j.sets).forEach(q=>{const v=setE1(q||{},j.reps,j.rir,j.k);if(isFinite(v)&&!(v<=b))b=v});out.push({w:x,d:y,pz:Math.round(A.v*10)/10,e1:b,t:pzTarget(j)})})});return out}
function pzBox(w,d,it,e,end){const T=pzTarget(it);if(!isFinite(T))return"";const A=pzAvg(e,it.sets),H=pzHist(w,d,it).filter(h=>!(h.w===w&&h.d===d)).slice(-4),last=H[H.length-1];
  /* Hinweis aus der letzten Einheit, wenn die Pause deutlich daneben lag */
  const pre=!A&&last&&Math.abs(last.pz-T)>.5?`<small class="pzN">Letztes Mal Ø ${fmt(last.pz)} s statt ${fmt(T)} s – ${last.pz<T?"diesmal die Pause bewusst voll halten (zählen: „ein-und-zwanzig …“), notfalls etwas leichter":"diesmal nach "+fmt(T)+" s lösen – längere Pause macht die Sätze schwerer als geplant"}.</small>`:"";
  let res="";if(A){const v=A.v,dv=v-T,n=A.sets,done=n>=it.sets||!A.L.length;
    res=`<div class="pzR"><b>Ø ${fmt(Math.round(v*10)/10)} s</b> aus ${A.L.length||1} Wdh · Abweichung ${dv>=0?"+":"−"}${fmt(Math.round(Math.abs(dv)*10)/10)} s${A.L.length>1?` · Streuung ±${fmt(Math.round(A.sd*10)/10)} s`:""}${A.S.filter(x=>x.length).length>1?`<br><small>pro Satz: ${A.S.map((x,i)=>x.length?`S${i+1} Ø ${fmt(Math.round(x.reduce((a,b)=>a+b,0)/x.length*10)/10)} s`:"").filter(Boolean).join(" · ")}</small>`:""} – ${Math.abs(dv)<=.25?`<span class="pzOk">✓ Ziel ${fmt(T)} s getroffen</span>`:dv<0?`<span class="pzLo">${fmt(Math.round(-dv*10)/10)} s zu kurz</span>`:`<span class="pzLo">${fmt(Math.round(dv*10)/10)} s zu lang</span>`}</div>`+
      (done&&Math.abs(dv)>.5?`<small class="pzN">Für nächste Woche: ${dv<0?`Pause voll ${fmt(T)} s halten – kürzere Pause macht den Satz leichter, das e1RM ist nicht direkt vergleichbar`:`nach ${fmt(T)} s lösen – zu lange Pausen kosten Kraft und verfälschen RPE und e1RM`}.</small>`:"")}
  const hist=H.length?`<div class="pzH">${H.map(h=>`<span>W${h.w}: <b>${fmt(h.pz)} s</b>${isFinite(h.e1)?" · e1RM "+fmt(r05(h.e1)):""}</span>`).join("")}</div>`:"";
  return end?(res||hist?`<div class="pzB">${res}${hist}</div>`:""):`<div class="pzB"><small>Pause pro Wiederholung unter „Pause“ eintragen (aufklappen) · Ziel ${fmt(T)} s</small>${pre}</div>`}
/* Eingabe pro Satz (in der Satzzeile) */
const PZOPEN=new Set();
function pzIn(it,s,st,w,d){const T=pzTarget(it);if(!isFinite(T))return"";const n=Math.max(1,Math.min(12,parseInt(st.rp)||parseInt(String(it.reps))||1)),R=pzReps(st),key=w+"|"+d+"|"+it.k+"|"+s,
  av=R.length?R.reduce((a,b)=>a+b,0)/R.length:NaN,dv=av-T;
  return`<details class="pzS" data-pzo="${esc(key)}"${PZOPEN.has(key)?" open":""}><summary>Pause ${R.length?`<b>Ø ${fmt(Math.round(av*10)/10)} s</b> <span class="${Math.abs(dv)<=.25?"pzOk":"pzLo"}">${Math.abs(dv)<=.25?"✓":(dv>0?"+":"−")+fmt(Math.round(Math.abs(dv)*10)/10)+" s"}</span>`:`<small>pro Wdh eintragen · Ziel ${fmt(T)} s</small>`}</summary><div class="pzG">${Array.from({length:n},(_,i)=>`<label><small>Wdh ${i+1}</small><input inputmode="decimal" enterkeyhint="next" data-k="${it.k}" data-s="${s}" data-f="pz${i}" value="${esc(st["pz"+i]??(i===0&&st.pz!=null?st.pz:""))}" placeholder="${fmt(T)}" aria-label="Satz ${s+1}, Wdh ${i+1}: Pause in Sekunden"></label>`).join("")}</div></details>`}
/* Pause-Eingabe: nur Zusammenfassung und Auswertung neu zeichnen – Feld bleibt offen, Fokus und Scrollposition bleiben */
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||!/^pz\d+$/.test(t.dataset.f||""))return;const D=t.closest("details.pzS");if(!D)return;const w=S.ui.w,d=S.ui.d,k=t.dataset.k,s=+t.dataset.s,it=plan(w).days[d].items.find(i=>i.k===k);if(!it)return;
  const e1=ex(w,d,k),st=e1.s[s]||{},tmp=document.createElement("div");tmp.innerHTML=pzIn(it,s,st,w,d);const sm=tmp.querySelector("summary");if(sm)D.querySelector("summary").innerHTML=sm.innerHTML;
  const card=D.closest(".card")||D.parentElement.parentElement,end=card&&card.querySelector(".pzEnd");if(end)end.innerHTML=pzBox(w,d,it,e1,1)},false);
document.addEventListener("toggle",e=>{const t=e.target;if(t.dataset&&t.dataset.pzo){if(t.open)PZOPEN.add(t.dataset.pzo);else PZOPEN.delete(t.dataset.pzo)}},true);
document.addEventListener("change",ev=>{const t=ev.target;if(!t.dataset||t.dataset.pz===undefined)return;const E=ex(S.ui.w,S.ui.d,t.dataset.pz),v=num(t.value);if(isFinite(v)&&v>=0&&v<=10)E.pz=v;else delete E.pz;queue("w"+S.ui.w);const y=window.scrollY;OPENC.add(S.ui.w+"|"+S.ui.d+"|"+t.dataset.pz);renderPlan();window.scrollTo(0,y)});
/* erwartete m/s: Hinweis, warum (noch) keine Werte */
function mvNeed(it){const g=vgroup(it.k.replace(/Alt$/,""))||it.lift;if(!g)return"";const cls=it.reps>1?"m":"1",m=vbtModel(g,cls),F=vbtFor(it);if(F&&F.own)return"";const n=m.n||0;if(F)return`<p class="meta mvNeed">Erwartete m/s: vorerst aus deinen ${esc(LN[F.g]||"Wettkampf")}-Sätzen geschätzt – eigene Kurve ab 6 Sätzen mit m/s <b>und</b> RPE (bisher ${n}).</p>`;
  return`<p class="meta mvNeed">Erwartete m/s für diese Übung: ${n<6?`noch ${6-n} Sätze mit m/s <b>und</b> RPE nötig (bisher ${n}).`:`Kurve noch unplausibel (zu wenig Streuung) – mehr Sätze mit unterschiedlicher RPE eintragen.`} Eigene Kurve, weil sich Pausen-Varianten anders bewegen als der Wettkampf-Lift.</p>`}
/* erwartete m/s bei genau diesem Gewicht: Gewicht → erwartete RPE (RTS-Tabelle) → m/s aus deiner Kurve */
function expMvLoad(w,d,it,kg){const base=itemBase(w,d,it);if(!isFinite(kg)||!isFinite(base)||base<=0)return NaN;const n=invPctN(Math.min(1,kg/base));const r=Math.max(5,Math.min(10,10-(n-it.reps)));return expMv(it,r)}
function badgeMv(it,w,d,s,st){const mv=num(st.mv);if(!isFinite(mv))return"";let h="";
  const xm=expMvLoad(w,d,it,num(st.w));if(isFinite(xm)){const pc=(mv/xm-1)*100,c=Math.abs(pc)<3?"eq":pc>0?"fast":"slow";h+=`<span class="vd ${c}">${pc>=0?"+":"−"}${fmt(Math.abs(pc))} % ggü. erwartet</span>`}
  const pv=prevSets(w,d,it.k),ps=pv&&pv.s[s];if(ps&&isFinite(num(ps.mv))){const pc=(mv/num(ps.mv)-1)*100,dk=num(st.w)-num(ps.w),same=isFinite(dk)&&Math.abs(dk)<.1;const c=!same||Math.abs(pc)<2?"eq":pc>0?"fast":"slow";
    h+=`<span class="vd ${c}">W${pv.w}: ${pc>=0?"+":"−"}${fmt(Math.abs(pc))} %${!same&&isFinite(dk)?` <small>(${dk>0?"+":"−"}${fmt(Math.abs(dk))} kg)</small>`:""}</span>`}
  if(s>0&&(it.t==="bo"||it.t==="var")){const e0=peek(w,d,it.k),m0=e0&&e0.s&&e0.s[0]?num(e0.s[0].mv):NaN;if(isFinite(m0)&&m0>0){const vl=(1-mv/m0)*100;if(vl>=5)h+=`<span class="vd ${vl>=20?"slow":"eq"}">Ermüdung −${fmt(vl)} % ggü. Satz 1${vl>=20?" · letzter Satz?":""}</span>`}}
  return h}
/* Tagesform: letzter Aufwärmsatz bei 75 % des Block-1RM bzw. 90 % des ersten Satzes, wenn die Backoffs zuerst kommen (nur Messungen derselben Art werden verglichen) */
function wuHist(w,d,lift,wp=TFP){const out=[];for(let x=1;x<=15;x++)plan(x).days.forEach((dd,y)=>{if(x*10+y>=w*10+d)return;dd.items.forEach(it=>{if(it.t==="top"&&it.lift===lift){const e=peek(x,y,it.k);if(e&&isFinite(num(e.wu))&&(e.wp||70)===wp)out.push({w:x,mv:num(e.wu)})}})});return out}
function readiness(w,d,it,wp=TFP){const e=peek(w,d,it.k),mv=e?num(e.wu):NaN,H=wuHist(w,d,it.lift,wp).slice(-6);if(!isFinite(mv)||H.length<3)return{mv,n:H.length,shift:0};
  const avg=H.reduce((a,c)=>a+c.mv,0)/H.length,pc=(mv/avg-1)*100;const shift=pc>=5?2.5:pc<=-10?-5:pc<=-5?-2.5:0;return{mv,n:H.length,pc,shift}}
function plates(t){const bar=num(S.set.bar)||20;let side=(t-bar)/2;if(!(side>0))return"";const P=[25,20,15,10,5,2.5,1.25],o=[];for(const q of P)while(side>=q-1e-6){o.push(q);side-=q}return o.map(q=>String(q).replace(".",",")).join(" · ")+(side>.01?" (+"+fmt(side*2)+" kg Rest)":"")}
/* Plan-Editor: Wdh und RPE je Übung ab einer Woche ändern */
function pedBox(it,dd){if(it.t==="prep"||it.t==="comp")return"";const d=dd??S.ui.d,w=S.ui.w,key=d+"-"+it.k,o=((S.ped||{})[curPlan()]||{})[key],orig={sets:it.sets,reps:it.reps,rpe:it.t==="acc"?it.rpeR:10-it.rir,...(it.ped||{})};
  const repTxt=it.t==="acc"?(Array.isArray(it.reps)?it.reps.join("/"):String(it.reps)):String(it.reps),rpeTxt=it.t==="acc"?String(it.rpeR||""):fmt(10-it.rir);
  return`<div class="ped"><b>Plan anpassen</b><div class="pedF">${it.t!=="top"?`<label><small>Sätze</small><input data-pedf="sets" inputmode="numeric" data-v0="${o&&o.sets!==undefined?"":esc(String(it.ped&&it.ped.sets||it.xs0||it.sets))}" value="${esc(o&&o.sets!==undefined?o.sets:String(it.ped&&it.ped.sets||it.xs0||it.sets))}"></label>`:""}${it.t!=="top"?`<label><small>Wdh</small><input data-pedf="reps" ${it.t==="acc"?'placeholder="z. B. 10–12"':'inputmode="numeric"'} data-v0="${o&&o.reps!==undefined?"":esc(String(repTxt))}" value="${esc(o&&o.reps!==undefined?o.reps:repTxt)}"></label>`:""}<label><small>RPE</small><input data-pedf="rpe" ${it.t==="acc"?'placeholder="z. B. 8–9"':'inputmode="decimal"'} data-v0="${o&&o.rpe!==undefined?"":esc(String(rpeTxt))}" value="${esc(o&&o.rpe!==undefined?o.rpe:rpeTxt)}"></label></div>
   <div class="pedB"><button class="mdB" data-ped="${esc(key)}|save">ab dieser Woche speichern</button>${o?`<button class="lnk" data-ped="${esc(key)}|reset">auf Plan zurücksetzen</button>`:""}</div>
   ${o?`<small class="meta">Angepasst ab Woche ${o.from}. Original: ${it.t!=="top"?esc(String(orig.sets))+" × ":""}${esc(String(Array.isArray(orig.reps)?orig.reps.join("/"):orig.reps))} Wdh @ RPE ${esc(String(orig.rpe))}</small>`:`<small class="meta">Gilt für diese Übung an diesem Tag ab Woche ${w} bis Planende. Name und Cue änderst du oben über „Bearbeiten“.</small>`}</div>`}
document.addEventListener("click",ev=>{const b=ev.target.closest&&ev.target.closest("[data-ped]");if(!b)return;const[key,act]=b.dataset.ped.split("|"),P=curPlan();S.ped=S.ped||{};S.ped[P]=S.ped[P]||{};
  if(act==="reset"){delete S.ped[P][key];toast("Zurückgesetzt","Übung wieder wie im Plan")}
  else{const box=b.closest(".ped"),g=f=>{const i=box.querySelector(`[data-pedf="${f}"]`);return i?i.value.trim():undefined},o={from:S.ui.w};const r=g("reps"),p=g("rpe"),st=g("sets"),stE=box.querySelector('[data-pedf="sets"]');if(st!==undefined&&st!==""&&!(stE&&stE.dataset.v0===st)){const n0=Math.round(num(st));if(!(n0>=1&&n0<=12)){toast("Sätze prüfen","Bitte 1 bis 12");return}o.sets=n0}const v0=f=>{const x=box.querySelector(`[data-pedf="${f}"]`);return x?x.dataset.v0:undefined};/* nur geänderte Felder speichern – sonst friert z. B. die RPE-Welle ein */
if(r!==undefined&&r!==v0("reps"))o.reps=r.replace(/-/g,"–");if(p!==undefined&&p!==v0("rpe"))o.rpe=p.replace(/-/g,"–").replace(".",",");
    if(o.rpe&&!/^[\d,–\s]+$/.test(o.rpe)){toast("RPE prüfen","Bitte eine Zahl oder Spanne, z. B. 8 oder 8–9");return}
    S.ped[P][key]=o;toast("Gespeichert","ab Woche "+o.from)}
  queue("state");const y=window.scrollY;if(b.closest("#exBody")){S.ui.mlOpen=key;renderEx()}else{OPENC.add(S.ui.w+"|"+S.ui.d+"|"+key.split("-").slice(1).join("-"));renderPlan()}window.scrollTo(0,y)});
function setsBox(it,e){const sc=(n)=>`<button class="mdB" data-xs="${it.k}|${n}|d">nur heute</button><button class="mdB" data-xs="${it.k}|${n}|b">Rest des Blocks</button><button class="mdB" data-xs="${it.k}|${n}|p">Rest des Plans</button>`;
  const base=it.xs0??it.sets,dx=e&&e.xs||0;
  return`<div class="xsb xsc"><span>Sätze: <b>${it.sets}</b>${dx?` <small>(Plan ${base}, ${dx>0?"+":"−"}${Math.abs(dx)})</small>`:""}</span></div><div class="xsb xsc"><span>＋ 1 Satz:</span>${sc(1)}</div>${it.sets>1?`<div class="xsb xsc"><span>− 1 Satz:</span>${sc(-1)}</div>`:""}`}
function brakeBadge(it,w,d,s,st){if(curPlan()!=="off5t"||it.lift!=="bp"||!(it.t==="bo"||it.t==="var")||s>=it.sets-1||!st)return"";const rp=num(st.rpe),kg=num(st.w);if(!isFinite(rp)||!isFinite(kg)||strk(it,st))return"";const tg=rpe(it.rir);if(rp-tg<.5)return"";const v=setE1(st,it.reps,it.rir,it.k);if(!isFinite(v))return"";const nx=r25(v*pct(it.reps+it.rir));return nx<kg?`<span class="vd slow">RIR-Bremse: @${fmt(rp)} statt @${fmt(tg)} → nächste Sätze ~${fmt(nx)} kg</span>`:""}
function badgeMain(it,w,d,s,v){if(!isFinite(v))return"";const b=bestE1Before(it,w,d,s);return isFinite(b)&&v>b+0.01?`<span class="pr">Neuer PR · e1RM +${fmt(v-b)} kg</span>`:""}
function badgeAcc(it,w,d,st){const kg=num(st.w);if(!isFinite(kg))return"";const p=prevAcc(w,d,it);if(!p)return"";const ks=p.s.map(x=>num(x&&x.w)).filter(isFinite);if(!ks.length)return"";const m=Math.max(...ks);return kg>m?`<span class="up">+${fmt(kg-m)} kg ggü. ${pvLbl(p)}</span>`:""}

