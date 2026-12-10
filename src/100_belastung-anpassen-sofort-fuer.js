/* ---------- Belastung anpassen: sofort für den Rest des Blocks ---------- */
const PAIN_N={
 hip:{n:"Hüfte",lifts:["sq","dl"],acc:["hip","add","copen","hack","abd","abd2"],swap:{sqP:{n:"Box-Squat auf Parallelhöhe (2 s auf der Box)",f:.75},copen:{n:"Seitstütz (ohne Bein-Hebel)"}}},
 knee:{n:"Knie",lifts:["sq"],acc:["hack","legext","legext2","copen"],swap:{sqP:{n:"Tempo-Pause-Kniebeuge ganz leicht (3 s runter, 2 s Pause)",f:.6},hack:{n:"Beinpresse (schmerzfreier Bewegungsumfang)"},legext:{n:"Leg Extension isometrisch (3×30 s halten)"},legext2:{n:"Leg Extension isometrisch (3×30 s halten)"}}},
 shoulder:{n:"Schulter",lifts:["bp"],acc:["incl","wpu","wpu2","tri","face","latRaise","latRaise2"],swap:{dbench:{n:"Kurzhantel-Bankdrücken (neutraler Griff)",f:.6},incl:{n:"Brustpresse Maschine (neutraler Griff)"},wpu:{n:"Latzug (neutraler Griff)"},wpu2:{n:"Latzug (neutraler Griff)"}}},
 back:{n:"Unterer Rücken",lifts:["dl","sq"],acc:["tbar","row","rkc","hip"],swap:{conv:{n:"45°-Hyperextension (Gesäß-Fokus)",acc:true},tbar:{n:"Kabelrudern einarmig (sitzend)"}}}
};
{const A={hip:["iGlute","iSqVol","iAbd","iDlVol"],knee:["iSqVol","iQuad"],shoulder:["iShoulder","iVpull","iChest","iTri","iFace","iFace2"],back:["iRow1","iRow3","iDlVol","iGlute"]};for(const k in A)if(PAIN_N[k])PAIN_N[k].acc.push(...A[k])}
const PAIN_SV={
 hip:{n:"Hüfte",lifts:["sq","dl"],acc:["hip","hbSq","bRdl"],swap:{pinSq:{n:"Box-Squat auf Parallelhöhe (2 s auf der Box)",f:.75}}},
 knee:{n:"Knie",lifts:["sq"],acc:["hbSq","sissy"],swap:{pinSq:{n:"Tempo-Pause-Kniebeuge ganz leicht (3 s runter, 2 s Pause)",f:.6},hbSq:{n:"Beinpresse (schmerzfreier Bewegungsumfang)"},sissy:{n:"Leg Extension isometrisch (3×30 s halten)"}}},
 shoulder:{n:"Schulter",lifts:["bp"],acc:["dbOhp","chinUp","ohExt","dbFly"],swap:{pinBp:{n:"Kurzhantel-Bankdrücken (neutraler Griff)",f:.6},dbOhp:{n:"Landmine Press einarmig"},ohExt:{n:"Trizeps-Pushdown (Seil)"},dbFly:{n:"Butterfly-Maschine"}}},
 back:{n:"Unterer Rücken",lifts:["dl","sq"],acc:["tbarLm","bRdl","row","antiExt"],swap:{tbarLm:{n:"Rudern mit Brustauflage (Maschine)"},bRdl:{n:"45°-Hyperextension (Gesäß-Fokus)"},dlK:{n:"45°-Hyperextension (Gesäß-Fokus)",acc:true}}}
};
{const A={hip:["iGlute","iSqVol","iAbd","iDlVol"],knee:["iSqVol","iQuad"],shoulder:["iShoulder","iVpull","iChest","iTri","iFace","iFace2"],back:["iRow1","iRow3","iDlVol","iGlute"]};for(const k in A)if(PAIN_SV[k])PAIN_SV[k].acc.push(...A[k])}
let PAIN=PAIN_N;
const hipScope=()=>{const v=(S.painScope||{}).hip;return v||(((S.painEx||{}).hip||[]).includes("dl")||(typeof iaOwner==="function"&&iaOwner())?"sq":"all")};
function painList(k){const L=(S.painL||{})[k];if(L)return L;const o=(S.pain||{})[k];return o&&o.lvl>0?[{w:o.from,d:0,lvl:o.lvl,to:o.to}]:[]}
function painAt(k,w,d){let e=null;for(const x of painList(k))if(x.w*10+x.d<=w*10+d)e=x;return e&&e.lvl>0&&w<=e.to?e.lvl:0}
function activePains(w,d){return Object.keys(PAIN).map(k=>({k,lvl:painAt(k,w,d||0)})).filter(p=>p.lvl>0)}
function setPain(k,w,d,lvl){S.painL=S.painL||{};const L=painList(k).filter(x=>x.w*10+x.d<w*10+d);L.push({w,d,lvl,to:wkInfo(w).b*5});S.painL[k]=L;if(S.pain)delete S.pain[k]}
function applyPain(it,pains){
  let x={...it};
  for(const p of pains){const D=PAIN[p.k];const sk=x.pk||x.slot||x.k;const hit=(x.lift&&D.lifts.includes(x.lift))||D.acc.includes(sk)||(D.swap[sk]);
    if(!hit||x.t==="prep"||x.t==="att")continue;
    if(p.k==="hip"&&hipScope()==="sq"&&!(x.lift==="sq"||["hack","iSqVol"].includes(sk)))continue;
    x.pain=(x.pain?x.pain+", ":"")+D.n+(p.lvl===2?" (deutlich)":" (leicht)");
    if(x.t==="top"||x.t==="bo"||x.t==="var"){x.rir=Math.min(5,x.rir+(p.lvl===2?2:1));if(x.t!=="top"&&(p.lvl===2||x.t==="var"))x.sets=Math.max(1,x.sets-1)}
    if(x.t==="acc"){x.sets=Math.max(1,x.sets-1);if(p.lvl===2)x.rpeR="6–7"}
    if(p.lvl===2&&D.swap[sk]){const sw=D.swap[sk];x.n=sw.n;if(sw.f)x.f=sw.f;if(sw.acc){x={k:x.k+"Alt",t:"acc",n:sw.n,sets:3,reps:"10–12",rpeR:"7",cue:"",src:[],prog:"dp",pain:x.pain}}else if(x.t==="var"){x.k=x.k+"Alt"}else if(x.t==="acc"){x.k=x.k+"Alt";x.prog="dp"}}
  }
  return x}

const TOPCUE={
 sq:["Leicht & souverän – Routine sitzt? Griff, Luft, Spannung, dann raus.","Gleiche Routine, etwas mehr Gewicht. Spannung halten, dann raus!","Jetzt wird's ernst – sauber bleiben, Spannung unten halten.","Schwerster Single im Block – nur wenn's sauber ist, sonst Gewicht halten!"],
 bp:["Leicht/Souverän! Füße → Leg Drive → Arch → Griff.","Setup wie im Wettkampf, Pause-Kommando im Kopf.","Leg Drive bleibt an – auch in der Pause.","Schwerster Single – Setup nicht hetzen!"],
 dl:["Leicht – Lockout früh einleiten, sobald die Stange die Knie erreicht.","Hüfte nicht zu früh hoch, Stange nah am Körper.","Geduldig vom Boden, aggressiv in den Lockout.","Schwerster Single – Position vor Tempo!"]
};
