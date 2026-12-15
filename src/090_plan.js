/* ---------- Plan ---------- */
function plan(w){
 const {b,i,deload}=wkInfo(w),B=BLOCK[b]||BLOCK[1];
 const ii=deload?0:i;
 const topRir=deload?4:B.top[i], boRir=deload?4:B.bo[ii], vaRir=deload?4:B.va[ii];
 const P=(k,n,d,cue,src,v)=>({k,t:"prep",n,d,cue,src,v});
 const TOP=(lift)=>({k:lift+"Top",t:"top",lift,n:LIFT[lift].n+" – Top-Single",sets:1,reps:1,rir:topRir});
 const BO=(lift,sets,reps)=>({k:lift+"Bo",t:"bo",lift,n:LIFT[lift].n+" – Backoffs",sets,reps,rir:boRir,flex:lift});
 const V=(k,lift,n,f,sets,reps,cue,src,flex)=>({k,t:"var",lift,n,f,sets,reps,rir:vaRir,cue,src,flex});
 const A=(k,n,sets,reps,rpeR,cue,src,o={})=>({k,t:"acc",n,sets,reps,rpeR,cue,src,flex:o.flex,prog:o.prog===undefined?"dp":o.prog});
 const R=arr=>arr[b-1];
 const TP=curPlan()==="off5t";/* Testplan nach Learnings */
 const TOPL=l=>{const t=TOP(l);if(TP&&l!=="bp")t.n=LIFT[l].n+" – Top-Single (nach den Backoffs)";return t};
 /* Hackenschmidt am leichten Beuge-Tag (Tag 4) wie in RNG4 – nicht nach dem schweren Beugen. Wochen, in denen er an Tag 1 schon eingetragen ist, bleiben so. */
 const HACK=()=>A("hack","Hackenschmidt",3,["8–10","10–12","6–8"],"8","Ordentlich rein in die Beine! Voller Bewegungsumfang, kontrolliert runter.",[],{flex:"sq"});
 const logged=(d,k)=>!!(W[w]&&Object.keys(W[w]).some(x=>(x===d+"-"+k||x.startsWith(d+"-"+k+"~"))&&((W[w][x].s||[]).some(q=>q&&(q.w||q.rp)))));
 const hack0=logged(0,"hack");
 /* Aufteilung wie RNG4 Off-Season: schwerer Beuge-Tag = Oberkörper-Zug, Bein-Isolation, Core; Varianten-Tag = Hackenschmidt. Rudern & Facepulls von Tag 4 an Tag 1. */
 const ROW=()=>A("row","Rudern mit Brustauflage (Maschine)",3,["8–10","10–12","8–10"],"7–8",""),row3=logged(3,"row");
 const FACE2=()=>TP?A("face2","Facepulls",3,"12","7","Leichter Tag: sauber, oben kurz halten, Daumen nach hinten."):A("face2","Facepulls",3,"15–20","8","Oben kurz halten, Daumen nach hinten."),face3=logged(3,"face2");
 const PREP=d=>preList(w,d).map(id=>({k:id,t:"prep",n:PRE[id].n,d:PRE[id].d,cue:PRE[id].cue,v:id,tag:"pre",src0:PRE[id].src}));
 const SVD=()=>[
 {n:"Schweres Beugen",sh:"Beugen",s:"Tag 1",items:[
  ...PREP(0),
  TOP("sq"),
  BO("sq",B.sqBo,B.boReps),
  A("pendlay","Pendlay Rows",3,"8–10","7–8","Explosiv hoch, kontrolliert ablassen – Rücken bleibt fest.",[]),
  A("dbCurl","KH-Curls stehend",3,"8–10","8–9","Ellbogen bleiben am Körper."),
  A("legextSlow","Beinstrecker (langsame Exzentrik)",3,"8–10","7–8","Lehn dich zurück und lass langsam ab – so bekommt auch der Rectus Femoris einiges ab!"),
  A("antiExt","Anti-Extension Plank",3,"30–40 s","8","Becken leicht einrollen, Rippen runter.",[],{prog:null})]},
 {n:"Schweres Drücken",sh:"Drücken",s:"Tag 2",items:[
  ...PREP(1),
  TOP("bp"),
  BO("bp",B.bpBo+1,B.boReps),
  A("ohp","Schulterdrücken",3,"8–10","8","Po und Bauch fest, Stange nah am Gesicht vorbei."),
  A("latMid","Latzug Mid-Grip",5,"8–10","8","Brust raus, Stange zur oberen Brust."),
  A("antiLat","Anti-Lateral-Flexion Plank",3,"20 s/Seite","8","Becken bleibt oben, nichts kippt.",[],{prog:null})]},
 {n:"Pause-Heben & Larsen",sh:"Pause",s:"Tag 3",items:[
  ...PREP(2),
  V("dlP","dl","Pause-Kreuzheben (2 s Pause)",.9,2,5,"Pause knapp unter dem Knie, Spannung halten – dann durchziehen.",[],"dl"),
  A("sldl","Stiff Legged Deadlift",2,"8","7–8","Fester Torso, Fokus auf Glutes!",[],{flex:"dl"}),
  V("larsen","bp","Larsen Press (Fersen am Boden)",.9,3,R([6,6,5]),"Füße bleiben am Boden, aber ohne Leg Drive – Oberkörper muss allein stabil bleiben.",[],"bp"),
  A("altRow","Alternierendes Rudern",3,"8–10","7","Abwechselnd ziehen, Rumpf bleibt ruhig."),
  A("eccCurl","Exzentrische Curls",3,"8–10","8–9","3–4 s ablassen.")]},
 {n:"Pins: Beugen & Drücken",sh:"Pins",s:"Tag 4",items:[
  ...PREP(3),
  V("pinBp","bp","Pin-Bankdrücken (2 s auf den Pins)",.9,4,3,"Halte dich an die Gewichte aus der Spanne! Auf den Pins kurz lösen, dann explosiv drücken.",[],"bp"),
  V("pinSq","sq","Pin-Squat (2 s auf den Pins)",.9,2,5,"Pins knapp unter Parallel, Spannung auf den Pins halten.",[],"sq"),
  A("hack","Hackenschmidt",2,"8","7–8","Ordentlich rein in die Beine!",[],{flex:"sq"}),
  A("hip","Hip Thrust",2,"8–10","8","Oben 1 s halten, Rippen unten."),
  A("fly","Butterfly",3,"8–10","8–9","Weit öffnen, Schultern bleiben hinten.")]},
 {n:"Schweres Heben",sh:"Heben",s:"Tag 5",items:[
  ...PREP(4),
  TOP("dl"),
  BO("dl",3,B.boReps),
  A("row","Rudern mit Brustauflage",3,"8–10","8","Brust bleibt am Polster, hinten kurz halten."),
  A("skull","Skullcrusher",3,"8–10","8","Stange hinter die Stirn, Ellbogen bleiben eng."),
  A("cableCrunch","Core / Abs (z. B. Kabel-Crunches)",3,"8–10","8","Rippen Richtung Becken einrollen, nicht aus der Hüfte ziehen."),
  A("antiRot","Anti-Rotation Plank/Holds",2,"10/Seite","8","Hüfte bleibt parallel zum Boden.",[],{prog:null})]}
 ];
 LIFT.dl.n="Kreuzheben (Competition)";BLOCK[1].d=isSv()?"Pause-Squats, Leg Drive, saubere Technik.":"Pause-Squats, Leg Drive, neue Sleeves.";PAIN=isSv()?PAIN_SV:PAIN_N;
 const days=curPlan()==="vena"?veDays(w,PREP):isIn()?inDays(w,PREP):isSv()?svDays(w,PREP):[
 {n:"Schweres Beugen",sh:"Beugen",s:"Tag 1",items:[
  ...PREP(0),
  ...(TP?[BO("sq",B.sqBo,b===3?4:B.boReps),TOPL("sq")]:[TOP("sq"),BO("sq",B.sqBo,B.boReps)]),
  A("incl","Schrägbank Kurzhantel (30°)",3,["8–10","10–12","6–8"],"8","Schulterblätter zusammen, Füße fest. Alle Sätze am oberen Ende → nächste Hantel!",[],{flex:"bp"}),
  ...(hack0?[HACK()]:[]),
  ...(row3?[]:[ROW()]),
  ...(face3?[]:[FACE2()]),
  A("legext","Leg Extension – Slow Eccentric (Deep Stretch)",2,["12–15","15–20","10–12"],"8–9","Lehn dich zurück, 3 s ablassen und unten tief in die Dehnung – so bekommt auch der Rectus Femoris einiges ab!"),
  A("rkc","RKC-Plank",3,["10–15 s","15–20 s","10–15 s"],"8","Ellbogen Richtung Füße ziehen, Po und Beine maximal anspannen. Kurz und richtig hart – nicht einfach lange halten.",[],{prog:null})]},
 {n:"Schweres Drücken",sh:"Drücken",s:"Tag 2",items:[
  ...PREP(1),
  P("ld","Leg-Drive-Setup-Drill (ohne Partner)","3× je 5 s halten","Ohne Partner: Stange bleibt in der Ablage. Aufbauen wie zum Bankdrücken, Stange greifen, Füße setzen. Dann mit den Beinen Richtung Kopfende schieben – die Hände halten an der Stange dagegen, so werden Schultern und oberer Rücken in die Bank gedrückt. Po bleibt auf der Bank, Fersen bleiben unten. 5 s halten, lösen, neu aufbauen.",[],"ld"),
  TOP("bp"),
  BO("bp",B.bpBo,B.boReps),
  A("wpu","Gewichtete Klimmzüge – schwer",3,"4–6","8","Ganz unten aushängen, Brust zur Stange."),
  TP?A("face","Facepulls",3,"10","8","Oben kurz halten, Daumen nach hinten."):A("face","Facepulls",3,"15–20","8","Oben kurz halten, Daumen nach hinten."),
  A("latRaise","Seitheben Kurzhantel",3,["12–15","15–20","10–12"],"8–9","Leicht nach vorn geneigt, Ellbogen führt."),
  A("dbCurl","KH-Curls stehend",2,["10–12","12–15","8–10"],"8–9","Ellbogen bleiben am Körper."),
  A("er","Außenrotation am Kabel",2,"12–15","8","Ellbogen am Körper, langsam zurück."),
  A("pallof","Pallof Press (Schrittstellung)",3,"10/Seite","8","Nichts dreht sich – Rumpf steif wie ein Brett.",[],{prog:null})]},
 {n:"Schweres Heben",sh:"Heben",s:"Tag 3",items:[
  ...PREP(2),
  ...(()=>{const bo={k:"dlBo",t:"bo",lift:"dl",n:"Sumo-Backoffs mit Pause unter dem Knie ("+(b===3?"3":"2")+" s)",sets:3,reps:R([3,3,2]),rir:boRir,flex:"dl",f:.88,cue:"Pause immer an derselben Stelle. Danach Lockout sofort einleiten!"};if(TP){bo.reps=3;return[bo,TOPL("dl")]}return[TOP("dl"),bo]})(),
  A("tbar","T-Bar-Rudern mit Brustauflage",3,["8–10","10–12","8–10"],"7–8","Brust bleibt auf dem Polster – kein Schwung."),
  ...(TP?[A("curl2","Beinbeuger sitzend",2,"10–12","8–9",""),A("dbCurl2","KH-Curls stehend",2,["10–12","12–15","8–10"],"8–9","Ellbogen bleiben am Körper.")]:[
  A("dbCurl2","KH-Curls stehend",2,["10–12","12–15","8–10"],"8–9","Ellbogen bleiben am Körper."),
  A("curl2","Beinbeuger sitzend",2,["12–15","15–20","10–12"],"8–9","")]),
  A("abd2","Hüftabduktion (Maschine)",2,["12–15","15–20","12–15"],"8",""),
  A("sideplank","Seitstütz mit Beinabspreizen",2,["8–10/Seite","10–12/Seite","8–10/Seite"],"8","Hüfte hoch, Körper eine Linie. Oberes Bein leicht nach hinten, langsam ablassen.",[],{prog:null})]},
 {n:"Technik: Pause & Pins",sh:"Technik",s:"Tag 4",items:[
  ...PREP(3),
  V("sqP","sq","Pause-Kniebeuge (2 s)",R([.8,.8,.84]),3,R([3,5,3]),"Unten komplett stillstehen, dann ohne Wippen hoch. Spannung in der Pause halten!",[],"sq"),
  P("ld","Leg-Drive-Setup-Drill (ohne Partner)","3× je 5 s halten","Ohne Partner: Stange bleibt in der Ablage. Aufbauen wie zum Bankdrücken, Stange greifen, Füße setzen. Dann mit den Beinen Richtung Kopfende schieben – die Hände halten an der Stange dagegen, so werden Schultern und oberer Rücken in die Bank gedrückt. Po bleibt auf der Bank, Fersen bleiben unten. 5 s halten, lösen, neu aufbauen.",[],"ld"),
  ...(TP?[{...V("dbenchS","bp","Dead Bench – heavy Single",.85,1,1,"Ein sauberer, schwerer Single @RPE 7 – kein Grinder. Erst Beine an, dann drücken.",[],"bp"),rir:deload?4:3}]:[]),
  V("dbench","bp","Dead-Bench (von Pins auf Brusthöhe)",.85,3,R([3,4,3]),"Erst Beine an, dann drücken. Jede Wdh neu aufbauen.",[],"bp"),
  ...(hack0?[]:[HACK()]),
  A("wpu2","Gewichtete Klimmzüge – Volumen",3,["8–10","10–12","8–10"],"8","Kontrolliert runter, kein Kipping."),
  ...(row3?[ROW()]:[]),
  A("legext2","Leg Extension – Slow Eccentric (Deep Stretch)",3,["12–15","15–20","10–12"],"8–9","Lehn dich zurück, 3 s ablassen und unten tief in die Dehnung – so bekommt auch der Rectus Femoris einiges ab! Letzter Satz: richtig brennen lassen."),
  A("abd","Hüftabduktion (Maschine)",3,["12–15","15–20","12–15"],"8","Oberkörper leicht vor, außen kurz halten."),
  ...(face3?[FACE2()]:[]),
  A("latRaise2","Seitheben Kurzhantel",3,["12–15","15–20","10–12"],"8–9","Leicht nach vorn geneigt, Ellbogen führt."),
  A("abw","Ab Wheel Rollout",3,["6–8","8–12","6–8"],"8","Bracen wie beim Beugen, kein Hohlkreuz am Umkehrpunkt.")]},
 {n:"Conventional & Pause-Bank",sh:"Conv.",s:"Tag 5",items:[
  ...PREP(4),
  ...(()=>{const v=V("conv","dl","Kreuzheben Conventional",.85,3,R([4,6,3]),"Stabile Startposition finden! Midfoot Pressure, Hüfte nicht zu früh hoch.",[],"dl");if(TP){v.sets=4;v.reps=R([6,8,5]);v.rir=4;v.cue="Leichter Volumen-Tag (ca. 70–76 %): saubere, schnelle Wiederholungen, weit weg vom Versagen. "+v.cue}return[v]})(),
  P("ld","Leg-Drive-Setup-Drill (ohne Partner)","3× je 5 s halten","Ohne Partner: Stange bleibt in der Ablage. Aufbauen wie zum Bankdrücken, Stange greifen, Füße setzen. Dann mit den Beinen Richtung Kopfende schieben – die Hände halten an der Stange dagegen, so werden Schultern und oberer Rücken in die Bank gedrückt. Po bleibt auf der Bank, Fersen bleiben unten. 5 s halten, lösen, neu aufbauen.",[],"ld"),
  V("bpP","bp","Pause-Bankdrücken (2 s) – Leg Drive in der Pause halten",.88,3,R([5,6,4]),"Beine bleiben in der Pause an – der Druck startet aus den Füßen.",[],"bp"),
  A("hip","Hip Thrust",3,["8–10","10–12","6–8"],"7–8","Oben 1 s halten, Rippen unten."),
  A("add","Adduktoren-Maschine",3,["10–12","12–15","10–12"],"8","Volle Öffnung, kontrolliert zurück."),
  A("curl","Beinbeuger sitzend",3,["10–12","12–15","8–10"],"8–9","Oberkörper leicht nach vorn, unten ganz strecken."),
  A("tri","Trizeps-Pushdown (Seil)",3,["10–12","12–15","8–10"],"8–9","Ellbogen fix, unten auseinanderziehen."),
  A("copen","Copenhagen Plank",2,["15–20 s/Seite","20–30 s/Seite","15–20 s/Seite"],"8","Anfangs mit Knie auf der Bank, später Fuß.",[],{prog:null})]}
 ];
 const vol=(S.set.vol[b]||{});
 for(const e of (S.extra||[])){if(!POOL[e.ex]||e.w>w||(e.to&&w>e.to)||(e.plan||"off5")!==curPlan()||!days[e.d])continue;const p=POOL[e.ex],core=/^core/.test(p.cat);
   const it={k:"x"+e.id,t:"acc",n:p.n,sets:core?2:3,reps:p.reps||["10–12","12–15","8–10"],rpeR:"8–9",cue:p.cue||"",prog:("prog" in p)?p.prog:"dp",ex0:e.ex,extra:e.id};
   const L=days[e.d].items,ci=L.findIndex(x=>x.t==="acc"&&TAG[x.k.replace(/^v\d_/,"")]==="core");if(!core&&ci>=0)L.splice(ci,0,it);else L.push(it)}
 mlvHook(days,w,b,vaRir);
 for(const d of days){d.items=d.items.map(it=>{
   const x={...it};
   if(x.t==="acc"){x.slot=x.k;{const sa=(S.setsAdj||{})[x.k];if(sa)x.sets=Math.max(1,x.sets+sa)}x.ex0=x.ex0||x.k.replace(/2$/,"");const cx=curEx(w,x.slot);x.ex=cx&&POOL[cx]?cx:x.ex0;x.v=x.ex;
     if(x.ex!==x.ex0){const p=POOL[x.ex];x.k=x.slot+"~"+x.ex;x.n=p.n;x.cue=p.cue||"";if(p.reps)x.reps=p.reps;else if(POOL[x.ex0]&&POOL[x.ex0].reps)x.reps=["8–10","10–12","8–10"];x.prog=("prog" in p)?p.prog:"dp"}}
   x.reps=pickR(x.reps,b);
   if(x.flex)x.sets=Math.max(1,x.sets+(vol[x.flex]||0));
   if(deload&&!isIn()&&!isSv()&&curPlan()!=="vena"){
     if(x.t==="bo"){x.sets=2}
     if(x.t==="var"){x.sets=Math.max(1,x.sets-1)}
     if(x.t==="acc"){x.sets=Math.max(1,x.sets-1);x.rpeR="6–7"}
   }
   return x})}
 
 {const T=S.txt||{};for(const d of days)for(const it of d.items){if(it.mlv&&MLV[it.mlv]){it.nk=it.mlrow?it.k:"ml:"+it.mlv;it.n0=MLV[it.mlv].n+(it.mlsuf||"");it.c0=it.cue;const c=T["c:"+it.nk]||T["c:"+(it.slot0||it.k)];if(c)it.cue=c;continue}it.nk=it.ex||it.k;it.n0=it.n;it.c0=it.cue;if(T["n:"+it.nk])it.n=T["n:"+it.nk];if(T["c:"+it.nk])it.cue=T["c:"+it.nk]}}
 {const O=(S.ped||{})[curPlan()]||{};days.forEach((D,di)=>{for(const it of D.items){if(it.t==="prep"||it.t==="comp")continue;const o=O[di+"-"+it.k];if(!o||!(w>=o.from))continue;it.ped={reps:it.reps,rpe:it.t==="acc"?it.rpeR:10-it.rir};
   if(o.reps!==undefined&&o.reps!==""){if(it.t==="acc")it.reps=String(o.reps);else if(it.t!=="top"&&isFinite(num(o.reps))&&num(o.reps)>=1)it.reps=Math.round(num(o.reps))}
   if(o.sets!==undefined&&o.sets!==""&&it.t!=="top"){const n0=Math.round(num(o.sets));if(n0>=1&&n0<=12){it.ped.sets=it.sets;it.sets=deload?Math.max(1,n0-1):n0}}
   if(o.rpe!==undefined&&o.rpe!==""){if(it.t==="acc")it.rpeR=String(o.rpe);else{const r=num(o.rpe);if(isFinite(r)&&r>=5&&r<=10)it.rir=10-r}}}})}
 days.forEach((D,di)=>{for(const it of D.items){if(it.t==="prep"||it.t==="top"||it.t==="comp")continue;const e=W[w]&&W[w][di+"-"+it.k];if(e&&e.xs){it.xs0=it.sets;it.sets=Math.max(1,it.sets+e.xs)}}});
 {const O=(S.ord||{})[curPlan()]||{};days.forEach((D,di)=>{const o=O[di];if(!o||!o.length)return;const pos=[],acc=[];D.items.forEach((it,i)=>{if(it.t==='acc'){pos.push(i);acc.push(it)}});const ix=k=>{const i=o.indexOf(k);return i<0?999:i};acc.sort((a,b)=>ix(a.k)-ix(b.k));pos.forEach((p,j)=>D.items[p]=acc[j])})}
 mlvOrder(days);
 {const H=(S.hide||{})[curPlan()]||{};days.forEach((D,di)=>{const off=[];D.items=D.items.filter(it=>{if(it.t==="prep")return true;const e=W[w]&&W[w][di+"-"+it.k],from=H[di+"-"+it.k];const day=!!(e&&e.off),perm=isFinite(from)&&w>=from;if(day||perm){off.push({k:it.k,n:it.n,day,from:perm?from:null});return false}return true});if(off.length)D.off=off})}
 days.forEach((D,di)=>{const pains=activePains(w,di);if(pains.length)D.items=D.items.map(it=>applyPain(it,pains))});
 return{b,i,deload,days};
}
