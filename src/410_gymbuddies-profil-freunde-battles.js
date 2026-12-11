/* ---------- Gymbuddies: Profil, Freunde, Battles (Firebase, nur in der installierten App) ---------- */
const BD={friends:[],reqs:[],battles:[],wk:{},load:0,busy:false,ch:null,open:null};
const bdOn=()=>!!(window.FSR&&window.FBUID);
const bdFS=()=>window.FSR,bdMe=()=>window.FBUID;
const BD_CAT={pct:"Steigerung in %",vbt:"VBT-Duell",sets:"Meiste Sätze",dots:"Dots-Zuwachs",prs:"Meiste PRs",goal:"Ziel-Fortschritt"};
const BD_CATD={pct:"e1RM bzw. bester Satz einer Übung gegenüber dem bisherigen Bestwert",vbt:"Ø m/s der Sätze bei 70–85 % vom e1RM",sets:"alle eingetragenen Sätze der Woche",dots:"Dots-Plus aus den besten e1RMs gegenüber der Vorwoche",prs:"Übungen mit neuem Bestwert",goal:"Zuwachs im Schnitt aller Ziele (Prozentpunkte)"};
/* Kalenderwoche */
function bdKw(d){d=d||new Date();const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=t.getUTCFullYear(),w=Math.ceil(((t-new Date(Date.UTC(y,0,1)))/864e5+1)/7);return y+"-W"+String(w).padStart(2,"0")}
function bdKwStart(kw){const[y,w]=kw.split("-W").map(Number);const j=new Date(y,0,4),m=wkMon(j);return addDays(m,(w-1)*7)}
const bdKwAdd=(kw,n)=>bdKw(addDays(bdKwStart(kw),n*7+3));
const bdKwLbl=kw=>"KW "+(+kw.split("-W")[1]);
/* Wochenwerte aus den eigenen Daten (nur Sätze mit Datum) */
function bdWeekStats(kw){const s0=fISO(bdKwStart(kw)),s1=fISO(addDays(bdKwStart(kw),7));const cur={},prev={},e1all={sq:NaN,bp:NaN,dl:NaN},e1rec={},vb={},s6=fISO(addDays(bdKwStart(kw),-35));let sets=0;
  const put=(T,k,v)=>{if(isFinite(v)&&!(v<=(T[k]??-1)))T[k]=v};
  const rows=[];for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((D,d)=>D.items.forEach(it=>{if(it.t==="prep")return;const e=peek(w,d,it.k);if(!e||!e.s)return;e.s.slice(0,it.sets).forEach(q=>{if(!q||strk(it,q))return;const ok=it.t==="acc"?!!q.rp:it.t==="att"?q.ok==="1":!!q.w;if(!ok)return;rows.push({it,q,dt:q.dt||""})})}))}
  for(const r of rows){const it=r.it,q=r.q,inW=r.dt>=s0&&r.dt<s1,bef=!r.dt||r.dt<s0;if(!inW&&!bef)continue;if(inW)sets++;
    let k=null,v=NaN;if((it.t==="top"||it.t==="bo")&&RV_L.includes(it.lift)){k=it.lift;v=setE1(q,it.reps,it.rir,it.k);put(e1all,it.lift,v)}else if(it.t==="acc"&&it.ex){k="x:"+it.ex;v=rvSc(q,secOnly(it))}
    if(k)put(inW?cur:prev,k,v);
    const g=(it.t==="top"||it.t==="bo")&&RV_L.includes(it.lift)?it.lift:vgroup(String(it.k).replace(/Alt$/,""));if(inW&&g&&RV_L.includes(g)&&isFinite(num(q.mv))&&isFinite(num(q.w)))(vb[g]=vb[g]||[]).push({kg:num(q.w),mv:num(q.mv)});
    if((it.t==="top"||it.t==="bo")&&RV_L.includes(it.lift)&&r.dt&&r.dt>=s6&&r.dt<s1)put(e1rec,it.lift,v)}
  for(const e of VBT.list||[]){if(e.inPlan||!e.dt||e.dt<s0||e.dt>=s1||!RV_L.includes(e.g))continue;if(isFinite(num(e.mv))&&isFinite(num(e.kg)))(vb[e.g]=vb[e.g]||[]).push({kg:num(e.kg),mv:num(e.mv)})}
  const pct={};let prs=0;for(const k in cur){if(isFinite(prev[k])&&prev[k]>0){pct[k]=Math.round((cur[k]/prev[k]-1)*1000)/10;if(cur[k]>prev[k]+1e-6)prs++}}
  /* VBT-Duell: Bezug ist dein aktueller e1RM (beste Top-/Backoff-Sätze der letzten 6 Wochen), nicht der Allzeit-Bestwert – sonst fallen Offseason-Backoffs unter 70 % */
  const vbt={},vbtN={},vref={};for(const g of RV_L){const m=isFinite(e1rec[g])?e1rec[g]:e1all[g];if(!isFinite(m))continue;vref[g]=Math.round(m*10)/10;const Q=(vb[g]||[]).filter(p=>p.kg/m>=.7&&p.kg/m<=.85);vbtN[g]=Q.length;if(Q.length)vbt[g]=Math.round(Q.reduce((a,p)=>a+p.mv,0)/Q.length*1000)/1000}
  const tot=RV_L.every(l=>isFinite(e1all[l]))?e1all.sq+e1all.bp+e1all.dl:NaN,bw=num(S.set.bw);const dots=dotsOf(tot,bw);
  const GV=goalVals(),goal=GV.length?Math.round(GV.reduce((a,v)=>a+v.pc,0)/GV.length*10)/10:null;
  return{sets,pct,prs,vbt,vbtN,vref,ref:prev,tot:isFinite(tot)?tot:null,bw:isFinite(bw)?bw:null,dots:isFinite(dots)?Math.round(dots*10)/10:null,goal,t:Date.now()}}
function bdMyStats(){const R=realBest(),V=goalVals().sort((a,b)=>gOrd(a.g)-gOrd(b.g)).slice(0,3).map(v=>({n:v.g.n||lnOf(v.g.lift),pc:Math.round(v.pc)}));const L=bwSorted(),last=L[L.length-1];
  return{tot:isFinite(R.tot)?R.tot:null,dots:isFinite(R.dots)?Math.round(R.dots*10)/10:null,bw:last?num(last.kg):null,sex:SEX(),cls:(()=>{try{return bwClass(num(last&&last.kg)||num(S.set.bw),SEX()).c}catch(_){return null}})(),plan:(curCyc()||{}).name||"",w:S.ui.w,goals:V}}
/* veröffentlichen (Profil + Wochenwerte), gedrosselt */
let BD_PT=null;function bdPublish(now){if(!bdOn()||!S.prof||!S.prof.name||(S.prof.uid&&S.prof.uid!==bdMe()))return;clearTimeout(BD_PT);BD_PT=setTimeout(async()=>{try{const fs=bdFS(),me=bdMe(),kw=bdKw();
    await fs.doc("profiles/"+me).set({name:S.prof.name,img:S.prof.img||"",code:S.prof.code||"",stats:bdMyStats(),ev:(S.evOut||[]).slice(-15).map(e=>({type:e.type,txt:e.txt,t:e.t})),meet:mdMine(),ms:mlsPick(),t:Date.now()});
    await fs.doc("profiles/"+me+"/weeks/"+kw).set(bdWeekStats(kw));
    const pk=bdKwAdd(kw,-1),p=await fs.doc("profiles/"+me+"/weeks/"+pk).get();if(!p.exists){const st=bdWeekStats(pk);delete st.goal;await fs.doc("profiles/"+me+"/weeks/"+pk).set(st)}}catch(e){console.warn("bdPublish",e)}},now?50:4000)}
async function bdEnsureCode(){if(!bdOn())return;S.prof=S.prof||{};const fs=bdFS(),me=bdMe();if(S.prof.code){try{const d=await fs.doc("codes/"+S.prof.code).get();if(d.exists&&d.data().uid===me)return}catch(_){} }
  const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";for(let i=0;i<6;i++){let c="";for(let j=0;j<6;j++)c+=A[Math.floor(Math.random()*A.length)];try{const d=await fs.doc("codes/"+c).get();if(d.exists)continue;await fs.doc("codes/"+c).set({uid:me});S.prof.code=c;queue("state");return}catch(e){console.warn(e);return}}}

