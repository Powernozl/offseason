/* ---------- Hauptübungen: Varianten-Bibliothek (Pascal: RNG4, RNG klassisch, RnG Hypertrophie, 3-Tage) + Empfehlungen ---------- */
/* So pflegst du das:
   - Neue Variante: einen Eintrag in MLV ergänzen (Schlüssel frei wählbar, nur Buchstaben/Ziffern).
   - slot: "tech" (Technik-Slot), "vol" (Volumen-Slot) – daraus kommen Sätze/Wdh, wenn sets/reps fehlen.
   - f: Startschätzung e1RM der Variante in % vom Wettkampf-1RM (Pascal rechnet pauschal mit 90 %).
     Sobald du die Variante geloggt hast, rechnet die App mit deinem eigenen e1RM weiter.
   - p: Pascals Vorgabe (aus seinen Plänen ausgelesen), src: in welchen Plänen, rec: Empfehlungen (kurz!).
   - Neues Wissen (z. B. Analyse Kniebeuge/Kreuzheben) → in MLREC (Wettkampfübung) bzw. rec der Variante. */
const MLSRC={r4o:"RNG4 Off",r4i:"RNG4 In",rk:"RNG klassisch",rh:"RnG Hypertrophie",r3:"RNG 3 Tage",rl:"Pascals Variantenliste",own:"eigene Ergänzung"};
const MLV_SLOT={tech:{sq:{sets:[2,2,2],reps:[5,5,5]},bp:{sets:[3,3,3],reps:[3,3,3]},dl:{sets:[2,2,2],reps:[5,5,5]}},
 vol:{sq:{sets:[3,3,3],reps:[8,8,6]},bp:{sets:[3,3,3],reps:[6,5,5]},dl:{sets:[3,3,3],reps:[8,8,6]}}};
const MLSLOTN={tech:"Technik-Slot",vol:"Volumen-Slot"};
const MLV={
 /* ---- Competition (der eigene Wettkampflift – Sumo oder Conventional) ---- */
 compSq:{n:"Competition Squat",lift:"sq",f:1,slot:"vol",sets:[3,3,3],reps:[5,5,4],src:["rh","r4o"],p:"Wettkampfübung als zusätzlicher Block: RNG4 „Front-Volumen + ein Fatigue Single“ (z. B. 4 × 5 @ RIR 3,5 + 1 × 1 @ RIR 4); RnG Hypertrophie nutzt den Wettkampflift auch an Nebentagen als Volumen.",cue:"Wettkampfstil: Tiefe, Kommandos, Setup wie am Wettkampftag."},
 compBp:{n:"Competition Bench",lift:"bp",f:1,slot:"vol",sets:[3,3,3],reps:[5,5,4],src:["rh","r4o"],p:"Wettkampfübung als zusätzlicher Block: RnG Hypertrophie „Comp Bankdrücken (Prio 3)“ am 2. Banktag; RNG4 „Front-Volumen + ein Fatigue Single“ (4 × 5 @ RIR 3,5 + 1 × 1 @ RIR 4).",cue:"Wettkampfgriff, Pause auf der Brust, Kommandos mitdenken."},
 compDl:{n:"Competition Deadlift",lift:"dl",f:1,slot:"vol",sets:[3,3,3],reps:[5,5,4],src:["r4o","r4i"],p:"Wettkampfübung als zusätzlicher Block: RNG4 „Front-Volumen + ein Fatigue Single“ (z. B. 4 × 5 @ RIR 4 + 1 × 1 @ RIR 4). Dein eigener Stil – Sumo oder Conventional.",cue:"Dein Wettkampfstil, Setup wie am Wettkampftag."},
 /* ---- Kniebeuge ---- */
 sqP:{n:"Paused Squat (2s)",lift:"sq",f:.9,slot:"tech",src:["rh","r4o"],p:"Pausierte Kniebeuge (Comp-Stil): je 1 Satz à 5, 4 und 3 Wdh @ RIR ~2 (77–89 %). In RNG4 steht sie im Technik-Slot.",cue:"Unten komplett stillstehen, dann ohne Wippen hoch. Spannung in der Pause halten!",
  rec:["Bester Technik-Baustein für deine Priorität Kniebeuge: Position unten festigen, ohne Wippen hochkommen.","Pause genau auf Wettkampftiefe – nicht tiefer. Beim letzten Wettkampf hast du durch zu tiefes Beugen Kilos verschenkt; mit dem Tiefe-Messer prüfen.","Wird die Pause weich oder kippt die Brust, ist das Gewicht zu hoch."]},
 pinSq:{pz:2,n:"Pin Squat (2s)",lift:"sq",f:.85,slot:"tech",src:["r4o","rl"],p:"2ct Pin Squat: 2 × 5 @ RIR 4 → 3 → 2, Start 76 % vom Varianten-1RM (Pascal: Varianten-1RM = 90 % vom Wettkampf).",cue:"Pins auf Wettkampftiefe, 2 s ablegen ohne die Spannung zu verlieren, dann aus dem Stand hoch.",
  rec:["Pins genau auf Wettkampftiefe stellen – trainiert eine gleichbleibende Tiefe statt zu tief.","Pascals Cue: „Achte auf deine Squat-Balance!“ – Druck mittig im Fuß halten.","Startet ohne Dehnungsreflex: zeigt ehrlich, ob du unten Kraft hast."]},
 sq310:{pz:1,n:"310 Tempo Squat",lift:"sq",f:.85,slot:"tech",sets:[3,2,2],reps:[3,5,5],src:["r4i","rl"],p:"RNG4 In: Block 1 3 × 3 @ RIR 4 → 2 (81–86 %), Block 2–3 2 × 5 @ RIR 4 → 2.",cue:"3 s kontrolliert runter, 1 s Pause unten, dann normal hoch.",
  rec:["Lange Abwärtsphase = mehr Kontrolle über Bahn und Tiefe – gut, wenn die Technik wackelt.","Tempo ehrlich zählen; wird es schneller, ist es nur eine normale Kniebeuge."]},
 sqPlow:{pz:2,n:"Paused Squat (below parallel)",lift:"sq",f:.88,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (Paused Squat below parallel), keine feste Vorgabe – Standard Technik-Slot: 2 × 5 @ RIR 4 → 2.",cue:"Pause knapp unter der Parallelen – genau Wettkampftiefe.",
  rec:["Schärft das Gefühl für „tief genug, aber nicht zu tief“.","Gut mit dem Tiefe-Messer kombinieren: einmal filmen, Tiefe merken."]},
 sqPhigh:{pz:2,n:"Paused Squat (above parallel)",lift:"sq",f:.95,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (Paused Squat above parallel), keine feste Vorgabe – Standard Technik-Slot.",cue:"Pause etwas über der Parallelen, Brust hoch, dann aufrichten.",
  rec:["Trainiert das Aufrichten aus der Mitte.","Erst einsetzen, wenn die Wettkampftiefe sicher sitzt – sonst gewöhnst du dir eine falsche Tiefe an."]},
 sqTempo:{pz:1,n:"Tempo Squat (3:1:0)",lift:"sq",f:.85,slot:"tech",src:["rl","rk"],p:"Aus Pascals Variantenliste: 3 s runter, 1 s Pause, zügig hoch. Standard Technik-Slot: 2 × 5 @ RIR 4 → 2.",cue:"3 s runter, 1 s halten, dann explosiv hoch.",
  rec:["Wie die 310-Tempo-Kniebeuge – gut für Bahn und Gleichgewicht."]},
 hbSqV:{n:"High Bar Squat",lift:"sq",f:.85,slot:"vol",src:["r4o","rh"],p:"RNG4: 3 × 8 als Kniebeuge-Volumen (RIR ~2). RnG Hypertrophie (Prio 1): 2 × 5 @ RIR 2 (66–86 %).",cue:"Ordentlich rein in die Beine!",
  rec:["Mehr Quadrizeps, aufrechter Oberkörper – baut Muskeln für die Wettkampfbeuge.","Für Muskelaufbau eher 6–8 Wdh mit 1–3 RIR als schwere Singles."]},
 hbP:{pz:2,n:"High Bar Paused Squat",lift:"sq",f:.8,slot:"tech",sets:[2,2,2],reps:[4,4,3],src:["rk","rh"],p:"2 × 3–5 @ RIR ~2,5 (70–91 %) – in fast allen deinen RNG-Plänen.",cue:"Tief und ruhig pausieren, Brust bleibt oben.",
  rec:["In deinen Plänen mit Highbar-Pause-Kniebeuge stieg die Wettkampfbeuge am schnellsten – langfristig eine deiner stärksten Varianten.","Pause ohne Wippen, dann aufrecht hoch."]},
 hbTP:{pz:1,n:"High Bar Tempo Paused Squat",lift:"sq",f:.78,slot:"tech",sets:[1,1,1],reps:[1,1,1],src:["rk"],p:"1 × 1 @ RIR ~2,5 (88–94 % vom Varianten-1RM).",cue:"Langsam runter, Pause, dann hoch – volle Kontrolle.",
  rec:["Langfristig mit am stärksten gewachsen (Analyse deiner Pläne).","Schwerer Single mit leichterem Gewicht als die Wettkampfbeuge – schont die Knie."]},
 ssbSq:{n:"SSB Squat (Safety Bar)",lift:"sq",f:.85,slot:"vol",sets:[2,2,2],reps:[5,5,5],src:["rh"],p:"RnG Hypertrophie (Prio 1): 2 × 5 @ RIR 2 (66–86 %).",cue:"Oberer Rücken drückt gegen die Stange, Ellbogen nach vorn.",
  rec:["Schulterfreundlich – sinnvoll, wenn die Schulter zwickt.","Die Stange zieht nach vorn: der obere Rücken muss dagegenhalten."]},
 ssbP:{pz:2,n:"SSB Paused Squat",lift:"sq",f:.82,slot:"tech",sets:[2,3,3],reps:[4,3,3],src:["rk","r3"],p:"Winter 23/24: Singles + 2 × 3–4 @ RIR ~2,5 (70–94 %). 3-Tage-Plan: 2 s Pause, 3 × 3–5.",cue:"2 s Pause, oberer Rücken bleibt rund gegen die Stange.",
  rec:["Kombiniert Schulterschonung mit Positionsarbeit unten."]},
 ssbTP:{pz:1,n:"SSB Tempo Paused Squat",lift:"sq",f:.78,slot:"tech",src:["rl"],p:"Aus Pascals Haupt-Varianten (RNG), keine feste Vorgabe – Standard Technik-Slot.",cue:"Langsam runter, Pause, hoch.",rec:["Wie die Highbar-Tempo-Pause, nur schulterschonender."]},
 /* ---- Bankdrücken ---- */
 bpP:{n:"Paused Bench (2s, Leg Drive)",lift:"bp",f:.92,slot:"tech",src:["rl","r4o"],p:"Comp. Benchpress mit längerer Pause aus Pascals Variantenliste. Im Technik-Slot: Single, danach 3 × 3.",cue:"Beine bleiben in der Pause an – der Druck startet aus den Füßen.",
  rec:["Lange Pause = Wettkampfkommando üben; Leg Drive in der Pause halten.","Varianten liegen bei dir bei 90–95 % der Wettkampfbank – ein Startfaktor von 0,88 ist wahrscheinlich zu niedrig."]},
 bp3ct:{pz:3,n:"Paused Bench (3s)",lift:"bp",f:.95,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (Comp. Benchpress 3ct Pause), keine feste Vorgabe – Standard Technik-Slot: 3 × 3.",cue:"3 s auf der Brust, Spannung halten, dann explosiv.",
  rec:["Härter als das Wettkampfkommando – macht den Start von der Brust sicherer."]},
 spoto:{pz:2,n:"Spoto Bench (2s)",lift:"bp",f:.9,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (2ct Spoto Benchpress) – Standard Technik-Slot: 3 × 3.",cue:"2–3 cm über der Brust stoppen, 2 s halten, gleiche Bahn wie im Wettkampf.",
  rec:["Spannung halten statt ablegen – gut, wenn die Stange auf der Brust „einsinkt“."]},
 pinBp:{pz:2,n:"Pin Bench (2s)",lift:"bp",f:.9,slot:"tech",src:["r4o","rl"],p:"RNG4 Off (2ct Pin Bankdrücken): Single @ RIR 5 → 2, danach 1 × 3 + 3 × 3 im Gewichtsbereich.",cue:"Leicht und souverän – du baust Schwung durch einen cleveren Start auf (Pascal).",
  rec:["Startkraft von unten – passt zu „gute Hebel, Kraft kommt nicht auf die Stange“.","Pins knapp über Brusthöhe."]},
 dbench:{n:"Dead Bench (from Pins)",lift:"bp",f:.85,slot:"tech",src:["own"],p:"Im Testplan 3 × 3, davor ein schwerer Single @ RPE 7.",cue:"Erst Beine an, dann drücken. Jede Wdh neu aufbauen.",
  rec:["Erst Leg Drive, dann Druck: verbindet Beinarbeit mit dem Start von der Brust.","Der Single bleibt bei RPE 7 – sauber, kein Grinder."]},
 bp310:{pz:1,n:"310 Tempo Bench",lift:"bp",f:.92,slot:"tech",src:["r4i","rk"],p:"RNG4 In: Single @ RIR 5 → 1, danach 1 × 3 + 3 × 3. Klassisch: 1 × 1 + 3 × 3 @ RIR 3 (84–95 %).",cue:"3 s runter, 1 s Pause auf der Brust, dann drücken.",
  rec:["Bahn und Ablagepunkt sauber treffen.","Deine Tempo-Bank lag bei 90–95 % der Wettkampfbank und stieg in der Prep 2026 von 142,5 auf 155 kg – die Variante mit dem klarsten Fortschritt."]},
 bpTempoEng:{n:"Close Grip Tempo Bench",lift:"bp",f:.9,slot:"tech",sets:[4,4,3],reps:[6,5,3],src:["rh"],p:"RnG Hypertrophie: 4 × 6 bzw. Singles @ RIR ~2 (74–98 %), Griff 2 Finger enger.",cue:"2 Finger enger als im Wettkampf, langsam runter.",
  rec:["Mehr Trizeps und Kontrolle in einem."]},
 larsen:{n:"Larsen Bench (Heels on Ground)",lift:"bp",f:.9,slot:"vol",src:["r4i"],p:"RNG4 In: Pyramide 5/4/3 → 6/5/4 Wdh, RIR 4 → 1 im letzten Satz (76–88 % vom Varianten-1RM).",cue:"Fersen am Boden, aber kein Beinantrieb – Oberkörper muss arbeiten.",
  rec:["Deine Larsen liegt bei 88–94 % der Wettkampfbank; in der Prep stagnierte sie bei 145–150 kg → eher für Muskelaufbau nutzen, nicht als Gradmesser."]},
 larsenEng:{n:"Close Grip Larsen Bench",lift:"bp",f:.88,slot:"vol",sets:[2,2,2],reps:[9,8,7],src:["rk","rh"],p:"1–2 Sätze × 7–10 Wdh @ RIR ~2,5 (65–83 %) – deine häufigste Bank-Variante bei Pascal.",cue:"Beine gestreckt bzw. ohne Antrieb, Griff etwas enger.",
  rec:["Langfristig mit am stärksten gewachsen (Analyse deiner Pläne).","Viele Wdh: Trizeps und Brust."]},
 hookly:{n:"Hooklying Bench (Knees together)",lift:"bp",f:.85,slot:"vol",sets:[3,3,3],reps:[6,5,5],src:["r4o"],p:"RNG4 Off: Pyramide 7/6/5 Wdh @ RIR 4 → 1 (71–82 %).",cue:"Lass die Schulterblätter sich bewegen – aktive, leichte Protraktion (Pascal).",
  rec:["Füße auf der Bank, kein Bogen, kein Leg Drive – reine Oberkörperkraft, schont die Schulter."]},
 closeG:{n:"Close Grip Bench",lift:"bp",f:.93,slot:"vol",sets:[3,3,3],reps:[8,8,6],src:["rh","r3"],p:"RnG Hypertrophie: 3 × 8–10 @ RIR ~2 (65–76 %). 3-Tage-Plan: 4 × 6–8.",cue:"2 Finger enger als im Wettkampf (Pascal).",
  rec:["Deine enge Bank (92–95 %) hat die Wettkampfbank nie überholt → der breite Griff bleibt dein Wettkampfgriff."]},
 midG:{n:"Mid Grip Bench",lift:"bp",f:.97,slot:"tech",sets:[1,1,1],reps:[3,3,3],src:["own"],p:"1 Satz an einem Nebentag als Messwert.",cue:"Griff etwa eine Handbreit enger als im Wettkampf.",
  rec:["Nur als Indikator: steigt der mittlere Griff, wächst die Grundkraft.","Im Wettkampf bleibt der breite Griff."]},
 /* ---- Kreuzheben ---- */
 dlP:{n:"Paused Deadlift (2s)",lift:"dl",f:.9,slot:"tech",src:["r4i","rk"],p:"RNG4 In (2ct Paused Deadlift): 3 × 3 @ RIR 4 → 1 (81–89 %), später 2 × 5. Klassisch: 1–3 Wdh @ RIR ~2,5 (82–95 %).",cue:"Pause immer an derselben Stelle, dann sofort weiter in den Lockout.",
  rec:["Pause knapp unter dem Knie – trainiert die Position für den Lockout (bei Noah die Schwachstelle).","Langfristig mit am stärksten gewachsen (Analyse deiner Pläne)."]},
 toKnee:{n:"Deadlift to the Knees",lift:"dl",f:.9,slot:"tech",src:["r4o"],p:"RNG4 Off (Deadlift to the Knees): 2 × 5 @ RIR 4 → 2 (76–82 % vom Varianten-1RM).",cue:"Stabile Startposition finden! Druck mittig im Fuß (Pascal).",
  rec:["Nur der erste Teil der Bewegung – lernt eine saubere Startposition ohne viel Ermüdung."]},
 deficit:{n:"Deficit Deadlift",lift:"dl",f:.88,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (Deficit Deadlifts) – Standard Technik-Slot: 2 × 5 @ RIR 4 → 2.",cue:"Auf einer 2–5 cm Platte stehen, Startposition wie im Wettkampf.",
  rec:["Längerer Weg: mehr Kraft vom Boden.","Beim Sumo nur ein kleines Defizit, beim Conventional gern 3–5 cm."]},
 dlTempo:{n:"Tempo Deadlift (4s down)",lift:"dl",f:.8,slot:"tech",src:["rl"],p:"Aus Pascals Variantenliste (Tempo 0:0:4) – Standard Technik-Slot.",cue:"Normal hoch, 4 s kontrolliert ablassen, Stange bleibt nah.",
  rec:["Kontrolle über die Position – kaum Belastung für den Rücken durch schwere Gewichte."]},
 blockP:{n:"Block Pull Deadlift",lift:"dl",f:1.05,slot:"tech",sets:[3,3,2],reps:[3,3,2],src:["rl"],p:"Aus Pascals Variantenliste (Block Pulls), keine feste Vorgabe.",cue:"Stange liegt knapp unter dem Knie auf, Hüfte fest nach vorn.",
  rec:["Lockout überladen – gut, wenn der Lockout die Schwachstelle ist (bei Noahs Sumo).","Blockhöhe knapp unter deinem Sticking Point."]},
 conv:{n:"Conventional Deadlift",lift:"dl",f:.85,slot:"vol",sets:[3,3,3],reps:[5,5,4],src:["rh"],p:"RnG Hypertrophie (Deadlift Konv-Stil) als Volumen neben dem Wettkampf-Lift.",cue:"Stabile Startposition finden! Druck mittig im Fuß, Hüfte nicht zu früh hoch.",
  rec:["Für Sumo-Heber (Noah): mehr leichtes Volumen brachte mehr Fortschritt – Conventional liefert das, ohne den Sumo-Wettkampflift zu ermüden.","Für Conventional-Heber ist das der Wettkampflift – dann lieber eine Pause- oder Defizit-Variante wählen."]},
 convP:{pz:1,n:"Paused Conventional Deadlift",lift:"dl",f:.82,slot:"vol",sets:[1,1,1],reps:[5,5,5],src:["rh"],p:"RnG Hypertrophie: 1 × 5 @ RIR ~1,75 (77–83 %); auch als Cluster: kurze Pause, 10–15 s zwischen den Wdh.",cue:"Kurze Pause knapp über dem Boden, Rücken bleibt fest.",
  rec:["Position und Rückenspannung, ohne ganz schwer zu werden."]},
 sldlV:{n:"Stiff Leg Deadlift",lift:"dl",f:.7,slot:"vol",sets:[2,2,2],reps:[8,8,8],src:["r4i","rk"],p:"RNG4 In (Volumen-Slot Kreuzheben): 2 × 8, RIR ~2.",cue:"Fester Torso, Fokus auf Glutes! (Pascal)",
  rec:["Hintere Kette für Lockout und Hüftstreckung."]}
};
/* Empfehlungen zu den Wettkampfübungen (Top-Single, Backoffs). Neue Erkenntnisse hier ergänzen. */
const MLREC={
 sq:{n:"Competition Squat",rec:["Weniger ist mehr: beste Blöcke mit etwa 6–9 Sätzen pro Woche (Wettkampf + Varianten), der Großteil der Wdh bei 75–80 %.","Technik hat Priorität: Tiefe genau auf Wettkampfhöhe (Tiefe-Messer) – zu tief kostet Kilos.","Highbar- und Tempo-Pause-Kniebeuge waren bei dir die stärksten Begleiter.","Knie zwickt bei sehr hoher Intensität → schwere Singles lieber bei RPE 8 deckeln."],more:"Ausführliche Analyse zur Kniebeuge folgt."},
 bp:{n:"Competition Bench",rec:["Prep 2026: Wettkampf-e1RM ab Woche 4 bei 165 festgefahren, Singles meist schwerer als geplant, Blöcke endeten bei RIR ≤1,5.","Offseason: Single bei RPE 8 deckeln.","10 harte Sätze pro Woche sind die Untergrenze, +1–2 (z. B. 4 × 5 Backoffs) sind möglich.","Breiter Griff bleibt; mittlerer Griff nur als Indikator.","Hauptfaktor ist Muskelmasse – die großen Sprünge kamen nach Hypertrophie-Phasen.","Bulldog-Griff und Schulter per Video prüfen; Cue: „Brust trifft Stange auf halbem Weg“."]},
 dl:{n:"Competition Deadlift",rec:["Mehr Sätze und Wdh brachten mehr – vor allem unter 75 % und mit Abstand zum Versagen (Ø RIR um 2,5).","Schwere Wdh ab 85 % machten kaum einen Unterschied.","Noah (Sumo) – Schwachstelle Lockout: Pause unter dem Knie oder Block Pulls; Hüftposition statt reiner Kraft (Dan Green)."],more:"Ausführliche Analyse zum Kreuzheben folgt."}
};
function mlName(v,k0){const T=S.txt||{},n=T["n:ml:"+v]||(k0&&T["n:"+k0])||MLV[v].n,x=mlSuf(n);return x?n.slice(0,-x.length):n}
function mlSuf(n){const m=n.match(/ – ([^–]+)$/);return m&&/^(\d|Single|schwerer Single|Backoffs?|Volumen|Top)/.test(m[1])?" – "+m[1]:""}
/* Plan-Schlüssel aus Sveas Plan und In-Season, die einer Bibliotheks-Variante entsprechen */
const MLALIAS={dlK:"toKnee",bpH:"hookly",dlT:"dlP",bpV:"bpP",bpT:"dbench",sqT:"sqP"};
function mlvCur(w,d,k0){const L=((S.mlv||{})[curPlan()]||{})[d+"-"+k0]||[];let v=null;for(const e of L)if(e.w<=w)v=e.v;return v}
function mlvSet(d,k0,v){const P=curPlan(),w=S.ui.w;S.mlv=S.mlv||{};S.mlv[P]=S.mlv[P]||{};const K=d+"-"+k0,L=(S.mlv[P][K]||[]).filter(e=>e.w<w);L.push({w,v:v||""});S.mlv[P][K]=L;queue("state")}
function mlvItem(L,v,k,b,vaRir,o){const sl=(MLV_SLOT[L.slot]||MLV_SLOT.tech)[L.lift],R=a=>Array.isArray(a)?a[b-1]:a;
 return{k,t:"var",lift:L.lift,n:mlName(v),f:L.f,sets:R(L.sets||sl.sets),reps:R(L.reps||sl.reps),rir:Math.max(0,Math.min(5,vaRir+(L.rirAdd||0))),cue:L.cue||"",src:[],flex:o.flex,mlv:v,slot0:o.slot0,mlx:o.mlx,orig:o.orig}}
/* Tauschen: Satzschema des Plans bleibt (wie bei Pascal – der Slot bleibt, nur die Variante wechselt). Mehrzeilige Slots (pinBp, pinBp1, pinBp2) tauschen gemeinsam. */
function mlvHook(days,w,b,vaRir){const P=curPlan();
 days.forEach((D,di)=>{const keys=new Set(D.items.map(x=>x.k));D.items=D.items.map(it=>{if(it.t!=="var")return it;const k0=it.slot0||it.k,bs=k0.replace(/\d+$/,""),mb=bs!==k0&&keys.has(bs)?bs:k0,v=mlvCur(w,di,mb);
   const suf=mlSuf(it.n);
   const ak=MLALIAS[mb]||mb;
   if(!v||!MLV[v]||v===ak)return MLV[ak]?{...it,slot0:k0,mlb:mb,mlrow:mb!==k0,mlv:ak,mlsuf:suf,orig:it.n,n:mlName(ak,k0)+suf}:{...it,slot0:k0,mlb:mb,mlrow:mb!==k0};
   const L=MLV[v];return{...it,k:k0+"~"+v,n:mlName(v)+suf,mlsuf:suf,cue:L.cue||"",f:L.f,src:[],mlv:v,slot0:k0,mlb:mb,mlrow:mb!==k0,orig:it.n}})});
 for(const e of (S.mlx||[])){if(!MLV[e.v]||e.w>w||(e.to&&w>e.to)||(e.plan||"off5")!==P||!days[e.d])continue;
   const it=mlvItem(MLV[e.v],e.v,"mx"+e.id,b,vaRir,{mlx:e.id}),L=days[e.d].items;let pos=-1;L.forEach((x,i)=>{if(x.t!=="prep"&&x.t!=="acc")pos=i});L.splice(pos+1,0,it)}}
/* Reihenfolge von Aufwärmübungen und Hauptübungen (Assistenzen haben ihre eigene Reihenfolge) */
function mlvOrder(days){const O=(S.mord||{})[curPlan()]||{};days.forEach((D,di)=>{const o=O[di];if(!o||!o.length)return;const pos=[],m=[];D.items.forEach((it,i)=>{if(it.t!=="acc"){pos.push(i);m.push(it)}});const ix=it=>{let i=o.indexOf(it.slot0||it.k);if(i<0)i=o.indexOf(it.k);return i<0?999:i};m.sort((a,b)=>ix(a)-ix(b));pos.forEach((p,j)=>D.items[p]=m[j])})}
/* Empfehlungs-Box für jede Übung (Training und Übungen-Tab) */
function recHTML(it){let T="",L=[],src="",p="",more="",lab="Pascal";
 if(it.t==="var"){const v=MLV[it.mlv||it.slot0||it.k];if(v){T=v.n;L=v.rec||(MLREC[v.lift]?MLREC[v.lift].rec:[]);p=v.p;lab=(v.src||[]).includes("own")?"Vorgabe":"Pascal";src=(v.src||[]).map(s=>MLSRC[s]).join(" · ")}else if(MLREC[it.lift]){T=MLREC[it.lift].n;L=MLREC[it.lift].rec}}
 else if(it.t==="top"||it.t==="bo"||it.t==="comp"){const r=MLREC[it.lift];if(r){T=r.n;L=r.rec;more=r.more||""}}
 else if(it.t==="acc"){const k=it.ex||it.ex0||it.k,P0=POOL[k];return P0?accRecHTML(k):""}
 if(!L.length&&!p)return"";
 return`${p?`<p><b>${lab}:</b> ${esc(p)}</p>`:""}${src?`<p class="meta">Quelle: ${esc(src)}</p>`:""}<ul class="recL">${L.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${more?`<p class="meta">${esc(more)}</p>`:""}`}
const ACCREC={legext:"Pascal: „Lehn dich zurück und langsame Exzentrik, so bekommt der Rectus Femoris auch einiges ab!“",legextSlow:"Pascal: zurücklehnen, langsam ablassen – dann arbeitet auch der Rectus Femoris.",sissy:"Pascal: zurücklehnen, langsam ablassen.",sldl:"Pascal: „Fester Torso, Fokus auf Glutes!“",bRdl:"Pascal: „Fester Torso, Fokus auf Glutes!“",hbSq:"Pascal: „Ordentlich rein in die Beine!“",hack:"Zwickt die Hüfte bei Kniebeuge/Hackenschmidt, Tiefe etwas begrenzen oder auf Beinpresse tauschen.",wpu:"Rücken-Priorität: 2× pro Woche, einmal wenige und einmal mehr Wdh – und dort steigern.",chin:"Rücken-Priorität: 2× pro Woche, einmal wenige und einmal mehr Wdh.",face:"Ausgleich zum vielen Drücken – gut für die Schulter.",er:"Schulterpflege; nach leichten Schulterproblemen regelmäßig drinlassen.",sideplank:"Ohne Zusatzgewicht – Zeit oder Wdh steigern.",tbarLm:"RNG4: Brust raus, Ellbogen nah am Körper."};
function accRecHTML(k){const P0=POOL[k];if(!P0)return"";const L=[];if(CATG[P0.cat])L.push(CATG[P0.cat]);if(ACCREC[k])L.push(ACCREC[k]);
 L.push(P0.prog===null?"Steigern über Zeit oder Wdh, nicht über Gewicht.":"Doppelte Progression: erst die Wdh bis zum oberen Ende des Bereichs, dann Gewicht hoch (die App schlägt das bei RPE ≤ 9 vor).");
 if(P0.src==="RNG4")L.push("Stammt aus Pascals RNG4 – dort meist 2–3 Sätze mit 1–2 RIR.");
 return`<ul class="recL">${L.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`}
function recBox(it){const h=recHTML(it);return h?`<details class="recB"><summary>💡 Empfehlungen</summary>${h}</details>`:""}
