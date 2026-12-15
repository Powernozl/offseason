/* ---------- Aufwärmen & Prehab ---------- */
const REG={hip:"Hüfte",knee:"Knie & Sprunggelenk",sh:"Schulter",trunk:"Rumpf & Atmung"};
const PRE={
 superhero:{g:"Hüftbeuger öffnen, Beine aktivieren – Primer für Conventional (RNG4).",n:"Superhero Split Squat",d:"1×8 pro Seite",reg:"hip",src:"RNG4",cue:"Hinteres Knie sanft absetzen, Becken nach vorn schieben."},
 hipExt:{g:"Gesäß in der Hüftstreckung ansteuern – Physio-Übung für deine Hüfte.",n:"Hüftstreckung in Bauchlage (Knie gebeugt)",d:"2×10 pro Seite",reg:"hip",src:"Physio",cue:"Ferse Richtung Decke, Becken bleibt am Boden – kein Hohlkreuz."},
 hipAir:{g:"Hüftkontrolle und Rotation auf einem Bein – Physio-Übung.",n:"Hip Airplane",d:"2×5 pro Seite",reg:"hip",src:"Physio",cue:"Langsam aufdrehen, Standbein bleibt stabil. Anfangs an der Wand festhalten."},
 shrimp:{g:"Einbeinige Kraft und Balance vor dem Beugen (RNG4-Primer).",n:"Shrimp Squat",d:"2×5 pro Seite",reg:"hip",src:"RNG4",cue:"Langsam runter, hinteres Knie sanft ablegen. Anfangs mit Halt."},
 quadCross:{g:"Gesäß und Hüftaußenrotation lockern – Hüfte für den Sumo-Stand öffnen.",n:"Quadruped Crossover Glute Stretch",d:"1×8 pro Seite",reg:"hip",src:"RNG4",cue:"Im Vierfüßlerstand ein Bein hinter dem anderen kreuzen, Hüfte langsam nach hinten."},
 gluteSt:{g:"Gesäß dehnen vor dem Heben.",n:"Glute Stretch",d:"1×30 s pro Seite",reg:"hip",src:"RNG4",cue:"Ziehen ja, Zwicken in der Leiste nein."},
 addSqz:{g:"Adduktoren aktivieren – bei Hüftbeschwerden oft der schwächste Bereich.",n:"Adduktoren-Iso (Polster zwischen den Knien drücken)",d:"3×20 s",reg:"hip",cue:"Rückenlage, Knie gebeugt, fest zusammendrücken."},
 legIso:{g:"Knie und Quadrizeps vorbereiten – Isometrie kann Sehnenschmerz kurzfristig dämpfen.",n:"Leg-Extension-Iso-Hold",d:"2×15 s pro Bein, Gewicht langsam steigern",reg:"knee",cue:"Knie warm machen, bevor es schwer wird."},
 spanish:{g:"Patellasehne isometrisch belasten – wenn das Knie zwickt.",n:"Spanish Squat (Iso mit Band)",d:"3×30 s",reg:"knee",cue:"Band hinter den Knien, Schienbeine senkrecht, Oberschenkel arbeiten."},
 soleus:{g:"Sprunggelenk und Wade (Soleus) für die Kniebeuge vorbereiten.",n:"Soleus Slouch",d:"1×5",reg:"knee",src:"RNG4",cue:"Knie nach vorn schieben, Ferse bleibt unten."},
 floorSlide:{g:"Schulterblätter nach oben drehen und Brustwirbelsäule strecken vor dem Bankdrücken – Wall Slide aus Pascals Bankdrück-Warmup, ohne Wand am Boden.",n:"Floor Slide (Wall Slide am Boden)",d:"2×10",reg:"sh",src:"Pascal",cue:"Rückenlage, Knie angewinkelt, unterer Rücken bleibt am Boden. Arme in W-Position, Handrücken und Ellbogen am Boden – langsam nach oben in ein Y schieben, ohne dass Hände oder Rücken abheben. Langsam zurück."},
 bandIR:{g:"Innenrotation und Streckung der Schulter dehnen – die Hinterseite der Schulter wird lockerer.",n:"Schulter-Mobility: Band-Dehnung Hand hinter dem Rücken (Innenrotation)",d:"3×30 s pro Seite",reg:"sh",cue:"Band über Kopfhöhe befestigen, Rücken zum Band, Hand hinter dem Rücken lässt sich vom Band nach oben ziehen. Ziehen ja, Schmerz nein."},
 latSt:{g:"Lat dehnen – Arme über Kopf und Stangenposition beim Beugen.",n:"Schulter-Mobility: Lat-Dehnung an der Bank",d:"3×30 s",reg:"sh",cue:"Ellbogen auf die Bank, Hüfte nach hinten, Kopf zwischen die Arme."},
 erBand:{g:"Rotatorenmanschette aktivieren vor dem Drücken.",n:"Außenrotation am Band",d:"2×12",reg:"sh",cue:"Ellbogen am Körper, langsam zurück."},
 scapPU:{g:"Schulterblatt-Kontrolle (Serratus) aktivieren.",n:"Scapula Push-ups",d:"2×12",reg:"sh",cue:"Arme gestreckt, nur die Schulterblätter bewegen."},
 kbArm:{g:"Schulterstabilität unter Last plus Rotation der Brustwirbelsäule (RNG4).",n:"Kettlebell Armbar",d:"1×8 pro Seite",reg:"sh",src:"RNG4",cue:"Blick zur Kugel, Arm senkrecht, langsam drehen."},
 thorExt:{g:"Brustwirbelsäule strecken – hilft beim Arch und bei der Stangenposition.",n:"BWS-Extension auf der Faszienrolle",d:"2×8",reg:"sh",cue:"Hände hinter den Kopf, über die Rolle nach hinten strecken."},
 postExp:{g:"In den Rücken atmen – Rumpfspannung vorbereiten (RNG4).",n:"Posterior Expansion (Atmung)",d:"2×5 Atemzüge",reg:"trunk",src:"RNG4",cue:"In den Rücken atmen, lange ausatmen."},
 crossBody:{g:"Hintere Schulterkapsel dehnen – mehr Innenrotation rechts (McClure: wirksamer als der Sleeper Stretch).",n:"Cross-Body-Stretch (rechte Schulter)",d:"3×30 s",reg:"sh",src:"Studie",cue:"Arm auf Schulterhöhe quer vor den Körper ziehen, Schulterblatt unten und hinten lassen. Ziehen hinten ja, Schmerz vorne nein."},
 lock3:{g:"Hintere Schulter aktiv in Innenrotation ansteuern, bevor du drückst (Aaron Horschig, Squat University).",n:"Lock 3 (Bauchlage, Innenrotation)",d:"2×10",reg:"sh",src:"Squat University",cue:"Bauchlage, Arme seitlich am Körper, Handflächen nach oben. Hände Richtung Decke heben, ohne dass die Schultern nach vorn kippen."},
 deadbugW:{g:"Rumpfspannung aktivieren, ohne den Rücken zu ermüden.",n:"Dead Bug (Aufwärmen)",d:"2×6 pro Seite",reg:"trunk",cue:"Langsam, Rücken bleibt am Boden."}
};
const DEFPRE_VE=[["crossBody","lock3","hipExt","hipAir","legIso"],["crossBody","lock3","floorSlide","erBand"],["crossBody","hipExt","hipAir"],["crossBody","lock3","hipExt","legIso"],["crossBody","lock3","hipExt"]];
const DEFPRE_SV=[["shrimp"],["kbArm","postExp"],["soleus","quadCross","kbArm","postExp"],["kbArm","shrimp"],["soleus","quadCross","gluteSt"]];
const DEFPRE=[["hipExt","hipAir","legIso"],["bandIR","floorSlide","hipExt","hipAir","erBand","scapPU"],["bandIR","floorSlide","hipExt","hipAir"],["bandIR","floorSlide","hipExt","hipAir","legIso"],["hipExt","hipAir"]];
function preList(w,d){const L=((S.pre||{})[preKey(w,d)])||[];let ids=defPre(w,d);for(const e of L)if(e.w<=w)ids=e.ids;return ids.filter(i=>PRE[i])}
function setPre(d,ids){const w=S.ui.w,K=preKey(w,d);S.pre=S.pre||{};const L=(S.pre[K]||[]).filter(e=>e.w<w);L.push({w,ids});S.pre[K]=L;queue("state")}
const swKey=slot=>curPlan()==="off5t"||curPlan()==="vena"?curPlan()+":"+slot:slot;
function curEx(w,slot){const L=((S.swap||{})[swKey(slot)])||[];let ex=null;for(const e of L)if(e.w<=w)ex=e.ex;return ex}
function setSwap(slot,ex){const w=S.ui.w,K=swKey(slot);S.swap=S.swap||{};const L=(S.swap[K]||[]).filter(e=>e.w<w);L.push({w,ex});S.swap[K]=L;queue("state")}
const isBW=it=>!!(POOL[it.ex]&&POOL[it.ex].bw);
/* Leistung je Übung über alle Wochen */
function exIndex(){const I={};
  for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((dd,d)=>dd.items.forEach(it=>{if(it.t!=="acc"||!it.ex)return;const e=peek(w,d,it.k);if(!e||!e.s)return;
    let best=NaN,top="";for(const st of e.s){if(!st)continue;const kg=num(st.w),r=num(st.rp);let v=NaN;
      if(isFinite(kg)){const load=(POOL[it.ex]&&POOL[it.ex].bw?S.set.bw:0)+kg;v=load*(1+(isFinite(r)?r:0)/30)}else if(isFinite(r))v=r;
      if(isFinite(v)&&!(v<=best)){best=v;top=(isFinite(kg)?fmt(kg)+" kg":"")+(isFinite(r)?" × "+r:"")}}
    if(isFinite(best))(I[it.ex]=I[it.ex]||[]).push({w,d,best,top})}))}
  return I}
function exStat(I,ex){const s=I[ex]||[];const n=s.length;const st={n,last:n?s[n-1]:null,first:n?s[0]:null,maxed:(S.maxed||{})[ex]};
  if(n>=4){const before=Math.max(...s.slice(0,n-3).map(x=>x.best)),last3=Math.max(...s.slice(n-3).map(x=>x.best));st.stag=last3<=before+0.01}
  if(n>=2)st.gain=(s[n-1].best/s[0].best-1)*100;return st}
function slotsNow(w){const out=[];plan(w).days.forEach((dd,d)=>dd.items.forEach(it=>{if(it.t==="acc"&&it.slot)out.push({d,it})}));return out}

const vidKey=k=>k.replace(/2$/,"").replace(/Bo$/,"Top");

