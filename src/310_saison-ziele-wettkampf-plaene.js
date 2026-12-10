/* ---------- Saison: Ziele, Wettkampf, Pläne, Archiv, Export ---------- */
function weekDots(){const c=curCyc(),st=pDate(c.start),nowW=st?Math.floor((new Date()-st)/6048e5)+1:null;let h=`<div class="wdots">`;
  for(let w=1;w<=15;w++){let done=false;plan(w).days.forEach((dd,d)=>{if(dayState(w,d).done)done=true});const I=wkInfo(w);
    h+=`${w>1&&(w-1)%5===0?'<i class="sep"></i>':""}<span class="wd${done?" on":""}${w===nowW?" now":""}${I.deload?" dl":""}" title="Woche ${w}">${w}</span>`}
  return h+`</div>`}
let EDG=null;
const LN={sq:"Kniebeuge",bp:"Bank",dl:"Kreuzheben",tot:"Total"};
function goalsInit(){if(S.gInit)return;S.goals=S.goals||[];const tg=num(S.totGoal);S.goals.unshift({id:"tot",lift:"tot",kg:isFinite(tg)?tg:"",n:"Total"},{id:"big",lift:BIG_GOAL.lift,mult:BIG_GOAL.mult,n:BIG_GOAL.n});S.gInit=1;queue("state")}
/* DOTS (Tim Konertz 2019) */
function dotsDen(bw,sex){if(!isFinite(bw))return NaN;const m=sex!=="w",x=Math.max(40,Math.min(m?210:150,bw)),[a,b,c,d,e]=m?[-0.000001093,0.0007391293,-0.1918759221,24.0900756,-307.75076]:[-0.0000010706,0.0005158568,-0.1126655495,13.6175032,-57.96288];return a*x**4+b*x**3+c*x**2+d*x+e}
/* Geschlecht & Klasse kommen aus dem letzten Wettkampf (eingetragene Klasse; sonst aus Körpergewicht + offiziellen DOTS erkannt) */
let MCX=null;
function meetClsOf(m){if(!m)return null;if(m.cls&&/^[mw]\|/.test(m.cls)){const[sex,cls]=m.cls.split("|");return{sex,cls}}
  const bw=num(m.bw),d=num(m.dots);if(!isFinite(bw)||!isFinite(d))return null;let t=0;for(const l of["sq","bp","dl"]){let b=NaN;((m.a||{})[l]||[]).forEach(x=>{const kg=num(x&&x.kg);if(isFinite(kg)&&mValid(x)&&!(kg<=b))b=kg});if(!isFinite(b))return null;t+=b}
  const dm=t*500/dotsDen(bw,"m"),dw=t*500/dotsDen(bw,"w"),sex=Math.abs(dm-d)<=Math.abs(dw-d)?"m":"w",k=bwClass(bw,sex);return{sex,cls:isFinite(k.lim)?String(k.c):k.c+"+",auto:1}}
function lastMeetCls(){if(MCX&&Date.now()-MCX.t<400)return MCX.v;let v=null;try{const M=(S.meets||[]).filter(m=>m.fed!=="other"&&m.date).sort((a,b)=>a.date<b.date?1:-1);for(const m of M){const c=meetClsOf(m);if(c){v=c;break}}}catch(_){}MCX={t:Date.now(),v};return v}
const SEX=()=>{const lc=(typeof S!=="undefined"&&S)?lastMeetCls():null;if(lc)return lc.sex;return BODY.sex||((typeof isSv==="function"&&isSv())||(typeof iaOwner==="function"&&!iaOwner()&&/svea/i.test(((typeof S!=="undefined"&&S&&S.prof)||{}).name||""))?"w":DEFSEX)};
const dotsOf=(t,bw)=>isFinite(t)&&t>0?t*500/dotsDen(bw,SEX()):NaN;
const totFor=(pts,bw)=>isFinite(pts)?pts*dotsDen(bw,SEX())/500:NaN;
const UN=l=>l==="dots"?"Pkt":"kg";
LN.dots="DOTS";
function realBest(){const P=S.pb||{},r={sq:num(P.sq),bp:num(P.bp),dl:num(P.dl)};let tot=num(P.tot),bw=num(S.set.bw),comp=num(P.tot);
  for(const l of["sq","bp","dl"]){const v=trainedKg(l);if(isFinite(v)&&!(v<=r[l]))r[l]=v}
  {const t=r.sq+r.bp+r.dl;if(isFinite(t)&&!(t<=tot))tot=t}
  let dots=Math.max(...[num(P.dots),dotsOf(tot,isFinite(num(P.bw))?num(P.bw):bw)].filter(isFinite),-Infinity);
  for(const m of(S.meets||[])){const c=meetCalc(m);for(const l of["sq","bp","dl"])if(isFinite(c[l])&&!(c[l]<=r[l]))r[l]=c[l];if(isFinite(c.tot)){if(!(c.tot<=tot))tot=c.tot;if(!(c.tot<=comp))comp=c.tot}if(isFinite(c.dots)&&!(c.dots<=dots))dots=c.dots}
  for(let w=1;w<=15;w++)plan(w).days.forEach((dd,d)=>{const day={};dd.items.forEach(it=>{if(it.t!=="att")return;const e=peek(w,d,it.k);(e&&e.s||[]).forEach(q=>{if(q&&q.ok==="1"&&isFinite(num(q.w))){const v=num(q.w);if(!(v<=r[it.lift]))r[it.lift]=v;if(!(v<=day[it.lift]))day[it.lift]=v}})});
    if(["sq","bp","dl"].every(l=>isFinite(day[l]))){const t=day.sq+day.bp+day.dl;if(!(t<=tot))tot=t;if(!(t<=comp))comp=t;const dp=dotsOf(t,bw);if(dp>dots)dots=dp}});
  return{...r,tot,comp,dots:isFinite(dots)?dots:NaN}}
function expTot(){const E=bestAll();return["sq","bp","dl"].every(l=>isFinite(E[l]))?E.sq+E.bp+E.dl:NaN}
function trainedKg(l){let m=num((S.bestKgArch||{})[l]);const g=num((S.gym||{})[l]);if(isFinite(g)&&!(g<=m))m=g;for(let x=1;x<=15;x++)plan(x).days.forEach((dd,y)=>dd.items.forEach(it=>{if(it.lift!==l||!(it.t==="top"||it.t==="bo"||it.t==="att"))return;const e=peek(x,y,it.k);(e&&e.s||[]).forEach(st=>{const v=num(st&&st.w);if(it.t==="att"&&!(st&&st.ok==="1"))return;if(isFinite(v)&&!(v<=m))m=v})}));return m}
function goalVals(){goalsInit();const R=realBest(),E=bestAll(),bw=num(S.set.bw),et=expTot();
  return(S.goals||[]).map(g=>{const xl=isXL(g.lift),cur=xl?exMaxKg(g.lift.slice(2)):R[g.lift],exp=xl?NaN:g.lift==="tot"?et:g.lift==="dots"?dotsOf(et,bw):E[g.lift];let kg=num(g.kg),auto=false;
    if(g.mult){kg=isFinite(bw)?r25(bw*num(g.mult)):NaN}else if((g.lift==="tot"||g.lift==="dots")&&!isFinite(kg)){const base=isFinite(cur)?cur:exp;kg=isFinite(base)?Math.ceil((base+1)/25)*25:NaN;auto=true}
    const P=x=>isFinite(x)&&kg>0?Math.min(100,x/kg*100):0;return{g,cur,exp,kg,auto,pc:P(cur),pe:P(exp)}})}
const gcol=l=>isXL(l)?"var(--ok)":l==="tot"||l==="dots"?"var(--acc)":"var(--lift)";
const REC={lr:"Landesrekord",dr:"Deutscher Rekord"};
const goalCol=g=>g.rec?"var(--gold)":gcol(g.lift);
const gOrd=g=>(g.rec?20:0)+({tot:0,dots:1,sq:2,bp:3,dl:4}[g.lift]??5);
function goalBars(){const V=goalVals(),bw=num(S.set.bw);if(!V.length)return`<p class="meta">Noch keine Ziele – unten eins anlegen.</p>`;
  return`<div class="glist">${V.slice().sort((a,b)=>gOrd(a.g)-gOrd(b.g)).map(({g,cur,exp,kg,auto,pc,pe})=>{const col=goalCol(g),hit=pc>=100,ed=String(EDG)===String(g.id),u=UN(g.lift),f=g.lift==="dots"?(x=>fmt(Math.round(x*10)/10)):(x=>fmt(r05(x)));
    let conv="";if(g.lift==="dots"&&isFinite(kg)&&isFinite(bw))conv=`<br><span class="gconv">= ${fmt(r05(totFor(kg,bw)))} kg Total bei ${fmt(bw)} kg Körpergewicht</span>`;
    if(g.lift==="tot"&&isFinite(kg)&&isFinite(bw))conv=`<br><span class="gconv">≈ ${fmt(Math.round(dotsOf(kg,bw)*10)/10)} DOTS bei ${fmt(bw)} kg Körpergewicht</span>`;
    return`<div class="gb${hit?" hit":""}${g.rec?" grec":""}" style="--lc:${col}">${hit?`<i class="gkn" aria-hidden="true">geknackt</i>`:""}<div class="gbh"><b>${g.rec?`<em class="rtag">${REC[g.rec]}</em>`:""}${esc(g.n||lnOf(g.lift))}</b><span class="gpc">${hit?"✓":isFinite(cur)?Math.round(pc)+" %":"–"}</span></div>
    <div class="gtr">${pe>pc?`<u style="width:${pe.toFixed(1)}%"></u>`:""}<i style="width:${pc.toFixed(1)}%"></i><s style="left:50%"></s><s style="left:75%"></s><s style="left:90%"></s></div>
    <div class="gbf"><small><b>${isFinite(cur)?f(cur):"–"}</b> / ${isFinite(kg)?f(kg):"–"} ${u}${g.mult?" ("+fmt(num(g.mult))+" × Körpergewicht)":""}${auto?" · auto":""}${!hit&&isFinite(cur)&&isFinite(kg)?" · noch "+f(kg-cur):""}${conv}${isFinite(exp)?`<br><span class="gexp">erwartet (e1RM): ${f(exp)} ${u}</span>`:""}</small><button class="lnk" data-gedit="${g.id}">${ed?"schließen":"bearbeiten"}</button></div>
    ${ed?`<div class="gedit"><input id="geN" value="${esc(g.n||"")}" placeholder="Name" aria-label="Name"><select id="geL" aria-label="Lift">${["sq","bp","dl","tot","dots"].map(l=>`<option value="${l}"${g.lift===l?" selected":""}>${LN[l]}</option>`).join("")}${accOpts(g.lift)}</select><select id="geR" aria-label="Rekord"><option value="">normales Ziel</option>${Object.entries(REC).map(([k,v])=>`<option value="${k}"${g.rec===k?" selected":""}>${v}</option>`).join("")}</select><select id="geM" aria-label="Art des Ziels"><option value="kg"${g.mult?"":" selected"}>feste Zahl</option><option value="x"${g.mult?" selected":""}>× Körpergewicht</option></select><input id="geK" inputmode="decimal" value="${esc(g.mult?g.mult:(g.kg??""))}" placeholder="${g.lift==="tot"||g.lift==="dots"?"leer = auto":"kg oder Faktor"}" aria-label="Zielwert"><button class="btn" data-gsave="${g.id}">Speichern</button><button class="btn sec" data-gdel="${g.id}">Entfernen</button></div>`:""}</div>`}).join("")}</div>`}
function scoreBox(){const R=realBest(),bw=num(S.set.bw),et=expTot(),P=S.pb||{},pbw=num(P.bw);
  const rd=R.dots,ed=dotsOf(et,bw),nowD=dotsOf(R.tot,bw);
  return`<div class="score"><div><small>Total · echt</small><b>${isFinite(R.tot)?fmt(R.tot):"–"}<span> kg</span></b><em>${isFinite(rd)?fmt(Math.round(rd*10)/10)+" DOTS"+(isFinite(num(P.dots))&&Math.abs(num(P.dots)-rd)<.05?" (offiziell)":isFinite(pbw)?" bei "+fmt(pbw)+" kg":""):"– DOTS"}</em>${isFinite(nowD)&&isFinite(bw)&&!(isFinite(pbw)&&Math.abs(pbw-bw)<.05)?`<em class="sub">heute bei ${fmt(bw)} kg: ${fmt(Math.round(nowD*10)/10)} DOTS</em>`:""}</div>
  <div><small>Erwartet · e1RM</small><b>${isFinite(et)?fmt(r05(et)):"–"}<span> kg</span></b><em>${isFinite(ed)?"≈ "+fmt(Math.round(ed*10)/10)+" DOTS":"– DOTS"}</em><em class="sub">${(()=>{const E=bestAll();return["sq","bp","dl"].map(l=>LN[l].slice(0,4)+". "+(isFinite(E[l])?fmt(r05(E[l])):"–")).join(" · ")})()}</em></div></div>`}
function pbBox(){const P=S.pb||{};
  return`<details class="pbx"${PBO||!["sq","bp","dl","tot"].some(l=>isFinite(num(P[l])))?" open":""}><summary><b>Echte Bestleistungen</b><small>Wettkampf / echte PRs</small></summary>${[["sq","Kniebeuge (kg)"],["bp","Bank (kg)"],["dl","Kreuzheben (kg)"],["tot","Total (kg)"],["bw","Körpergewicht beim Wettkampf (kg)"],["dots","DOTS (offiziell, optional)"]].map(([l,n])=>`<div class="fld"><label for="pb${l}">${n}</label><input id="pb${l}" inputmode="decimal" data-pb="${l}" value="${esc(P[l]??"")}"></div>`).join("")}<p class="meta">DOTS rechnet die App aus Total und Körpergewicht (Formel von Tim Konertz, ${SEX()==="w"?"Frauen":"Männer"}). Trägst du eine offizielle Zahl ein, zählt die höhere. Gültige Versuche am Wettkampftag in der App zählen automatisch mit.</p></details>`}
let PBO=false;
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.pb===undefined)return;PBO=true;S.pb=S.pb||{};const v=num(t.value);if(isFinite(v))S.pb[t.dataset.pb]=v;else delete S.pb[t.dataset.pb];queue("state");renderSaison();goalCheck()});
function goalCheck(show){if(typeof normCheck==="function")normCheck();if(!S.gInit)return;const V=goalVals();let ch=false,fx=null;for(const v of V){const hit=v.pc>=100&&isFinite(v.cur);const gk="goal|"+(v.g.id||v.g.n||v.g.lift)+"|"+v.kg;if(hit&&!v.g.hit){v.g.hit=today();ch=true;if(!fx)fx=v;evSet(gk,{type:"goal",txt:`Ziel geknackt: ${v.g.n||lnOf(v.g.lift)} ${fmt(v.kg)} ${UN(v.g.lift)}`})}else if(!hit&&v.g.hit){delete v.g.hit;ch=true;evDel(gk)}}if(ch)queue("state");if(fx&&fx.g.rec==="lr"&&typeof lrBeatCheck==="function"){setTimeout(lrBeatCheck,60);return}if(fx&&show!==false){if(tab==="saison"&&!document.querySelector("#prpop.show"))goalFx(fx);else{GPEND=fx;gTab();prGoalBtn()}}}
function gTab(){const t=document.querySelector("#tabs [data-tab=saison]");if(t)t.classList.toggle("gdue",!!GPEND)}
let GFXCUR=null;
function goalFx(v){let el=$("gfx");if(!el){el=document.createElement("div");el.id="gfx";el.className="gfx";el.setAttribute("role","dialog");document.body.appendChild(el);
    el.addEventListener("click",e=>{if(e.target.closest("[data-gfsave]")){gfSave();return}if(e.target.closest(".gfx-in")&&!e.target.closest("[data-gfx]"))return;el.classList.remove("show")})}
  const col=goalCol(v.g),dt=new Date().toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"});
  GFXCUR={n:v.g.n||lnOf(v.g.lift),kg:v.kg,u:UN(v.g.lift),dt,col:getComputedStyle(document.documentElement).getPropertyValue(col.replace(/var\((--[^)]+)\)/,"$1")).trim()||"#c9a234"};
  el.style.setProperty("--lc",col);
  el.innerHTML=`<div class="gfx-in"><b class="gfd">${dt}</b><small>Ziel</small><b class="gfx-n">${esc(GFXCUR.n)}</b><div class="gfx-kg">${fmt(v.kg)}<span> ${UN(v.g.lift)}</span></div><div class="gfx-st">geknackt!</div></div><div class="ppbar"><button class="btn" data-gfsave="1">Als Bild speichern</button><button class="btn sec" data-gfx="1">Schließen</button></div>`;
  el.classList.remove("show");void el.offsetWidth;el.classList.add("show")}
async function gfSave(){const P=GFXCUR;if(!P)return;if(P.kind==="rank")return rkSave(P);const W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");try{await document.fonts.ready}catch(e){}
  x.fillStyle="#0b0b0b";x.fillRect(0,0,W,H);x.textAlign="center";
  x.fillStyle="#e6e1d6";x.font="72px Anton,Oswald,Impact,sans-serif";x.fillText(P.dt,W/2,250);x.fillStyle="#a29e96";x.font="800 30px Inter,sans-serif";x.fillText("ZIEL",W/2,330);
  x.fillStyle="#e6e1d6";x.font="96px Anton,Oswald,Impact,sans-serif";let n=P.n.toUpperCase();while(x.measureText(n).width>960&&n.length>4)n=n.slice(0,-2);x.fillText(n,W/2,450);
  x.fillStyle=P.col;x.font="280px Anton,Oswald,Impact,sans-serif";const ks=fmt(P.kg);x.fillText(ks,W/2-40,760);const kw=x.measureText(ks).width;x.fillStyle="#a29e96";x.font="80px Anton,Oswald,Impact,sans-serif";x.textAlign="left";x.fillText(" "+P.u,W/2-40+kw/2,760);
  x.textAlign="center";x.save();x.translate(W/2,960);x.rotate(-7*Math.PI/180);x.fillStyle="#e0362c";x.shadowColor="rgba(224,54,44,.6)";x.shadowBlur=22;x.font="150px 'Sedgwick Ave Display','Permanent Marker',cursive";x.fillText("geknackt!",0,0);x.restore();
  x.fillStyle="#e6e1d6";x.font="44px Anton,Oswald,Impact,sans-serif";x.fillText(((S.txt||{}).title||"").toUpperCase(),W/2,1220);
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));const data=new Uint8Array(await blob.arrayBuffer());
  try{await dlSave("Ziel geknackt "+P.n.replace(/[^\wäöüÄÖÜß .-]/g,"")+" "+P.dt.replace(/\./g,"-")+".png",data);toast("Gespeichert","Bild liegt in deinen Downloads")}catch(e){toast("Speichern geht hier nicht","Mach einfach einen Screenshot – die Grafik bleibt offen")}}
