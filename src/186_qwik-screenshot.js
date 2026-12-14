/* ---------- Qwik-Screenshot auslesen: Pausen (und Ø m/s) pro Wiederholung übernehmen ----------
   Texterkennung läuft lokal im Browser (Tesseract.js, wird beim ersten Mal aus dem Netz geladen).
   Das Bild wird NICHT gespeichert: nur in den Arbeitsspeicher gelesen, ausgewertet und sofort verworfen. */
const TESS={src:"https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",opt:{}};
let TESS_W=null;
function tessLoad(){if(window.Tesseract)return Promise.resolve();return new Promise((ok,no)=>{const s=document.createElement("script");s.src=TESS.src;s.onload=ok;s.onerror=()=>no(new Error("Texterkennung konnte nicht geladen werden (Internet?)"));document.head.appendChild(s)})}
async function tessWorker(){if(TESS_W)return TESS_W;await tessLoad();TESS_W=await Tesseract.createWorker("eng",1,TESS.opt);await TESS_W.setParameters({tessedit_pageseg_mode:"6"});return TESS_W}
/* Bild doppelt so groß, Graustufen, Kontrast – Kommas werden so deutlich besser erkannt */
async function qwPrep(file){const bm=await createImageBitmap(file),c=document.createElement("canvas"),sc=Math.min(2,3000/Math.max(bm.width,bm.height)*2);c.width=Math.round(bm.width*sc);c.height=Math.round(bm.height*sc);
  const x=c.getContext("2d");x.filter="grayscale(1)";x.drawImage(bm,0,0,c.width,c.height);bm.close&&bm.close();return c}
/* Zahl reparieren, falls das Komma verloren ging: „043“ → 0,43, „491“ → 49,1 */
function qwNum(t,max){const s=String(t);if(/[.,]/.test(s))return parseFloat(s.replace(",","."));let v=parseFloat(s);if(!isFinite(v))return NaN;if(v>max){if(s.length>=3&&s[0]==="0")return v/Math.pow(10,s.length-1);for(const dv of[10,100,1000])if(v/dv<=max)return v/dv}return v}
/* Qwik „Set Details“ – die Spalte „PAUSE“ wird über die Kopfzeile gefunden:
   a) Bank-Layout: Kopf „REP VEL PEAK PAUSE DUR ROM“ → Pause steht in der Wdh-Zeile in der PAUSE-Spalte
   b) Kniebeuge/Heben-Layout: unter jeder Wdh eine Unterzeile „PAUSE # DUR HEIGHT MOV“ → Pause = DUR dieser Unterzeile
   Ohne erkannte Kopfzeile: Fallback über die Anzahl der Zahlen pro Zeile. */
const QW_COLS=["REP","VEL","PEAK","PAUSE","DUR","ROM","HEIGHT","MOV"];
function qwParse(txt){const reps=[];let cur=null,main=null,sub=null,expSub=false;
  const numTok=x=>/^\d+([.,]\d+)?$/.test(x);
  for(const line of String(txt).split(/\n/)){const W=line.trim().split(/\s+/).filter(Boolean),U=W.map(x=>x.toUpperCase().replace(/[^A-Z]/g,"")).filter(x=>QW_COLS.includes(x));
    if(U.length>=3){if(U[0]==="PAUSE"){sub=U;expSub=true}else if(U.includes("VEL")){main=U;expSub=false}continue}
    const t=W.filter(numTok);if(t.length<3)continue;
    if(expSub&&sub&&cur){const di=sub.indexOf("DUR"),p=qwNum(t[di>=0?di:1],10);if(p>=0&&p<10)cur.pz.push(p);expSub=false;continue}
    if(main&&t.length>=main.length-1&&/^\d{1,2}$/.test(t[0])){const off=t.length-main.length,col=c=>{const i=main.indexOf(c);return i<0?null:t[i+(off>0?off:0)]};
      const i=+t[0],v=qwNum(col("VEL"),3);if(!(i>=1&&i<=30))continue;cur={i,mv:v>0&&v<3?v:NaN,pz:[],pk:qwNum(col("PEAK"),5),dur:qwNum(col("DUR"),10),rom:qwNum(col("ROM"),150)};reps.push(cur);
      if(main.includes("PAUSE")&&t.length===main.length){const p=qwNum(col("PAUSE"),10);if(p>=0&&p<10)cur.pz.push(p)}continue}
    if(!main){if((t.length===5||t.length===6)&&/^\d{1,2}$/.test(t[0])){const i=+t[0],v=qwNum(t[1],3);if(i>=1&&i<=30&&v>0&&v<3){cur={i,mv:v,pz:[]};reps.push(cur);if(t.length===6){const p=qwNum(t[3],10);if(p>=0&&p<10)cur.pz.push(p)}continue}}
      if(t.length===4&&cur&&/^\d{1,2}$/.test(t[0])){const p=qwNum(t[1],10);if(p>=0&&p<10)cur.pz.push(p)}}}
  return reps.map(r=>({i:r.i,mv:r.mv,pk:r.pk,dur:r.dur,rom:r.rom,pz:r.pz.length?Math.round(r.pz.reduce((a,b)=>a+b,0)*100)/100:NaN}))}
/* Zweiter Weg über Wortpositionen: Qwik zeichnet dicke Tabellenlinien (z. B. Kniebeuge-Layout „REP VEL PEAK DUR ROM“),
   an denen die zeilenweise Erkennung scheitert. Dann werden alle Wörter einzeln mit Position erkannt,
   Zeilen über die Höhe gebildet und jede Zahl der Spalte zugeordnet, deren Überschrift genau darüber steht. */
function qwParseBoxes(ws){const yc=w=>(w.y0+w.y1)/2,xc=w=>(w.x0+w.x1)/2,hs=ws.map(w=>w.y1-w.y0).sort((a,b)=>a-b),h=hs[hs.length>>1]||40;
  const rows=[];for(const w of ws.slice().sort((a,b)=>yc(a)-yc(b))){const r=rows[rows.length-1];if(r&&Math.abs(yc(w)-r.y)<h*.6)r.w.push(w);else rows.push({y:yc(w),w:[w]})}
  const tok=x=>String(x).toUpperCase().replace(/[^A-Z]/g,""),isNum=x=>/^\d+([.,]\d*)?$/.test(String(x).replace(/[^\d.,]/g,""))&&/\d/.test(x);
  const reps=[];let hd=null,cur=null,n=0;
  for(const r of rows){const H=r.w.filter(w=>QW_COLS.includes(tok(w.text))).sort((a,b)=>a.x0-b.x0);
    if(H.length>=3){hd={sub:tok(H[0].text)==="PAUSE",c:H.map(w=>({k:tok(w.text),x:xc(w)}))};continue}
    if(!hd)continue;const N=r.w.filter(w=>isNum(w.text));if(N.length<2)continue;const v={};
    for(const w of N){let b=null,bd=1e9;for(const c of hd.c){const d=Math.abs(c.x-xc(w));if(d<bd){bd=d;b=c}}if(b&&v[b.k]==null)v[b.k]=String(w.text).replace(/[^\d.,]/g,"").replace(/,$/,"")}
    if(hd.sub){if(cur&&v.DUR!=null){const p=qwNum(v.DUR,10);if(p>=0&&p<10)cur.pz.push(p)}continue}
    const mv=qwNum(v.VEL,3);if(!(mv>0&&mv<3))continue;n++;const ri=v.REP!=null&&/^\d{1,2}$/.test(v.REP)?+v.REP:n;
    cur={i:ri>=1&&ri<=30?ri:n,mv,pz:[],pk:qwNum(v.PEAK,5),dur:qwNum(v.DUR,10),rom:qwNum(v.ROM,150)};if(v.PAUSE!=null){const p=qwNum(v.PAUSE,10);if(p>=0&&p<10)cur.pz.push(p)}reps.push(cur)}
  return reps.map(r=>({i:r.i,mv:r.mv,pk:r.pk,dur:r.dur,rom:r.rom,pz:r.pz.length?Math.round(r.pz.reduce((a,b)=>a+b,0)*100)/100:NaN}))}
async function qwRead(c){const W0=await tessWorker();await W0.setParameters({tessedit_pageseg_mode:"6"});let R=qwParse((await W0.recognize(c)).data.text);
  if(R.filter(x=>isFinite(x.mv)).length>=2)return R;
  await W0.setParameters({tessedit_pageseg_mode:"11"});try{const r=await W0.recognize(c,{},{text:true,blocks:true}),ws=[];
    for(const bl of r.data.blocks||[])for(const pa of bl.paragraphs||[])for(const l of pa.lines||[])for(const w of l.words||[])ws.push({text:w.text,x0:w.bbox.x0,y0:w.bbox.y0,x1:w.bbox.x1,y1:w.bbox.y1});
    const R2=qwParseBoxes(ws);if(R2.length>R.filter(x=>isFinite(x.mv)).length)R=R2}finally{await W0.setParameters({tessedit_pageseg_mode:"6"})}
  return R}
let QW_T=null;
async function qwRun(file){const[w,d,k,s]=QW_T;let c=null;try{toast("Screenshot wird gelesen …","dauert beim ersten Mal etwas länger");c=await qwPrep(file);const R=await qwRead(c);
    if(!R.length){toast("Nichts erkannt","Bitte den Ausschnitt mit den Wiederholungen fotografieren bzw. scrollen");return}
    const it=plan(w).days[d].items.find(i=>i.k===k),E=ex(w,d,k),st=E.s[s]=E.s[s]||{};let n=0;
    const pzOn=isFinite(pzTarget(it));if(pzOn)for(const x of R){if(isFinite(x.pz)){st["pz"+(x.i-1)]=String(x.pz).replace(".",",");n++}}
    /* Wiederholungsdaten für die Auswertung (Velocity Loss, Bewegungsweg, Dauer) */
    const r3=v=>isFinite(v)?Math.round(v*1000)/1000:null;R.sort((a,b)=>a.i-b.i);st.qw={v:R.map(x=>r3(x.mv)),pk:R.map(x=>r3(x.pk)),rom:R.map(x=>isFinite(x.rom)?Math.round(x.rom*10)/10:null),dur:R.map(x=>r3(x.dur)),pz:R.map(x=>r3(x.pz))};
    /* Ausgewertet wird die LETZTE Wdh (Nähe zum Versagen → füttert die RPE), der Durchschnitt wird nur angezeigt */
    const mv=R.map(x=>x.mv).filter(isFinite),av=mv.length?Math.round(mv.reduce((a,b)=>a+b,0)/mv.length*1000)/1000:NaN,lv=mv.length?mv[mv.length-1]:NaN,setMv=isFinite(lv);if(setMv)st.mv=String(lv).replace(".",",");
    if(!st.dt&&(n||setMv))st.dt=fISO(new Date());queue("w"+w);PZOPEN.add(w+"|"+d+"|"+k+"|"+s);const y=window.scrollY;renderPlan();window.scrollTo(0,y);
    toast(pzOn?`${n} Pause${n===1?"":"n"} übernommen`:`${R.length} Wdh ausgelesen`,`${setMv?"letzte Wdh "+vaF2(lv)+" m/s eingetragen (Ø "+vaF2(av)+") · ":""}bitte kurz prüfen – alle Werte bleiben änderbar`)}
  catch(err){toast("Auslesen fehlgeschlagen",String(err&&err.message||err))}
  finally{if(c){c.width=c.height=0}c=null;QW_T=null;const f=$("qwFile");if(f)f.value=""}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-qwocr]");if(!b)return;e.preventDefault();QW_T=b.dataset.qwocr.split("|").map((x,i)=>i===2?x:+x);
  let f=$("qwFile");if(!f){f=document.createElement("input");f.type="file";f.accept="image/*";f.id="qwFile";f.hidden=true;document.body.appendChild(f);f.addEventListener("change",()=>{const x=f.files&&f.files[0];if(x&&QW_T)qwRun(x)})}f.click()});

/* ---------- Auswertung der Wiederholungsdaten ----------
   Velocity Loss (VL): Abfall von der schnellsten der ersten beiden Wdh zur letzten Wdh – Maß für die Ermüdung im Satz.
   MVT: ungefähre Geschwindigkeit der letzten möglichen Wdh (Minimum Velocity Threshold) – je näher, desto weniger Reserve. */
/* Ø-Geschwindigkeit bei 1RM in Powerliftern (Helms et al. 2017): Kniebeuge 0,23 · Bank 0,10 · Kreuzheben 0,14 m/s */
const QW_MVT={sq:.23,bp:.10,dl:.14};
function qwStats(st,it){const Q=st&&st.qw;if(!Q||!Q.v)return null;const v=Q.v.filter(x=>x!=null);if(v.length<2)return null;
  const top=Math.max(v[0],v[1]??v[0]),last=v[v.length-1],vl=(top-last)/top*100,rom=(Q.rom||[]).filter(x=>x!=null),rs=rom.length>1?Math.max(...rom)-Math.min(...rom):NaN,
    mvt=QW_MVT[it.lift],near=isFinite(mvt)&&last<=mvt+.07;return{n:v.length,first:v[0],last,avg:v.reduce((a,b)=>a+b,0)/v.length,vl,rs,rm:rom.length?rom.reduce((a,b)=>a+b,0)/rom.length:NaN,near,mvt}}
function qwBadge(st,it){const q=qwStats(st,it);if(!q)return"";const c=q.vl>=30?"slow":q.vl<=10?"fast":"eq";
  return`<span class="qwS"><span class="vd ${c}" title="Velocity Loss: Abfall von der schnellsten zur letzten Wdh">VL ${fmt(Math.round(q.vl))} %</span>${isFinite(q.rs)?`<span class="vd ${q.rs>3&&it.lift==="sq"?"slow":"eq"}" title="Schwankung des Bewegungswegs">Weg ±${fmt(Math.round(q.rs/2*10)/10)} cm</span>`:""}<span class="vd ${q.near?"slow":"eq"}" title="Geschwindigkeit der letzten Wdh">letzte ${vaF2(q.last)} m/s${q.near?" · nah an der Grenze":""}</span><span class="vd eq" title="Durchschnitt aller Wdh – nur zur Info">Ø ${vaF2(q.avg)} m/s</span></span>`}

/* Einmalig: Sätze, die schon per Qwik eingelesen wurden, auf die letzte Wdh umstellen (vorher wurde der Ø eingetragen) */
function qwLastFix(){if(S.qwLast1)return;S.qwLast1=1;for(const w in W){const Wk=W[w];if(!Wk||typeof Wk!=="object")continue;let ch=false;
  for(const key in Wk){const e=Wk[key];if(!e||!Array.isArray(e.s))continue;for(const st of e.s){const v=st&&st.qw&&st.qw.v?st.qw.v.filter(x=>x!=null):[];if(v.length){const lv=String(v[v.length-1]).replace(".",",");if(st.mv!==lv){st.mv=lv;ch=true}}}}
  if(ch)queue("w"+w)}queue("state")}
