/* ---------- Gymbuddies: Profil, Freunde, Battles (Firebase, nur in der installierten App) ---------- */
const BD={friends:[],reqs:[],battles:[],wk:{},load:0,busy:false,ch:null,open:null};
const bdOn=()=>!!(window.FSR&&window.FBUID);
const bdFS=()=>window.FSR,bdMe=()=>window.FBUID;
const BD_CAT={pct:"Steigerung in %",vbt:"VBT-Duell",sets:"Meiste Sätze",dots:"Dots-Zuwachs",prs:"Meiste PRs",goal:"Ziel-Fortschritt"};
const BD_CATD={pct:"e1RM bzw. bester Satz einer Übung gegenüber dem bisherigen Bestwert",vbt:"gewertet wird die Geschwindigkeit der letzten Wdh. Woche: schnellster Satz ab 70 % des aktuellen e1RM (schneller, aber bei weniger % = ½ Punkt). Monat/Ende: Ø dieser Werte in denselben %-Bereichen",sets:"alle eingetragenen Sätze der Woche",dots:"Dots-Plus durch neue Bestwerte (e1RM) im Zeitraum gegenüber den Bestwerten davor",prs:"Übungen mit neuem Bestwert",goal:"Zuwachs im Schnitt aller Ziele (Prozentpunkte)"};
/* Kalenderwoche */
function bdKw(d){d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=t.getUTCFullYear(),w=Math.ceil(((t-new Date(Date.UTC(y,0,1)))/864e5+1)/7);return y+"-W"+String(w).padStart(2,"0")}
function bdKwStart(kw){const[y,w]=kw.split("-W").map(Number);const j=new Date(y,0,4),m=wkMon(j);return addDays(m,(w-1)*7)}
const bdKwAdd=(kw,n)=>bdKw(addDays(bdKwStart(kw),n*7+3));
const bdKwLbl=kw=>"KW "+(+kw.split("-W")[1]);
/* Wochenwerte aus den eigenen Daten (nur Sätze mit Datum) */
/* Alle geloggten Sätze aus ALLEN Zyklen (aktueller live, frühere aus dem Speicher, gecacht) */
let BD_CYC={};
/* Sätze ohne Datum (z. B. früher über den Claude-Link eingetragen): Datum aus Zyklusstart + Woche + Trainingstag schätzen */
function bdGuessDt(st,w,d){if(!st)return"";const t=addDays(pDate(st),(w-1)*7+d);return t<=new Date()?fISO(t):""}
function bdRowsOf(get,st){const out=[];for(let w=1;w<=15;w++){let P;try{P=plan(w)}catch(_){continue}P.days.forEach((D,d)=>D.items.forEach(it=>{if(it.t==="prep")return;const e=get(w,d,it.k);if(!e||!e.s)return;
  e.s.slice(0,it.sets).forEach(q=>{if(!q||strk(it,q))return;const ok=it.t==="acc"?!!q.rp:it.t==="att"?q.ok==="1":!!q.w;if(!ok)return;const comp=(it.t==="top"||it.t==="bo")&&RV_L.includes(it.lift);let k=null,v=NaN;
    if(comp){k=it.lift;v=setE1(q,it.reps,it.rir,it.k)}else if(it.t==="acc"&&it.ex){k="x:"+it.ex;v=rvSc(q,secOnly(it))}
    out.push({dt:q.dt||bdGuessDt(st,w,d),comp,lift:it.lift,k,v,g:comp?it.lift:vgroup(String(it.k).replace(/Alt$/,"")),mv:num(q.mv),kg:num(q.w)})})}))}return out}
function bdRowsAll(){const cur=S.cur||1;if(BD_CYC._c!==cur)BD_CYC={_c:cur};const rows=bdRowsOf((w,d,k)=>peek(w,d,k),curCyc().start);
  for(const c of S.cycles||[]){if(c.id===cur)continue;if(!BD_CYC["c"+c.id]){const Wc={};for(let w=1;w<=15;w++)Wc[w]=lsLoad(wkey(c.id,w))||{};let R=[];const keep=S.cur;try{S.cur=c.id;R=bdRowsOf((w,d,k)=>Wc[w]&&Wc[w][d+"-"+k],c.start)}catch(_){}finally{S.cur=keep}BD_CYC["c"+c.id]=R}rows.push(...BD_CYC["c"+c.id])}
  return rows}
/* Kennzahlen für einen Zeitraum [s0, s1): Bestwerte, die IN diesem Zeitraum im Training erzielt wurden, verglichen mit den Bestwerten davor */
function bdWeekStats(kw){return bdPeriodStats(fISO(bdKwStart(kw)),fISO(addDays(bdKwStart(kw),7)))}
function bdPeriodStats(s0,s1){const cur={},prev={},e1in={},e1bef={},e1rec={},vb={},s6=fISO(addDays(new Date(s0+"T12:00:00"),-35));let sets=0;
  const put=(T,k,v)=>{if(isFinite(v)&&!(v<=(T[k]??-1)))T[k]=v};
  for(const r of bdRowsAll()){const inW=!!r.dt&&r.dt>=s0&&r.dt<s1,bef=!r.dt||r.dt<s0;if(!inW&&!bef)continue;if(inW)sets++;
    if(r.k){put(inW?cur:prev,r.k,r.v);if(r.comp)put(inW?e1in:e1bef,r.lift,r.v)}
    if(inW&&r.g&&RV_L.includes(r.g)&&isFinite(r.mv)&&isFinite(r.kg))(vb[r.g]=vb[r.g]||[]).push({kg:r.kg,mv:r.mv});
    if(r.comp&&r.dt&&r.dt>=s6&&r.dt<s1)put(e1rec,r.lift,r.v)}
  for(const e of VBT.list||[]){if(e.inPlan||!e.dt||e.dt<s0||e.dt>=s1||!RV_L.includes(e.g))continue;if(isFinite(num(e.mv))&&isFinite(num(e.kg)))(vb[e.g]=vb[e.g]||[]).push({kg:num(e.kg),mv:num(e.mv)})}
  /* Bestwerte aus früheren Zyklen (archiviert beim Zykluswechsel) zählen als „vorher“ */
  {const A=S.bestArch||{};for(const l of RV_L){const a=num(A[l]);if(isFinite(a)&&a>0){if(!(a<=(prev[l]??-1)))prev[l]=a;if(!(a<=(e1bef[l]??-1)))e1bef[l]=a}}}
  const pct={};let prs=0;for(const k in cur){if(isFinite(prev[k])&&prev[k]>0){pct[k]=Math.round((cur[k]/prev[k]-1)*1000)/10;if(cur[k]>prev[k]+1e-6)prs++}}
  /* VBT-Duell: Bezug ist der aktuelle e1RM (beste Top-/Backoff-Sätze der letzten 5–6 Wochen), Sätze bei 70–85 % davon */
  const vbt={},vbtN={},vref={},vbtF={},vbtB={};for(const g of RV_L){const m=isFinite(e1rec[g])?e1rec[g]:Math.max(e1in[g]??-1,e1bef[g]??-1);if(!(m>0))continue;vref[g]=Math.round(m*10)/10;const A=(vb[g]||[]).map(p=>({...p,pc:p.kg/m*100}));const Q=A.filter(p=>p.pc>=70&&p.pc<=85);vbtN[g]=Q.length;if(Q.length)vbt[g]=Math.round(Q.reduce((a,p)=>a+p.mv,0)/Q.length*1000)/1000;
    /* Wochenwertung: schnellster Satz ab 70 % (auch Singles über 85 %); ohne Satz ab 70 % der schnellste überhaupt, aber ungültig */
    const V=A.filter(p=>p.pc>=70),pool=V.length?V:A;if(pool.length){const f=pool.reduce((a,p)=>p.mv>a.mv?p:a);vbtF[g]={mv:f.mv,pc:Math.round(f.pc),kg:f.kg,ok:V.length>0}}
    /* Gesamt-/Monatswertung: Ø m/s je 5-%-Bereich ab 70 % */
    const B={};for(const p of V){const b=Math.min(100,Math.floor(p.pc/5)*5);(B[b]=B[b]||[0,0]);B[b][0]+=p.mv;B[b][1]++}if(Object.keys(B).length)vbtB[g]=B}
  /* Dots-Zuwachs: nur durch neue Bestwerte im Zeitraum (Total vorher → Total mit den neuen Bestwerten) */
  const bw=num(S.set.bw),t0=RV_L.every(l=>isFinite(e1bef[l]))?e1bef.sq+e1bef.bp+e1bef.dl:NaN,t1=RV_L.every(l=>isFinite(e1bef[l])||isFinite(e1in[l]))?RV_L.reduce((a,l)=>a+Math.max(e1bef[l]??-Infinity,e1in[l]??-Infinity),0):NaN;
  const dg=isFinite(t0)&&isFinite(t1)&&isFinite(bw)?Math.max(0,Math.round((dotsOf(t1,bw)-dotsOf(t0,bw))*10)/10):null;
  const GV=goalVals(),goal=GV.length?Math.round(GV.reduce((a,v)=>a+v.pc,0)/GV.length*10)/10:null;
  return{sets,pct,prs,vbt,vbtN,vref,vbtF,vbtB,ref:prev,tot:isFinite(t1)?t1:null,bw:isFinite(bw)?bw:null,dg,goal,t:Date.now()}}
function bdMyStats(){const R=realBest(),V=goalVals().sort((a,b)=>gOrd(a.g)-gOrd(b.g)).slice(0,3).map(v=>({n:v.g.n||lnOf(v.g.lift),pc:Math.round(v.pc)}));const L=bwSorted(),last=L[L.length-1];
  return{tot:isFinite(R.tot)?R.tot:null,dots:isFinite(R.dots)?Math.round(R.dots*10)/10:null,bw:last?num(last.kg):null,sex:SEX(),cls:(()=>{try{return bwClass(num(last&&last.kg)||num(S.set.bw),SEX()).c}catch(_){return null}})(),plan:(curCyc()||{}).name||"",w:S.ui.w,goals:V}}
/* veröffentlichen (Profil + Wochenwerte), gedrosselt */
let BD_PT=null;function bdPublish(now){if(!bdOn()||!S.prof||!S.prof.name||(S.prof.uid&&S.prof.uid!==bdMe()))return;clearTimeout(BD_PT);BD_PT=setTimeout(async()=>{try{const fs=bdFS(),me=bdMe(),kw=bdKw();
    await fs.doc("profiles/"+me).set({name:S.prof.name,img:S.prof.img||"",code:S.prof.code||"",stats:bdMyStats(),ev:(S.evOut||[]).slice(-15).map(e=>({type:e.type,txt:e.txt,t:e.t})),meet:mdMine(),ms:mlsPick(),t:Date.now()});
    const st=bdWeekStats(kw);st.per={};for(const b of BD.battles||[]){if(b.st!=="active"||!b.p||!b.p.includes(me)||kw<b.kw0||kw>=bdKwAdd(b.kw0,b.weeks))continue;try{st.per[b.kw0]=bdPerCalc(b);const m=bdMonths(b).find(m=>kw>=m.k0&&kw<bdKwAdd(m.k0,m.n));if(m&&!(m.k0===b.kw0&&m.n===b.weeks))st.per[bdRngKey(b,m.k0,m.n)]=bdRngCalc(b,m.k0,m.n)}catch(_){}}
    /* Nicht überschreiben, wenn ein anderes Gerät (z. B. iPad mit älterem Stand) dort schon mehr Sätze gemeldet hat – und die Vorwoche immer nachziehen */
    const put=async(k,v)=>{const ref=fs.doc("profiles/"+me+"/weeks/"+k),o=await ref.get(),od=o.exists?o.data():null;if(od&&(od.sets||0)>(v.sets||0))return;if(od&&od.per&&v.per)v.per={...od.per,...v.per};await ref.set(v)};
    await put(kw,st);
    const pk=bdKwAdd(kw,-1),sp=bdWeekStats(pk);delete sp.goal;sp.per={};for(const b of BD.battles||[]){if(!b.p||!b.p.includes(me)||pk<b.kw0||pk>=bdKwAdd(b.kw0,b.weeks))continue;try{sp.per[b.kw0]=bdPerCalc(b);const m=bdMonths(b).find(m=>pk>=m.k0&&pk<bdKwAdd(m.k0,m.n));if(m&&!(m.k0===b.kw0&&m.n===b.weeks))sp.per[bdRngKey(b,m.k0,m.n)]=bdRngCalc(b,m.k0,m.n)}catch(_){}}
    await put(pk,sp)}catch(e){console.warn("bdPublish",e)}},now?50:4000)}
async function bdEnsureCode(){if(!bdOn())return;S.prof=S.prof||{};const fs=bdFS(),me=bdMe();if(S.prof.code){try{const d=await fs.doc("codes/"+S.prof.code).get();if(d.exists&&d.data().uid===me)return}catch(_){} }
  const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";for(let i=0;i<6;i++){let c="";for(let j=0;j<6;j++)c+=A[Math.floor(Math.random()*A.length)];try{const d=await fs.doc("codes/"+c).get();if(d.exists)continue;await fs.doc("codes/"+c).set({uid:me});S.prof.code=c;queue("state");return}catch(e){console.warn(e);return}}}


/* Duell-Werte aktuell halten: beim Öffnen und beim Zurückkehren in die App neu melden (nicht nur nach einer Eingabe) */
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&window.FBUID)try{bdPublish()}catch(_){}});
setTimeout(function bdBoot(n){if(window.FBUID){try{bdPublish()}catch(_){}}else if((n||0)<12)setTimeout(()=>bdBoot((n||0)+1),5000)},6000);
