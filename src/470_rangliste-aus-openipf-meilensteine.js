/* ---------- Rangliste aus OpenIPF (in „DM-Norm & Rangliste“) + Meilensteine ---------- */
let OPLS=null,OPLS_L=0;
function oplsLoad(){if(OPLS||OPLS_L)return;OPLS_L=1;fetch("data/opl.json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{OPLS=j||{};if(tab==="saison")reSaison()}).catch(()=>{OPLS={}})}
const rkTol=.25;
function wsiRank(G,v){let above=0,n=0;for(const[x,c]of G){n+=c;if(x>v+rkTol)above+=c}return{r:above+1,n,top:n?(above+1)/n*100:NaN}}
function wsiAt(G,pct){const n=G.reduce((a,b)=>a+b[1],0),k=Math.max(1,Math.ceil(n*pct/100));let s=0;for(const[x,c]of G){s+=c;if(s>=k)return x}return NaN}
function rkAtPlace(G,p){let s=0;for(const[x,c]of G){s+=c;if(s>=p)return x}return NaN}
const fmtN=n=>Number(n).toLocaleString("de-DE"),pc1=x=>fmt(x<1?Math.round(x*100)/100:Math.round(x*10)/10);
function bestIPFMeet(){let bm=null,bt=NaN;for(const m of(S.meets||[])){if(!isIPF(m))continue;const c=meetCalc(m);if(isFinite(c.tot)&&!(c.tot<=bt)){bt=c.tot;bm=m}}return bm}
function rkKey(){const W=S.wsi||{},sc=W.sc||"bvdk",mt=W.mt||"cls",pd=W.pd||"a",sex=SEX(),SX=sex==="w"?"F":"M",cls=normCls();return{sc,mt,pd,key:mt==="cls"?`${SX}|${sc}|${cls}|${pd}`:mt==="sex"?`${SX}|${sc}|all|${pd}`:`X|${sc}|all|${pd}`,SX,sex,cls}}
function rkSection(){if(!OPLS){oplsLoad();return`<p class="meta">Lade Rangliste von OpenPowerlifting …</p>`}if(!OPLS.g)return null;
  const K=rkKey(),G=OPLS.g[K.key]||[],cl=K.cls.includes("+")?"+"+K.cls.replace("+",""):"−"+K.cls,W=S.wsi||{},bw=num(S.set.bw);
  const seg=(k,opts)=>`<div class="wsiSeg">${opts.map(([val,lab])=>`<button class="${(W[k]||opts[0][0])===val?"on":""}" data-wsi="${k}|${val}">${lab}</button>`).join("")}</div>`;
  let h=`<div class="rkSel">${seg("sc",[["bvdk","BVDK"],["ipf","IPF weltweit"]])+seg("mt",[["cls",cl+" kg"],["sex",K.sex==="w"?"alle Frauen":"alle Männer"],["all","alle Athlet*innen"]])+seg("pd",[["a","alle Jahre"],["y","letzte 12 Monate"]])}</div>`;
  if(!G.length)return h+`<p class="meta">Keine Daten für diese Auswahl.</p>`;
  const my=bestIPFDots(),ed=NaN,R=isFinite(my)?wsiRank(G,my):null,RE=null,N=G.reduce((a,b)=>a+b[1],0);
  const ttl=`${K.mt==="cls"?"Rangliste "+cl+" kg":K.mt==="sex"?(K.sex==="w"?"Alle Frauen":"Alle Männer"):"Alle Athlet*innen"}`,sub=`${K.sc==="bvdk"?"BVDK":"IPF weltweit"} · Classic · nach DOTS · ${K.pd==="y"?"letzte 12 Monate":"alle Jahre"}`;
  /* Platz-Leiste (bis Platz 1) */
  const pos=R?R.r:N,SC=N,lg=SC>600,px=r=>{r=Math.max(1,Math.min(r,SC));return(lg?(1-Math.log(r)/Math.log(SC))*100:(SC-r)/(SC-1)*100).toFixed(1)},mk=[10000,1000,100,50,10].filter(t=>t<SC&&(lg?[10000,1000,100,10].includes(t):[100,50,10].includes(t)));
  const fsz=t=>Math.max(26,Math.min(54,Math.floor(150/(String(t).length*.5))));const t1=R?fmtN(R.r)+".":"–",t2=R?pc1(R.top)+" %":"–";
  h+=`<div class="rkHd"><b>${ttl}</b><span>${sub}</span></div><div class="rkNum"><div><small>Dein Platz</small><b style="font-size:${fsz(t1)}px">${t1}</b><span>von ${fmtN(N)}</span></div><div><small>Das sind die besten</small><b style="font-size:${fsz(t2)}px">${t2}</b><span>${R?fmt(Math.round(my*10)/10)+" DOTS (Wettkampf)":"kein IPF-Wettkampf"}</span></div></div>
   <div class="rkbar2" aria-hidden="true"><div class="rkTr">${R?`<i style="width:${px(pos)}%"></i><em style="left:${px(pos)}%"></em>`:""}${mk.map(t=>`<s style="left:${px(t)}%"></s>`).join("")}</div><div class="rkLb">${mk.map(t=>`<small style="left:${px(t)}%">${fmtN(t)}</small>`).join("")}</div></div>
   <div class="rkax"><span>Platz ${fmtN(SC)}</span><span>${lg?"logarithmisch · ":""}Platz 1</span></div>`;
  /* Glockenkurve */
  const step=10,hiV=G[0][0],loV=wsiAt(G,99.5),bins=new Map();for(const[x,c]of G){if(x<loV)continue;const b=Math.floor(x/step)*step;bins.set(b,(bins.get(b)||0)+c)}
  const B0=Math.floor(loV/step)*step,B1=Math.floor(hiV/step)*step,nb=Math.round((B1-B0)/step)+1,mx=Math.max(...bins.values()),Wd=340,Hg=176,TB=42,pl=6,pr=6,bwd=(Wd-pl-pr)/nb,X=x=>pl+(x-B0)/(B1+step-B0)*(Wd-pl-pr);
  let svg=`<svg class="wsiSvg" viewBox="0 0 ${Wd} ${Hg+34}" role="img" aria-label="Verteilung der DOTS">`;
  for(let i=0;i<nb;i++){const b=B0+i*step,c=bins.get(b)||0,hh=c/mx*(Hg-TB-4),mine=isFinite(my)&&my>=b&&my<b+step;svg+=`<rect x="${(pl+i*bwd+.5).toFixed(1)}" y="${(Hg-hh).toFixed(1)}" width="${Math.max(1,bwd-1).toFixed(1)}" height="${hh.toFixed(1)}" rx="1" fill="${mine?"var(--acc)":isFinite(my)&&b>=my?"#c9bfae":"#6b655c"}"/>`}
  {let lastX=-99,row=0;for(const p of[10,5,1]){const t=wsiAt(G,p);if(!isFinite(t))continue;const x=X(t);row=x-lastX<44?row+1:0;lastX=x;const y=11+row*13,anc=x>Wd-30?"end":x<30?"start":"middle";svg+=`<line x1="${x}" x2="${x}" y1="${y+3}" y2="${Hg}" stroke="var(--mut)" stroke-dasharray="3 3"/><text x="${x}" y="${y}" font-size="10" fill="var(--mut)" text-anchor="${anc}">Top ${p} %</text>`}}
  if(isFinite(ed)&&ed>=B0){const x=X(ed);svg+=`<line x1="${x}" x2="${x}" y1="${TB}" y2="${Hg}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 3"/>`}
  if(isFinite(my)&&my>=B0){const x=X(my);svg+=`<line x1="${x}" x2="${x}" y1="${TB}" y2="${Hg+4}" stroke="var(--acc)" stroke-width="3"/><text x="${x}" y="${Hg+16}" font-size="11" font-weight="700" fill="var(--acc)" text-anchor="middle">Du</text>`}
  const ts=step*(nb>30?8:4),tk=[];for(let t=Math.ceil(B0/ts)*ts;t<=B1+step;t+=ts)tk.push(t);svg+=tk.map(t=>`<text x="${X(t)}" y="${Hg+30}" font-size="10" fill="var(--mut)" text-anchor="middle">${fmt(t)}</text>`).join("")+`</svg>`;
  h+=`<b class="rkh">Verteilung</b>${svg}<p class="meta wsiLeg">Jeder Balken = Anzahl Lifter*innen je 10 DOTS, hell = vor dir. Rote Linie: deine besten DOTS aus einem IPF-Wettkampf (${isFinite(my)?fmt(Math.round(my*10)/10):"–"}). Trainingswerte zählen hier nicht.</p>`;
  /* Nächste Ziele */
  const tg=[[0,100,"Top 100"],[0,50,"Top 50"],[0,10,"Top 10"],[10,0,"Top 10 %"],[5,0,"Top 5 %"],[1,0,"Top 1 %"],[0,1,"Platz 1"]].map(([p,pl2,l])=>({l,d:p?wsiAt(G,p):rkAtPlace(G,pl2),rank:p?Math.ceil(N*p/100):pl2})).filter(x=>isFinite(x.d)&&x.rank<N).sort((a,b)=>a.d-b.d);
  const nx=tg.filter(x=>!isFinite(my)||x.d>my+rkTol).slice(0,4),done=tg.filter(x=>isFinite(my)&&x.d<=my+rkTol);
  h+=`<div class="wsiNx">${done.slice(-1).concat(nx).slice(0,4).map(x=>{const ok=isFinite(my)&&x.d<=my+rkTol,need=x.d-my,kg=totFor(x.d+.01,bw);return`<div class="${ok?"ok":""}"><small>${x.l}</small><b>${fmt(Math.round(x.d*10)/10)} DOTS</b><em>${ok?"geschafft ✓":isFinite(need)?"+"+fmt(Math.round(need*10)/10)+(isFinite(kg)?" · "+fmt(Math.ceil(kg/2.5)*2.5)+" kg":""):""}</em></div>`}).join("")}</div>${isFinite(bw)?`<p class="meta">kg-Angaben: nötiges Total bei ${fmt(bw)} kg Körpergewicht.</p>`:""}`;
  /* Verlauf je Wettkampf */
  const MB=meetsSorted().filter(m=>isIPF(m)&&isFinite(meetCalc(m).dots));
  if(MB.length)h+=`<details class="opl"><summary><b>Platz je Wettkampf</b><small>gemessen an der heutigen Liste</small></summary><div class="rkl2">${MB.slice().reverse().map(m=>{const d=meetCalc(m).dots,r=wsiRank(G,d);return`<div><span><b>${esc(m.name||"Wettkampf")}</b><small>${fDate(pDate(m.date))} · ${fmt(Math.round(d*10)/10)} DOTS</small></span><em>Platz ${fmtN(r.r)}<small>Top ${pc1(r.top)} %</small></em></div>`}).join("")}</div>${MB.some(m=>isFinite(num(m.rk)))?`<b class="rkh">Deine notierten Plätze (damals)</b>${rankChart2(MB.filter(m=>isFinite(num(m.rk))),N)}`:""}</details>`;
  h+=`<p class="meta rkSrc">Quelle: <a href="https://www.openpowerlifting.org/rankings/raw/${K.mt==="cls"?"ipf"+K.cls.replace("+","%2B")+"/":""}${K.sc==="bvdk"?"bvdk":"ipf-and-affiliates"}${K.mt==="all"?"":"/"+(K.sex==="w"?"women":"men")}" target="_blank" rel="noopener">OpenPowerlifting ↗</a> · nur IPF-Verbände, Classic, je Lifter*in das beste Ergebnis, ohne DQ. „BVDK“ = BVDK-Wettkämpfe plus deutsche Lifter*innen bei EPF/IPF (wie die OPL-Liste). Stand ${OPLS.date?fDate(pDate(OPLS.date)):"?"}, wird montags automatisch aktualisiert. Kleine Abweichungen zur Website sind möglich.</p>`;
  return h+mlsBox()}
/* Meilensteine */
function mlsList(){const sex=SEX(),cls=normCls(),SX=sex==="w"?"F":"M",M=(S.meets||[]).filter(isIPF),bm=bestIPFMeet(),c=bm?meetCalc(bm):{},bw=bm?num(bm.bw):NaN,tot=c.tot,dots=bestIPFDots(),L=[];
  const add=(g,ic,t,sub,cur,goal,unit)=>{const ok=isFinite(cur)&&cur>=goal-1e-9;L.push({g,ic,t,sub,ok,goal,o:L.length,p:isFinite(cur)&&goal>0?Math.max(0,Math.min(1,cur/goal)):0,need:isFinite(cur)?goal-cur:NaN,unit})};
  const flag=(g,ic,t,sub,ok)=>L.push({g,ic,t,sub,ok,o:L.length,p:ok?1:0,need:NaN});
  /* Wettkampf */
  flag("Wettkampf","⚑","Erster IPF-Wettkampf","auf der Plattform gestanden",M.length>0);
  flag("Wettkampf","♜","LM-Teilnahme","bei einer Landesmeisterschaft angetreten",M.some(m=>/landes|\bLM\b/i.test(m.name||"")));
  flag("Wettkampf","9","9 von 9","alle neun Versuche gültig",M.some(m=>["sq","bp","dl"].every(l=>{const A=((m.a||{})[l]||[]).filter(t=>t&&isFinite(num(t.kg)));return A.length===3&&A.every(mValid)})));
  /* Relativkraft (bestes IPF-Ergebnis, Wettkampf-Körpergewicht) */
  if(isFinite(bw)){for(const[l,n,ms]of(sex==="w"?[["sq","Kniebeuge",[1.5,2,2.5]],["bp","Bank",[1,1.25,1.5]],["dl","Kreuzheben",[2,2.5,3]]]:[["sq","Kniebeuge",[2,2.5,3]],["bp","Bank",[1.5,2]],["dl","Kreuzheben",[2.5,3]]]))for(const x of ms)add("Relativkraft","↑",`${n} ${fmt(x)}× KG`,`${fmt(r05(x*bw))} kg bei ${fmt(bw)} kg`,c[l],x*bw,"kg");
    for(const x of(sex==="w"?[5,6,7]:[6,7,8]))add("Relativkraft","↑",`Total ${x}× KG`,`${fmt(r05(x*bw))} kg`,tot,x*bw,"kg")}
  for(const d of[300,350,400,450,500])add("DOTS","◆",`${d} DOTS`,"bestes IPF-Ergebnis",dots,d,"DOTS");
  /* Rangliste */
  if(OPLS&&OPLS.g&&isFinite(dots)){const G1=OPLS.g[`${SX}|bvdk|${cls}|a`]||[],G2=OPLS.g[`${SX}|ipf|${cls}|a`]||[],cl=cls.includes("+")?"+"+cls.replace("+",""):"−"+cls;
    const rank=(G,lab,ps,pl)=>{if(!G.length)return;const r=wsiRank(G,dots);for(const p of ps){const d=wsiAt(G,p);add("Rangliste","▲",`Top ${p} % ${lab}`,`ab ${fmt(Math.round(d*10)/10)} DOTS`,dots,d,"DOTS")}for(const p of pl||[]){const d=rkAtPlace(G,p);if(isFinite(d))add("Rangliste","▲",`Top ${p} ${lab}`,`ab ${fmt(Math.round(d*10)/10)} DOTS`,dots,d,"DOTS")}};
    rank(G1,"BVDK "+cl,[50,25,10,5],[100,50,10]);rank(G2,"weltweit "+cl,[50,25,10,5,1],[100])}
  /* BVDK-Titel & Rekorde (Total) */
  const n=NORM[sex][cls],D=OPLS&&(OPLS.dm||{})[SX+"|"+cls],lr=((((LREC[sex]||{}).Aktive||{}).c||{})[cls]||{}).tot;
  const W=sex==="w",LM=OPLS&&(OPLS.lm||{})[SX+"|"+cls],yr=x=>x.date.slice(0,4);
  if(LM&&LM.t.length){add("BVDK","★","Podest Landesmeisterschaft",`Total von Platz ${Math.min(3,LM.t.length)} der letzten LM SH (${yr(LM)})`,tot,LM.t[Math.min(2,LM.t.length-1)],"kg");add("BVDK","♛",W?"Landesmeisterin":"Landesmeister",`Siegertotal der letzten LM SH (${yr(LM)})`,tot,LM.t[0],"kg")}
  if(lr&&isFinite(lr[0]))add("BVDK","♛","Landesrekord SH","Total Aktive",tot,lr[0],"kg");
  if(isFinite(n))add("BVDK","★","DM-Norm","Aktive Classic, Total",tot,n,"kg");
  if(D&&D.t.length){if(D.t[7])add("BVDK","★","Top 8 bei der DM",`Total von Platz 8 der letzten DM (${yr(D)})`,tot,D.t[7],"kg");if(D.t[2])add("BVDK","★","DM-Podest",`Total von Platz 3 der letzten DM (${yr(D)})`,tot,D.t[2],"kg");add("BVDK","♛",W?"Deutsche Meisterin":"Deutscher Meister",`Siegertotal der letzten DM (${yr(D)})`,tot,D.t[0],"kg")}
  return L}
function mlsBox(){const L=mlsList();if(!L.length)return"";const ok=L.filter(x=>x.ok).length,gs=[...new Set(L.map(x=>x.g))];
  const GI={Wettkampf:"Auf der Plattform",Relativkraft:"Relativkraft · × Körpergewicht",DOTS:"DOTS",Rangliste:"Rangliste · erst BVDK, dann weltweit",BVDK:"Titel & Rekorde"};
  return`<div class="mls"><div class="mlsH"><b>Meilensteine</b><span><em>${ok}</em> / ${L.length}</span></div><div class="mlsBar"><i style="width:${ok/L.length*100}%"></i></div>
   ${gs.map(g=>{const X=L.filter(x=>x.g===g).sort((a,b)=>a.o-b.o),n=X.filter(x=>x.ok).length;
     return`<details class="mlsG"${n<X.length?" open":""}><summary><span>${GI[g]||g}</span><em>${n}/${X.length}</em></summary><ol class="mlsL">${X.map(x=>`<li class="${x.ok?"ok":""}"><i>${x.ok?"✓":x.ic}</i><div><b>${esc(x.t)}</b><span>${esc(x.sub)}</span>${x.ok?"":`<s><u style="width:${(x.p*100).toFixed(0)}%"></u></s>`}</div><em>${x.ok?"geschafft":isFinite(x.need)?"noch "+fmt(Math.round(x.need*10)/10)+" "+x.unit:"offen"}</em></li>`).join("")}</ol></details>`}).join("")}
   <p class="meta">Gerechnet mit deinem besten IPF-Wettkampf (Total, DOTS, Körpergewicht an dem Tag). Ranglisten-Meilensteine aus der aktuellen OpenPowerlifting-Liste.</p></div>`}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-wsi]");if(!b)return;const[k,v]=b.dataset.wsi.split("|");S.wsi=S.wsi||{};S.wsi[k]=v;queue("state");reSaison()});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-cuel]");if(!b)return;CUEL=b.dataset.cuel;$("cueRank").innerHTML=cueRank()});
/* Pool aufgeräumt + eigene Übungen */
const POOL_HIDE=new Set(["tbarLm","dbRow","landmine","cableLat","dbFly","dbFlat","legextSlow"]);
const LR0={n:POOL.latRaise.n,cue:POOL.latRaise.cue},POOL_HIDE0=[...POOL_HIDE];
function cexApply(){const sv=typeof isSv==="function"&&isSv();POOL.latRaise.n=sv?LR0.n:"Seitheben am Kabelturm";POOL.latRaise.cue=sv?LR0.cue:"Kabel auf Hüfthöhe, leicht nach vorn geneigt, Ellbogen führt.";POOL_HIDE.clear();if(!sv)POOL_HIDE0.forEach(k=>POOL_HIDE.add(k));for(const[k,o]of Object.entries(S.cex||{}))if(o&&o.n&&CAT[o.cat])POOL[k]={n:o.n,cat:o.cat,cue:o.cue||"",own:1}}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-cexc],[data-cexsave],[data-cexdel]");if(!t)return;
  if(t.dataset.cexc!==undefined){S.ui.cexc=t.dataset.cexc;S.ui.co=S.ui.co||{};if(t.dataset.cexc)S.ui.co[t.dataset.cexc]=true;renderEx();const n=$("cexN");if(n)n.focus();return}
  if(t.dataset.cexsave){const c=t.dataset.cexsave,n=($("cexN").value||"").trim(),cu=($("cexC").value||"").trim();if(!n){toast("Name fehlt","");return}
    S.cex=S.cex||{};const k="cx"+Date.now().toString(36);S.cex[k]={n,cat:c,cue:cu};cexApply();S.ui.cexc="";queue("state");toast("Übung angelegt",n+" · jetzt einplanen");renderEx();return}
  if(t.dataset.cexdel){const k=t.dataset.cexdel;if(!confirm("„"+POOL[k].n+"“ löschen?"))return;delete S.cex[k];delete POOL[k];queue("state");renderEx()}});
function mlsPick(){let L=[];try{L=mlsList()}catch(_){return null}if(!L.length)return null;const pick=[],g=k=>L.filter(x=>x.g===k);
  const last=A=>A.filter(x=>x.ok).slice(-1)[0],next=A=>A.filter(x=>!x.ok)[0];
  const T=g("BVDK"),Rk=g("Rangliste").filter(x=>/BVDK/.test(x.t)),Dt=g("DOTS");
  for(const x of[last(T),next(T),last(Rk),next(Dt)])if(x&&!pick.includes(x))pick.push(x);
  let rk=null;try{if(OPLS&&OPLS.g){const K=rkKey(),G=OPLS.g[`${K.SX}|bvdk|${K.cls}|a`]||[],my=bestIPFDots();if(G.length&&isFinite(my)){const r=wsiRank(G,my);rk={r:r.r,n:r.n,top:Math.round(r.top*10)/10,lab:"BVDK "+(K.cls.includes("+")?"+"+K.cls.replace("+",""):"−"+K.cls)}}}}catch(_){}
  return{rk,m:pick.slice(0,4).map(x=>({t:x.t,ok:x.ok?1:0,p:Math.round(x.p*100),need:isFinite(x.need)?Math.round(x.need*10)/10:null,u:x.unit||""}))}}
function bdMsH(f){const M=f.ms;if(!M||(!M.rk&&!(M.m||[]).length))return null;
  return`<div class="bdMs">${M.rk?`<div class="bdRk"><b>Platz ${fmtN(M.rk.r)}</b><span>${esc(M.rk.lab)} · von ${fmtN(M.rk.n)} · Top ${fmt(M.rk.top)} %</span></div>`:""}${(M.m||[]).map(x=>`<div class="bdMl${x.ok?" ok":""}"><i>${x.ok?"✓":"◆"}</i><span>${esc(x.t)}</span>${x.ok?`<em>geschafft</em>`:`<em>noch ${fmt(x.need)} ${esc(x.u)}</em><s><u style="width:${Math.min(100,x.p)}%"></u></s>`}</div>`).join("")}</div>`}
/* Oberfläche */
function renderBud(){const B=$("budBody");if(!B)return;BD.unread=0;{const tb=document.querySelector('#tabs button[data-tab="bud"]');if(tb)delete tb.dataset.badge}
  if(!bdOn()){B.innerHTML=`<div class="card"><h3>Gymbuddies</h3><p>Freunde, Profile und Battles gibt es in der installierten App mit Konto (<b>powernozl.github.io/offseason</b>). Hier in der Claude-Version gibt es kein gemeinsames Konto.</p></div>`;return}
  S.prof=S.prof||{};if(S.prof.uid&&S.prof.uid!==bdMe())S.prof={};if(!S.prof.name){B.innerHTML=`<div class="card bdSet"><h3>Dein Profil</h3><p class="meta">So sehen dich deine Gymbuddies.</p><label class="bdPicIn">${bdAv(S.prof,"big")}<input type="file" id="bdImg" accept="image/*" style="display:none"><span class="lnk">Profilbild wählen</span></label><div class="fld"><label for="bdName">Name</label><input id="bdName" maxlength="24" value="${esc(S.prof.name||"")}" placeholder="z. B. Noah"></div><button class="btn" id="bdSave">Profil anlegen</button></div>`;return}
  bdLoad();const me=bdMe(),my=bdMyStats(),kw=bdKw();let h="";
  if(BD.err==="rules")h+=`<p class="vaNote">Die Datenbank-Regeln für Freunde fehlen noch – bitte die neuen Regeln in Firebase einfügen.</p>`;
  h+=`<div class="card bdMe">${`<label class="bdPicIn">${bdAv(S.prof,"big")}<input type="file" id="bdImg" accept="image/*" style="display:none"></label>`}<div><b class="bdMeN">${esc(S.prof.name)}</b><span class="meta">${my.cls?"Klasse "+esc(my.cls)+" kg · ":""}${my.tot?"Total "+fmt(my.tot)+" kg":""}${my.dots?" · "+fmt(my.dots)+" Dots":""}</span>
    <div class="bdCode">Dein Code <b>${esc(S.prof.code||"…")}</b> <button class="lnk" id="bdShare">teilen</button> · <button class="lnk" id="bdRen">Name ändern</button></div></div></div>`;
  h+=evCard();h+=`<div class="card"><h3>Gymbuddy hinzufügen</h3><div class="bdAdd"><input id="bdCodeIn" maxlength="6" placeholder="CODE" autocapitalize="characters"><button class="btn" id="bdAddB">Anfrage schicken</button></div><p class="meta" id="bdMsg"></p></div>`;
  if(BD.reqs.length)h+=`<div class="card"><h3>Anfragen</h3>${BD.reqs.map(r=>`<div class="bdReq">${bdAv(r)}<b>${esc(r.name||"?")}</b><button class="btn" data-bdacc="${r.uid}">Annehmen</button><button class="btn sec" data-bddec="${r.uid}">Ablehnen</button></div>`).join("")}</div>`;
  const inc=BD.battles.filter(b=>b.st==="pending"&&b.to===me),act=BD.battles.filter(b=>b.st==="active"||(b.st==="pending"&&b.from===me)),done=BD.battles.filter(b=>b.st==="done").slice(0,6);
  if(inc.length||act.length||done.length){h+=`<div class="card"><h3>Battles</h3>`;
    for(const b of inc){const o=bdProf(b.from);h+=`<div class="bdBt"><div class="bdBtH">${bdAv(o)}<b>${esc(o.name)} fordert dich heraus${b.ti?" · "+esc(b.ti):""}</b></div><p class="meta">${b.cats.map(c=>esc(bdCatLbl(c))).join(" · ")} · ${b.weeks} ${b.weeks>1?"Wochen":"Woche"} ab ${bdKwLbl(b.kw0)}</p><div class="seg"><button class="btn" data-bdbt="acc|${b.id}">Annehmen ⚔</button><button class="btn sec" data-bdbt="dec|${b.id}">Ablehnen</button></div></div>`}
    for(const b of act.concat(done)){const o=bdProf(b.p.find(x=>x!==me));const run=b.st==="active"&&kw>=b.kw0&&kw<bdKwAdd(b.kw0,b.weeks);
      let live="";if(run){const all=(BD.view||{})[b.id]==="all",R=all?bdEvalAll(b):bdEval(b,kw),nm=u=>esc(bdProf(u).name||"?");
        live=`<div class="seg bdView"><button class="btn${all?" sec":""}" data-bdview="${b.id}|w">Wöchentlich</button><button class="btn${all?"":" sec"}" data-bdview="${b.id}|all">All-time</button></div><table class="bdT sm"><thead><tr>${[0,1].map(i=>{const u=b.p[i],W=all?null:BD.wk[u+"|"+kw];const st=u===me?"live":W&&W.t?"Stand "+new Date(W.t).toLocaleString("de-DE",{weekday:"short",hour:"2-digit",minute:"2-digit"}):all?"":"noch nichts gemeldet";return(i?"<th></th>":"")+`<th class="bdWho${u===me?" me":""}">${bdAv(bdProf(u))}<b>${u===me?"Du":nm(u)}</b>${st?`<small>${st}</small>`:""}</th>`}).join("")}</tr></thead><tbody>${R.rows.map(r=>`<tr><td class="${r.win===b.p[0]?"w":""}${r.xg?" inv":""}">${r.xs??bdFmt(r.ct,r.x)}</td><th>${esc(bdCatLbl(r.ct))}</th><td class="${r.win===b.p[1]?"w":""}${r.yg?" inv":""}">${r.ys??bdFmt(r.ct,r.y)}</td></tr>`).join("")}</tbody></table>
        <p class="meta">${all?`Seit Beginn der Fehde (${bdKwLbl(b.kw0)}) – nur Bestwerte, die seitdem im Training erzielt wurden. Kategorien ${fmt(R.wa)} : ${fmt(R.wc)} · gewonnene Wochen ${R.ga} : ${R.gc}.${R.miss.filter(u=>u!==me).length?` ${R.miss.filter(u=>u!==me).map(nm).join(", ")}: Werte erscheinen, sobald die App dort aktualisiert und geöffnet wurde.`:""}`:`Zwischenstand ${bdKwLbl(kw)} – nur Bestwerte, die diese Woche im Training erzielt wurden. Abgerechnet wird montags.`} Links ${nm(b.p[0])}, rechts ${nm(b.p[1])}.</p>${bdNeedHTML(b,kw,R,all)}`}
      const fin=[];for(let i=0;i<b.weeks;i++){const k=bdKwAdd(b.kw0,i);if(k>=kw)break;fin.push(k)}
      h+=`<div class="bdBt"><div class="bdBtH">${bdAv(o)}<b>vs. ${esc(o.name)}${b.ti?`<small class="meta" style="display:block">${esc(b.ti)}</small>`:""}</b><span class="meta">${b.st==="pending"?"wartet auf Annahme":b.st==="done"?"beendet":run?"läuft":"startet "+bdKwLbl(b.kw0)}</span></div>${b.end||b.weeks>1?`<p class="meta">${b.end?"bis "+String(b.end).split("-").reverse().join(".")+" · ":""}${b.weeks} Wochen ab ${bdKwLbl(b.kw0)} · ${b.cats.length} Kategorien${b.ed?` · zuletzt geändert von ${esc(bdProf(b.ed.by).name||"?")}`:""}</p>`:""}${b.st!=="done"?`<button class="lnk" data-bded="${b.id}">${BD.ed===b.id?"Bearbeiten schließen":"✎ Bearbeiten"}</button>`:""}${BD.ed===b.id?bdEdForm(b,fin.length):""}${live}${fin.length>1||b.weeks>1&&fin.length?(()=>{let x=0,y=0;for(const k of fin){const w=bdEval(b,k).win;if(w===b.p[0])x++;else if(w===b.p[1])y++}return`<p class="meta"><b>Gesamtstand nach ${fin.length} von ${b.weeks} Wochen: ${esc(bdProf(b.p[0]).name)} ${x} : ${y} ${esc(bdProf(b.p[1]).name)}</b> (gewonnene Wochen)</p>`})():""}${fin.length?`<div class="seg">${fin.map(k=>`<button class="btn sec" data-bdsc="${b.id}|${k}">Auswertung ${bdKwLbl(k)}</button>`).join("")}${b.weeks>4?bdMonths(b).filter(m=>bdKwAdd(m.k0,m.n)<=kw&&bdKwAdd(m.k0,m.n)!==bdKwAdd(b.kw0,b.weeks)).map(m=>`<button class="btn sec" data-bdscm="${b.id}|${m.k0}|${m.n}|${m.i}">Monat ${m.i}</button>`).join(""):""}${bdKwAdd(b.kw0,b.weeks)<=kw?`<button class="btn" data-bdsce="${b.id}">🏆 Endabrechnung</button>`:""}</div>`:""}</div>`}
    h+=`</div>`}
  h+=`<div class="card"><h3>Deine Gymbuddies</h3>${BD.friends.length?"":`<p class="meta">Noch niemand – schick deinen Code oder gib einen Code ein.</p>`}<div class="bdFr">${BD.friends.map(f=>{const s=f.stats||{},W=BD.wk[f.uid+"|"+kw];return`<div class="bdF"><div class="bdFH">${bdAv(f,"mid")}<div><b>${esc(f.name||"?")}</b><span class="meta">${s.cls?"Klasse "+esc(s.cls)+" kg":""}${s.plan?" · "+esc(s.plan):""}</span></div></div>
    <div class="bdFS"><div><b>${s.tot?fmt(s.tot):"–"}</b><small>Total kg</small></div><div><b>${s.dots?fmt(s.dots):"–"}</b><small>Dots</small></div><div><b>${s.bw?fmt(s.bw):"–"}</b><small>kg Körpergew.</small></div></div>
    ${bdMsH(f)||((s.goals||[]).length?`<ul class="bdGl">${s.goals.slice(0,3).map(g=>`<li><span>${esc(g.n)}</span><i><s style="width:${Math.min(100,g.pc)}%"></s></i><em>${g.pc} %</em></li>`).join("")}</ul>`:"")}
    <div class="seg"><button class="btn" data-bdch="${f.uid}">⚔ Herausfordern</button><button class="btn sec" data-mdopen="${f.uid}">🏋 Betreuen</button><button class="lnk" data-bdrm="${f.uid}">entfernen</button></div>${BD.ch===f.uid?bdChForm(f):""}</div>`}).join("")}</div></div>`;
  B.innerHTML=h}
const BD_ALL=()=>[{c:"sets"},{c:"prs"},{c:"dots"},{c:"goal"},...["sq","bp","dl"].map(k=>({c:"pct",k})),...["sq","bp","dl"].map(k=>({c:"vbt",k}))];
const bdCk=ct=>ct.c+(ct.k?":"+ct.k:"");
function bdEdForm(b,nFin){const cur=new Set(b.cats.map(bdCk)),L=[...BD_ALL()];for(const c of b.cats)if(!L.some(x=>bdCk(x)===bdCk(c)))L.push(c);
  const endKw=bdKwAdd(b.kw0,b.weeks-1),endD=b.end||fISO(addDays(bdKwStart(endKw),5));
  return`<div class="bdCh bdEd"><p class="meta">Änderungen gelten für das ganze Battle – auch die schon abgerechneten Wochen werden mit den neuen Kategorien neu gezählt. Dein Buddy sieht, dass du etwas geändert hast.</p>
   <div class="fld"><label for="bdEdT">Titel</label><input id="bdEdT" maxlength="40" value="${esc(b.ti||"")}"></div>
   <div class="fld"><label for="bdEdD">Ende (Datum in der letzten Battle-Woche, z. B. Wettkampf)</label><input type="date" id="bdEdD" value="${endD}"></div>
   <p class="meta">Kategorien</p>${L.map(c=>`<label class="bdCk"><input type="checkbox" data-bdec="${esc(JSON.stringify(c))}"${cur.has(bdCk(c))?" checked":""}> ${esc(bdCatLbl(c))}</label>`).join("")}
   <div class="seg"><button class="btn" data-bdesave="${b.id}" data-bdmin="${nFin}">Speichern</button></div></div>`}
function bdChForm(f){const ex=[...new Set(slotsNow(S.ui.w).map(o=>o.it.ex).filter(x=>POOL[x]&&!POOL[x].secOnly))];const kw=bdKw();
  const cd=S.comp&&S.comp.date&&S.comp.date>=today()?S.comp.date:"";
  return`<div class="bdCh"><div class="fld"><label for="bdTi">Titel (optional)</label><input id="bdTi" maxlength="40" placeholder="z. B. Bis zur LM · Diese Woche"></div>
   <label class="bdCk bdAllCk"><input type="checkbox" id="bdAll"> <b>Alles auswählen</b> <small>alle Kategorien, „Steigerung“ und „VBT“ jeweils für Kniebeuge, Bank und Kreuzheben</small></label>
   <p class="meta">Oder einzeln wählen (beliebig viele). Ausgewertet wird jede Woche montags, beide sehen das Ergebnis.</p>
   ${Object.keys(BD_CAT).map(c=>`<label class="bdCk"><input type="checkbox" data-bdc="${c}"${["sets","prs"].includes(c)?" checked":""}> <b>${BD_CAT[c]}</b> <small>${BD_CATD[c]}</small>${c==="pct"?`<select id="bdPctK"><option value="sq">Kniebeuge</option><option value="bp">Bankdrücken</option><option value="dl">Kreuzheben</option>${ex.map(x=>`<option value="x:${x}">${esc(exName(x))}</option>`).join("")}</select>`:c==="vbt"?`<select id="bdVbtK"><option value="sq">Kniebeuge</option><option value="bp">Bankdrücken</option><option value="dl">Kreuzheben</option></select>`:""}</label>`).join("")}
   <div class="vaF"><label>Dauer<select id="bdWk"><option value="1">1 Woche</option><option value="2">2 Wochen</option><option value="4" selected>4 Wochen</option><option value="8">8 Wochen</option><option value="date">bis Datum …</option></select></label><label id="bdDtL" hidden>Bis (z. B. Wettkampf)<input type="date" id="bdDt" value="${cd}"></label><label>Start<select id="bdSt"><option value="${kw}">diese Woche (${bdKwLbl(kw)})</option><option value="${bdKwAdd(kw,1)}">nächste Woche (${bdKwLbl(bdKwAdd(kw,1))})</option></select></label></div>
   <p class="meta">Bei „Steigerung in %“ zählt die Übung bei beiden – wer sie nicht im Plan hat, bekommt keinen Wert.</p><button class="btn" data-bdsend="${f.uid}">Herausforderung schicken</button></div>`}
document.addEventListener("change",ev=>{const t=ev.target;if(t.id==="bdWk"){const L=$("bdDtL");if(L)L.hidden=t.value!=="date"}
  if(t.id==="bdAll"){for(const x of document.querySelectorAll("[data-bdc]")){x.checked=t.checked;x.disabled=t.checked}for(const id of ["bdPctK","bdVbtK"]){const e=$(id);if(e){e.disabled=t.checked;e.style.display=t.checked?"none":""}}}});
/* Profilbild: quadratisch zuschneiden, klein speichern */
function bdImgFile(file){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(im.width,im.height),c=document.createElement("canvas");c.width=c.height=200;c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,200,200);S.prof=S.prof||{};S.prof.img=c.toDataURL("image/jpeg",.8);queue("state");bdPublish(true);renderBud()};im.src=r.result};r.readAsDataURL(file)}
document.addEventListener("change",e=>{if(e.target.id==="bdImg"&&e.target.files[0])bdImgFile(e.target.files[0])});
document.addEventListener("click",async e=>{const t=e.target;if(!t.closest||!t.closest("#v-bud,#bdM"))return;const fs=bdFS(),me=bdMe(),msg=x=>{const m=$("bdMsg");if(m)m.textContent=x};
  try{
  if(t.id==="bdX"||t.id==="bdM"){$("bdM").hidden=true;setTimeout(bdAutoScene,400);return}
  if(t.id==="bdSave"){const n=($("bdName").value||"").trim();if(!n){toast("Name fehlt","");return}S.prof=S.prof||{};S.prof.name=n;S.prof.uid=me;queue("state");await bdEnsureCode();bdPublish(true);renderBud();return}
  if(t.id==="bdRen"){const n=prompt("Name",S.prof.name||"");if(n&&n.trim()){S.prof.name=n.trim().slice(0,24);queue("state");bdPublish(true);renderBud()}return}
  if(t.id==="bdShare"){const c=S.prof.code;if(!c)return;const txt=`Werd mein Gymbuddy in der Offseason-App: https://powernozl.github.io/offseason/ – mein Code: ${c}`;try{if(navigator.share)await navigator.share({text:txt});else{await navigator.clipboard.writeText(txt);toast("Kopiert",c)}}catch(_){}return}
  if(t.id==="bdAddB"){const c=($("bdCodeIn").value||"").trim().toUpperCase();if(c.length!==6){msg("Der Code hat 6 Zeichen.");return}if(c===S.prof.code){msg("Das ist dein eigener Code 😄");return}
    const d=await fs.doc("codes/"+c).get();if(!d.exists){msg("Diesen Code gibt es nicht.");return}const u=d.data().uid;if(BD.friends.some(f=>f.uid===u)){msg("Ihr seid schon Gymbuddies.");return}
    await fs.doc("friends/"+u+"/req/"+me).set({name:S.prof.name,img:S.prof.img||"",t:Date.now()});msg("Anfrage geschickt ✓ – sobald sie angenommen ist, erscheint dein Buddy hier.");$("bdCodeIn").value="";return}
  const ac=t.closest("[data-bdacc]");if(ac){const u=ac.dataset.bdacc;await fs.doc("friends/"+me+"/list/"+u).set({t:Date.now()});await fs.doc("friends/"+u+"/list/"+me).set({t:Date.now()});await fs.doc("friends/"+me+"/req/"+u).delete();bdPublish(true);await bdLoad(true);toast("Neuer Gymbuddy 💪","");return}
  const dc=t.closest("[data-bddec]");if(dc){await fs.doc("friends/"+me+"/req/"+dc.dataset.bddec).delete();await bdLoad(true);return}
  const rm=t.closest("[data-bdrm]");if(rm){if(!confirm("Gymbuddy entfernen?"))return;const u=rm.dataset.bdrm;await fs.doc("friends/"+me+"/list/"+u).delete();try{await fs.doc("friends/"+u+"/list/"+me).delete()}catch(_){}await bdLoad(true);return}
  const ch=t.closest("[data-bdch]");if(ch){BD.ch=BD.ch===ch.dataset.bdch?null:ch.dataset.bdch;renderBud();return}
  const edb=t.closest("[data-bded]");if(edb){BD.ed=BD.ed===edb.dataset.bded?null:edb.dataset.bded;renderBud();return}
  const es=t.closest("[data-bdesave]");if(es){const id=es.dataset.bdesave,b=BD.battles.find(x=>x.id===id);if(!b)return;
    const cats=[...document.querySelectorAll("[data-bdec]:checked")].map(x=>JSON.parse(x.dataset.bdec));if(!cats.length){toast("Mindestens eine Kategorie","");return}
    const dv=$("bdEdD").value;if(!dv){toast("Bitte ein Datum wählen","");return}const end=bdKw(new Date(dv+"T12:00:00"));if(end<b.kw0){toast("Datum liegt vor dem Start","");return}
    let weeks=1;while(bdKwAdd(b.kw0,weeks-1)<end&&weeks<60)weeks++;const mn=+es.dataset.bdmin||0;if(weeks<mn){toast("Schon "+mn+" Wochen abgerechnet – Ende kann nicht davor liegen","");return}
    const ti=$("bdEdT").value.trim();const upd={cats,weeks,end:dv,ti,ed:{by:me,t:Date.now()}};if(b.st==="done"&&bdKwAdd(b.kw0,weeks)>bdKw())upd.st="active";
    try{await fs.doc("battles/"+id).update(upd);BD.ed=null;toast("Battle geändert","");await bdLoad(true)}catch(_){toast("Speichern ging nicht","")}return}
  const sd=t.closest("[data-bdsend]");if(sd){const to=sd.dataset.bdsend;let cats;
    if($("bdAll")&&$("bdAll").checked)cats=[{c:"sets"},{c:"prs"},{c:"dots"},{c:"goal"},...["sq","bp","dl"].map(k=>({c:"pct",k})),...["sq","bp","dl"].map(k=>({c:"vbt",k}))];
    else cats=[...document.querySelectorAll("[data-bdc]:checked")].map(x=>{const c=x.dataset.bdc;return c==="pct"?{c,k:$("bdPctK").value}:c==="vbt"?{c,k:$("bdVbtK").value}:{c}});if(!cats.length){toast("Mindestens eine Kategorie","");return}
    const kw0=$("bdSt").value;let weeks=+$("bdWk").value;
    if($("bdWk").value==="date"){const dv=$("bdDt").value;if(!dv){toast("Bitte ein Datum wählen","");return}const end=bdKw(new Date(dv+"T12:00:00"));if(end<kw0){toast("Datum liegt vor dem Start","");return}weeks=1;while(bdKwAdd(kw0,weeks-1)<end&&weeks<60)weeks++}
    const ti=($("bdTi")&&$("bdTi").value.trim())||"";
    await fs.collection("battles").add({from:me,to,p:[me,to],cats,weeks,kw0,st:"pending",t:Date.now(),...(ti?{ti}:{}),...($("bdWk").value==="date"?{end:$("bdDt").value}:{})});BD.ch=null;bdPublish(true);await bdLoad(true);toast("Herausforderung geschickt ⚔","");return}
  const bv=t.closest("[data-bdview]");if(bv){const[id,v]=bv.dataset.bdview.split("|");BD.view=BD.view||{};BD.view[id]=v;renderBud();return}
  const bt=t.closest("[data-bdbt]");if(bt){const[a,id]=bt.dataset.bdbt.split("|");const b=BD.battles.find(x=>x.id===id);if(!b)return;if(a==="acc"){let kw0=b.kw0;if(kw0<bdKw())kw0=bdKw();await fs.doc("battles/"+id).update({st:"active",kw0});bdPublish(true)}else await fs.doc("battles/"+id).update({st:"declined"});if($("bdM")&&t.closest("#bdM")){$("bdM").hidden=true;toast(a==="acc"?"Fehde angenommen ⚔":"Abgelehnt","")}await bdLoad(true);return}
  const scm=t.closest("[data-bdscm]");if(scm){const[id,k0,n,i]=scm.dataset.bdscm.split("|");const b=BD.battles.find(x=>x.id===id);if(b)bdSceneRng(b,k0,+n,"Monat "+i,false);return}
  const sce=t.closest("[data-bdsce]");if(sce){const b=BD.battles.find(x=>x.id===sce.dataset.bdsce);if(b)bdSceneRng(b,b.kw0,b.weeks,"Endabrechnung",true);return}
  const sc=t.closest("[data-bdsc]");if(sc){const[id,k]=sc.dataset.bdsc.split("|");const b=BD.battles.find(x=>x.id===id);if(b)bdScene(b,k);return}
  }catch(x){console.warn(x);toast("Ging gerade nicht",x&&x.code==="permission-denied"?"Datenbank-Regeln fehlen noch":"Verbindung prüfen")}});

