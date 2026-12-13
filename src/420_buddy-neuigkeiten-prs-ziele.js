/* ---------- Buddy-Neuigkeiten: PRs (echte Kilos), Ziele, Monster-Einheiten ---------- */
function evSet(key,o){S.evOut=S.evOut||[];const i=S.evOut.findIndex(e=>e.key===key);if(i>=0){const e=S.evOut[i];if(e.txt===o.txt)return;S.evOut[i]={...e,...o}}else S.evOut.push({key,t:Date.now(),...o});S.evOut=S.evOut.slice(-20);queue("state");if(typeof bdPublish==="function")bdPublish()}
function evDel(key){if(!S.evOut)return;const n=S.evOut.length;S.evOut=S.evOut.filter(e=>e.key!==key);if(S.evOut.length!==n){queue("state");if(typeof bdPublish==="function")bdPublish()}}
const EV_LN={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"};
function evDayCheck(w,d){try{const D=plan(w).days[d];if(!D)return;let best=null,prs=0;
  D.items.forEach(it=>{if(!(it.t==="top"||it.t==="bo"||it.t==="var"))return;const e=peek(w,d,it.k);(e&&e.s||[]).forEach((q,s)=>{if(!q||strk(it,q))return;const v=setE1(q,it.reps,it.rir,it.k);if(!isFinite(v))return;const b=bestE1Before(it,w,d,s);if(!isFinite(b)||b<=0)return;const r=v/b;if(!best||r>best.r)best={r,it,q}})});
  for(const e of S.evOut||[])if(e.type==="pr"&&String(e.key).startsWith("pr|"+w+"|"+d+"|"))prs++;
  const key="day|"+(S.cur||1)+"|"+w+"|"+d;
  if((best&&best.r>=1.03)||prs>=2){const q=best&&best.q,it=best&&best.it;const set=q?`${fmt(num(q.w))} kg × ${isFinite(num(q.rp))?num(q.rp):it.reps} ${it.n.replace(/ – .*/,"")}${isFinite(num(q.rpe))?" @"+fmt(num(q.rpe)):""}`:"";
    evSet(key,{type:"day",txt:`Monster-Einheit! ${prs>=2?prs+" Bestwerte an einem Tag":"Stärkster Satz seit Langem"}${set?" – "+set:""}`})}else evDel(key)}catch(e){console.warn(e)}}
function evFeed(){const me=bdMe();const L=[];for(const f of BD.friends||[])for(const e of (f.ev||[]))L.push({...e,uid:f.uid,name:f.name,f});return L.sort((a,b)=>b.t-a.t)}
function evNotify(){if(!BD.friends)return;S.evSeen=S.evSeen||{};let news=[];const now=Date.now();
  for(const f of BD.friends){const seen=S.evSeen[f.uid];const ev=f.ev||[];const fresh=ev.filter(e=>seen!=null?e.t>seen:now-e.t<3*864e5);news.push(...fresh.map(e=>({...e,name:f.name})));if(ev.length)S.evSeen[f.uid]=Math.max(seen||0,...ev.map(e=>e.t))}
  if(!news.length)return;queue("state");news.sort((a,b)=>a.t-b.t);const top=news[news.length-1];
  const icon={pr:"🏆",goal:"🎯",day:"🔥"}[top.type]||"⚡";toast(`${icon} ${top.name||"Buddy"}: ${top.txt}`,news.length>1?`+${news.length-1} weitere Neuigkeit${news.length>2?"en":""} im Buddies-Tab`:"");
  BD.unread=(BD.unread||0)+news.length;const b=document.querySelector('#tabs button[data-tab="bud"]');if(b)b.dataset.badge=BD.unread;
  try{if(document.hidden&&window.Notification&&Notification.permission==="granted")for(const n of news.slice(-3))new Notification((n.name||"Buddy")+" "+({pr:"🏆",goal:"🎯",day:"🔥"}[n.type]||""),{body:n.txt,icon:"icons/icon-192.png"})}catch(_){}}
document.addEventListener("click",ev=>{if(ev.target.id==="evPerm"&&window.Notification){Notification.requestPermission().then(()=>{if(tab==="bud")renderBud()})}});
setInterval(()=>{try{if(bdOn()&&!document.hidden)bdLoad()}catch(_){}},180000);
document.addEventListener("visibilitychange",()=>{try{if(!document.hidden&&bdOn())bdLoad()}catch(_){}});
/* laden */
async function bdLoad(force){if(!bdOn()||BD.busy)return;if(!force&&Date.now()-BD.load<20000)return;BD.busy=true;const fs=bdFS(),me=bdMe();
  try{const [fl,rq,bt]=await Promise.all([fs.collection("friends/"+me+"/list").get(),fs.collection("friends/"+me+"/req").get(),fs.collection("battles").where("p","array-contains",me).get()]);
    const ids=fl.docs.map(d=>d.id);const profs=await Promise.all(ids.map(id=>fs.doc("profiles/"+id).get().then(d=>d.exists?{uid:id,...d.data()}:{uid:id,name:"?"}).catch(()=>({uid:id,name:"?"}))));
    BD.friends=profs;BD.reqs=rq.docs.map(d=>({uid:d.id,...d.data()}));BD.battles=bt.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.t||0)-(a.t||0));BD.load=Date.now();
    const kw=bdKw(),need=new Set();for(const b of BD.battles){if(b.st!=="active"&&b.st!=="done")continue;for(let i=0;i<b.weeks;i++){const k=bdKwAdd(b.kw0,i);if(k>kw)break;for(const u of b.p){need.add(u+"|"+k);need.add(u+"|"+bdKwAdd(k,-1))}}}
    await Promise.all([...need].filter(x=>!BD.wk[x]||x.endsWith(kw)).map(x=>{const[u,k]=x.split("|");return fs.doc("profiles/"+u+"/weeks/"+k).get().then(d=>{BD.wk[x]=d.exists?d.data():{}}).catch(()=>{BD.wk[x]={}})}));
    for(const b of BD.battles){if(b.st==="active"&&bdKwAdd(b.kw0,b.weeks)<=kw){try{await fs.doc("battles/"+b.id).update({st:"done"});b.st="done"}catch(_){}}}}
  catch(e){console.warn("bdLoad",e);BD.err=e&&e.code==="permission-denied"?"rules":"net"}
  BD.busy=false;try{evNotify()}catch(_){}if(tab==="bud")renderBud();bdAutoScene()}
/* Auswertung */
/* Eigene Werte der laufenden Woche immer live rechnen (nicht erst nach dem Hochladen) */
let BD_LIVE=null;/* Eigene Werte immer live aus den eigenen Daten – für jede Woche, nicht nur die laufende */
let BD_LIVEM={};function bdLive(kw){const c=BD_LIVEM[kw];if(c&&Date.now()-c.t<5000)return c.s;let s={};try{s=bdWeekStats(kw)}catch(_){}BD_LIVEM[kw]={t:Date.now(),s};return s}
function bdScore(c,u,kw,W){W=W||(u===bdMe()&&kw?bdLive(kw):BD.wk[u+"|"+kw]||{});const P=BD.wk[u+"|"+bdKwAdd(kw,-1)]||{},F=Number.isFinite;
  if(c.c==="pct")return W.pct&&F(W.pct[c.k])?W.pct[c.k]:null;
  if(c.c==="vbt")return W.vbt&&F(W.vbt[c.k])?W.vbt[c.k]:null;
  if(c.c==="sets")return F(W.sets)?W.sets:null;
  if(c.c==="prs")return F(W.prs)?W.prs:null;
  if(c.c==="dots"){if("dg" in W)return F(W.dg)?W.dg:null;return F(W.dots)&&F(P.dots)?Math.max(0,Math.round((W.dots-P.dots)*10)/10):null}
  if(c.c==="goal")return F(W.goal)&&F(P.goal)?Math.round((W.goal-P.goal)*10)/10:null;return null}
/* Seit Beginn der Fehde: Bestwerte vom ersten Montag bis jetzt (bzw. bis zum Ende) */
function bdG0(b,g){if(!Number.isFinite(g))return null;S.bdG0=S.bdG0||{};if(!(b.id in S.bdG0)){S.bdG0[b.id]=g;queue("state")}return Math.round((g-S.bdG0[b.id])*10)/10}
/* Zeiträume einer Fehde: ganz (key = kw0), Monate = Blöcke à 4 Battle-Wochen (key = m<kw>_<n>) */
function bdRngKey(b,k0,n){return k0===b.kw0&&n===b.weeks?b.kw0:"m"+k0+"_"+n}
function bdMonths(b){const M=[];for(let i=0;i<b.weeks;i+=4)M.push({i:i/4+1,k0:bdKwAdd(b.kw0,i),n:Math.min(4,b.weeks-i)});return M}
function bdRngCalc(b,k0,n){const s=bdPeriodStats(fISO(bdKwStart(k0)),fISO(bdKwStart(bdKwAdd(k0,n))));if(k0===b.kw0&&n===b.weeks)s.gd=bdG0(b,s.goal);return s}
function bdPerCalc(b){return bdRngCalc(b,b.kw0,b.weeks)}
let BD_LIVEP={};function bdRngMine(b,k0,n){const k=b.id+"|"+k0+"|"+n,c=BD_LIVEP[k];if(c&&Date.now()-c.t<5000)return c.s;let s={};try{s=bdRngCalc(b,k0,n)}catch(_){}BD_LIVEP[k]={t:Date.now(),s};return s}
function bdPerMine(b){return bdRngMine(b,b.kw0,b.weeks)}
function bdRngOf(b,u,k0,n){if(u===bdMe())return bdRngMine(b,k0,n);const key=bdRngKey(b,k0,n),kw=bdKw(),last=bdKwAdd(k0,n-1),k=kw<=last?kw:last;for(let x=k;x>=k0;x=bdKwAdd(x,-1)){const W=BD.wk[u+"|"+x];if(W&&W.per&&W.per[key])return W.per[key]}return null}
function bdPerOf(b,u){return bdRngOf(b,u,b.kw0,b.weeks)}
/* Wertung eines Zeitraums: Kategorien aus den Bestwerten im Zeitraum + gewonnene Wochen */
function bdEvalRange(b,k0,n){const[a,c]=b.p,A=bdRngOf(b,a,k0,n)||{},C=bdRngOf(b,c,k0,n)||{};let wa=0,wc=0;
  const sc=(ct,u,W)=>ct.c==="goal"?(Number.isFinite(W.gd)?W.gd:null):bdScore(ct,u,"",W),rows=b.cats.map(ct=>{if(ct.c==="vbt")return bdVbtRow(ct,A,C,a,c,true);const x=sc(ct,a,A),y=sc(ct,c,C);let win=null;if(x!=null||y!=null){const X=x??-Infinity,Y=y??-Infinity;if(X>Y)win=a;else if(Y>X)win=c}return{ct,x,y,win,pts:win?1:0}});({wa,wc}=bdTally(rows,a,c));
  const kw=bdKw();let ga=0,gc=0,gd=0;for(let i=0;i<n;i++){const k=bdKwAdd(k0,i);if(k>=kw)break;gd++;const w=bdEval(b,k).win;if(w===a)ga++;else if(w===c)gc++}
  const win=ga>gc?a:gc>ga?c:wa>wc?a:wc>wa?c:null;return{rows,wa,wc,ga,gc,gd,win,miss:[a,c].filter(u=>!bdRngOf(b,u,k0,n))}}
function bdEvalAll(b){return bdEvalRange(b,b.kw0,b.weeks)}
function bdW(u,kw){return u===bdMe()?bdLive(kw):BD.wk[u+"|"+kw]||{}}
/* VBT-Duell. Woche: schnellster Satz ab 70 % – schneller gewinnt; schneller, aber bei weniger % = ½ Punkt; unter 70 % = ungültig (grau).
   Monat/Ende: Ø m/s in denselben 5-%-Bereichen (nur Bereiche, in denen beide Sätze haben). */
function bdVF(W,g){const f=W.vbtF&&W.vbtF[g];if(f)return f;return W.vbt&&Number.isFinite(W.vbt[g])?{mv:W.vbt[g],pc:null,ok:true,old:true}:null}
const bdVS=f=>f?`${vaF2(f.mv)} m/s${f.pc!=null?`<small class="vpc">${f.ok?"":"ungültig · "}${f.pc} %</small>`:""}`:"–";
function bdVbtRow(ct,A,C,a,c,rng){const g=ct.k;
  if(rng){const BA=A.vbtB&&A.vbtB[g],BC=C.vbtB&&C.vbtB[g];if(BA&&BC){const sh=Object.keys(BA).filter(k=>BC[k]).map(Number).sort((p,q)=>p-q);if(sh.length){const av=B=>sh.reduce((t,k)=>t+B[k][0]/B[k][1],0)/sh.length,x=av(BA),y=av(BC),lb=sh[0]===sh[sh.length-1]?(sh[0]>=100?"≥100 %":sh[0]+"–"+(sh[0]+5)+" %"):sh[0]+"–"+Math.min(105,sh[sh.length-1]+5)+" %";
    const win=x>y+1e-9?a:y>x+1e-9?c:null;const f=v=>`Ø ${vaF2(v)} m/s<small class="vpc">${lb}</small>`;return{ct,x,y,win,pts:win?1:0,xs:f(x),ys:f(y)}}}}
  const X=bdVF(A,g),Y=bdVF(C,g);let win=null,pts=0;const vx=X&&X.ok,vy=Y&&Y.ok;
  if(vx&&!vy){win=a;pts=1}else if(vy&&!vx){win=c;pts=1}else if(vx&&vy){if(X.mv>Y.mv+1e-9)win=a;else if(Y.mv>X.mv+1e-9)win=c;if(win){const Wn=win===a?X:Y,Ls=win===a?Y:X;pts=Wn.pc!=null&&Ls.pc!=null&&Wn.pc<Ls.pc?.5:1}}
  return{ct,x:X?X.mv:null,y:Y?Y.mv:null,X,Y,win,pts,xs:bdVS(X)+(win===a&&pts===.5?'<small class="vpc">½ Punkt</small>':""),ys:bdVS(Y)+(win===c&&pts===.5?'<small class="vpc">½ Punkt</small>':""),xg:X&&!X.ok,yg:Y&&!Y.ok}}
function bdTally(rows,a,c){let wa=0,wc=0;for(const r of rows){const p=r.pts??(r.win?1:0);if(r.win===a)wa+=p;else if(r.win===c)wc+=p}return{wa,wc}}
function bdEval(b,kw){const[a,c]=b.p,A=bdW(a,kw),C=bdW(c,kw);const rows=b.cats.map(ct=>{if(ct.c==="vbt")return bdVbtRow(ct,A,C,a,c,false);const x=bdScore(ct,a,kw),y=bdScore(ct,c,kw);let win=null;if(x!=null||y!=null){const X=x??-Infinity,Y=y??-Infinity;if(X>Y)win=a;else if(Y>X)win=c}return{ct,x,y,win,pts:win?1:0}});
  const{wa,wc}=bdTally(rows,a,c);return{rows,wa,wc,win:wa>wc?a:wc>wa?c:null}}
const bdCatLbl=ct=>ct.c==="pct"?`${BD_CAT.pct} · ${ct.k[0]==="x"?exName(ct.k.slice(2)):LN[ct.k]}`:ct.c==="vbt"?`${BD_CAT.vbt} · ${LN[ct.k]}`:BD_CAT[ct.c];
const bdFmt=(ct,v)=>v==null?"–":ct.c==="pct"?(v>0?"+":"")+fmt(v)+" %":ct.c==="vbt"?vaF2(v)+" m/s":ct.c==="dots"||ct.c==="goal"?(v>0?"+":"")+fmt(v):String(v);
function bdProf(u){if(u===bdMe())return{uid:u,name:S.prof.name,img:S.prof.img,stats:bdMyStats()};return BD.friends.find(f=>f.uid===u)||{uid:u,name:"?"}}
const bdAv=(p,cls)=>p&&p.img?`<img class="bdAv ${cls||""}" src="${esc(p.img)}" alt="">`:`<span class="bdAv bdAv0 ${cls||""}">${esc(((p&&p.name)||"?").slice(0,1).toUpperCase())}</span>`;
/* Ergebnis-Szene – sehen beide */


/* Was fehlt noch, um diese Woche vorbeizuziehen? (bei Gleichstand: knapp vorbei) */
function bdNeed(ct,x,y,St){const L=ct.k&&LN[ct.k]?LN[ct.k]:"";
  if(ct.c==="sets"){const n=y-(x||0)+1;return`${n} ${n>1?"Sätze":"Satz"} mehr eintragen`}
  if(ct.c==="prs"){const n=y-(x||0)+1;return`${n} ${n>1?"neue Bestwerte":"neuer Bestwert"} (e1RM bzw. bester Satz einer Übung)`}
  if(ct.c==="pct"){const r=St.ref&&St.ref[ct.k];if(!isFinite(r))return"Noch kein Vergleichswert aus den Vorwochen.";const t=r*(1+Math.max(0,y)/100);
    return ct.k[0]==="x"?`Bestwert um mehr als ${fmt(y)} % übertreffen (über ${fmt(Math.ceil(t*10)/10)})`:`e1RM über ${fmt(Math.ceil(t*2)/2)} kg (dein bisheriger Bestwert ${fmt(r)} kg)`}
  if(ct.c==="vbt"){const n=(St.vbtN||{})[ct.k]||0,a=x||0,m=y*(n+1)-n*a+.005,R=(St.vref||{})[ct.k],rg=isFinite(R)?` mit ${fmt(Math.ceil(R*.7/2.5)*2.5)}–${fmt(Math.floor(R*.85/2.5)*2.5)} kg`:"";
    return m>1.2?`mit einem Satz kaum aufzuholen – mehrere schnelle Sätze${rg} nötig (Ø über ${vaF2(y)} m/s)`:`nächster Satz${rg} schneller als ${vaF2(m)} m/s`}
  if(ct.c==="dots"){const need=y-(x||0)+.1,tot=St.tot,bw=St.bw;if(!Number.isFinite(tot)||!Number.isFinite(bw))return`Dots-Plus um ${fmt(Math.round(need*10)/10)} steigern (neue Bestwerte in Kniebeuge, Bank oder Kreuzheben)`;const d0=dotsOf(tot,bw);let dk=0;while(dk<100&&dotsOf(tot+dk,bw)-d0<need)dk+=.5;return`Total-e1RM um ca. ${fmt(dk)} kg steigern`}
  if(ct.c==="goal")return`Ziel-Fortschritt um ${fmt(Math.round((y-(x||0)+.1)*10)/10)} Punkte steigern`;return""}
/* „Letzter Tag“ = am letzten Trainingstag des Plans (T5) wurde in dieser Kalenderwoche schon ein Gewicht eingetragen */
function bdLastDay(kw){const s0=fISO(bdKwStart(kw)),s1=fISO(addDays(bdKwStart(kw),7));for(let w=1;w<=15;w++){let P;try{P=plan(w)}catch(_){continue}const d=P.days.length-1;if(d<0)continue;
  for(const it of P.days[d].items){const e=peek(w,d,it.k);if(e&&e.s&&e.s.some(q=>q&&q.w&&q.dt&&q.dt>=s0&&q.dt<s1))return true}}return false}
function bdNeedHTML(b,kw,R,all){const me=bdMe(),i=b.p.indexOf(me);if(i<0)return"";const o=bdProf(b.p[1-i]),St=all?bdPerMine(b):bdLive(kw),last=bdLastDay(kw),out=[];
  for(const r of R.rows){const mine=i?r.y:r.x,oth=i?r.x:r.y;if(oth==null)continue;if(r.win===me&&(r.pts??1)>=1)continue;if(r.ct.c!=="vbt"&&mine!=null&&mine>oth)continue;
    if(r.ct.c==="vbt"&&!all){const O=i?r.X:r.Y,R0=(St.vref||{})[r.ct.k];if(!O)continue;if(!O.ok&&!(i?r.Y:r.X))continue;const kg70=isFinite(R0)?Math.ceil(R0*.7/2.5)*2.5:NaN,kgO=isFinite(R0)&&O.pc!=null?Math.ceil(R0*O.pc/100/2.5)*2.5:NaN;
      out.push(`<li><b>${esc(bdCatLbl(r.ct))}:</b> ${O.ok?`ein Satz ab ${O.pc!=null?Math.max(70,O.pc)+" %":"70 %"}${isFinite(kgO)?" (≥ "+fmt(Math.max(kgO,kg70))+" kg)":""} schneller als ${vaF2(O.mv)} m/s – bei weniger % nur ½ Punkt`:`ein Satz ab 70 %${isFinite(kg70)?" (≥ "+fmt(kg70)+" kg)":""} mit m/s eintragen`}</li>`);continue}
    if(r.ct.c==="vbt"&&all){out.push(`<li><b>${esc(bdCatLbl(r.ct))}:</b> in den gleichen %-Bereichen schneller werden (Sätze ab 70 % mit m/s eintragen)</li>`);continue}
    out.push(`<li><b>${esc(bdCatLbl(r.ct))}:</b> ${esc(bdNeed(r.ct,mine,oth,St))}</li>`)}
  if(!out.length)return`<p class="meta bdNeedOk">✓ Du liegst in allen Kategorien vorn${last?" – letzter Trainingstag der Woche läuft":""}.</p>`;
  return`<div class="bdNeed${last?" last":""}"><b>${last?"🔥 Letzter Trainingstag – so schlägst du "+esc(o.name||"?")+" diese Woche noch:":(all?"So ziehst du seit Beginn der Fehde an ":"So ziehst du diese Woche an ")+esc(o.name||"?")+" vorbei:"}</b><ul>${out.join("")}</ul></div>`}
