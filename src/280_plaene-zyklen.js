/* ---------- Pläne & Zyklen ---------- */
const PT={off5:{n:"Off-Season · 5 Tage"},off5t:{n:"Off-Season · Testplan (Learnings)"},sv5:{n:"Off-Season · Svea"},in5:{n:"In-Season · 5 Tage"},in4:{n:"In-Season · 4 Tage"},vena:{n:"Vena-Test · 5 Tage"}};
/* Backup aus Sveas App: ihren Plan zuordnen */
function svMap(o){const keys=Object.values(o.W||{}).flatMap(x=>Object.keys(x||{}));const sv=o.src==="sv"||keys.some(k=>/^\d-(pinBp|pinSq|dlP|larsen|pendlay|legextSlow|antiExt|eccCurl)(~|$)/.test(k));if(!sv)return false;
  const S0=o.S;if(!Array.isArray(S0.cycles)||!S0.cycles.length)S0.cycles=[{id:S0.cur||1,plan:"sv5",name:"Off-Season"}];else S0.cycles.forEach(c=>{if(!c.plan||c.plan==="off5")c.plan="sv5"});
  (S0.extra||[]).forEach(e=>{if(!e.plan||e.plan==="off5")e.plan="sv5"});o.BODY=o.BODY||{};if(!o.BODY.sex)o.BODY.sex="w";S0.set=S0.set||{};S0.set.orm=S0.set.orm||{};const o1=S0.set.orm[1]=S0.set.orm[1]||{};for(const[l,v]of[["sq",142.5],["bp",77.5],["dl",172.5]])if(!(+o1[l]>0))o1[l]=v;return true}
const curCyc=()=>{const C=S.cycles||[];return C.find(c=>c.id===(S.cur||1))||{id:1,plan:"off5",name:"Off-Season"}};
const curPlan=()=>curCyc().plan||"off5";
const isOffP=p=>p==="off5"||p==="off5t"||p==="sv5"||p==="vena";const isSv=()=>curPlan()==="sv5";
const isIn=()=>!isOffP(curPlan());
const INBLOCK={1:{n:"Block 1 · Volumen",d:"Volumen sammeln, Technik-Varianten, Singles locker."},2:{n:"Block 2 · Intensivierung",d:"Singles werden schwerer, Volumen bleibt."},3:{n:"Block 3 · Peaking",d:"Singles bis RPE 9+, Volumen sinkt – Wettkampfgefühl aufbauen."},4:{n:"Taper · Wettkampfwoche",d:"Wenig Volumen, frisch werden – am Ende wartet der Wettkampf."}};
const wkey=(c,w)=>(c||1)===1?"w"+w:"c"+c+"w"+w;
const INMAIN={"Kniebeuge (Comp Stil)":["sq","comp"],"COMP SQUAT":["sq","comp"],"Bankdrücken (Comp Stil)":["bp","comp"],"COMP BENCH":["bp","comp"],"KREUZHEBEN (CONV)":["dl","comp"],"COMP DEADLIFT":["dl","comp"],"Kniebeuge (Technik Variation)":["sq","tech"],"Bankdrücken (Technik Variation)":["bp","tech"],"Kreuzheben (Technik Variation)":["dl","tech"],"Bankdrücken (Volumen Variante)":["bp","volv"]};
const INACC={"Pendlay Rows":"iRow1","HINGE-ROWS":"iRow1","ISO-BICEPS":"iBi1","QUAD-VOLUMEN":"iQuad","ANTI-EXTENSION PLANK":"iAntiExt","SCHULTERDRÜCKEN":"iShoulder","VERTIKALER PULL":"iVpull","ANTI-LATERAL FLX PLANK":"iAntiLat","Kreuzheben (Volumen)":"iDlVol","Kniebeuge (Volumen)":"iSqVol","ALTERNIERENDES RUDERN":"iRow2","EXZENTRISCHE CURLS":"iBi2","GLUTE VOLUME":"iGlute","ISO-BRUST":"iChest","UPPER BACK PULL":"iRow3","ISO-TRICEPS":"iTri","CORE / ABS":"iCore","ANTI-ROTATION PLANK/HOLDS":"iAntiRot"};
const IN_FLEX={iSqVol:"sq",iDlVol:"dl"};
function rpeTxt(x){if(x==null||x==="")return"8";if(typeof x==="number")return fmt(10-x);const m=String(x).split("–").map(Number);return m.length>1?fmt(10-m[1])+"–"+fmt(10-m[0]):fmt(10-m[0])}
function repsTxt(r,slot){if(typeof r==="number")return slot==="iAntiRot"?r+"/Seite":String(r);return String(r).replace(/\s*sek/i," s")}
function mainItems(L,role,rows,comp){const out=[],nm=LIFT[L].n.split(" ")[0];
  if(comp){out.push({k:L+"Att",t:"att",lift:L,n:nm+" – Wettkampf",sets:rows.length,reps:1,rir:0,att:rows.map(r=>+r[2]||1)});return out}
  const V=role==="comp"?null:(IN_V[role]||{})[L];if(role!=="comp"&&!V)return out;
  let top=null;
  rows.forEach((r,ri)=>{const sets=+r[0]||1,reps=+r[1]||1,pct=r[2],rr=r[3];let rir;
    if(pct!=null&&pct!==""&&rr!=null&&rr!=="")rir=+rr;else if(top!=null)rir=(sets===1&&reps<=3)?Math.max(0,top-(reps-1)):top+.5;else rir=4;
    const isTop=top==null&&reps===1&&pct!=null&&pct!=="";if(isTop)top=rir;
    if(role==="comp"){
      if(isTop)out.push({k:L+"Top",t:"top",lift:L,n:nm+" – Top-Single",sets:1,reps:1,rir});
      else{const kind=top==null?"Pre":(sets===1&&reps<=3?"Bo1":"Bo");out.push({k:L+kind,t:"bo",lift:L,n:nm+" – "+(kind==="Pre"?"Volumen":kind==="Bo1"?"Backoff "+reps+"er":"Backoffs"),sets,reps,rir,flex:sets>1?L:undefined})}
    }else out.push({k:V.k+(ri?ri:""),t:"var",lift:L,n:V.n+(isTop?" – Single":rows.length>1?" – "+sets+"×"+reps:""),f:V.f,pk:V.pk,sets,reps,rir,cue:V.cue,flex:sets>1?L:undefined})});
  return out}
