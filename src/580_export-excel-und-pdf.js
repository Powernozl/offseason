/* ---------- Export: Excel (Aufbau wie RNG4) und PDF ---------- */
const XC=(r,c)=>XLSX.utils.encode_cell({r,c}),XCOL=c=>XLSX.utils.encode_col(c);
/* Spalten wie in der RNG4-Datei: B Tag, C Übung, E 1RM, O Sätze, P Wdh, Q %, R Soll, S–U Gewichtsbereich, V Gewicht genutzt, W Ziel-RPE, X Ist-RPE, Y Est. 1RM, Z Kommentar, AA m/s */
const XB=1,XCc=2,XE=4,XO=14,XP=15,XQ=16,XR=17,XS=18,XT=19,XU=20,XV=21,XW=22,XX=23,XY=24,XZ=25,XAA=26;
function xlSheet(){const ws={};let maxR=0,maxC=0;const set=(r,c,v)=>{if(v===undefined||v===null||v==="")return;let cell;
    if(typeof v==="object"&&v.f)cell={t:"n",f:v.f.replace(/^=/,"")};else if(typeof v==="number")cell=isFinite(v)?{t:"n",v}:null;else{const n=typeof v==="string"&&/^-?\d+([.,]\d+)?$/.test(v.trim())?Number(v.trim().replace(",",".")):NaN;cell=isFinite(n)?{t:"n",v:n}:{t:"s",v:String(v)}}
    if(!cell)return;ws[XC(r,c)]=cell;if(r>maxR)maxR=r;if(c>maxC)maxC=c};
  return{ws,set,done:(cols)=>{ws["!ref"]=XLSX.utils.encode_range({s:{r:0,c:0},e:{r:Math.max(maxR,1),c:Math.max(maxC,1)}});if(cols)ws["!cols"]=cols;return ws}}}
const RIRS=[0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6];
/* RIR-Tabelle wie im „RIR - Rechner“: Zeilen 11–23 = RIR, Spalten E–P = 1–12 Wdh */
const XMAT="'RIR - Rechner'!$E$11:$P$23",XRIR="'RIR - Rechner'!$D$11:$D$23",XREP="'RIR - Rechner'!$E$10:$P$10";
const xIdx=(rpeRef,repRef)=>`INDEX(${XMAT},MATCH(10-${rpeRef},${XRIR},0),MATCH(${repRef},${XREP},0))`,xPct=(a,b)=>`IFERROR(${xIdx(a,b)},"")`;
function xlRir(){const X=xlSheet();X.set(2,2,"RIR-Rechner");X.set(3,2,"Was ist dein 1RM?");X.set(3,7,100);X.set(4,2,"Wie viele Wdh?");X.set(4,7,5);X.set(5,2,"Welche RIR?");X.set(5,7,2);
  X.set(6,2,"Dein Richtwert:");X.set(6,7,{f:`IFERROR(MROUND(H4*INDEX(${XMAT},MATCH(H6,${XRIR},0),MATCH(H5,${XREP},0)),2.5),"")`});
  X.set(8,4,"Wdh");X.set(10,2,"RIR");for(let r=1;r<=12;r++)X.set(9,3+r,r);
  RIRS.forEach((q,i)=>{X.set(10+i,3,q);for(let r=1;r<=12;r++)X.set(10+i,3+r,Math.round(pct(r+q)*1000)/1000)});
  X.set(25,2,"Gleiche Prozent-Tabelle wie in der App (RTS). RPE = 10 − RIR.");return X.done([{wch:3},{wch:3},{wch:26}])}
function xlIndiv(cyc,P){const X=xlSheet();X.set(1,2,"Individualisierung");X.set(3,2,"Plan");X.set(3,3,(PT[cyc.plan||"off5"]||{}).n||cyc.plan);X.set(4,2,"Name");X.set(4,3,cyc.name||"");X.set(5,2,"Start (Montag Woche 1)");X.set(5,3,cyc.start||"");X.set(6,2,"Exportiert am");X.set(6,3,today());
  X.set(9,2,"Übung");X.set(9,3,"1RM Block 1");X.set(9,4,"1RM Block 2");X.set(9,5,"1RM Block 3");X.set(9,6,"Rechenmax.");
  [["sq","Kniebeuge"],["bp","Bankdrücken"],["dl","Kreuzheben"]].forEach(([l,n],i)=>{X.set(10+i,2,n);for(let b=1;b<=3;b++)X.set(10+i,2+b,orm(b,l));X.set(10+i,6,{f:`D${11+i}`})});
  X.set(12,8,"Sicherheitsfaktor für 1RM");X.set(12,10,1);X.set(13,8,"Rundungsfaktor [kg]");X.set(13,10,2.5);
  X.set(15,2,"Körpergewicht [kg]");X.set(15,3,num(S.set.bw));X.set(16,2,"Klasse");X.set(16,3,(SEX()==="w"?"Frauen ":"Männer ")+normCls());
  X.set(18,2,"Die Wochenblätter rechnen mit den 1RM-Werten oben (Spalte des jeweiligen Blocks). Änderst du hier einen Wert, passen sich Prozent und Gewichtsbereiche an.");
  return X.done([{wch:3},{wch:3},{wch:28},{wch:14},{wch:14},{wch:14},{wch:12}])}
const XLL={sq:0,bp:1,dl:2};
function xlWeek(w){const P=plan(w),X=xlSheet(),bcol="DEF"[Math.min(3,Math.max(1,P.b||1))-1];
  X.set(1,2,"Woche "+w+(P.deload?" · Deload":""));const c=curCyc(),st=pDate(c.start);if(st)X.set(2,2,"ab "+fDate(addDays(st,(w-1)*7)));
  let r=4;
  P.days.forEach((D,d)=>{
    const H=["TAG "+(d+1)];X.set(r,XB,"TAG "+(d+1)+" · "+(D.n||""));X.set(r,XCc,"ÜBUNG / PRIMER");X.set(r,XE,"1RM");X.set(r,XO,"Sätze");X.set(r,XP,"Wdh");X.set(r,XQ,"%");X.set(r,XR,"Soll");X.set(r,XS,"Vorgesehener Gewichtsbereich");X.set(r,XV,"Gewicht genutzt");X.set(r,XW,"Vorgegebene RPE");X.set(r,XX,"Tatsächliche RPE");X.set(r,XY,"Est. 1RM");X.set(r,XZ,"Mein Kommentar!");X.set(r,XAA,"m/s");r+=2;
    const accs=[];
    for(const it of D.items){const e=peek(w,d,it.k)||{};
      if(it.t==="prep"){X.set(r,XCc,it.n);X.set(r,XO,it.d||"");r++;continue}
      if(it.t==="acc"){accs.push([it,e]);continue}
      if(it.t==="comp"){X.set(r,XCc,it.n);r++;continue}
      if(!it.lift||!(it.lift in XLL))continue;
      const f=it.t==="var"?(it.f||1):(it.f||1),top=r+1,rpeT=10-(it.rir||0);
      X.set(r,XCc,it.n+(e.off?" (gestrichen)":""));X.set(r,XE,{f:`Individualisierung!$${bcol}$${11+XLL[it.lift]}${f!==1?"*"+f:""}`});X.set(r,XO,it.sets);X.set(r,XP,it.reps);X.set(r,XW,rpeT);
      X.set(r,XQ,{f:xPct(`W${top}`,`P${top}`)});X.set(r,XR,{f:`IFERROR(E${top}*Q${top},"")`});X.set(r,XS,{f:`IFERROR(MROUND(R${top},2.5)-2.5,"")`});X.set(r,XT,"-");X.set(r,XU,{f:`IFERROR(S${top}+5,"")`});
      if(e.note)X.set(r,XZ,e.note);if(isFinite(num(e.pz)))X.set(r,XZ,(e.note?e.note+" · ":"")+"Pause gehalten "+fmt(num(e.pz))+" s");r++;
      for(let s=0;s<Math.max(it.sets,(e.s||[]).filter(Boolean).length);s++){const q=(e.s||[])[s]||{},rr=r+1;X.set(r,XCc,"   Satz "+(s+1));X.set(r,XP,isFinite(num(q.rp))?num(q.rp):it.reps);X.set(r,XW,rpeT);
        if(q.w!==undefined&&q.w!=="")X.set(r,XV,num(q.w));if(isFinite(num(q.rpe)))X.set(r,XX,num(q.rpe));if(isFinite(num(q.mv)))X.set(r,XAA,num(q.mv));
        X.set(r,XY,{f:`IFERROR(IF(V${rr}="","",MROUND(V${rr}/${xIdx(`IF(X${rr}="",W${rr},X${rr})`,`P${rr}`)},0.5)),"")`});r++}
      r++}
    if(accs.length){X.set(r,XCc,"Assistenzen");X.set(r,XO,"Sätze");X.set(r,XP,"Wdh");X.set(r,XQ,"Ziel-RPE");const mx=Math.max(...accs.map(([it,e])=>Math.max(it.sets,(e.s||[]).length)));for(let s=0;s<mx;s++)X.set(r,XS+s,"Satz "+(s+1));r++;
      for(const[it,e]of accs){X.set(r,XCc,it.n+(e.off?" (gestrichen)":""));X.set(r,XO,it.sets);X.set(r,XP,String(it.reps));X.set(r,XQ,String(it.rpeR||""));X.set(r,XR,"kg");
        const S0=e.s||[];for(let s=0;s<Math.max(it.sets,S0.length);s++){const q=S0[s]||{};if(q.w!==undefined&&q.w!=="")X.set(r,XS+s,num(q.w));if(q.rp!==undefined&&q.rp!=="")X.set(r+1,XS+s,num(q.rp));if(isFinite(num(q.rpe)))X.set(r+2,XS+s,num(q.rpe))}
        X.set(r+1,XR,"Wdh");if(S0.some(q=>q&&isFinite(num(q.rpe))))X.set(r+2,XR,"RPE");if(e.note)X.set(r,XZ+mx,e.note);r+=S0.some(q=>q&&isFinite(num(q.rpe)))?3:2}}
    r+=2});
  const cols=[];for(let i=0;i<=XAA+6;i++)cols.push({wch:i===XCc?42:i===XZ?30:i<2?3:i===XB?12:9});return X.done(cols)}
function xlFlat(){const X=xlSheet(),hd=["Woche","Tag","Übung","Art","Satz","kg","Wdh","RPE","m/s","e1RM (App)","Pause s","Notiz"];hd.forEach((h,i)=>X.set(0,i,h));let r=1;
  for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((D,d)=>D.items.forEach(it=>{if(it.t==="prep")return;const e=peek(w,d,it.k);if(!e||!e.s)return;e.s.forEach((q,s)=>{if(!q||!(q.w||q.rp||q.mv))return;
    const v=it.t==="acc"?NaN:setE1(q,it.reps,it.rir,it.k);[w,"T"+(d+1),it.n,{top:"Top-Single",bo:"Backoff",var:"Variante",acc:"Assistenz",comp:"Wettkampf"}[it.t]||it.t,s+1,q.w,q.rp,q.rpe,q.mv,isFinite(v)?Math.round(v*2)/2:"",s===0&&isFinite(num(e.pz))?num(e.pz):"",s===0?e.note||"":""].forEach((x,i)=>X.set(r,i,x));r++})}))}
  return X.done([{wch:7},{wch:5},{wch:40},{wch:11},{wch:5},{wch:7},{wch:6},{wch:6},{wch:6},{wch:10},{wch:8},{wch:40}])}
function xlVbt(){const X=xlSheet();let r=0;X.set(r,0,"VBT-Analyse: deine Kurven (RPE aus m/s)");r+=2;
  const G=Object.keys(VNAME);["Übung","Art","Sätze","a","b","r²","Kurve brauchbar?","m/s bei RPE 6","RPE 7","RPE 8","RPE 9","RPE 10"].forEach((h,i)=>X.set(r,i,h));r++;
  for(const g of G)for(const cls of["m","1"]){const m=vbtModel(g,cls);if(!m||!m.n)continue;const ok=!!(m.b&&m.b<=-2&&m.r2>=.2);X.set(r,0,VNAME[g]);X.set(r,1,cls==="1"?"Singles":"Mehr-Wdh");X.set(r,2,m.n);
    if(isFinite(m.a)){X.set(r,3,Math.round(m.a*1000)/1000);X.set(r,4,Math.round(m.b*1000)/1000);X.set(r,5,Math.round(m.r2*100)/100);X.set(r,6,ok?"ja":"nein");[6,7,8,9,10].forEach((q,i)=>{const v=(q-m.a)/m.b;if(ok&&isFinite(v))X.set(r,7+i,Math.round(v*100)/100)})}else X.set(r,6,"zu wenig Daten");r++}
  r+=2;X.set(r,0,"Alle VBT-Messungen");r++;["Quelle","Datum/Woche","Übung","kg","Wdh","m/s","RPE"].forEach((h,i)=>X.set(r,i,h));r++;
  for(let w=1;w<=15;w++){const P=plan(w);P.days.forEach((D,d)=>D.items.forEach(it=>{const e=peek(w,d,it.k);if(!e||!e.s)return;e.s.forEach(q=>{if(!q||!isFinite(num(q.mv)))return;["Training","W"+w+" T"+(d+1),it.n,q.w,q.rp,q.mv,q.rpe].forEach((x,i)=>X.set(r,i,x));r++})}))}
  for(const q of (VBT.list||[])){["Eingetragen/Qwik",q.dt||"",VNAME[q.g]||q.g||"",q.kg,q.rp,q.mv,q.rpe].forEach((x,i)=>X.set(r,i,x));r++}
  X.set(r+1,0,"Kurve: RPE = a + b × m/s. Brauchbar, wenn b ≤ −2 und r² ≥ 0,2 (wie in der App).");
  return X.done([{wch:30},{wch:12},{wch:30},{wch:7},{wch:7},{wch:7},{wch:16},{wch:12},{wch:8},{wch:8},{wch:8},{wch:8}])}
function xlBody(){const X=xlSheet();let r=0;X.set(r,0,"Körpergewicht");r++;X.set(r,0,"Datum");X.set(r,1,"kg");r++;for(const q of (BODY.log||[]).slice().sort((a,b)=>a.d<b.d?-1:1)){X.set(r,0,q.d);X.set(r,1,q.kg);r++}
  r+=2;X.set(r,0,"Umfänge");r++;const M=(BODY.meas||[]).slice().sort((a,b)=>a.d<b.d?-1:1),K=[...new Set(M.flatMap(o=>Object.keys(o).filter(k=>k!=="d")))];X.set(r,0,"Datum");K.forEach((k,i)=>X.set(r,1+i,k));r++;for(const o of M){X.set(r,0,o.d);K.forEach((k,i)=>X.set(r,1+i,o[k]));r++}
  return X.done([{wch:12},{wch:10}])}
function xlMeets(){const X=xlSheet();["Datum","Wettkampf","Verband","Klasse","Körpergewicht","KB 1","KB 2","KB 3","BD 1","BD 2","BD 3","KH 1","KH 2","KH 3","Total","DOTS"].forEach((h,i)=>X.set(0,i,h));let r=1;
  for(const m of meetsSorted()){const c=meetCalc(m);X.set(r,0,m.date);X.set(r,1,m.name||"");X.set(r,2,m.fed==="other"?"anderer Verband":"BVDK/IPF");X.set(r,3,m.cls?m.cls.replace("m|","Männer −").replace("w|","Frauen −"):"");X.set(r,4,m.bw);
    ["sq","bp","dl"].forEach((l,li)=>((m.a||{})[l]||[]).slice(0,3).forEach((t,i)=>{if(t&&t.kg!==undefined&&t.kg!=="")X.set(r,5+li*3+i,(mValid(t)?"":"x ")+t.kg)}));if(isFinite(c.tot))X.set(r,14,c.tot);if(isFinite(c.dots))X.set(r,15,Math.round(c.dots*10)/10);r++}
  X.set(r+1,0,"„x“ vor dem Gewicht = ungültiger Versuch.");return X.done([{wch:11},{wch:34},{wch:16},{wch:14},{wch:12}])}
async function exportXlsx(){const XL=await auLoadXlsx(),wb=XL.utils.book_new(),c=curCyc(),P1=plan(1);
  XL.utils.book_append_sheet(wb,xlIndiv(c,P1),"Individualisierung");
  for(let w=1;w<=15;w++){const P=plan(w);XL.utils.book_append_sheet(wb,xlWeek(w),("Woche "+w+(P.deload?" (Deload)":w===15&&isIn()?" (Taper)":"")).slice(0,31))}
  XL.utils.book_append_sheet(wb,xlRir(),"RIR - Rechner");XL.utils.book_append_sheet(wb,xlFlat(),"Alle Sätze");XL.utils.book_append_sheet(wb,xlVbt(),"VBT-Analyse");XL.utils.book_append_sheet(wb,xlBody(),"Körper");XL.utils.book_append_sheet(wb,xlMeets(),"Wettkämpfe");
  const out=XL.write(wb,{type:"array",bookType:"xlsx"});await dlSave(("Offseason-"+(c.name||"Plan")+"-"+today()+".xlsx").replace(/[^\wäöüÄÖÜß .-]/g,"_"),new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}))}
/* PDF: Druckansicht (im Druckdialog „Als PDF speichern“) */
function exportPdf(){let el=$("prt");if(!el){el=document.createElement("div");el.id="prt";document.body.appendChild(el)}const c=curCyc();
  const T=(rows,hd)=>`<table><thead><tr>${hd.map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(x=>`<td>${esc(x??"")}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  let h=`<h1>${esc(c.name||"Trainingsplan")}</h1><p>${esc((PT[c.plan||"off5"]||{}).n||"")} · exportiert am ${esc(fDate(new Date()))}</p>`;
  h+=`<h2>1RM-Basis</h2>`+T([["Kniebeuge","sq"],["Bankdrücken","bp"],["Kreuzheben","dl"]].map(([n,l])=>[n,...[1,2,3].map(b=>fmt(orm(b,l))+" kg")]),["Lift","Block 1","Block 2","Block 3"]);
  for(let w=1;w<=15;w++){const P=plan(w),rows=[];P.days.forEach((D,d)=>D.items.forEach(it=>{if(it.t==="prep")return;const e=peek(w,d,it.k)||{},S0=(e.s||[]).filter(q=>q&&(q.w||q.rp));
      const plan_=it.t==="acc"?`${it.sets} × ${it.reps} @ ${it.rpeR||""}`:`${it.sets} × ${it.reps} @ RPE ${fmt(10-(it.rir||0))}`;
      const done=S0.map(q=>`${q.w?fmt(num(q.w)):"–"}×${q.rp||"?"}${q.rpe?" @"+q.rpe:""}${q.mv?" · "+q.mv+" m/s":""}`).join(" | ");
      const v=it.t==="acc"?NaN:Math.max(...S0.map(q=>setE1(q,it.reps,it.rir,it.k)).filter(isFinite));
      rows.push(["T"+(d+1),it.n,plan_,done||(e.off?"gestrichen":"–"),isFinite(v)?fmt(r05(v)):"",[e.note,isFinite(num(e.pz))?"Pause "+fmt(num(e.pz))+" s":""].filter(Boolean).join(" · ")])}));
    if(rows.some(r=>r[3]!=="–"))h+=`<h2>Woche ${w}${P.deload?" · Deload":""}</h2>`+T(rows,["Tag","Übung","Plan","Erledigt (kg × Wdh @RPE)","e1RM","Notiz"])}
  const vr=[];for(const g of Object.keys(VNAME))for(const cls of["m","1"]){const m=vbtModel(g,cls);if(!m||!m.n)continue;const ok=!!(m.b&&m.b<=-2&&m.r2>=.2);vr.push([VNAME[g],cls==="1"?"Singles":"Mehr-Wdh",m.n,ok?"ja":"nein",...[7,8,9,10].map(q=>ok?f2((q-m.a)/m.b):"–")])}
  if(vr.length)h+=`<h2>VBT-Analyse</h2>`+T(vr,["Übung","Art","Sätze","brauchbar","m/s @7","@8","@9","@10"]);
  const ms=meetsSorted();if(ms.length)h+=`<h2>Wettkämpfe</h2>`+T(ms.map(m=>{const k=meetCalc(m);return[m.date,m.name||"",fmt(k.sq),fmt(k.bp),fmt(k.dl),fmt(k.tot),isFinite(k.dots)?fmt(Math.round(k.dots*10)/10):""]}),["Datum","Wettkampf","KB","BD","KH","Total","DOTS"]);
  const bl=(BODY.log||[]).slice().sort((a,b)=>a.d<b.d?-1:1);if(bl.length)h+=`<h2>Körpergewicht</h2>`+T(bl.slice(-60).map(q=>[q.d,fmt(num(q.kg))+" kg"]),["Datum","kg"]);
  el.innerHTML=h;document.body.classList.add("printing");setTimeout(()=>{window.print();setTimeout(()=>document.body.classList.remove("printing"),800)},80)}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-export]");if(!b)return;const k=b.dataset.export,m=$("ioMsg");
  try{if(k==="xlsx"){if(m)m.textContent="Excel wird erstellt …";await exportXlsx();if(m)m.textContent="Excel-Datei erstellt."}else exportPdf()}catch(x){if(m)m.textContent="Export fehlgeschlagen: "+(x&&x.message||x);else toast("Export fehlgeschlagen",String(x&&x.message||x))}});
window.addEventListener("afterprint",()=>document.body.classList.remove("printing"));
let AU_XL=null,AU_DEL=null;
function auLoadXlsx(){if(window.XLSX)return Promise.resolve(window.XLSX);if(AU_XL)return AU_XL;
  AU_XL=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src="vendor/xlsx.mini.min.js";sc.onload=()=>window.XLSX?res(window.XLSX):rej(new Error("Excel-Leser fehlt"));sc.onerror=()=>{AU_XL=null;rej(new Error("Excel-Leser konnte nicht geladen werden – bist du online?"))};document.head.appendChild(sc)});return AU_XL}
async function auAddFiles(files){const msg=$("auMsg");const say=t=>{if(msg)msg.textContent=t};say("Lese Excel …");
  let XL;try{XL=await auLoadXlsx()}catch(e){say(e.message);return}
  S.anaU=S.anaU||{plans:[]};const out=[];
  for(const f of files){try{const wb=XL.read(new Uint8Array(await f.arrayBuffer()),{type:"array",cellFormula:true});
      const rows=auParseWb(XL,wb).filter(r=>r.lift&&(r.kind==="comp"||r.kind==="var")&&r.kg>20&&r.reps);
      const n=rows.filter(r=>r.typed&&r.rira!=null).length;
      if(!rows.length){out.push(`${f.name}: keine Wochenblätter im RNG-Format gefunden`);continue}
      const ex=[...new Set(rows.map(r=>r.ex))];
      S.anaU.plans.push({id:Date.now()+Math.random(),name:f.name.replace(/\.xls[xm]?$/i,"").replace(/^[0-9a-f]{8}-/,"").replace(/[_]+/g," ").trim(),ex,r:rows.map(r=>AU_F.map(k=>k==="ex"?ex.indexOf(r.ex):k==="typed"?(r.typed?1:0):r[k]))});
      out.push(`${f.name}: ${rows.length} Sätze, davon ${n} mit eingetragener RIR`)}
    catch(e){out.push(`${f.name}: nicht lesbar`)}}
  auRecalc();renderAna();const m2=$("auMsg");if(m2)m2.innerHTML=out.map(esc).join("<br>")}
function auCard(){const P=auPlans();
  return`<div class="card"><h3>Deine Pläne</h3><p class="meta">Lade deine abgeschlossenen Pläne als Excel hoch (RNG-Format mit Wochenblättern „Woche 1“ …). Gezählt werden die Wettkampfübungen und Varianten mit eingetragenem Gewicht, für den e1RM die eingetragene Ist-RIR. Ordne die Pläne von alt nach neu.</p>
  ${P.length?`<ol class="aulist">${P.map((p,i)=>`<li><input data-auname="${i}" value="${esc(p.name)}" aria-label="Name von Plan ${i+1}"><span class="meta">${p.r.length} Sätze</span><button class="lnk" data-auup="${i}" aria-label="nach oben"${i?"":" disabled"}>▲</button><button class="lnk" data-audn="${i}" aria-label="nach unten"${i<P.length-1?"":" disabled"}>▼</button><button class="lnk" data-audel="${i}">${AU_DEL===i?"wirklich löschen?":"✕"}</button></li>`).join("")}</ol>`:""}
  <label class="btn sec" style="display:inline-block;cursor:pointer;margin-top:6px">Excel-Pläne hinzufügen<input type="file" id="auFile" multiple style="display:none"></label><p class="meta" id="auMsg"></p></div>`}
function auLearn(all){const L={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"},f1=x=>isFinite(x)?fmt(Math.round(x*10)/10):"–",sg=x=>isFinite(x)?(x>0?"+":"")+fmt(Math.round(x*10)/10):"–";
  const P=auData().P;let h=`<div class="card"><h3>Was dich stärker macht</h3><p class="meta">Auswertung deiner ${P.length} hochgeladenen Pläne (${all.filter(b=>isFinite(b.prog)).length} Blöcke mit Fortschritt) nach Jonah Windigs Frage: Welcher Reiz reicht, damit du stärker wirst? Neue Trainingstage aus der App rechnen automatisch mit.</p><div class="ialearn">`;
  for(const l of["sq","bp","dl"]){const pf=iaProfile(all,l);if(pf.n<3){h+=`<div><b style="color:var(--${l})">${L[l]}</b><p>Noch zu wenig Blöcke mit Fortschritt (${pf.n}) für eine Aussage.</p></div>`;continue}
    const T=[];
    if(isFinite(pf.few)&&isFinite(pf.many)&&Math.abs(pf.few-pf.many)>=.2)T.push(`Blöcke mit bis zu ${f1(pf.setsMed)} Sätzen pro Woche stiegen im Schnitt ${sg(pf.few)} % pro Woche, mit mehr Sätzen ${sg(pf.many)} % – ${pf.few>pf.many?"weniger":"mehr"} Sätze war bei dir besser.`);
    else T.push(`Die Satzzahl (Median ${f1(pf.setsMed)} pro Woche) machte bisher kaum einen Unterschied.`);
    const Z=[["mid","bei 75–85 %"],["hi","ab 85 %"],["lo","unter 75 %"]].map(([k,t])=>({k,t,g:pf.good[k],w:pf.weak[k]})).filter(z=>isFinite(z.g)&&isFinite(z.w)).sort((a,b)=>Math.abs(b.g-b.w)/Math.max(1,b.g+b.w)-Math.abs(a.g-a.w)/Math.max(1,a.g+a.w));
    if(Z[0]&&Math.abs(Z[0].g-Z[0].w)>=1)T.push(`Deine besseren Blöcke hatten ${Z[0].g>Z[0].w?"mehr":"weniger"} Wiederholungen ${Z[0].t} (${f1(Z[0].g)} statt ${f1(Z[0].w)} pro Woche).`);
    if(isFinite(pf.good.rir)&&isFinite(pf.weak.rir)&&Math.abs(pf.good.rir-pf.weak.rir)>=.3)T.push(`Ø Ist-RIR in den besseren Blöcken ${f1(pf.good.rir)}, in den schwächeren ${f1(pf.weak.rir)} – ${pf.good.rir>pf.weak.rir?"mehr Abstand zum Versagen":"näher am Versagen"} lief besser.`);
    h+=`<div><b style="color:var(--${l})">${L[l]}</b><p>${T.join(" ")}</p></div>`}
  h+=`<div><b>Wie sicher ist das?</b><p>Bei wenigen Plänen sind das Tendenzen, keine Regeln – jeder weitere Block macht die Auswertung genauer.</p></div></div></div>`;return h}
document.addEventListener("change",ev=>{const t=ev.target;if(t.id==="auFile"&&t.files&&t.files.length){auAddFiles([...t.files]);return}
  if(t.dataset&&t.dataset.auname!==undefined){const p=auPlans()[+t.dataset.auname];if(p){p.name=t.value.trim()||p.name;auRecalc();renderAna()}}});
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-auup],[data-audn],[data-audel]");if(!b)return;const P=auPlans();
  if(b.dataset.audel!==undefined){const i=+b.dataset.audel;if(AU_DEL!==i){AU_DEL=i;renderAna();return}AU_DEL=null;P.splice(i,1)}
  else{const i=+(b.dataset.auup??b.dataset.audn),j=b.dataset.auup!==undefined?i-1:i+1;if(j<0||j>=P.length)return;[P[i],P[j]]=[P[j],P[i]]}
  auRecalc();renderAna()});
/* ===== Intensitäts-Analyse (nur für Besitzer) ===== */
const IA_HASH="46d36569e4d365e45afac8f9a2f39275ea785fc0795c9e5936226fe49cfd1f37";
const IA_LN={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"};
const IA_Z=["unter 70 %","70–75 %","75–80 %","80–85 %","85–90 %","ab 90 %"];
const iaOwner=()=>!!(S&&S.owner);
function iaTabVis(){const b=document.querySelector('#tabs button[data-tab="ana"]');if(b)b.hidden=!iaVis()}
async function iaUnlock(code){try{const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(code||"").trim().toLowerCase()));const h=[...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,"0")).join("");return h===IA_HASH}catch(e){return false}}
const iaMean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN;
const iaMed=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n?(n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2):NaN};
function iaTS(pts){const sl=[];for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++)if(pts[j][0]!==pts[i][0])sl.push((pts[j][1]-pts[i][1])/(pts[j][0]-pts[i][0]));return iaMed(sl)}
/* historische Blöcke als Objekte */
function iaHist(){return IAD.B.map(r=>({plan:r[0],block:r[1],lift:r[2],prog:r[3],kgw:r[4],sets:r[5],reps:r[6],z:r.slice(7,13),int:r[13],rir:r[14],lvl:r[15],regain:!!r[16],src:"hist"}))}
/* Live-Auswertung der App-Daten: gleiche Regeln wie die historische Analyse */
function iaLive(){
  const hist={};const last=IAD.E.slice(-3);for(const l of ["sq","bp","dl"])hist[l]=last.map(r=>r[{sq:2,bp:3,dl:4}[l]]).filter(Number.isFinite);
  const ref=(key,lift,f)=>{const a=(hist[key]||[]).slice(-3);if(a.length)return iaMean(a);const c=(hist[lift]||[]).slice(-3);return c.length?iaMean(c)*(f||1):NaN};
  const weeks=[];
  for(let w=1;w<=15;w++){const I=wkInfo(w);const P=plan(w);const best={};const row={w,b:I.b,deload:!!I.deload,taper:!!I.taper,sets:{sq:0,bp:0,dl:0},reps:{sq:0,bp:0,dl:0},z:{sq:[0,0,0,0,0,0],bp:[0,0,0,0,0,0],dl:[0,0,0,0,0,0]},rir:{sq:[],bp:[],dl:[]},best:{},n:0};
    P.days.forEach((D,d)=>D.items.forEach(it=>{if(!(it.t==="top"||it.t==="bo"||it.t==="var")||!it.lift)return;const e=peek(w,d,it.k);if(!e||!e.s)return;
      const key=it.t==="var"?String(it.k).replace(/Alt$/,""):it.lift;
      e.s.slice(0,it.sets).forEach(q=>{if(!q)return;const kg=num(q.w);if(!isFinite(kg)||kg<=0)return;const rp=isFinite(num(q.rp))?num(q.rp):num(it.reps)||1;
        const rf=ref(key,it.lift,it.f);const v=setE1(q,it.reps,it.rir,it.k);
        row.sets[it.lift]++;row.reps[it.lift]+=rp;row.n++;
        if(isFinite(rf)&&rf>0){const x=kg/rf;const zi=x<.7?0:x<.75?1:x<.8?2:x<.85?3:x<.9?4:5;row.z[it.lift][zi]+=rp}
        if(it.t!=="var"&&isFinite(num(q.rpe)))row.rir[it.lift].push(Math.max(0,10-num(q.rpe)));
        if(isFinite(v)&&!(v<=(best[key]??-1)))best[key]=v})}));
    row.best=best;for(const k in best){(hist[k]=hist[k]||[]).push(best[k])}
    weeks.push(row)}
  const blocks=[];
  for(const b of [1,2,3])for(const l of ["sq","bp","dl"]){const W=weeks.filter(r=>r.b===b&&!r.deload&&!r.taper&&r.sets[l]>0);if(!W.length)continue;
    const nW=W.length,pts=W.filter(r=>isFinite(r.best[l])).map(r=>[r.w,r.best[l]]);const s=pts.length>=3?iaTS(pts):NaN;const lv=iaMean(pts.map(p=>p[1]));
    const z=[0,1,2,3,4,5].map(i=>W.reduce((a,r)=>a+r.z[l][i],0)/nW);const rr=W.flatMap(r=>r.rir[l]);
    blocks.push({plan:curCyc().name||"Aktueller Plan",block:b,lift:l,prog:isFinite(s)&&lv?s/lv*100:NaN,kgw:s,sets:W.reduce((a,r)=>a+r.sets[l],0)/nW,reps:W.reduce((a,r)=>a+r.reps[l],0)/nW,z,rir:rr.length?iaMean(rr):NaN,lvl:lv,weeks:nW,src:"live",done:nW>=3&&isFinite(s)})}
  return{weeks,blocks}}
function iaProfile(B,l){const R=B.filter(b=>b.lift===l&&isFinite(b.prog));const M=iaMed(R.map(b=>b.prog));const g=R.filter(b=>b.prog>M),s=R.filter(b=>b.prog<=M);
  const av=(S,f)=>{const v=S.map(f).filter(isFinite);return v.length?iaMean(v):NaN};
  const mk=S=>({n:S.length,prog:av(S,b=>b.prog),sets:av(S,b=>b.sets),mid:av(S,b=>b.z[2]+b.z[3]),hi:av(S,b=>b.z[4]+b.z[5]),lo:av(S,b=>b.z[0]+b.z[1]),rir:av(S,b=>b.rir)});
  const sm=iaMed(R.map(b=>b.sets));const few=R.filter(b=>b.sets<=sm),many=R.filter(b=>b.sets>sm);
  return{good:mk(g),weak:mk(s),setsMed:sm,few:av(few,b=>b.prog),many:av(many,b=>b.prog),n:R.length}}
function iaSvgE1(live){const W=Math.max(320,Math.min(760,($("anaBody")||{}).clientWidth||360)),H=230,m={l:44,r:10,t:10,b:40};
  const pts=IAD.E.map((r,i)=>({i,p:r[0],sq:r[2],bp:r[3],dl:r[4]}));let i0=pts.length;const nv=[];
  for(const w of live.weeks){if(!["sq","bp","dl"].some(l=>Number.isFinite(w.best[l])))continue;nv.push({i:i0+nv.length,p:-1,w:w.w,sq:w.best.sq,bp:w.best.bp,dl:w.best.dl})}
  const all=pts.concat(nv);const vals=all.flatMap(r=>[r.sq,r.bp,r.dl]).filter(Number.isFinite);const lo=Math.floor((Math.min(...vals)-10)/50)*50,hi=Math.ceil((Math.max(...vals)+10)/50)*50;
  const n=all.length,X=i=>m.l+(W-m.l-m.r)*i/Math.max(1,n-1),Y=v=>m.t+(H-m.t-m.b)*(1-(v-lo)/(hi-lo));
  let s=`<svg viewBox="0 0 ${W} ${H}" class="iasvg" role="img" aria-label="e1RM-Verlauf aller Pläne plus aktuelle App-Wochen">`;
  if(nv.length)s+=`<rect x="${X(i0)-3}" y="${m.t}" width="${X(n-1)-X(i0)+6}" height="${H-m.t-m.b}" fill="var(--soft)"/><text x="${X(n-1)}" y="${m.t+11}" text-anchor="end" class="iat">neu</text>`;
  for(let v=lo;v<=hi;v+=50)s+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-5}" y="${Y(v)+4}" text-anchor="end" class="iat">${v}</text>`;
  let lastEnd=-1e9;IAD.P.forEach((p,pi)=>{const xs=pts.filter(r=>r.p===pi).map(r=>X(r.i));if(!xs.length)return;const c=(Math.min(...xs)+Math.max(...xs))/2;const t=(p.match(/20\d\d|\d\d\/\d\d/)||[String(p).slice(0,10)])[0];if(c-16<lastEnd)return;lastEnd=c+16;s+=`<text x="${c}" y="${H-m.b+14}" text-anchor="middle" class="iat">${esc(t)}</text>`});
  for(const l of ["sq","bp","dl"]){let d="",pen=false;for(const r of all){if(!Number.isFinite(r[l])){pen=false;continue}d+=(pen?"L":"M")+X(r.i).toFixed(1)+" "+Y(r[l]).toFixed(1);pen=true}s+=`<path d="${d}" fill="none" stroke="var(--${l})" stroke-width="2"/>`}
  s+=`<text x="${m.l+(W-m.l-m.r)/2}" y="${H-4}" text-anchor="middle" class="iax">${IAD.own?"Trainingswochen 2022 → heute":"Trainingswochen, Pläne von alt nach neu"}</text><text transform="translate(11,${m.t+(H-m.t-m.b)/2}) rotate(-90)" text-anchor="middle" class="iax">e1RM in kg</text></svg>`;
  return s+`<div class="ialg"><span><i style="background:var(--sq)"></i>Kniebeuge</span><span><i style="background:var(--bp)"></i>Bankdrücken</span><span><i style="background:var(--dl)"></i>Kreuzheben</span></div>`}
let IA_L="sq";
function renderAna(){const B=$("anaBody");if(!B)return;if(!iaVis()){B.innerHTML=`<div class="card"><p class="meta">Dieser Bereich ist nicht freigeschaltet.</p></div>`;return}
  IAD=iaOwner()?{B:IA_B,P:IA_P,E:IA_E,V:IA_V,own:1}:auData();if(!IAD.own&&!IAD.B.length){B.innerHTML=auCard()+iaJonah();return}
  const live=iaLive();const done=live.blocks.filter(b=>b.done);const all=iaHist().concat(done);const l=IA_L;const pf=iaProfile(all,l);
  const cur=live.blocks.filter(b=>b.lift===l).sort((a,b)=>b.block-a.block)[0];
  const f1=x=>isFinite(x)?fmt(x):"–",sg=x=>isFinite(x)?(x>0?"+":"")+(Math.round(x*10)/10).toLocaleString("de-DE"):"–";
  let h="";if(IAD.own){
  h=`<div class="card"><h3>Was dich stärker macht</h3><p class="meta">Auswertung aller Pläne seit 2022 (${IAD.P.length} Pläne, ${IAD.B.length} Blöcke) nach Jonah Windigs Frage: Welcher Reiz reicht, damit du stärker wirst? Neue Trainingstage aus der App rechnen automatisch mit.</p>
  <div class="ialearn"><div><b style="color:var(--sq)">Kniebeuge</b><p>Weniger ist mehr: beste Blöcke um 6–9 Sätze pro Woche (Wettkampf + Varianten), der Großteil der Wiederholungen bei 75–85 %. Viele Wiederholungen ab 85 % brachten eher weniger.</p></div>
  <div><b style="color:var(--bp)">Bankdrücken</b><p>Klarster Befund: mehr Sätze = weniger Fortschritt. Stark mit etwa 9–12 Sätzen, vielen Wiederholungen bei 75–80 % und wenig Grinden über 85 %. Deine Ist-RIR lag oft unter der Vorgabe – die Sätze waren schwerer als geplant.</p></div>
  <div><b style="color:var(--bp)">Bank-Check Dez. 2026</b><p>Prep 2026: Wettkampf-e1RM ab Woche 4 bei 165 festgefahren, Singles meist schwerer als geplant, Blöcke endeten bei RIR ≤1,5. Daraus: Single in der Offseason bei RPE 8 deckeln · 10 harte Sätze sind die Untergrenze, +1–2 (z. B. 4×5 Backoffs) möglich · Varianten liegen bei 90–95 % der Wettkampfbank → Pause-Faktor 0,88 wohl zu niedrig, nach ein paar Einheiten prüfen · enger Griff war nie stärker → breiter Griff bleibt, mittlerer Griff nur als Indikator · Hauptfaktor ist Muskelmasse – die großen Sprünge kamen nach Hypertrophie-Phasen · Video-Check Bulldog-Griff/Schulter, Cue „Brust trifft Stange auf halbem Weg“.</p></div>
  <div><b style="color:var(--dl)">Kreuzheben</b><p>Umgekehrt: mehr Sätze und mehr Wiederholungen brachten mehr – vor allem unter 75 % und mit Abstand zum Versagen (Ø RIR um 2,5). Schwere Wiederholungen ab 85 % machten kaum einen Unterschied.</p></div>
  <div><b>Varianten</b><p>Highbar-Pause- und Tempo-Pause-Beuge, Larsen-Bank eng und Pause-Kreuzheben sind langfristig am stärksten gewachsen. In Plänen mit Highbar-Pause-Beuge stieg auch die Wettkampfbeuge am schnellsten.</p></div>
  <div><b>Niveau</b><p>Fortschritt wird in % des e1RM gerechnet. Ein zusätzlicher „je stärker, desto zäher“-Effekt ist in deinem Bereich (ca. 180–285 kg) noch nicht messbar.</p></div></div></div>`;
  }else h=auLearn(all)+auCard();
  h+=`<div class="card"><h3>e1RM über alle Pläne</h3>${iaSvgE1(live)}</div>`;
  h+=`<div class="iatabs" role="group" aria-label="Übung wählen">${["sq","bp","dl"].map(x=>`<button data-ial="${x}" aria-pressed="${x===l}">${IA_LN[x]}</button>`).join("")}</div>`;
  const rowC=(lab,c,g,w,d)=>`<tr><td>${lab}</td><td><b>${c}</b></td><td>${g}</td><td>${w}</td></tr>`;
  h+=`<div class="card"><h3>Aktueller Block vs. deine Blöcke</h3><p class="meta">${cur?`Block ${cur.block} · ${cur.weeks} Trainingswoche${cur.weeks>1?"n":""} eingetragen${cur.done?"":" – Fortschritt ab 3 Wochen"}`:"Noch keine Sätze für "+IA_LN[l]+" im aktuellen Plan eingetragen."} · „gut“ = Blöcke über dem Median-Fortschritt (${pf.n} Blöcke, inkl. abgeschlossener neuer Blöcke).</p>
   <div class="tw"><table class="iatb"><thead><tr><th></th><th>jetzt</th><th>gute</th><th>schwache</th></tr></thead><tbody>
   ${rowC("Fortschritt %/Woche",cur?sg(cur.prog):"–",sg(pf.good.prog),sg(pf.weak.prog))}
   ${rowC("Sätze/Woche",cur?f1(cur.sets):"–",f1(pf.good.sets),f1(pf.weak.sets))}
   ${rowC("Wdh/Woche unter 75 %",cur?f1(cur.z[0]+cur.z[1]):"–",f1(pf.good.lo),f1(pf.weak.lo))}
   ${rowC("Wdh/Woche 75–85 %",cur?f1(cur.z[2]+cur.z[3]):"–",f1(pf.good.mid),f1(pf.weak.mid))}
   ${rowC("Wdh/Woche ab 85 %",cur?f1(cur.z[4]+cur.z[5]):"–",f1(pf.good.hi),f1(pf.weak.hi))}
   ${rowC("Ø Ist-RIR Wettkampfsätze",cur?f1(cur.rir):"–",f1(pf.good.rir),f1(pf.weak.rir))}
   </tbody></table></div>
   <p class="meta" style="margin-top:8px">Sätze bis ${f1(pf.setsMed)} pro Woche: Ø ${sg(pf.few)} %/Woche · mehr Sätze: Ø ${sg(pf.many)} %/Woche.</p></div>`;
  if(cur){const zmax=Math.max(1,...cur.z,...[0,1,2,3,4,5].map(i=>{const R=all.filter(b=>b.lift===l&&isFinite(b.prog));const M=iaMed(R.map(b=>b.prog));const g=R.filter(b=>b.prog>M);return iaMean(g.map(b=>b.z[i]))}));
    const R=all.filter(b=>b.lift===l&&isFinite(b.prog)),M=iaMed(R.map(b=>b.prog)),G=R.filter(b=>b.prog>M);
    h+=`<div class="card"><h3>Wo deine Wiederholungen liegen</h3><p class="meta">Wiederholungen pro Woche je Intensität (% vom aktuellen e1RM der jeweiligen Übung, Varianten eingerechnet).</p><div class="iabars">`+
    IA_Z.map((z,i)=>{const g=iaMean(G.map(b=>b.z[i]));return`<div class="iabr"><span>${z}</span><div><i style="width:${cur.z[i]/zmax*100}%;background:var(--${l})"></i><em>${f1(cur.z[i])}</em></div><div><i style="width:${(g||0)/zmax*100}%;background:var(--mut);opacity:.5"></i><em>${f1(g)}</em></div></div>`}).join("")+
    `</div><div class="ialg"><span><i style="background:var(--${l})"></i>aktueller Block</span><span><i style="background:var(--mut);opacity:.5"></i>Ø deiner guten Blöcke</span></div><p class="iax" style="margin:4px 0 0">x-Achse: Wiederholungen pro Woche · y-Achse: Intensitätsbereich</p></div>`}
  const V=IAD.V.filter(v=>v[0]===l).sort((a,b)=>b[7]-a[7]);
  h+=`<div class="card"><h3>Varianten ${IA_LN[l]}</h3><p class="meta">%/Wo = Ø e1RM-Steigerung pro Woche in den Plänen mit dieser Variante, daneben die Wettkampfübung in denselben Wochen. Anteil = e1RM der Variante in % der Wettkampfübung.</p><div class="tw"><table class="iatb"><thead><tr><th>Variante</th><th>Pläne</th><th>%/Wo</th><th>WK %/Wo</th><th>e1RM</th><th>Anteil</th></tr></thead><tbody>`+
    V.map(v=>`<tr><td>${esc(v[1])}</td><td>${v[2]}</td><td>${sg(v[3])}</td><td>${sg(v[4])}</td><td>${v[5]}→${v[6]} (${v[7]>0?"+":""}${v[7]} %)</td><td>${v[8]}→${v[9]} %</td></tr>`).join("")+`</tbody></table></div></div>`;
  h+=iaJonah();
  const tb=all.concat(live.blocks.filter(b=>!b.done)).filter(b=>b.lift===l).sort((a,b)=>(b.src==="live")-(a.src==="live")||((isFinite(b.prog)?b.prog:-99)-(isFinite(a.prog)?a.prog:-99)));
  h+=`<details class="card"><summary><b>Alle Blöcke ${IA_LN[l]}</b></summary><div class="tw"><table class="iatb"><thead><tr><th>Block</th><th>%/Wo</th><th>Sätze</th><th>&lt;75 %</th><th>75–85 %</th><th>≥85 %</th><th>RIR</th></tr></thead><tbody>`+
    tb.map(b=>`<tr${b.src==="live"?' class="ianew"':""}><td>${esc(b.plan)} · B${b.block}${b.src==="live"?" · neu":""}</td><td>${sg(b.prog)}</td><td>${f1(b.sets)}</td><td>${f1(b.z[0]+b.z[1])}</td><td>${f1(b.z[2]+b.z[3])}</td><td>${f1(b.z[4]+b.z[5])}</td><td>${f1(b.rir)}</td></tr>`).join("")+`</tbody></table></div></details>`;
  h+=`<details class="card"><summary><b>So wird gerechnet</b></summary><ul class="ialist"><li><b>e1RM:</b> Gewicht ÷ %1RM für (Wdh + Ist-RIR), gleiche RPE-Tabelle wie überall in der App.</li><li><b>Intensität:</b> Gewicht ÷ aktueller e1RM derselben Übung (Schnitt der letzten 3 Wochen-Bestwerte). Varianten werden an ihrem eigenen e1RM gemessen; ohne eigene Werte über den Faktor zur Wettkampfübung.</li><li><b>Block:</b> Wochen 1–4, 6–9, 11–14, Deloads und Taper zählen nicht. Fortschritt = robuste Steigung (Theil-Sen) der Wochen-Bestwerte der Wettkampfübung in % des Niveaus pro Woche, ab 3 Wochen.</li><li><b>Neue Daten:</b> Jeder eingetragene Satz im aktuellen Plan fließt sofort ein. Abgeschlossene neue Blöcke zählen auch in „gute/schwache Blöcke“.</li><li><b>Grenzen:</b> 17–20 Blöcke pro Übung, Tendenzen statt Beweise. Der e1RM hängt an deiner RIR-Schätzung.</li></ul></details>`;
  B.innerHTML=h}
document.addEventListener("click",ev=>{const x=ev.target.closest&&ev.target.closest("[data-xoff],[data-xon]");if(!x)return;const on=!!x.dataset.xon;const[k,m]=(x.dataset.xoff||x.dataset.xon).split("|");const w=S.ui.w,d=S.ui.d,key=d+"-"+k,P=curPlan();
  if(!on){const it=(plan(w).days[d]||{items:[]}).items.find(i=>i.k===k);const nm=it?it.n:"Übung";if(!confirm(m==="p"?`„${nm}“ ab Woche ${w} aus dem Plan nehmen? Du kannst sie unten am Tag jederzeit zurückholen.`:`„${nm}“ heute streichen?`))return;
    if(m==="p"){S.hide=S.hide||{};S.hide[P]=S.hide[P]||{};S.hide[P][key]=w;queue("state")}else{ex(w,d,k).off=1;queue("w"+w)}toast(m==="p"?"Aus dem Plan genommen":"Heute gestrichen",nm)}
  else{if(m==="p"){const H=(S.hide||{})[P]||{};delete H[key];queue("state")}const e=peek(w,d,k);if(e&&e.off){delete e.off;queue("w"+w)}}
  const y=window.scrollY;renderPlan();window.scrollTo(0,y)});
document.addEventListener("click",ev=>{const x=ev.target.closest("[data-xs]");if(x){const[k,n,sc]=x.dataset.xs.split("|"),w0=S.ui.w,I0=wkInfo(w0),end=sc==="p"?15:sc==="b"?I0.b*5:w0;let cnt=0;
  for(let w=w0;w<=end;w++){if(w>w0&&wkInfo(w).deload)continue;const D=plan(w).days[S.ui.d];if(!D||!D.items.some(i=>i.k===k))continue;const it0=D.items.find(i=>i.k===k);if(+n<0&&it0.sets<=1)continue;const E=ex(w,S.ui.d,k);E.xs=(E.xs||0)+(+n);if(!E.xs)delete E.xs;queue("w"+w);cnt++}
  if(sc&&sc!=="d")toast(+n>0?"Satz hinzugefügt":"Satz entfernt",cnt+" "+(cnt===1?"Woche":"Wochen")+" (Deload-Wochen ausgenommen)");const y=window.scrollY;OPENC.add(S.ui.w+"|"+S.ui.d+"|"+k);renderPlan();window.scrollTo(0,y)}});
document.addEventListener("change",ev=>{const t=ev.target;if(!t.dataset||t.dataset.cabh===undefined)return;S.cableH=S.cableH||{};const v=t.value.trim();if(v)S.cableH[t.dataset.cabh]=v;else delete S.cableH[t.dataset.cabh];queue("state");const l=t.closest(".cabh");if(l){l.classList.toggle("need",!v);l.querySelector("span").textContent=v?"Kabelturm-Höhe":"Höhe am Kabelturm eingeben"}});
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-ial]");if(b){IA_L=b.dataset.ial;renderAna();return}
  const u=ev.target.closest("[data-iaunlock]");if(u){const inp=$("iaCode");iaUnlock(inp&&inp.value).then(ok=>{if(ok){S.owner=true;queue("state");iaTabVis();toast("Analyse freigeschaltet","Neuer Tab „Analyse“");render()}else toast("Code falsch","")})}
  const x=ev.target.closest("[data-ialock]");if(x){delete S.owner;queue("state");iaTabVis();render()}});

function show(t){tab=t;for(const b of document.querySelectorAll("#tabs button"))b.setAttribute("aria-selected",b.dataset.tab===t);for(const s of ["plan","bw","saison","ex","prog","vbt","check","know","set","bud","ana"])$("v-"+s).hidden=s!==t;render()}
function migFace(){if(curPlan()!=="off5t"||(S.mig&&S.mig.face)||!W[1])return;const a=W[1]["0-face2"],b=W[1]["1-face"];const reps=e=>{const v=((e&&e.s)||[]).map(q=>num(q&&q.rp)).filter(isFinite);return v.length?v.reduce((x,y)=>x+y,0)/v.length:NaN};const ra=reps(a),rb=reps(b);if(!isFinite(ra)||!isFinite(rb))return;S.mig=S.mig||{};S.mig.face=1;if(ra<rb){W[1]["0-face2"]=b;W[1]["1-face"]=a;queue("w1")}queue("state")}
function render(){cexApply();try{vbtCls();planBtnTxt()}catch(_){}if(typeof iaTabVis==="function")iaTabVis();try{migFace()}catch(_){}clearTimeout(window.__lrT);window.__lrT=setTimeout(lrCheck,700);applyTitle();CLC={};wkOpts();DAYN=plan(S.ui.w).days.map((x,i)=>"T"+(i+1)+" "+x.n);tabDue();if(tab==="saison"){renderSaison();if(GPEND){const v=GPEND;GPEND=null;gTab();setTimeout(()=>goalFx(v),350)}return}if(tab==="bw"){renderBW();return}if(tab==="bud"){renderBud();return}if(tab==="ana"){renderAna();return}if(tab==="plan")renderPlan();else if(tab==="prog")renderProg();else if(tab==="vbt")renderVBT();else if(tab==="check")renderCheck();else if(tab==="know")renderKnow();else if(tab==="ex")renderEx();else renderSet()}

function wkOpts(){const v=$("wSel").value;$("wSel").innerHTML=Array.from({length:15},(_,i)=>{const w=i+1,I=wkInfo(w);return`<option value="${w}">Woche ${w} · ${I.taper?"Taper & Wettkampf":"Block "+I.b+(I.deload?" · Deload":"")}</option>`}).join("");if(v)$("wSel").value=v}
wkOpts();
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]");if(b)show(b.dataset.tab)});
$("wSel").addEventListener("change",e=>{S.ui.w=+e.target.value;queue("state");renderPlan()});
$("wPrev").addEventListener("click",()=>{if(S.ui.w>1){S.ui.w--;queue("state");renderPlan()}});
$("wNext").addEventListener("click",()=>{if(S.ui.w<15){S.ui.w++;queue("state");renderPlan()}});
$("days").addEventListener("click",e=>{const b=e.target.closest("button[data-day]");if(b){S.ui.d=+b.dataset.day;queue("state");renderPlan();window.scrollTo({top:0})}});

const day=$("day");
day.addEventListener("click",e=>{const w=S.ui.w,d=S.ui.d,key=w+"|"+d;
  const cr=e.target.closest("[data-cr]");if(cr){S.cueLog=S.cueLog||{};const id=cueFor(w,d).c.id,v=+cr.dataset.cr,o=S.cueLog[key];if(o&&o.id===id&&o.r===v)delete S.cueLog[key];else S.cueLog[key]={id,r:v};queue("state");renderPlan();return}
  if(e.target.closest("[data-cswap]")){S.cueSel=S.cueSel||{};S.cueSel[key]=(S.cueSel[key]||0)+1;queue("state");renderPlan();return}
  const b=e.target.closest("[data-tn]");if(!b)return;const[k,s]=b.dataset.tn.split("|");const E=ex(S.ui.w,S.ui.d,k);E.s[s]=E.s[s]||{};E.s[s].open=!E.s[s].open;renderPlan();const ta=day.querySelector(`textarea[data-k="${k}"][data-s="${s}"]`);if(ta)ta.focus()});
