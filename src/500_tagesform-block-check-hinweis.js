/* ---------- Tagesform, Block-Check-Hinweis, Quellen ---------- */
const TFP=75,TFB=90,TOPRED=.975;/* TOPRED: Single nach pausierten Backoffs −2,5 % (RNG4-Fatigue-Single hat leichtes Front-Volumen ohne Pause – deins ermüdet mehr) *//* TFB: Testplan mit Backoffs zuerst – letzter Aufwärmsatz in % des ersten Arbeitssatzes */
const TAGS=["LIGHTWEIGHT BABY!","THE PUMP!","YEAH BUDDY!","KILL ME","LOCK IT OUT!"];

function dueBlock(){for(const b of [1,2]){const w=b*5,P=plan(w),last=P.days.length-1;const fb=S.fb&&S.fb[b],ok=fb&&fb.q&&fb.q.filter(Boolean).length===4;if(ok)continue;
  const nextStarted=w<15&&plan(w+1).days.some((x,d)=>dayState(w+1,d).started);if(dayState(w,last).done||nextStarted)return b}return 0}
function tabDue(){const b=dueBlock(),t=document.querySelector('#tabs [data-tab=check]');if(t)t.classList.toggle("due",!!b);return b}
function dueBanner(){const b=tabDue();return b?`<button class="duebn" data-goto="check"><b>Block ${b} geschafft 💪</b><span>Jetzt den Block-Check ausfüllen → neue 1RMs &amp; Volumen für Block ${b+1}</span></button>`:""}
document.addEventListener("click",e=>{const g=e.target.closest("[data-goto]");if(g){show(g.dataset.goto);window.scrollTo({top:0});return}
  const f=e.target.closest("[data-tfoff]");if(f){S.set.tf=false;queue("state");const y=window.scrollY;renderPlan();window.scrollTo(0,y);toast("Tagesform-Check ausgeblendet","Wieder einschalten: Setup → Extras")}});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.tfc){S.set.tf=t.value==="1";queue("state")}
  if(t.dataset.totgoal){const v=num(t.value);if(isFinite(v))S.totGoal=v;else delete S.totGoal;queue("state");renderSaison()}});
const tapeChip=it=>{const g=grpOf2(it);return`<span class="tape">${GRPN[g]}</span>`};
function grpOf2(it){const g=grpOf(it);if(g!=="push"||POOL[it.ex]||POOL[it.ex0])return g;const n=it.n||"";
  if(/Klimm|Chin|Latzug|Rudern|Row|Pullover|Shrug/i.test(n))return"pull";if(/Seitheben|Schulterdr|Military|Overhead|Arnold/i.test(n))return"sh";
  if(/Curl/i.test(n)&&!/Bein/i.test(n)||/Bizeps|Hammer/i.test(n))return"arm";
  if(/Hack|Leg|Bein|Hip|Glute|Adduk|Abduk|Kreuzheb|SLDL|RDL|Ausfall|Split|Wade|Beuge|Squat|Lunge|Good/i.test(n))return"legs";
  if(/Plank|Rollout|Pallof|Crunch|Bauch|Copenhagen/i.test(n))return"core";return"push"}
Object.assign(SRC,{
 sqCues:{t:"Avi Silverberg: Squat Cues – welche Cues wofür",u:"https://powerliftingtechnique.com/squat-cues/"},
 efSq:{t:"elitefts: Squat Cues – „Chest up“ vs. „Rib cage down“",u:"https://www.elitefts.com/coaching-logs/squat-cues-chest-up-vs-rib-cage-down/"},
 efBench:{t:"elitefts: Mastering the Bench Press – vier zentrale Cues",u:"https://www.elitefts.com/blogs/training/mastering-the-bench-press-a-breakdown-of-four-essential-cues/"},
 dlCues:{t:"Avi Silverberg: Deadlift Cues",u:"https://powerliftingtechnique.com/deadlift-cues/"},
 robinson:{t:"Robinson, Zourdos et al. (FAU, 2024): Nähe zum Muskelversagen – Kraft vs. Muskelaufbau",u:"https://www.fau.edu/newsdesk/articles/muscle-growth-strength-study"},
 swinton:{t:"Swinton et al. (Sports Medicine 2024): Dose–Response Modelling of Resistance Exercise – Meta-Analyse",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC11239729"},
 kassiano:{t:"Kassiano et al. (2022): Bringt Übungs-Variation mehr Kraft & Muskel? – Systematic Review",u:"https://pubmed.ncbi.nlm.nih.gov/35438660/"},
 pareja:{t:"Pareja-Blanco et al. (2017): Geschwindigkeitsverlust im Satz (20 % vs. 40 %) und Kraftzuwachs",u:"https://accedacris.ulpgc.es/handle/10553/35727"},
 rio:{t:"Rio et al. (BJSM 2015): Isometrie lindert Schmerz bei Patellarsehnen-Tendinopathie",u:"https://pubmed.ncbi.nlm.nih.gov/25979840/"},
 borstad:{t:"Mike Reinold: Borstad & Ludewig – bester Stretch für den Pectoralis minor (Türrahmen)",u:"https://mikereinold.com/?p=190"},
 behm:{t:"Behm et al. (2016): Akute Effekte von Dehnen auf Leistung & Beweglichkeit – Review",u:"https://pubmed.ncbi.nlm.nih.gov/26642915/"},
 rkcBret:{t:"Bret Contreras: The RKC Plank",u:"https://bretcontreras.com/the-rkc-plank/"}});
const SRCG=[
 ["Plan & Belastung","Grundgerüst des Plans: Top-Single + Backoffs, RPE-Rechnung, Volumen-Stufen, Frequenz",["rng","rts","zourdos","robinson","swinton","dp","pollack2","bryk","aviHyp"]],
 ["Übungsauswahl","Warum Varianten (Pause, Pins, andere Hebe-Variante) und wie viel Abwechslung sinnvoll ist",["kassiano","woolam","cws","greg"]],
 ["VBT & Tagesform","m/s-Auswertung, Ermüdungs-Chip (Geschwindigkeitsverlust), Tagesform-Check",["pareja","zourdos"]],
 ["Kniebeuge","Cues, Pause-Kniebeuge, Belastung bei schweren Beugen",["sqCues","efSq","aviPause","purzel1","purzel2"]],
 ["Bankdrücken","Leg Drive, Setup-Drill, Bank-Cues",["aviLeg","bl","efBench"]],
 ["Kreuzheben","Cues, Lockout, Hüftposition",["dlCues","pollack","aviLock","jtsSumo","green"]],
 ["Knie & Sehnen","Knee Sleeves, Patellarsehne, Belastung anpassen",["rag","aviSleeve","ipf","sbsKnee","jat","rio"]],
 ["Core & Prehab","Plank-Varianten, Anti-Rotation, Aufwärmen & Dehnen",["aviCore","pollackPlank","rkcBret","borstad","behm"]],
 ["Gewicht, Klasse & Kalorien","Gewichtsklasse wählen, Kalorienziel und Tempo der Zunahme",["sbsClass","aviClass","iraki","helms14"]],
 ["Eigenes","",["me"]]];

const FIGS=["rs","a1","rc","tp","pl"];
const figFill=(k,pc,col)=>`<div class="ff fg-${k}" style="--p:${Math.max(0,Math.min(100,pc)).toFixed(1)}%;--c:${col}"><i class="f0"></i><i class="f1"></i><i class="f2"></i><i class="f3"></i></div>`;
