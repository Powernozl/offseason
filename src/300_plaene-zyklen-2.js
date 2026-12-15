/* Sveas Plan (RNG4 5OFF, individualisiert) – aus ihrer Excel "Nach LM 26 OFFSEASON" */
const SV_MAIN={"Kniebeuge (Comp Stil)":{l:"sq",comp:1,cue:"Fokus: einwandfreie Technik, kein Grinden – alles sollte sich „zu“ leicht anfühlen."},
 "Bankdrücken (Comp Stil)":{l:"bp",comp:1,cue:"Front-Volumen und ein Fatigue-Single."},
 "KREUZHEBEN (SUMO)":{l:"dl",comp:1,cue:"Front-Volumen und ein Fatigue-Single."},
 "Deadlift to the Knees":{l:"dl",k:"dlK",n:"Deadlift to the Knees",f:.9,cue:"Stabile Startposition finden! Midfoot Pressure!"},
 "Hooklying Bench (Knie zusammen)":{l:"bp",k:"bpH",n:"Hooklying Bench (Knie zusammen)",f:.9,cue:"Lass die Schulterblätter sich bewegen – aktive, leichte Protraktion."},
 "2ct Pin Bankdrücken":{l:"bp",k:"pinBp",n:"Pin-Bankdrücken (2 s auf den Pins)",f:.9,cue:"Leicht und souverän – Momentum durch einen cleveren Start. Halte dich an die Gewichte aus der Spanne!"},
 "2CT PIN SQUAT":{l:"sq",k:"pinSq",n:"Pin-Squat (2 s auf den Pins)",f:.9,cue:"Achte auf deine Squat-Balance!"}};
Object.assign(SV_MAIN,{"Kreuzheben (Technik Variation)":SV_MAIN["Deadlift to the Knees"],"Bankdrücken (Volumen Variante)":SV_MAIN["Hooklying Bench (Knie zusammen)"],"Bankdrücken (Technik Variation)":SV_MAIN["2ct Pin Bankdrücken"],"Kniebeuge (Technik Variation)":SV_MAIN["2CT PIN SQUAT"]});
const SV_ACC={"T-Bar/Landmine Rows":"tbarLm","HINGE-ROWS":"tbarLm","PREACHER CURLS":"preacher","ISO-BICEPS":"preacher","SISSY SQUATS (HOMEGYM)":"sissy","QUAD-VOLUMEN":"sissy","ANTI-EXTENSION PLANK":"antiExt",
 "KH-SCHULTERDRÜCKEN":"dbOhp","SCHULTERDRÜCKEN":"dbOhp","CHIN UPS":"chinUp","VERTIKALER PULL":"chinUp","SIDE PLANK + HIP ABDUCTION":"sideplank","ANTI-LATERAL FLX PLANK":"sideplank",
 "B-Stance RDL's":"bRdl","Kreuzheben (Volumen)":"bRdl","ALTERNIERENDES RUDERN":"altRow","EXZENTRISCHE CURLS":"eccCurl","Highbar Squat":"hbSq","Kniebeuge (Volumen)":"hbSq",
 "HIP-THRUSTS":"hip","GLUTE VOLUME":"hip","Kurzhantel-Flies":"dbFly","ISO-BRUST":"dbFly","RUDERN MIT BRUSTAUFLAGE":"row","UPPER BACK PULL":"row","OVERHEAD EXTENSIONS":"ohExt","ISO-TRICEPS":"ohExt",
 "HÜFTBEUGER CURLS":"hfCurl","CORE / ABS":"hfCurl","ANTI-ROTATION PLANK/HOLDS":"antiRot"};
const SV_FLEX={bRdl:"dl",hbSq:"sq"};
const SV_DN=[["Schweres Beugen","Beugen"],["Schweres Drücken","Drücken"],["Heben-Technik & Bank-Volumen","Technik"],["Pins: Bank & Beuge","Pins"],["Schweres Heben","Heben"]];
function svMain(m,rows){if(m.comp){const its=mainItems(m.l,"comp",rows,false);its.forEach(x=>{if(!x.cue)x.cue=m.cue});return its}
  const out=[];let top=null;rows.forEach((r,ri)=>{const sets=+r[0]||1,reps=+r[1]||1,pc=r[2],rr=r[3];let rir;
    if(pc!=null&&pc!==""&&rr!=null&&rr!=="")rir=+rr;else if(top!=null)rir=(sets===1&&reps<=3)?Math.max(0,top-(reps-1)):top+.5;else rir=4;
    const isTop=top==null&&reps===1&&pc!=null&&pc!=="";if(isTop)top=rir;
    out.push({k:m.k+(ri?ri:""),t:"var",lift:m.l,n:m.n+(rows.length>1?(isTop?" – Single":" – "+sets+"×"+reps):""),f:m.f,sets,reps,rir,cue:m.cue,flex:sets>1?m.l:undefined})});return out}
function svDays(w,PREP){return (SVS[w]||[]).map((day,di)=>{const items=[...PREP(di)];
  for(const x of day[1]){if(x[0]==="p")continue;const m=SV_MAIN[x[0]];if(m){items.push(...svMain(m,x[1]));continue}
    const ex=SV_ACC[x[0]];if(!ex)continue;const r=x[1][0];if(!r)continue;const p=POOL[ex]||{},reps=ex==="antiRot"&&typeof r[1]==="number"?r[1]+"/Seite":String(r[1]).replace(/\s*sek/i," s");
    items.push({k:ex,t:"acc",n:p.n||x[0],sets:Math.max(1,+r[0]||1),reps,rpeR:rpeTxt(r[3]),cue:p.cue||"",prog:/ s$|Seite/.test(reps)||p.prog===null?null:"dp",ex0:ex,flex:SV_FLEX[ex]})}
  const nm=SV_DN[di]||["Training","Training"];return{n:nm[0],sh:nm[1],s:"Tag "+(di+1),items}})}
function inDays(w,PREP){const pt=curPlan(),src=(INS[pt]||{})[w]||[];
  return src.map((day,di)=>{const comp=/Wettkampf/i.test(day[0]),items=[...PREP(di)],lifts=[],cnt={},roles={};
    for(const x of day[1]){const name=x[0];if(name==="p"||/SOLEOS/.test(name))continue;
      const m=INMAIN[name];if(m){const its=mainItems(m[0],m[1],x[1],comp);if(its.length&&!lifts.includes(m[0])){lifts.push(m[0]);roles[m[0]]=m[1]}items.push(...its);continue}
      const base=INACC[name];if(!base)continue;const r=x[1][0];if(!r)continue;cnt[base]=(cnt[base]||0)+1;const slot=base+(cnt[base]>1?cnt[base]:"");
      const ex=IN_EX[base],p=POOL[ex]||{},reps=repsTxt(r[1],base),rir=r[2]!=null&&r[2]!==""?r[2]:r[3];
      items.push({k:slot,t:"acc",n:p.n||name,sets:Math.max(1,+r[0]||1),reps,rpeR:rpeTxt(rir),cue:p.cue||"",prog:/ s$|Seite/.test(reps)||p.prog===null?null:"dp",ex0:ex,flex:IN_FLEX[base]})}
    if(w<15)for(const e of (IN_EXTRA[pt]||[]))if(e.d===di){const L=items.findIndex(x=>x.t==="acc"&&TAG[x.k]==="core");const it={...e.it};if(L>=0)items.splice(L,0,it);else items.push(it)}
    const ln={sq:"Kniebeuge",bp:"Bank",dl:"Kreuzheben"};
    const nm=inName(lifts,roles);return{n:comp?"Wettkampftag":w===15?"Taper · "+nm.n:nm.n,sh:comp?"Meet":w===15?"Taper":nm.sh,s:"Tag "+(di+1),items}})}
function inName(lifts,roles){const V={sq:"Beugen",bp:"Drücken",dl:"Heben"},T={sq:"Beuge",bp:"Drück",dl:"Hebe"};if(!lifts.length)return{n:"Training",sh:"Training"};
  const by=r=>lifts.filter(l=>roles[l]===r),C=by("comp"),Te=by("tech"),Vo=by("volv"),P=[];
  if(C.length)P.push("Schweres "+C.map(l=>V[l]).join(" & "));if(Te.length)P.push(Te.length>1?Te.map(l=>T[l]+"-").join(" & ").replace(/-$/,"")+"-Technik":T[Te[0]]+"-Technik");if(Vo.length)P.push(Vo.map(l=>T[l]).join("/")+"-Volumen");
  const f=lifts[0];return{n:P.join(" · "),sh:V[f]+(lifts.length>1?" +":"")}}
function preKey(w,d){return curPlan()==="off5"||curPlan()==="sv5"?d:curPlan()==="off5t"||curPlan()==="vena"?curPlan()+":"+d:curPlan()+":"+(w===15?"t":"")+d}
function defPre(w,d){return curPlan()==="vena"?(DEFPRE_VE[d]||[]):isSv()?(DEFPRE_SV[d]||[]):isOffP(curPlan())?(DEFPRE[[0,1,4,3,2][d]]||[]):defPreIn(curPlan(),w,d)}
let CLC={};
function cueLiftOf(w,d){const k=curPlan()+w+"|"+d;if(k in CLC)return CLC[k];const D=plan(w).days[d];const it=D&&(D.items.find(x=>x.t==="top")||D.items.find(x=>x.lift));return CLC[k]=it?it.lift:null}
/* Konflikt (anderes Gerät hat zwischendurch gespeichert): lokal eingetippte Werte nicht verwerfen, sondern in den Server-Stand übernehmen */
function mergeW(rem,loc){let ch=false;for(const k of Object.keys(loc||{})){if(k[0]==="_")continue;const a=loc[k];if(!a||typeof a!=="object")continue;const b=rem[k];
    if(!b){rem[k]=JSON.parse(JSON.stringify(a));ch=true;continue}
    if(a.note&&!b.note){b.note=a.note;ch=true}for(const f of ["wu","wp","xs"])if(a[f]!=null&&b[f]==null){b[f]=a[f];ch=true}
    (a.s||[]).forEach((q,i)=>{if(!q)return;b.s=b.s||[];const r=b.s[i]||(b.s[i]={});for(const f of Object.keys(q)){const v=q[f];if(v!==""&&v!=null&&(r[f]===""||r[f]==null)){r[f]=v;ch=true}}})}
  return ch}
/* Vollständiges Backup: alle Zyklen (Pläne) aus Gerät + Konto, dazu Zustand, VBT, Körper */
let PERSIST=null;try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>p?true:navigator.storage.persist()).then(v=>{PERSIST=!!v}).catch(()=>{})}catch(_){}
async function fullBackup(){const C={};for(const c of (S.cycles||[{id:1}])){const id=c.id||1,o={};for(let w=1;w<=15;w++){let v=id===(S.cur||1)?W[w]:lsLoad(wkey(id,w));
    if(typeof db!=="undefined"&&db&&uid&&id!==(S.cur||1)){try{const sn=await db.doc("data/users/"+uid+"/"+wkey(id,w)).get();if(sn&&sn.exists){const d=sn.data();if(!v||remT(d)>=remT(v))v=d}}catch(_){}}
    if(v&&Object.keys(v).some(k=>k[0]!=="_"))o[w]=v}C[id]=o}
  return{app:"offseason",v:2,date:today(),S,W,VBT,BODY,C}}
async function restoreCycles(C){for(const id of Object.keys(C)){const n=+id;if(n===(S.cur||1))continue;for(const w of Object.keys(C[id])){const v=C[id][w];lsSave(wkey(n,+w),v);if(typeof db!=="undefined"&&db&&uid){try{await db.doc("data/users/"+uid+"/"+wkey(n,+w)).set(JSON.parse(JSON.stringify(v)))}catch(_){}}}}}
/* Erinnerung: alle 30 Tage ein Backup */
function bakNag(){try{if(!S||!S.gInit)return;const last=S.lastBak?pDate(S.lastBak):null,days=last?Math.round((new Date()-last)/864e5):999,any=Object.values(W||{}).some(x=>x&&Object.keys(x).length>2);if(!any||days<30||S.bakNagD===today())return;S.bakNagD=today();queue("state");toast("Zeit für ein Backup",last?"Letztes vor "+days+" Tagen – Setup → Backup-Datei speichern":"Setup → Backup-Datei speichern")}catch(_){}}
setTimeout(bakNag,6000);
async function loadCycle(){const c=S.cur||1;for(let w=1;w<=15;w++){W[w]={};const v=lsLoad(wkey(c,w));if(v)W[w]=v}
  if(typeof db!=="undefined"&&db&&uid){const snaps=await Promise.all(Array.from({length:15},(_,i)=>db.doc("data/users/"+uid+"/"+wkey(c,i+1)).get().catch(()=>null)));snaps.forEach((s,i)=>{if(!(s&&s.exists))return;const d=JSON.parse(JSON.stringify(s.data()));const k="w"+(i+1);if(newer(W[i+1],d)){BASE[k]=remT(d);queue(k)}else{const L=W[i+1];bakSave(wkey(c,i+1),L);d._base=remT(d);BASE[k]=d._base;if(L&&num(L._t)>remT(d)&&mergeW(d,L)){W[i+1]=d;queue(k)}else W[i+1]=d}})}VMC={};CLC={}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")for(const k of Object.keys(timers)){clearTimeout(timers[k]);delete timers[k];flush(k)}});
async function flushAll(){for(const k of Object.keys(timers)){clearTimeout(timers[k]);delete timers[k];await flush(k)}}
async function switchCycle(id){await flushAll();S.cur=id;await loadCycle();S.ui.w=1;S.ui.d=0;OPENC.clear();VIEWK="";queue("state");render()}
function archiveVbt(){const id=S.cur||1;VBT.list=(VBT.list||[]).filter(e=>e.cyc!==id);
  for(let w=1;w<=15;w++)plan(w).days.forEach((dd,d)=>dd.items.forEach(it=>{const g=vgroup(it.k.replace(/Alt$/,""));if(!g)return;const e=peek(w,d,it.k);for(const st of (e&&e.s)||[]){if(!st)continue;const mv=num(st.mv),r=num(st.rpe);if(isFinite(mv)&&isFinite(r))VBT.list.push({g,mv,rpe:r,rp:isFinite(num(st.rp))?num(st.rp):it.reps,kg:num(st.w),cyc:id,src:"Zyklus "+id})}}));queue("vbt")}
function bestOfCycle(){const b={sq:NaN,bp:NaN,dl:NaN};for(let w=1;w<=15;w++)for(const l of ["sq","bp","dl"]){const v=topE1(w,l);if(isFinite(v)&&!(v<=b[l]))b[l]=v}return b}
function bestAll(){const b=bestOfCycle(),a=S.bestArch||{};for(const l in b){const x=num(a[l]);if(isFinite(x)&&!(x<=b[l]))b[l]=x}return b}
async function newCycle(plan,start,name){S.cycles=S.cycles&&S.cycles.length?S.cycles:[{id:1,plan:"off5",name:"Off-Season"}];
  archiveVbt();const bo=bestOfCycle();S.bestArch=S.bestArch||{};for(const l in bo)if(isFinite(bo[l])&&!(bo[l]<=num(S.bestArch[l])))S.bestArch[l]=bo[l];
  const c=curCyc();c.done=true;c.end=c.end||today();const id=Math.max(...S.cycles.map(x=>x.id))+1;S.cycles.push({id,plan,start,name:name||PT[plan].n});await switchCycle(id)}
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const pDate=s=>{if(!s)return null;const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const fDate=d=>d?d.toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"}):"–";
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const mondayOf=d=>{const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return x};
