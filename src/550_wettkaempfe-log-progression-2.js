/* Landesrekorde Schleswig-Holstein (BVDK-Rekordliste der Landesverbände, Classic) – Abstand zur eigenen Leistung */
let LRO=false;
document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("lrec"))LRO=e.target.open},true);
function lrBest(){const r={sq:NaN,bp:NaN,dl:NaN,tot:NaN};for(const m of(S.meets||[])){if(!isIPF(m))continue;const c=meetCalc(m);for(const l of["sq","bp","dl","tot"])if(isFinite(c[l])&&!(c[l]<=r[l]))r[l]=c[l]}return r}
/* Benachrichtigung, wenn sich Landesrekorde in der eigenen Klasse ändern (Vergleich mit dem zuletzt gesehenen Stand je Nutzer) */
const LRN={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben",tot:"Total"};
function lrKeys(){const sex=SEX(),G=LREC[sex]||{},ak=G[S.lrAk]?S.lrAk:"Aktive",my=normCls(),CL=Object.keys(NORM[sex]),sel=CL.includes(String(S.lrCls))?String(S.lrCls):my;return{sex,G,K:[...new Set([ak+"|"+my,ak+"|"+sel])]}}
function lrCheck(){try{if(typeof LREC==="undefined")return;const{sex,G,K}=lrKeys(),cur={};
  for(const k of K){const[ak,c]=k.split("|");const R=G[ak]&&G[ak].c[c]||{};cur[k]={};for(const l in R)cur[k][l]=R[l].slice(0,3)}
  const sn=S.lrSnap;if(!sn||sn.sex!==sex){S.lrSnap={sex,stand:LREC.stand,r:cur};queue("state");return}
  const D=[];for(const k of K){if(!sn.r[k])continue;const[ak,c]=k.split("|");for(const l of["sq","bp","dl","tot"]){const o=sn.r[k][l],n=cur[k][l];if(!n)continue;if(!o||o[0]!==n[0]||o[1]!==n[1])D.push({sex,ak,c,cn:c.includes("+")?"+"+c.replace("+",""):"−"+c,l,o:o||null,n,seen:today(),stand:LREC.stand})}}
  const same=JSON.stringify(sn.r)===JSON.stringify(cur)&&sn.stand===LREC.stand;
  if(!same){S.lrSnap={sex,stand:LREC.stand,r:Object.assign({},sn.r,cur)};if(D.length)S.lrLog=(S.lrLog||[]).concat(D).slice(-40);queue("state")}
  if(D.length)lrNote(D);else lrBeatCheck();normCheck()}catch(e){console.warn("lrCheck",e)}}
/* Epische Rekord-Szene: "upd" = Rekordliste geändert, "beat" = eigener PR über dem Rekord (nur Motivation, ändert nichts) */
/* Epische Szenen: upd = Rekordliste geändert, beat = PR über Landesrekord, norm = DM-Norm erreicht. o.demo = Vorschau, speichert nichts. Mehrere Szenen laufen nacheinander. */
let LRQ=[];
function lrFx(o){let el=$("lrfx");const isLR=m=>m==="beat"||m==="upd";
  /* Landesrekord hat Vorrang: Norm-Szene entfällt, wenn gleichzeitig ein Rekord kommt */
  if(o.mode==="norm"&&!o.demo&&((el&&el.classList.contains("show")&&isLR(el.dataset.m))||LRQ.some(q=>isLR(q.mode))))return;
  if(el&&el.classList.contains("show")){if(isLR(o.mode)&&el.dataset.m==="norm"&&!el.dataset.demo){LRQ=LRQ.filter(q=>q.mode!=="norm")}else{LRQ.push(o);return}}
  if(isLR(o.mode))LRQ=LRQ.filter(q=>q.mode!=="norm"||q.demo);
  if(!el){el=document.createElement("div");el.id="lrfx";el.setAttribute("role","dialog");document.body.appendChild(el);
    el.addEventListener("click",e=>{const a=e.target.closest("[data-lrn]");if(!a)return;const v=a.dataset.lrn;
      if(v.startsWith("go|")){const id=v.slice(3);lrFxClose();show("saison");setTimeout(()=>{const c=$(id);if(c){c.open=true;c.scrollIntoView({behavior:"smooth",block:"start"})}},250);return}
      if(v.startsWith("goal|")){const[,l,kg]=v.split("|");lrSetGoal(l,+kg);queue("state");a.outerHTML=`<span class="lrset">✓ Ziel ${fmt(+kg)} kg</span>`;if(tab==="saison")reSaison();return}
      lrFxClose()})}
  const M=o.mode,B=M==="beat",NM=M==="norm",N=B?3:NM?2:1,col=()=>{const r=Math.random();return NM?(r<.45?"#fffaf0":r<.75?"#e6e1d6":r<.92?"#d0342c":"var(--gold)"):(r<.75?"var(--gold)":B&&r<.88?"#c0302a":"#fff3c4")},
    sp=k=>Array.from({length:B?46:NM?40:34},()=>{const a=Math.random()*Math.PI*2,r=120+Math.random()*(B?380:NM?320:260);return`<i style="--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r*.8-40).toFixed(0)}px;--s:${(.5+Math.random()*1.3).toFixed(2)};--d:${(k*.75+1.45+Math.random()*.15).toFixed(2)}s;--c:${col()}"></i>`}).join("");
  {const gx=$("gfx");if(gx)gx.classList.remove("show")}el.className="lrfx "+M;el.dataset.m=M;el.dataset.demo=o.demo?"1":"";
  const head=o.head||(B?"Über dem Rekord!":"Neuer Landesrekord"),sub=o.sub||(B?"Dein PR schlägt den Landesrekord":"BVDK-Liste · Stand "+(o.stand||"")),
    tape=o.tape||("Landesrekord · "+o.lift+" "+o.cls+" kg"),stamp=o.stamp||(B?"Rekordniveau":"Neuer Rekord"),stamp2=o.stamp2!==undefined?o.stamp2:(B?"Inoffiziell":""),go=o.go===undefined?(B?"":"sec-lrec|Zu den Rekorden"):o.go;
  el.innerHTML=`<div class="lrfx-bg"></div><div class="lrfx-rays"></div><div class="lrfx-flash"></div>${B?`<div class="lrfx-strobe"></div>`:""}${o.demo?`<i class="lrfx-demo">Vorschau · wird nicht gespeichert</i>`:""}
  <div class="lrfx-stage">
   <div class="lrfx-head"><b>${esc(head)}</b><small>${esc(sub)}</small></div>
   <div class="lrfx-paper"><i class="lrtape">${esc(tape)}</i>
    <div class="lrfx-old"><span>${esc(o.oldName)}</span><b>${fmt(o.oldVal)} kg</b>
     <svg viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="lrrough"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="9"/></filter></defs><path class="s1" d="M-4 38 C70 30 140 44 210 30 S 280 34 306 24"/><path class="s2" d="M-4 22 C80 30 150 18 220 34 S 285 30 306 40"/></svg></div>
    <div class="lrfx-new"><span>${esc(o.newName)}</span><b><em data-cnt="${o.from??o.oldVal}|${o.newVal}">${fmt(o.from??o.oldVal)}</em> kg</b></div>
    <div class="lrfx-stamp">${esc(stamp)}</div>${stamp2?`<div class="lrfx-stamp2">${esc(stamp2)}</div>`:""}
   </div>
   <div class="lrfx-sparks">${Array.from({length:N},(_,k)=>sp(k)).join("")}</div>
   <div class="lrfx-info">${o.info||""}</div>
   <div class="lrfx-btns">${o.btns||""}<button class="btn sec" data-lrn="x">Weiter</button>${go?`<button class="btn lrgo" data-lrn="go|${go.split("|")[0]}">${esc(go.split("|")[1])}</button>`:""}</div>
  </div>`;
  el.classList.remove("show");void el.offsetWidth;el.classList.add("show");document.body.style.overflow="hidden";
  try{navigator.vibrate&&navigator.vibrate(B?[80,60,80,60,200,80,300]:NM?[60,40,60,40,220]:[60,40,160])}catch(_){}
  const c=el.querySelector("[data-cnt]");if(c){const[f,t]=c.dataset.cnt.split("|").map(Number),t0=performance.now()+1450,du=B?1100:900;
    const step=n=>{const k=Math.min(1,Math.max(0,(n-t0)/du)),v=f+(t-f)*(1-Math.pow(1-k,3));c.textContent=fmt(Math.round(v*2)/2);if(k<1&&el.classList.contains("show"))requestAnimationFrame(step);else c.textContent=fmt(t)};requestAnimationFrame(step)}}
function lrFxClose(){const el=$("lrfx");if(el)el.classList.remove("show");document.body.style.overflow="";if(LRQ.length)setTimeout(()=>lrFx(LRQ.shift()),380)}
/* DM-Norm erreicht: Wettkampf (BVDK, 12 Monate), Gym-Total, e1RM-Total – je Klasse einmal; fällt der Wert wieder unter die Norm (z. B. Spaßeintrag gelöscht), wird es zurückgesetzt */
const NKIND={comp:["Wettkampf-Total","Qualifiziert für die DM","Norm erfüllt"],gym:["Gym-Total","Norm-Niveau im Gym","Gym"],e1:["e1RM-Total","Norm-Niveau laut e1RM","e1RM"]};
function normVals(){return{comp:ipfBest12().tot,gym:gymTot(),e1:expTot()}}
function normCheck(){try{lrBeatCheck()}catch(_){}try{if(!S.sexFix){S.sexFix=1;if(iaOwner()&&BODY.sex==="w"){delete BODY.sex;queue("body")}MCX=null;queue("state")}{const C=Object.keys(NORM[SEX()]);for(const k of Object.keys(S.normHit||{}))if(!C.includes(k.split("|")[0])){delete S.normHit[k];queue("state")}}const sex=SEX(),cls=normCls(),n=NORM[sex][cls];if(!isFinite(n))return;const V=normVals(),init=!S.normInit;S.normHit=S.normHit||{};let ch=init,hits=[];
  for(const k of["comp","gym","e1"]){const key=cls+"|"+k,v=V[k];if(isFinite(v)&&v>=n){if(!S.normHit[key]){S.normHit[key]={d:today(),v};ch=true;if(!init)hits.push(k)}}else if(S.normHit[key]){delete S.normHit[key];ch=true}}
  if(init)S.normInit=1;if(ch)queue("state");if(hits.length)normShow(hits[0],V,n,cls,hits.slice(1))}catch(e){console.warn("normCheck",e)}}
function normShow(k,V,n,cls,more,demo){const cl=cls.includes("+")?"+"+cls.replace("+",""):"−"+cls,v=V[k],K=NKIND[k];
  lrFx({mode:"norm",demo,head:k==="comp"?"DM-Norm geknackt!":"DM-Norm geknackt",sub:K[0]+" · Aktive Classic "+cl+" kg",tape:"DM-Norm · "+cl+" kg · "+K[0],oldName:"Norm",oldVal:n,newName:demo?"Vorschau":"Du",newVal:v,from:n,stamp:K[1],stamp2:k==="comp"?"":K[2],go:"sec-norm|Zur Norm",
    info:`<p><b>${fmt(Math.round(v*10)/10)} kg</b> ${K[0]} – Norm ${fmt(n)} kg${v>n?` · <b>+${fmt(Math.round((v-n)*10)/10)} kg</b> drüber`:""}.</p><p>${k==="comp"?"Gilt für die DM, wenn der Wettkampf ein BVDK-Wettkampf in den 12 Monaten vor der DM war.":"Noch nicht offiziell – die Norm zählt nur auf einem BVDK-Wettkampf. Aber die Kraft ist da."}</p>${more&&more.length?`<p>Auch erreicht: ${more.map(x=>NKIND[x][0]).join(", ")}.</p>`:""}`})}
function lrNote(D){const d=D[0],B=lrBest(),me=B[d.l],g=(S.goals||[]).find(x=>x.rec==="lr"&&x.lift===d.l),need=d.n[0]+.5;
  const info=`<p>${esc(d.n[1])}${d.n[2]?` · aufgestellt am ${esc(d.n[2])}`:""}${d.o?` · vorher ${esc(d.o[1])}${d.o[2]?" ("+esc(d.o[2])+")":""}`:""}</p>${isFinite(me)?`<p>Dir fehlen jetzt <b>${fmt(Math.round((d.n[0]-me)*10)/10)} kg</b>.</p>`:""}${D.length>1?`<p>+ ${D.length-1} weitere Änderung${D.length>2?"en":""} – siehe „Änderungen“ bei den Rekorden.</p>`:""}`;
  lrFx({mode:"upd",lift:LRN[d.l],cls:d.cn,stand:d.stand,oldName:d.o?d.o[1]:"–",oldVal:d.o?d.o[0]:0,newName:d.n[1],newVal:d.n[0],info,btns:g&&num(g.kg)<need?`<button class="btn lrbtn" data-lrn="goal|${d.l}|${need}">Ziel auf ${fmt(need)} kg</button>`:""})}
function lrBeatCheck(){const sex=SEX(),G=LREC[sex]||{},ak=G[S.lrAk]?S.lrAk:"Aktive",my=normCls(),R=G[ak]&&G[ak].c[my];if(!R)return;
  const T=realBest(),M=lrBest(),init=!S.lrBeat;S.lrBeat=S.lrBeat||{};let best=null,ch=false;
  for(const l of["sq","bp","dl","tot"]){if(!R[l])continue;const rec=R[l][0],v=Math.max(...[T[l],M[l]].filter(isFinite),-Infinity);const k=ak+"|"+my+"|"+l;if(!(v>rec)){if(S.lrBeat[k]!=null){delete S.lrBeat[k];ch=true}continue}if(num(S.lrBeat[k])>=v){if(num(S.lrBeat[k])>v){S.lrBeat[k]=v;ch=true}continue}S.lrBeat[k]=v;ch=true;if(!init&&(!best||v-rec>best.v-best.rec))best={l,v,rec,r:R[l],comp:M[l]>rec}}
  if(init||ch)queue("state");if(!best)return;lrBeatShow(best,my)}
function lrBeatLift(l,kg){try{const sex=SEX(),G=LREC[sex]||{},ak=G[S.lrAk]?S.lrAk:"Aktive",my=normCls(),R=G[ak]&&G[ak].c[my];if(!R||!R[l]||!(kg>R[l][0]))return false;
  S.lrBeat=S.lrBeat||{};const k=ak+"|"+my+"|"+l;if(num(S.lrBeat[k])>=kg)return false;S.lrBeat[k]=kg;queue("state");const pp=$("prpop");if(pp)pp.classList.remove("show");
  lrBeatShow({l,v:kg,rec:R[l][0],r:R[l],comp:false},my);return true}catch(e){console.warn(e);return false}}
function lrBeatShow(best,my){const cn=my.includes("+")?"+"+my.replace("+",""):"−"+my;
  lrFx({mode:"beat",lift:LRN[best.l],cls:cn,oldName:best.r[1],oldVal:best.rec,newName:"Du",newVal:best.v,
    info:`<p><b>+${fmt(Math.round((best.v-best.rec)*10)/10)} kg</b> über dem Landesrekord von ${esc(best.r[1])}.</p><p>${best.comp?"Wettkampf-Ergebnis – ob es als Rekord zählt, entscheidet der Verband. Die Liste in der App ändert sich erst, wenn der BVDK es einträgt.":"Training zählt nicht für die Rekordliste – die bleibt, wie sie ist. Aber du weißt jetzt: Das Ding gehört dir. Hol ihn dir auf dem Wettkampf."}</p>`})}
function lrecBox(sex,myCls){const G=LREC[sex]||{},AKS=Object.keys(G),ak=AKS.includes(S.lrAk)?S.lrAk:"Aktive",A=G[ak],CL=Object.keys(NORM[sex]),cls=CL.includes(String(S.lrCls))?String(S.lrCls):myCls,R=A&&A.c[cls],B=lrBest(),T=realBest(),lv=(S.cal||{}).lv||"Schleswig-Holstein",cn=c=>c.includes("+")?"+"+c.replace("+",""):"−"+c,cl=cn(cls),r1=x=>fmt(Math.round(x*10)/10);
  const L=[["sq","Kniebeuge"],["bp","Bankdrücken"],["dl","Kreuzheben"],["tot","Total"]];
  const gaps=R?L.filter(([l])=>R[l]&&isFinite(B[l])).map(([l,n])=>({n,g:R[l][0]-B[l]})).sort((a,b)=>a.g-b.g):[];
  const sm=!R?ak+" "+cl+" kg":gaps.length?(gaps[0].g<=0?"Rekord ✓ "+gaps[0].n:"am nächsten: "+gaps[0].n+" −"+r1(gaps[0].g)+" kg"):ak+" "+cl+" kg";
  let h=`<details class="card fx lrec" id="sec-lrec" data-fs="lrec"${foldO("lrec",true)?" open":""}><summary><h3>Landesrekorde SH</h3><small>${esc(sm)}</small></summary>`;
  h+=`<div class="lrsel"><div class="fld"><label for="lrA">Altersklasse</label><select id="lrA" data-lrak="ak">${AKS.map(a=>`<option value="${esc(a)}"${a===ak?" selected":""}>${esc(a)}</option>`).join("")}</select></div><div class="fld"><label for="lrC">Gewichtsklasse</label><select id="lrC" data-lrak="cls">${CL.map(c=>`<option value="${c}"${c===cls?" selected":""}>${cn(c)} kg${c===myCls?" (deine)":""}</option>`).join("")}</select></div></div>`;
  if(cls!==myCls)h+=`<p class="meta">Rekorde zählen nur in deiner Startklasse (${cn(myCls)} kg).</p>`;
  if(lv!=="Schleswig-Holstein")h+=`<p class="meta">Rekorde aus Schleswig-Holstein (Kalender: ${esc(lv)}).</p>`;
  if(!R)h+=`<p class="meta">Kein Classic-Rekord eingetragen – der erste gültige Versuch wäre Rekord.</p>`;
  else{h+=`<div class="lrgrid">`+L.map(([l,n])=>{const r=R[l];if(!r)return`<div class="tbr lrr" style="--lc:var(--gold)"><div class="gbh"><b><em class="rtag">Landesrekord</em>${n}</b><span class="gpc">–</span></div><div class="gbf"><small>Kein Rekord eingetragen.</small></div></div>`;
      const rec=r[0],b=B[l],t=Math.max(...[T[l],b].filter(isFinite),-Infinity),done=b>=rec,mx=Math.max(rec,isFinite(b)?b:0),pb=isFinite(b)?Math.min(100,b/mx*100):0,pt=isFinite(t)?Math.min(100,t/mx*100):0,pr=rec/mx*100,pc=isFinite(b)?Math.min(100,Math.round(b/rec*100)):null;
      return`<div class="tbr lrr${done?" lrok":""}" style="--lc:var(--gold)"><div class="gbh"><b><em class="rtag">Landesrekord</em>${n}</b><span class="gpc">${done?"✓":pc!=null?pc+" %":"–"}</span></div>
      <div class="lrgap"><b>${fmt(rec)}<small> kg</small></b><span>${isFinite(b)?`du ${fmt(b)} kg · `+(done?`<i class="lrck">Rekord ✓</i>`:`<em>−${r1(rec-b)} kg</em>`):"noch kein Wettkampfwert"}</span></div>
      <div class="gtr lrbar"><u style="width:${pt.toFixed(1)}%"></u><i style="width:${pb.toFixed(1)}%"></i>${!done&&isFinite(b)?`<em style="left:${pb.toFixed(1)}%;width:${(pr-pb).toFixed(1)}%"></em>`:""}<s style="left:${pr.toFixed(1)}%"></s></div>
      <div class="gbf"><small>${esc(r[1])}${r[2]?" · "+esc(r[2]):""}</small>${done?"":lrHas(l,rec+.5)?`<span class="lrset">✓ Ziel ${fmt(rec+.5)} kg</span>`:`<button class="btn lrbtn" data-lrgoal="${l}|${rec+.5}">Als Ziel · ${fmt(rec+.5)} kg</button>`}</div></div>`}).join("")+`</div>`;
    const open=L.filter(([l])=>R[l]&&!(B[l]>=R[l][0])&&!lrHas(l,R[l][0]+.5));if(open.length>1)h+=`<button class="btn lrbtn lrall" data-lrgoal="all|${open.map(([l])=>l+":"+(R[l][0]+.5)).join(";")}">Alle ${open.length} als Ziele übernehmen</button>`}
  {const LG=(S.lrLog||[]).filter(x=>x.sex===sex).slice().reverse();if(LG.length)h+=`<details class="opl lrhist"><summary><b>Änderungen</b><small>${LG.length} seit Beobachtung</small></summary>${LG.slice(0,12).map(x=>`<div class="lrh"><b>${esc(x.seen.split("-").reverse().join("."))}</b><span>${esc(LRN[x.l])} · ${esc(x.ak)} ${esc(x.cn)} kg</span><span>${x.o?fmt(x.o[0])+" → ":""}<em>${fmt(x.n[0])} kg</em> · ${esc(x.n[1])}${x.n[2]?", "+esc(x.n[2]):""}</span></div>`).join("")}</details>`}
    h+=`<p class="meta lrsrc">Ziel = Rekord + 0,5 kg · <a href="${LREC.src}" target="_blank" rel="noopener">BVDK ↗</a>, Classic, Stand ${esc(LREC.stand)}</p></details>`;
  return h}
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset.lrak)return;if(t.dataset.lrak==="cls")S.lrCls=t.value;else S.lrAk=t.value;LRO=true;queue("state");setTimeout(reSaison,0)});
function lrHas(l,kg){return(S.goals||[]).some(x=>x.rec==="lr"&&x.lift===l&&num(x.kg)===kg)}
function lrSetGoal(l,kg,i){S.goals=S.goals||[];let g=S.goals.find(x=>x.rec==="lr"&&x.lift===l);if(g){g.kg=kg;delete g.mult;delete g.hit}else{g={id:Date.now()+(i||0),lift:l,kg,rec:"lr",n:"Landesrekord "+LN[l]};S.goals.push(g)}return g}
document.addEventListener("click",e=>{const t=e.target.closest("[data-lrgoal]");if(!t)return;const[l,kg]=t.dataset.lrgoal.split("|");
  if(l==="all"){const P=kg.split(";").map(x=>x.split(":"));P.forEach(([a,b],i)=>lrSetGoal(a,+b,i));queue("state");reSaison();toast("Ziele angelegt",P.length+" Landesrekorde stehen jetzt bei deinen Zielen");return}
  const g=lrSetGoal(l,+kg);queue("state");reSaison();toast("Ziel angelegt",g.n+": "+fmt(+kg)+" kg")});
function normBox(){const sex=SEX(),C=Object.keys(NORM[sex]),cls=normCls(),n=NORM[sex][cls],B=ipfBest12(),bw=num(S.set.bw);
  const left=isFinite(B.tot)?n-B.tot:NaN,pc=isFinite(B.tot)?Math.min(100,B.tot/n*100):0;
  let h=`<details class="card ncard fx" id="sec-norm" data-fs="norm"${foldO("norm",true)?" open":""}><summary><h3>DM-Norm &amp; Rangliste</h3><small>${isFinite(B.tot)?(n-B.tot<=0?"Norm ✓":"noch "+fmt(n-B.tot)+" kg"):""}</small></summary><div class="fld"><label for="nC">Gewichtsklasse</label><select id="nC" data-ncls="1">${C.map(c=>`<option value="${c}"${c===cls?" selected":""}>${c.includes("+")?"+"+c.replace("+",""):"−"+c} kg</option>`).join("")}</select></div>
  <div class="tbr" style="--lc:var(--acc)"><div class="gbh"><b>DM Aktive Classic</b><span class="gpc">${fmt(n)} kg</span></div><div class="gtr"><i style="width:${pc.toFixed(1)}%"></i></div>
  <div class="gbf"><small>${isFinite(B.tot)?`Bestes BVDK-Total (12 Monate): <b>${fmt(B.tot)} kg</b> · ${left<=0?"<b class=\"nok\">Norm erfüllt ✓</b>":"noch <b>"+fmt(left)+" kg</b>"}`:"Noch kein BVDK-Wettkampf in den letzten 12 Monaten eingetragen."}</small></div></div>
  <p class="meta">Normen laut bvdk.de/normen (Stand 08/2026, Aktive Classic, Total). Die Norm muss auf einem BVDK-Wettkampf in den 12 Monaten vor der DM erbracht werden – Wettkämpfe anderer Verbände zählen nicht. Eine Norm gilt für die Klasse, in der du sie erbringst, und für die nächsthöhere – nie für eine leichtere.</p>`;
  {const RS=rkSection();if(RS!==null)return h+RS+`</details>`}
  const DK=OPLD[sex+"|"+cls],sd=d=>new Date(d).toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"});
  h+=`<p class="opll">Vergleich: <a href="${DK?DK.url:oplUrl()}" target="_blank" rel="noopener">OpenPowerlifting · Classic · BVDK · ${cls.includes("+")?"+"+cls.replace("+",""):"−"+cls} kg ↗</a>${DK?` <small>Stand ${sd(DK.date)}</small>`:""}</p>`;
  if(DK){const Ot=oplOthers(DK),my=bestIPFDots(),rk=oplRank(my,Ot),N=DK.d.length;
    const P=meetsSorted().map(m=>({m,c:meetCalc(m)})).filter(x=>isFinite(x.c.dots)).map(x=>({r:oplRank(x.c.dots,Ot),o:!isIPF(x.m),l:(x.m.date||"").slice(2,7).split("-").reverse().join("/")}));
    {const SC=Math.max(500,N),px=r=>((SC-r)/(SC-1)*100).toFixed(1),pos=rk||N;
    h+=`<div class="rkbig"><div class="rkn"><small>Dein Platz</small><b>${isFinite(my)?(rk?rk+".":"&gt;"+N):"–"}</b></div><div class="rkt"><b>Rangliste −${cls} kg</b><span>BVDK · Classic · nach DOTS</span><span>Stand ${sd(DK.date)}</span></div></div>
    <div class="rkbar" aria-hidden="true"><div class="rkna" style="width:${((SC-N)/(SC-1)*100).toFixed(1)}%"></div>${isFinite(my)?`<i style="width:${px(pos)}%"></i><em style="left:${px(pos)}%"></em>`:""}${[100,50,10].map(t=>`<s style="left:${px(t)}%"><small>${t===100?"Top ":""}${t}</small></s>`).join("")}</div>
    <div class="rkax"><span>Platz ${SC}</span><span>Platz 1</span></div><p class="meta rknote">Schraffiert: Plätze ab ${N+1}, die noch nicht in der App stehen.</p>`}
    h+=`<details class="opl"${OPLO?" open":""}><summary><b>Top-Ziele &amp; Verlauf</b><small>${isFinite(my)?(rk?"Platz "+rk+" von "+N:"jenseits Platz "+N):"noch kein BVDK-Wettkampf"}</small></summary>`;
    if(isFinite(my))h+=`<div class="oplres"><div><small>Deine besten DOTS (BVDK)</small><b>${fmt(Math.round(my*10)/10)}</b></div><div><small>Platz heute</small><b>${rk?rk+".":"&gt;"+N}</b></div></div>`;
    h+=`<div class="opltg">${[100,50,25,10,1].map(t=>{const d=Ot[t-1],need=d-my,kg=totFor(d,bw);return`<div class="${need<=0?"done":""}"><small>Top ${t}</small><b>${fmt(Math.round(d*100)/100)} DOTS</b><em>${need<=0?"geschafft ✓":(isFinite(need)?"+"+fmt(Math.round(need*10)/10)+" DOTS":"")+(isFinite(kg)?" · "+fmt(Math.ceil(kg/2.5)*2.5)+" kg Total bei "+fmt(bw)+" kg":"")}</em></div>`}).join("")}</div>`;
    const MB=meetsSorted().filter(m=>isIPF(m)&&isFinite(meetCalc(m).dots)),last=MB[MB.length-1];
    h+=`<b class="rkh">Platz je Wettkampf</b>${rankChart2(MB.filter(m=>isFinite(num(m.rk))),N)}<p class="meta">Trag nach jedem BVDK-Wettkampf ein, welchen Platz du in der Rangliste hattest und von wann die Liste ist. Frühere Platzierungen lassen sich nicht abrufen – OpenPowerlifting zeigt nur die heutige Liste.</p>`;
    h+=MB.length?`<div class="rkl">${MB.slice().reverse().map(m=>{const sug=m===last&&!isFinite(num(m.rk))?oplRank(meetCalc(m).dots,Ot):null;return`<div class="rkr"><div><b>${esc(m.name||"Wettkampf")}</b><small>${fDate(pDate(m.date))} · ${fmt(Math.round(meetCalc(m).dots*10)/10)} DOTS</small>${sug?`<button class="lnk" data-mrkset="${m.id}|${sug}|${DK.date}">laut Liste vom ${sd(DK.date)}: Platz ${sug} übernehmen</button>`:""}</div><label><small>Platz</small><input inputmode="numeric" data-mrk="${m.id}|rk" value="${esc(m.rk??"")}" placeholder="–" aria-label="Platz"></label><label><small>Stand</small><input type="date" data-mrk="${m.id}|rkd" value="${esc(m.rkd||"")}" aria-label="Stand der Liste"></label></div>`}).join("")}</div>`:`<p class="meta">Noch kein BVDK-Wettkampf eingetragen.</p>`;
    h+=`</details></details>`;
    return h}
  const O=S.opl||{},R=(O.rows||[]).filter(x=>isFinite(num(x.r))&&isFinite(num(x.d))).map(x=>({r:num(x.r),d:num(x.d)})).sort((a,b)=>a.r-b.r),my=bestIPFDots(),rk=rankFor(my,R);
  h+=`<details class="opl"${R.length||OPLO?" open":""}><summary><b>OpenPowerlifting-Rangliste</b><small>${R.length?(rk?"≈ Platz "+rk:"außerhalb der eingetragenen Plätze"):"Grenzwerte eintragen"}</small></summary>
  <p class="meta">Die App kann die Liste nicht selbst abrufen. Öffne <a href="${oplUrl()}" target="_blank" rel="noopener">die gefilterte Liste (BVDK · Classic · ${cls} kg · nach DOTS)</a> und trag ein, wie viele DOTS bestimmte Plätze haben.</p>`;
  if(R.length>=2&&isFinite(my)){h+=`<div class="oplres"><div><small>Deine besten DOTS (BVDK)</small><b>${fmt(Math.round(my*10)/10)}</b></div><div><small>Platz geschätzt</small><b>${rk?"≈ "+rk:"–"}</b></div></div><div class="opltg">${[200,100,50,25,10,1].filter(t=>t>=R[0].r&&t<=R[R.length-1].r).map(t=>{const d=dotsAt(t,R)+.01,need=d-my,kg=totFor(d,bw);return`<div class="${need<=0?"done":""}"><small>Top ${t}</small><b>${fmt(Math.round(d*10)/10)} DOTS</b><em>${need<=0?"geschafft ✓":"+"+fmt(Math.round(need*10)/10)+" DOTS"+(isFinite(kg)?" · "+fmt(Math.ceil(kg/2.5)*2.5)+" kg Total bei "+fmt(bw)+" kg":"")}</em></div>`}).join("")}</div>`}
  h+=`<div class="oplin"><div class="oplh"><span>Platz</span><span>DOTS</span></div>${[0,1,2,3,4,5,6].map(i=>{const x=(O.rows||[])[i]||{};return`<div class="oplr"><input inputmode="numeric" data-opl="${i}|r" value="${esc(x.r??"")}" placeholder="${[1,10,25,50,100,200,""][i]}" aria-label="Platz"><input inputmode="decimal" data-opl="${i}|d" value="${esc(x.d??"")}" placeholder="DOTS" aria-label="DOTS"></div>`}).join("")}</div>
  <div class="fld"><label for="oplD">Stand der Liste</label><input id="oplD" type="date" data-opld="1" value="${esc(O.date||"")}"></div></details></details>`;
  return h}
document.addEventListener("change",e=>{const t=e.target;
  if(t.dataset.ncls){S.normCls=t.value;queue("state");setTimeout(reSaison,0);return}
  if(t.dataset.opl){OPLO=true;const[i,f]=t.dataset.opl.split("|");S.opl=S.opl||{};S.opl.rows=S.opl.rows||[];const x=S.opl.rows[+i]=S.opl.rows[+i]||{};const v=num(t.value);if(isFinite(v))x[f]=v;else delete x[f];queue("state");setTimeout(reSaison,0);return}
  if(t.dataset.opld){S.opl=S.opl||{};S.opl.date=t.value;queue("state")}
  if(t.dataset.mfed){const m=(S.meets||[]).find(x=>String(x.id)===t.dataset.mfed);if(!m)return;m.fed=t.value;queue("state");setTimeout(()=>{reSaison();goalCheck()},0)}});

function foldO(id,def){const f=(S.ui||{}).fold||{};return f[id]===undefined?def:!!f[id]}
document.addEventListener("toggle",e=>{const t=e.target;if(!t.dataset||!t.dataset.fs)return;S.ui=S.ui||{};S.ui.fold=S.ui.fold||{};if(S.ui.fold[t.dataset.fs]!==t.open){S.ui.fold[t.dataset.fs]=t.open;queue("state")}},true);
document.addEventListener("click",e=>{const t=e.target.closest("[data-jump]");if(!t)return;const el=$(t.dataset.jump);if(!el)return;if(el.tagName==="DETAILS"&&!el.open)el.open=true;const y=el.getBoundingClientRect().top+window.scrollY-(($("tabs")||{}).offsetHeight||0)-70;window.scrollTo({top:y,behavior:"smooth"})});
function subNav(L){return`<nav class="subnav" aria-label="Bereiche">${L.map(([id,n])=>`<button data-jump="${id}">${n}</button>`).join("")}</nav>`}
/* Versuchsplaner nach RNG4 Woche 15 (Pascal): % vom erwarteten Wettkampf-Max + RIR */
const ATTP={sq:[[.892,3],[.922,2],[1,0]],bp:[[.907,2.5],[.95,1],[1,0]],dl:[[.892,3],[.939,1.5],[1,0]]};
function vpBase(l){const A=S.att||{};if(isFinite(num(A[l])))return{v:num(A[l]),own:1};const E=bestAll()[l],R=realBest()[l];const v=[E,R].filter(isFinite);return{v:v.length?Math.max(...v):NaN,own:0}}
function vpBox(){const bw=num(S.set.bw),L={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"};let t1=0,t3=0,ok=true;
  let h=`<details class="card fx vpc" id="sec-vp" data-fs="vp"${foldO("vp",false)?" open":""}><summary><h3>Versuchsplaner</h3><small>RNG4 · Woche 15</small></summary><p class="meta">Wie in RNG4 Woche 15 (Pascal): Die Versuche kommen als Prozent von deinem erwarteten Maximum am Wettkampftag, jeweils mit Ziel-RIR. Vorgabe ist dein bestes e1RM bzw. echter PR – überschreib es, wenn du dich anders einschätzt.</p>`;
  for(const l of["sq","bp","dl"]){const B=vpBase(l);if(!isFinite(B.v))ok=false;
    h+=`<div class="vpl"><div class="vph"><b>${L[l]}</b><label><small>Max am Wettkampftag</small><input inputmode="decimal" data-vp="${l}" value="${B.own?esc(B.v):""}" placeholder="${isFinite(B.v)?fmt(r05(B.v)):"kg"}" aria-label="${L[l]} erwartetes Maximum"></label></div><div class="vpr">${ATTP[l].map(([p,rir],i)=>{const c=isFinite(B.v)?Math.round(B.v*p/2.5)*2.5:NaN;if(i===0&&isFinite(c))t1+=c;if(i===2&&isFinite(c))t3+=c;return`<div><small>${i+1}. Versuch · RIR ${fmt(rir)}</small><b>${isFinite(c)?fmt(c):"–"}<span> kg</span></b><em>${isFinite(c)?fmt(c-2.5)+"–"+fmt(c+2.5):""} · ${fmt(Math.round(p*1000)/10)} %</em></div>`}).join("")}</div></div>`}
  if(ok){const sex=SEX(),n=NORM[sex][normCls()],d=dotsOf(t3,bw);h+=`<div class="vpt"><div><small>Total mit Openern</small><b>${fmt(t1)} kg</b></div><div><small>Total mit 3. Versuchen</small><b>${fmt(t3)} kg</b><em>${isFinite(d)?fmt(Math.round(d*10)/10)+" DOTS":""}${isFinite(n)?" · DM-Norm "+fmt(n)+(t3>=n?" ✓":" – fehlen "+fmt(n-t3)):""}</em></div></div>`}
  return h+`<p class="meta">Opener so wählen, dass er auch an einem schlechten Tag sicher geht. Der 3. Versuch richtet sich am Tag nach dem 2. – lief der leicht, eher oberes Ende der Spanne.</p></details>`}
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset.vp)return;S.att=S.att||{};const v=num(t.value);if(isFinite(v))S.att[t.dataset.vp]=v;else delete S.att[t.dataset.vp];queue("state");setTimeout(reSaison,0)});
/* BVDK-Wettkampfkalender 2027 (Stand 08.12.2026: bvdk.de, bgkv.de) */
const LVS=["Baden-Württemberg","Bayern","Berlin","Brandenburg","Bremen","Hamburg","Hessen","Mecklenburg-Vorpommern","Niedersachsen","Nordrhein-Westfalen","Rheinland-Pfalz","Saarland","Sachsen","Sachsen-Anhalt","Schleswig-Holstein","Thüringen"];
const CAL0=[
 {id:"dmj27",d:"2027-03-05",d2:"2027-03-07",n:"DM KDK Classic – Jugend",ort:"",lv:"BVDK",k:"jug"},
 {id:"dmeq27",d:"2027-04-02",d2:"2027-04-04",n:"DM KDK Equipped – alle Altersklassen",ort:"Ort offen",lv:"BVDK",k:"eq"},
 {id:"dma27",d:"2027-07-23",d2:"2027-07-25",n:"DM KDK Classic – Aktive",ort:"Ort offen",lv:"BVDK",k:"dm"},
 {id:"dmm27",d:"2027-09-01",n:"Deutsche Mannschaftsmeisterschaft KDK Classic",ort:"September, Termin offen",lv:"BVDK",k:"team",mon:1},
 {id:"dmb27",d:"2027-11-05",d2:"2027-11-07",n:"DM Bankdrücken Classic/EQ – Jugend, Junioren, Aktive",ort:"Ort offen",lv:"BVDK",k:"bank"}];
let CALADD=false;
function calQual(e){const sex=SEX(),cls=normCls(),n=NORM[sex][cls];
  if(e.k==="dm"){const from=fISO(addDays(pDate(e.d),-365));let best=NaN,bm=null;for(const m of(S.meets||[])){if(!isIPF(m)||(m.date||"")<from||(m.date||"")>=e.d||/^DM\b|Deutsche Meisterschaft/i.test(m.name||""))continue;const t=meetCalc(m).tot;if(isFinite(t)&&!(t<=best)){best=t;bm=m}}
    const ok=best>=n;return{cls:ok?"ok":"no",txt:`Norm ${cls.includes("+")?"+"+cls.replace("+",""):"−"+cls} kg: <b>${fmt(n)} kg</b> · ${isFinite(best)?(ok?`<b>qualifiziert ✓</b> (${fmt(best)} kg${bm&&bm.name?", "+esc(bm.name):""})`:`bestes Total im Zeitraum ${fmt(best)} kg – <b>noch ${fmt(n-best)} kg</b>`):"noch kein BVDK-Total im Zeitraum"}<br><small>Zählt: BVDK-Wettkämpfe ab ${pDate(from).toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"})}, die DM 2026 nicht.</small>`}}
  if(e.k==="jug")return{cls:"na",txt:"Nur Altersklasse Jugend · eigene Normen"};
  if(e.k==="eq")return{cls:"na",txt:"Equipped – für Classic nicht relevant"};
  if(e.k==="team")return{cls:"na",txt:"Quali über den Verein (Online-Ligatabelle seit 01.09.2026)"};
  if(e.k==="bank")return{cls:"na",txt:"Norm laut Ausschreibung – noch nicht veröffentlicht"};
  if(num(e.norm)>0){const B=ipfBest12().tot,ok=B>=num(e.norm);return{cls:ok?"ok":"no",txt:`Norm ${fmt(num(e.norm))} kg · ${isFinite(B)?(ok?"<b>erfüllt ✓</b>":"<b>noch "+fmt(num(e.norm)-B)+" kg</b>"):"noch kein Total"}`}}
  return{cls:"open",txt:"Ohne Norm – offen für alle mit BVDK-Startlizenz"}}
function calBox(){const C=S.cal||{},lv=C.lv||"Schleswig-Holstein",vw=C.view||"mine",t=today();
  let L=CAL0.concat((C.own||[]).map(x=>({...x,own:1}))).filter(e=>(e.d2||e.d)>=t);
  if(vw==="mine")L=L.filter(e=>e.lv==="BVDK"&&(e.k==="dm"||e.k==="bank")||e.lv===lv);else if(vw==="dm")L=L.filter(e=>e.lv==="BVDK");else if(vw!=="all")L=L.filter(e=>e.lv===vw);
  L.sort((a,b)=>a.d<b.d?-1:1);const sd=d=>{const x=pDate(d);return x?x.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"2-digit"}):""};
  let h=`<details class="card calc" id="sec-cal"${C.open?" open":""}><summary><h3>Wettkampfkalender</h3><small>${vw==="mine"?"DM + "+esc(lv):vw==="all"?"alle Termine":vw==="dm"?"nur BVDK":esc(vw)}</small></summary>
  <div class="calf"><label class="calfl"><small>Dein Bundesland</small><select data-calv="lv">${LVS.map(x=>`<option${x===lv?" selected":""}>${x}</option>`).join("")}</select></label><label class="calfl"><small>Anzeigen</small><select data-calv="view"><option value="mine"${vw==="mine"?" selected":""}>DM + mein Bundesland</option><option value="all"${vw==="all"?" selected":""}>Alle Bundesländer + DM</option><option value="dm"${vw==="dm"?" selected":""}>Nur BVDK / DM</option>${LVS.map(x=>`<option value="${x}"${vw===x?" selected":""}>Nur ${x}</option>`).join("")}</select></label></div>`;
  h+=L.length?L.map(e=>{const q=calQual(e),cur=(S.comp||{}).date===e.d;return`<div class="cale ${q.cls}"><div class="cald"><b>${e.mon?"Sep 27":sd(e.d)}</b>${e.d2?`<small>–${sd(e.d2)}</small>`:""}</div><div class="calb"><b>${esc(e.n)}</b><small>${e.lv==="BVDK"?"BVDK":esc(e.lv)}${e.ort?" · "+esc(e.ort):""}</small><div class="calq">${q.txt}</div>
    <div class="calx">${e.mon?"":`<button class="lnk" data-calset="${e.id}">${cur?"✓ ist dein nächster Wettkampf":"als nächsten Wettkampf setzen"}</button>`}${e.own?` <button class="lnk" data-caldel="${e.id}">löschen</button>`:""}</div></div></div>`}).join(""):`<p class="meta">Keine kommenden Termine in dieser Auswahl.</p>`;
  h+=`<p class="meta">Die Landesverbände haben ihre Termine für 2027 noch nicht veröffentlicht. Sobald sie da sind, unten eintragen. Quellen: <a href="https://www.bvdk.de/wettkaempfe/bvdk" target="_blank" rel="noopener">BVDK-Termine ↗</a> · <a href="https://www.bvdk.de/wettkaempfe/lv" target="_blank" rel="noopener">Termine der Landesverbände ↗</a> · <a href="https://www.bvdk.de/normen" target="_blank" rel="noopener">DM-Normen ↗</a> (Stand 08.12.2026, Orte der DM noch offen).</p>`;
  h+=CALADD?`<div class="caladd"><input id="caD" type="date" aria-label="Datum"><input id="caN" placeholder="Name, z. B. LM KDK Classic" aria-label="Name"><input id="caO" placeholder="Ort" aria-label="Ort"><select id="caL" aria-label="Landesverband">${LVS.map(x=>`<option${x===lv?" selected":""}>${x}</option>`).join("")}</select><input id="caNo" inputmode="decimal" placeholder="Norm kg (falls es eine gibt)" aria-label="Norm"><div class="seg"><button class="btn" data-caladd="save">Speichern</button><button class="btn sec" data-caladd="x">Abbrechen</button></div></div>`:`<button class="btn sec" data-caladd="1">+ Termin eintragen</button>`;
  return h+`</details>`}
document.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("calc")){S.cal=S.cal||{};if(!!S.cal.open!==e.target.open){S.cal.open=e.target.open;queue("state")}}},true);
document.addEventListener("change",e=>{const t=e.target;if(!t.dataset.calv)return;S.cal=S.cal||{};S.cal[t.dataset.calv]=t.value;queue("state");setTimeout(reSaison,0)});
document.addEventListener("click",e=>{const t=e.target.closest("[data-calset],[data-caldel],[data-caladd]");if(!t)return;S.cal=S.cal||{};
  if(t.dataset.calset){const x=CAL0.concat(S.cal.own||[]).find(y=>y.id===t.dataset.calset);if(!x)return;S.comp=S.comp||{};S.comp.name=x.n;S.comp.date=x.d;queue("state");reSaison();toast("Gesetzt",x.n+" ist jetzt dein nächster Wettkampf");return}
  if(t.dataset.caldel){S.cal.own=(S.cal.own||[]).filter(y=>y.id!==t.dataset.caldel);queue("state");reSaison();return}
  const a=t.dataset.caladd;if(a==="1"){CALADD=true;reSaison();return}if(a==="x"){CALADD=false;reSaison();return}
  if(a==="save"){const d=$("caD").value,n=$("caN").value.trim();if(!d||!n){toast("Fehlt noch","Datum und Name eintragen");return}S.cal.own=S.cal.own||[];const o={id:"o"+Date.now(),d,n,ort:$("caO").value.trim(),lv:$("caL").value};const no=num($("caNo").value);if(isFinite(no))o.norm=no;S.cal.own.push(o);CALADD=false;queue("state");reSaison()}});
/* Fehlversuche: Grund + Lehre */
function prevMeetBox(m){const P=meetsSorted().filter(x=>x.id!==m.id&&(x.date||"")<=(m.date||"9")).pop();if(!P)return"";const F=failList().filter(f=>f.m.id===P.id),L={sq:"KB",bp:"BD",dl:"KH"};if(!(P.lessons||"").trim()&&!F.length)return"";
  return`<details class="lhint"><summary><b>Lehren aus deinem letzten Wettkampf${P.name?" ("+esc(P.name)+")":""}</b><small>antippen</small></summary>${F.length?`<ul>${F.map(f=>`<li>${L[f.l]} ${fmt(num(f.t.kg))} kg, ${f.i+1}. Versuch${f.ok?" (2:1)":" (ungültig)"}: ${esc(f.t.why?FAILR[f.l][f.t.why]||f.t.why:"Grund nicht notiert")}${f.t.note?" – "+esc(f.t.note):""}</li>`).join("")}</ul>`:""}${(P.lessons||"").trim()?`<div class="fnote">${esc(P.lessons)}</div>`:""}</details>`}

document.addEventListener("change",e=>{const t=e.target;if(!t.dataset.mles)return;const m=(S.meets||[]).find(x=>String(x.id)===t.dataset.mles);if(!m)return;const v=t.value.trim();if(v)m.lessons=v;else delete m.lessons;queue("state");setTimeout(reSaison,0)});
function lessonsHint(){const F=failList(),M=meetsSorted().filter(m=>(m.lessons||"").trim()),last=M[M.length-1],cnt={};F.forEach(f=>{if(f.t.why){const k=f.l+"|"+f.t.why;cnt[k]=(cnt[k]||0)+1}});const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3);if(!last&&!top.length)return"";const L={sq:"Kniebeuge",bp:"Bank",dl:"Kreuzheben"};
  return`<div class="lhint"><b>Für diesen Wettkampf merken</b>${top.length?`<ul>${top.map(([k,n])=>{const[l,w]=k.split("|");return`<li>${L[l]}: ${esc(FAILR[l][w]||w)}${n>1?" ("+n+"×)":""}</li>`}).join("")}</ul>`:""}${last?`<div class="fnote">${esc(last.lessons)}</div>`:""}</div>`}

const FAILR={sq:{heavy:"Zu schwer – nicht hochgekommen",cmd:"Kommando missachtet (Start/Squat/Rack)",down:"Wippen unten / Abwärtsbewegung beim Aufstehen",lock:"Nicht aufrecht, Knie nicht gestreckt (Start/Ende)",feet:"Füße bewegt (Schritt)",depth:"Nicht tief genug (Hüftgelenk nicht unter Knieoberkante)",spot:"Spotter haben Stange/Athlet*in berührt",touch:"Ellbogen/Oberarme berühren die Beine",dump:"Stange nach dem Versuch fallen gelassen",other:"Andere Ausführungsregel"},
 bp:{heavy:"Zu schwer – nicht hochgedrückt",cmd:"Kommando missachtet (Start/Press/Rack)",butt:"Position verändert (Kopf, Schultern, Gesäß, Hände)",sink:"Stange in die Brust eingesunken / abgefedert",thrust:"Oberkörper-Schwung zum Start des Drückens",down:"Stange sinkt beim Drücken",belt:"Nicht bis Brust/Bauch abgesenkt oder Gürtel berührt",lock:"Arme nicht durchgestreckt",spot:"Spotter haben die Stange berührt",feet:"Füße an der Bank / abgehoben",rest:"Stange berührt die Ablage",elbow:"Ellbogen nicht auf Schulterhöhe gesenkt",other:"Andere Ausführungsregel"},
 dl:{heavy:"Zu schwer – nicht vom Boden / nicht hochgezogen",down:"Abwärtsbewegung vor der Endposition",lock:"Nicht aufrecht, Schultern nicht zurück",knees:"Knie nicht durchgestreckt",hitch:"Auf den Oberschenkeln abgestützt (Hitching)",feet:"Füße bewegt",early:"Vor dem „Down“-Kommando abgesenkt",drop:"Nicht mit beiden Händen kontrolliert abgesetzt",other:"Andere Ausführungsregel"}};
function failList(){const out=[];for(const m of meetsSorted())for(const l of["sq","bp","dl"])((m.a||{})[l]||[]).forEach((t,i)=>{if(t&&isFinite(num(t.kg))&&(!mValid(t)||String(t.l||"").includes("r")))out.push({m,l,i,t,ok:mValid(t)})});return out}
function failBox(){const F=failList(),M=meetsSorted().slice().reverse().filter(m=>(m.lessons||"").trim()||F.some(f=>f.m.id===m.id));if(!M.length)return"";const L={sq:"KB",bp:"BD",dl:"KH"},cnt={};F.forEach(f=>{const k=f.l+"|"+(f.t.why||"?");cnt[k]=(cnt[k]||0)+1});
  const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]);
  return`<details class="fails"><summary><b>Lehren aus Wettkämpfen</b><small>${M.length} Wettkampf${M.length>1?"e":""} · ${F.length} rote Lichter</small></summary>
  ${top.length?`<div class="fchips">${top.map(([k,n])=>{const[l,w]=k.split("|");return`<span class="fchip"><b>${n}×</b> ${L[l]} · ${esc(w==="?"?"Grund fehlt":FAILR[l][w]||w)}</span>`}).join("")}</div>`:""}
  ${M.map(m=>{const FF=F.filter(f=>f.m.id===m.id);return`<details class="fmeet"><summary><span>${m.date?pDate(m.date).toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"2-digit"}):""}${m.name?" · "+esc(m.name):""}</span><small>${FF.length?FF.length+"× rot":""}${(m.lessons||"").trim()?" · Lehren":""}</small></summary>
    ${(m.lessons||"").trim()?`<div class="frow les"><div class="fnote">${esc(m.lessons)}</div></div>`:""}${FF.map(f=>`<div class="frow"><div><b>${L[f.l]} ${fmt(num(f.t.kg))} kg</b> <small>${f.i+1}. Versuch · ${f.ok?"gültig (2:1)":"ungültig"}</small></div><div class="fwhy">${esc(f.t.why?FAILR[f.l][f.t.why]||f.t.why:"Grund noch nicht eingetragen")}</div>${f.t.note?`<div class="fnote">${esc(f.t.note)}</div>`:""}</div>`).join("")}</details>`}).join("")}</details>`}
