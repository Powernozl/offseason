/* ---------- VBT ---------- */
const VG={sqTop:"sq",sqBo:"sq",bpTop:"bp",bpBo:"bp",dlTop:"dl",dlBo:"sumoP"};
const VNAME={sq:"Kniebeuge (Wettkampf)",bp:"Bankdrücken (Wettkampf)",dl:"Kreuzheben Sumo (Wettkampf)",sqP:"Pause-Kniebeuge",bpP:"Pause-Bankdrücken",dbench:"Dead-Bench",conv:"Kreuzheben Conventional",sumoP:"Sumo mit Pause",tpSq:"Tempo-Pause-Kniebeuge (alter Plan)",tempoBp:"Tempo-Bankdrücken (alter Plan)",larsen:"Larsen Press (alter Plan)"};
const vgroup=k=>{if(isIn()&&/^dl(Bo|Pre|Bo1)$/.test(k))return"dl";const m=k.match(/^(sq|bp|dl)(Pre|Bo1)$/);if(m)return m[1];const b=k.replace(/\d+$/,"");return VG[k]||VG[b]||IN_VG[b]||(VNAME[k]?k:VNAME[b]?b:null)};
let VBT={list:[]};
function vbtPoints(g,cls){const pts=[];const ok=r=>!cls||cls==="all"||(cls==="1"?r===1:r>1);
  for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((dd,di)=>dd.items.forEach(it=>{if(vgroup(it.k.replace(/Alt$/,""))!==g)return;const e=peek(w,di,it.k);if(!e)return;for(const st of e.s||[]){if(!st)continue;const mv=num(st.mv),r=num(st.rpe),rp=isFinite(num(st.rp))?num(st.rp):it.reps;if(isFinite(mv)&&isFinite(r)&&ok(rp))pts.push({mv,rpe:r,rp,src:"Plan W"+w})}}))}
  for(const e of VBT.list||[]){if(e.inPlan)continue;const rp=isFinite(num(e.rp))?num(e.rp):1;if(e.g===g&&isFinite(num(e.mv))&&isFinite(num(e.rpe))&&ok(rp))pts.push({mv:num(e.mv),rpe:num(e.rpe),rp,src:"Import"})}
  return pts}
let VMC={};function vbtModel(g,cls="all"){const k=g+"|"+cls;if(VMC[k])return VMC[k];return VMC[k]=vbtModel0(g,cls)}
function vbtModel0(g,cls){const p=vbtPoints(g,cls),n=p.length;if(n<6)return{n};const mx=p.reduce((a,c)=>a+c.mv,0)/n,my=p.reduce((a,c)=>a+c.rpe,0)/n;let sxy=0,sxx=0,syy=0;for(const c of p){sxy+=(c.mv-mx)*(c.rpe-my);sxx+=(c.mv-mx)**2;syy+=(c.rpe-my)**2}if(sxx<1e-6)return{n};const b=sxy/sxx,a=my-b*mx;let se=0;for(const c of p)se+=(c.rpe-(a+b*c.mv))**2;const r2=syy>0?1-se/syy:0;return{n,a,b,r2,err:Math.sqrt(se/Math.max(1,n-2))}}
/* Singles und Mehr-Wdh-Sätze getrennt – bei dir verhalten sie sich deutlich verschieden */
function vbtPick(g,reps){const m=vbtModel(g,reps>1?"m":"1");return m.b&&m.b<=-2&&m.r2>=.2?m:null}
const vbtPredict=(g,mv,reps=1)=>{const m=vbtPick(g,reps);if(!m||!isFinite(mv))return NaN;return Math.max(5,Math.min(10,m.a+m.b*mv))};

