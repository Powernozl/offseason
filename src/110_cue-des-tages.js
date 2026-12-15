/* ---------- Cue des Tages ---------- */
const CUES={
 sq:[{id:"sq0",t:"Brust hoch, Rippen runter",by:"Ben Pollack · dein Cue"},{id:"sq1",t:"Schultern nach hinten-oben in die Stange drücken",by:"Avi Silverberg"},{id:"sq2",t:"Durch die ganze Wiederholung beschleunigen",by:"Avi Silverberg"},{id:"sq3",t:"Ellbogen zusammendrücken",by:"Girls Who Powerlift"},{id:"sq4",t:"Knie raus",by:"elitefts"}],
 bp:[{id:"bp0",t:"Nacken in die Bank drücken",by:"Jonah Wiendeck · dein Cue"},{id:"bp1",t:"Augen unter die Stange",by:"Avi Silverberg"},{id:"bp2",t:"Hoch auf die Trapezmuskeln",by:"Avi Silverberg"},{id:"bp3",t:"Schultern nach hinten fallen lassen",by:"Avi Silverberg"},{id:"bp4",t:"Den Boden wegdrücken",by:"Avi Silverberg"},{id:"bp5",t:"Fersen runter, Richtung Trapez schieben",by:"Swede Burns"},{id:"bp6",t:"Leg Drive steigern: beim Ausheben halb, auf der Brust voll",by:"Eric Spoto"}],
 dl:[{id:"dl0",t:"Den Boden wegdrücken",by:"Avi Silverberg · dein Cue"},{id:"dl1",t:"Den Boden auseinanderdrücken",by:"Julia Anto"},{id:"dl2",t:"Füße verwurzeln",by:"elitefts"},{id:"dl3",t:"In die Stange keilen und alles zusammendrücken",by:"elitefts"},{id:"dl4",t:"Slack aus der Stange ziehen",by:"Avi Silverberg"},{id:"dl5",t:"Geduldig vom Boden",by:"Avi Silverberg"},{id:"dl6",t:"Leiste nah an die Stange",by:"Stefi Cohen"},{id:"dl7",t:"Hüfte und Brust gleichzeitig hoch",by:"Stefi Cohen"}]
};
const TAG={hfCurl:"core",antiExt:"core",antiLat:"core",antiRot:"core",cableCrunch:"core",iFace:"pre",iFace2:"pre",iAbd:"pre",iAntiExt:"core",iAntiLat:"core",iAntiRot:"core",iCore:"core",er:"pre",face:"pre",face2:"pre",abd:"pre",abd2:"pre",rkc:"core",pallof:"core",copen:"core",abw:"core",sideplank:"core"};
const tagOf=it=>it.tag||TAG[(it.slot||it.k).replace(/Alt$/,"").replace(/^v\d_/,"")]||(it.extra&&POOL[it.ex]&&/^core/.test(POOL[it.ex].cat)?"core":"");
const tagCls=it=>{const t=tagOf(it);return t?` mini ${t}`:""};
const tagChip=it=>{const t=tagOf(it);return t?`<span class="chip">${t==="pre"?"Prehab":"Core"}</span>`:""};
const CUEDAY=["sq","bp","bp","sq","dl"];
function cueFor(w,d){const l=cueLiftOf(w,d)||"sq",L=CUES[l],shown={},sum={},cnt={};let prev=null;
  const wt=id=>{if(!cnt[id])return 2;const a=sum[id]/cnt[id];return a>=4.5?4:a>=3.5?3:a>=2.5?2:a>=1.5?1:.5};
  for(let x=1;x<=15;x++){const nd=plan(x).days.length;for(let y=0;y<nd;y++){if(cueLiftOf(x,y)!==l)continue;
    let c=L.map((q,ix)=>({q,p:shown[q.id]?shown[q.id]/wt(q.id):-1+ix/1000})).sort((a,b)=>a.p-b.p).map(o=>o.q);
    if(prev&&c.length>1&&c[0].id===prev)c=c.slice(1).concat(c[0]);
    const off=((S.cueSel||{})[x+"|"+y])||0,pick=c[off%c.length];
    if(x===w&&y===d)return{l,c:pick};
    shown[pick.id]=(shown[pick.id]||0)+1;prev=pick.id;
    const g=(S.cueLog||{})[x+"|"+y];if(g&&g.r){sum[g.id]=(sum[g.id]||0)+g.r;cnt[g.id]=(cnt[g.id]||0)+1}}}
  return{l,c:L[0]}}
function cueBox(w,d){const {l,c}=cueFor(w,d);const log=((S.cueLog||{})[w+"|"+d]);const r=log&&log.id===c.id?log.r:0;
  return`<div class="card main cuecard" style="--lc:${LIFT[l].c}"><div class="meta">Cue des Tages · ${esc(LIFT[l].n.split(" ")[0])}</div><div class="cuet">${esc(c.t)}</div><div class="meta">${esc(c.by)}</div>
  <div class="rate"><span class="meta">Wie gut umgesetzt?</span>${[1,2,3,4,5].map(i=>`<button data-cr="${i}" aria-pressed="${i===r}">${i}</button>`).join("")}</div><button class="lnk" data-cswap>Anderen Cue nehmen</button></div>`}
let CUEL="sq";
function cueRank(){const agg={};for(const k in (S.cueLog||{})){const x=S.cueLog[k];if(!x||!x.r)continue;(agg[x.id]=agg[x.id]||[]).push(x.r)}
  const l=CUEL,rows=CUES[l].map(c=>{const a=agg[c.id]||[];return{c,n:a.length,m:a.length?a.reduce((p,q)=>p+q,0)/a.length:NaN}}),done=rows.filter(x=>x.n).sort((a,b)=>b.m-a.m||b.n-a.n),open=rows.filter(x=>!x.n);
  const cnt=k=>CUES[k].filter(c=>(agg[c.id]||[]).length).length;
  return`<div class="exChips cueTabs">${["sq","bp","dl"].map(k=>`<button class="${k===l?"on":""}" data-cuel="${k}">${esc(LIFT[k].n.split(" ")[0])} <small>${cnt(k)}/${CUES[k].length}</small></button>`).join("")}</div>
   ${done.length?`<ol class="cueL">${done.map((x,i)=>`<li class="${x.m>=4?"top":x.m<2.5?"low":""}"><span class="cueRk">${i+1}</span><div><b>${esc(x.c.t)}</b><small>${esc(x.c.by)} · ${x.n}× bewertet</small></div><span class="cueSc"><i style="width:${(x.m/5*100).toFixed(0)}%"></i><em>${fmt(Math.round(x.m*10)/10)}</em></span></li>`).join("")}</ol>`:`<p class="meta">Für ${esc(LIFT[l].n.split(" ")[0])} hast du noch keinen Cue bewertet.</p>`}
   ${open.length?`<details class="cueOpen"><summary>Noch nicht ausprobiert (${open.length})</summary><ul>${open.map(x=>`<li><b>${esc(x.c.t)}</b><small>${esc(x.c.by)}</small></li>`).join("")}</ul></details>`:""}`}
const TOPSRC={sq:["rag","cws","purzel2"],bp:["aviLeg","bl"],dl:["jtsSumo","green"]};

