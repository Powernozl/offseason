/* ---------- Vena-Testplan (Matt Vena / Camden Wilson) ----------
   SBD = Technik + Kraft: Doppel weit weg vom Versagen, Faustformel 80 % − 2 % pro Wdh, aufgebaut über Sätze statt Wdh.
   Volumen für Muskelaufbau = Assistenzen: 1 (selten 2) harte Sätze pro Übung, jeder Muskel des Tages, Rücken & Beine in fast jeder Einheit.
   Bank öfter, aber leicht – Satzzahl wegen der rechten Schulter bewusst unter Venas 6×7. */
const VE_PH=[null,{n:"Phase 1 · Technik-Volumen",d:"Doppel bei ~70 %, jede Woche ein Satz mehr. Max Intent, jede Wdh gleich sauber."},
  {n:"Phase 2 · Aufbau",d:"Doppel bei ~73 %, jede 2. Woche ein Kniebeuge-Single um 80 % nach den Doppeln."},
  {n:"Phase 3 · Annäherung",d:"Doppel bei ~76 % (Venas Faustformel), wöchentliches Single 82–86 % für das Gefühl schwerer Gewichte."}];
/* % vom 1RM → RIR, damit die ganze App (Spanne, e1RM, Feedback) mit denselben Zahlen rechnet */
function pctInv(p){let lo=1,hi=40;for(let k=0;k<40;k++){const m=(lo+hi)/2;if(pct(m)>p)lo=m;else hi=m}return(lo+hi)/2}
const veRir=(p,reps)=>Math.max(0,Math.round((pctInv(p)-reps)*10)/10);
function veDays(w,PREP){const{b,i,deload}=wkInfo(w),ph=Math.min(3,Math.max(1,b));
  const SETS=deload?3:[4,5,6,6][i]??4,SETS2=deload?2:Math.max(3,SETS-1);
  const dl=deload?-.05:0;
  const M=(k,lift,n,pc,sets,reps,cue,o={})=>{const p=Math.round((pc+dl)*1000)/1000;return{k,t:"var",lift,n,f:o.f||1,pc:p,sets,reps,rir:veRir(p,reps),cue,src:[],flex:o.flex===undefined?lift:o.flex,ve:1}};
  const A=(d,id,sets,reps,rpeR,cue,o={})=>{const p=POOL[id]||{};const core=o.core;return{k:"v"+d+"_"+id,t:"acc",n:p.n||id,sets:deload?1:sets,reps,rpeR:deload?"7–8":rpeR,cue:cue||p.cue||"",prog:core||o.prog===null?null:"dp",ex0:id,flex:o.flex}};
  const F="1 Satz bis zum Versagen (stabile Maschine – sicher ans Limit). ";
  const sqP=[.70,.73,.76][ph-1],bpP=[.70,.73,.76][ph-1],dlP=[.68,.72,.75][ph-1];
  const sqSingle=!deload&&(ph===3||(ph===2&&i%2===1)),sqSp=ph===3?[.82,.84,.86,.86][i]:.80;
  const MAXI="Max Intent: jede Wdh so schnell wie möglich, jede gleich sauber. Wird die letzte Wdh langsamer (m/s fällt), ist es keine Technikarbeit mehr – dann Satz beenden.";
  return[
  {n:"Kniebeuge schwer · Bank",sh:"Beugen",s:"Tag 1",items:[...PREP(0),
    M("veSq","sq","Kniebeuge – Doppel",sqP,SETS,2,MAXI+" Sätze statt Wdh: jede Woche ein Satz mehr."),
    ...(sqSingle?[M("veSqS","sq","Kniebeuge – Single nach den Doppeln",sqSp,1,1,"Nach den Doppeln, nicht davor. Ziel: Gefühl für schwere Gewichte und Versuchswahl – kein Maximalversuch.",{flex:null})]:[]),
    ...(deload?[]:[M("veBpO","bp","Bank – Overwarm-Single (+~10 kg)",bpP+.06,1,1,"Ein Single etwa 10 kg über den Arbeitssätzen als letzter Aufwärmsatz – danach fühlen sich die Doppel leicht an (Vena).",{flex:null})]),
    M("veBp","bp","Bankdrücken – Doppel",bpP,SETS,2,"Kontrolle an der Brust, Leg Drive. "+MAXI),
    A(0,"legext",2,"12–15","10",F+"Bei 2 Sätzen: gleiches Gewicht."),
    A(0,"curl",1,"10–12","10",F),
    A(0,"add",1,"10–12","9"),
    A(0,"chestPress",1,"8–12","10",F+"Vena: täglicher Brust-Satz – Erholung in ~1 Tag."),
    A(0,"triOne",1,"10–15","10",F),
    A(0,"row",1,"8–10","8–9","1 harter Satz statt 3 – Rudern bewusst knapp wegen der rechten Schulter."),
    A(0,"latMid",1,"8–12","9"),
    A(0,"latRaise",2,"12–15","10",F),
    A(0,"rkc",1,"10–15 s","8","",{core:1})]},
  {n:"Bank lang pausiert · Rücken · Rad Z2",sh:"Bank",s:"Tag 2",items:[...PREP(1),
    M("veBpL","bp","Bank – lange Pause (3 s)",bpP,deload?2:[4,5,5,5][i],2,"3 s ruhig an der Brust, Spannung halten, dann explosiv. Schult die Kontrolle an der Brust (Vena).",{f:.9}),
    A(1,"wpu",3,"4–6","8–9","Schwerer Klimmzug-Tag: 1–2 Wdh Reserve."),
    A(1,"triOne",1,"10–15","10",F),
    A(1,"latRaise",1,"12–15","10",F),
    A(1,"face",1,"15–20","9"),
    A(1,"dbCurl",1,"10–12","10",F),
    A(1,"er",1,"12–15","8"),
    A(1,"pallof",1,"10/Seite","8","",{core:1})]},
  {n:"Kreuzheben · Bank-Volumen",sh:"Heben",s:"Tag 3",items:[...PREP(2),
    ...(deload?[]:[M("veDlP","dl","Sumo – Primer-Single mit Pause unter dem Knie",dlP-.05,1,1,"Letzter Aufwärmsatz, leichter als die Arbeitssätze: Startposition finden, Pause kurz unter dem Knie. Danach den Wedge wieder aggressiv (Vena).",{flex:null})]),
    M("veDl","dl","Kreuzheben (Sumo) – Doppel",dlP,SETS,2,"Aggressiver Wedge, Hüfte nicht zu früh hoch. "+MAXI),
    M("veBp3","bp","Bankdrücken – Dreier",bpP-.02,deload?2:[3,4,4,4][i],3,"Leichtes Volumen: 3 saubere Wdh, gleiche Geschwindigkeit."),
    A(2,"tbar",1,"8–10","8–9"),
    A(2,"curl",2,"10–12","10",F),
    A(2,"abd",1,"12–15","9"),
    A(2,"hip",1,"8–10","8–9"),
    A(2,"legext",1,"12–15","10",F),
    A(2,"add",1,"10–12","9"),
    A(2,"chestPress",1,"8–12","10",F),
    A(2,"triOne",1,"10–15","10",F),
    A(2,"bayes",1,"10–12","10",F),
    A(2,"sideplank",1,"8–10/Seite","8","",{core:1})]},
  {n:"Kniebeuge leicht · Spoto",sh:"Beugen 2",s:"Tag 4",items:[...PREP(3),
    M("veSq2","sq","Kniebeuge – Doppel (Zweittag)",sqP-.04,SETS2,2,"Ein Satz weniger und ~4 % leichter als Tag 1 (wie Camden Wilson). Gern mit 2 s Pause, wenn die Tiefe Thema ist. "+MAXI),
    M("veSpoto","bp","Spoto Press",bpP,deload?2:[4,5,5,5][i],2,"Stange 2–3 cm über der Brust anhalten, Spannung halten, dann drücken (Vena: Kontrolle nahe der Brust).",{f:.9}),
    A(3,"legPress",2,"8–12","8–9","Statt Hackenschmidt (Hüfte). 1–2 Wdh Reserve, voller Bewegungsumfang."),
    A(3,"legext",1,"12–15","10",F),
    A(3,"add",1,"10–12","9"),
    A(3,"abd",1,"12–15","9"),
    A(3,"curl",1,"10–12","10",F),
    A(3,"wpu",2,"8–10","8–9","Klimmzug-Volumen: 1–2 Wdh Reserve."),
    A(3,"chestPress",1,"8–12","10",F),
    A(3,"triOne",1,"10–15","10",F),
    A(3,"latRaise",2,"12–15","10",F),
    A(3,"revFly",1,"15–20","10",F),
    A(3,"abw",1,"6–10","8","",{core:1})]},
  {n:"Hinge · Tempo-Bank · Rad Z2",sh:"Hinge",s:"Tag 5",items:[...PREP(4),
    A(4,"sldl",3,"5","6–7","Hinge-Übung statt Snatch Grip (Vena): Knie fast gestreckt, Hüfte weit nach hinten, Stange am Bein. Weit weg vom Versagen.",{flex:"dl",prog:null}),
    M("veBpT","bp","Tempo-Bank (3-1-0)",bpP-.02,deload?2:[3,4,4,4][i],3,"3 s ablassen, 1 s Pause, explosiv hoch.",{f:.88}),
    A(4,"hip",2,"8–10","8–9","Oben 1 s halten."),
    A(4,"curl",1,"10–12","10",F),
    A(4,"add",1,"10–12","9"),
    A(4,"legext",1,"12–15","10",F),
    A(4,"cableRow",1,"8–10","8–9"),
    A(4,"latMid",1,"8–12","9"),
    A(4,"dbCurl",1,"10–12","10",F),
    A(4,"latRaise",1,"12–15","10",F),
    A(4,"copen",1,"15–20 s/Seite","8","",{core:1})]}]}
