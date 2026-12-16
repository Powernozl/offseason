/* ---------- …-maxxing: Maschinen-Gewichtsstapel ausreizen ----------
   Foto vom Stapel → Texterkennung (Tesseract, wie beim Qwik-Import, Bild bleibt nur im Speicher) → Platten-Liste.
   Die Grafik füllt sich mit jeder neuen Platte, die du bewegt hast. */
const maxxOf=ex=>{const M=S.maxx&&ex&&S.maxx[ex];return M&&isFinite(M.a)&&isFinite(M.s)&&isFinite(M.b)&&M.s>0&&M.b>=M.a?M:null};
function maxxPlates(M){const L=[];for(let x=M.a;x<=M.b+1e-6&&L.length<80;x+=M.s)L.push(Math.round(x*100)/100);return L}
function maxxBest(it){const M=maxxOf(it.ex);let b=M&&isFinite(M.best)?M.best:0;for(const h of accHist()){if(h.ex!==it.ex)continue;const e=peek(h.w,h.d,h.k);if(!e||!e.s)continue;for(const q of e.s)if(q&&q.rp&&!q.x){const k=num(q.w);if(isFinite(k)&&k>b)b=k}}return b}
let MX_ED=null;
const mxEd=()=>MX_ED||(S.ui&&S.ui.mxEd)||null;const setMxEd=v=>{MX_ED=v;S.ui=S.ui||{};S.ui.mxEd=v||null;queue("state")};
const mxDef=it=>String(it.n||"").replace(/\s*\(.*?\)\s*/g," ").trim().split(/\s+/).slice(0,2).join(" ")+"-maxxing";
const mxName=it=>((S.txt||{})["mx:"+it.ex]||mxDef(it));
function maxxHTML(w,d,it){if(it.t!=="acc"||!it.ex||noKg(it))return"";const M=maxxOf(it.ex);let h="";
  if(M){const L=maxxPlates(M),best=maxxBest(it),n=L.filter(x=>x<=best+1e-6).length,nx=L.find(x=>x>best+1e-6),fresh=isFinite(M.seen)&&best>M.seen+1e-6;
    if(best>(M.seen||0)+1e-6||best>(M.best||0)+1e-6){const old=M.seen;M.best=Math.max(M.best||0,best);M.seen=best;queue("state");if(isFinite(old)&&L.some(x=>x>old+1e-6&&x<=best+1e-6))setTimeout(()=>toast("🔥 Neue Platte gemaxxt",fmt(best)+" kg · "+mxName(it)),300)}
    const pc=Math.round(n/L.length*100),ramp=i=>28+Math.round(72*i/Math.max(1,L.length-1));
    h+=`<div class="mxB${fresh?" new":""}${!nx?" done":""}" role="img" aria-label="${esc(mxName(it))}: ${n} von ${L.length} Platten, Bestwert ${fmt(best)} kg"><div class="mxH"><b>${TX("mx:"+it.ex,mxName(it),mxDef(it))}</b><span class="mxPc"><b>${pc}</b>%</span></div>
      <div class="mxS">${L.map((x,i)=>`<i class="${x<=best+1e-6?"on":x===nx?"nx":""}" style="--h:${ramp(i)}%;--d:${i*35}ms" title="${fmt(x)} kg">${x===nx?`<em>+${fmt(nx-best)}</em>`:""}</i>`).join("")}</div>
      <div class="mxF"><span>${n}/${L.length} Platten · ${fmt(best||0)} kg</span><span>${nx!=null?"nächste: <b>"+fmt(nx)+" kg</b>":"<b>STAPEL GEMAXXT 🏆</b>"}</span></div></div>`}
  if(mxEd()===it.ex){const T=S.maxxTmp&&S.maxxTmp[it.ex]||{},m={...(M||{}),...T};h+=`<div class="mxEd"><p class="meta">Foto vom Gewichtsstapel: die App liest die Zahlen der Platten (das Bild wird nicht gespeichert). Oder Werte selbst eintragen.</p>
    <label class="btn sec mxCam">📷 Stapel fotografieren<input type="file" accept="image/*" data-mxfile="${esc(it.ex)}" hidden></label>
    <div class="mxIn"><label>leichteste Platte<input inputmode="decimal" data-mxf="a" data-mxex="${esc(it.ex)}" value="${m.a??""}"></label><label>Schritt<input inputmode="decimal" data-mxf="s" data-mxex="${esc(it.ex)}" value="${m.s??""}"></label><label>schwerste<input inputmode="decimal" data-mxf="b" data-mxex="${esc(it.ex)}" value="${m.b??""}"></label></div>
    <div class="seg"><button class="btn" data-mxsave="${esc(it.ex)}">Speichern</button>${M?`<button class="btn sec" data-mxdel="${esc(it.ex)}">Entfernen</button>`:""}<button class="btn sec" data-mxx="1">Abbrechen</button></div></div>`}
  return h}
const maxxLink=it=>it.t==="acc"&&it.ex&&!noKg(it)&&!(POOL[it.ex]&&POOL[it.ex].db)?`<button class="lnk" data-mxopen="${esc(it.ex)}">🏋️ ${maxxOf(it.ex)?"Stapel bearbeiten":"Maschine maxxen (Gewichtsstapel)"}</button>`:"";
/* Zahlenfolge im Foto finden: mehrere Drehwinkel probieren, die längste arithmetische Folge gewinnt */
function mxFit(nums){const U=[...new Set(nums.filter(x=>x>=1&&x<=400))].sort((a,b)=>a-b);let B={c:0};
  for(let s=1;s<=25;s++)for(const a of U){const m=U.filter(n=>n>=a&&(n-a)%s===0);if(m.length>B.c||(m.length===B.c&&s>B.s))B={c:m.length,s,a:m[0],b:m[m.length-1]}}return B}
async function maxxScan(file,ex){toast("Stapel wird gelesen …","dauert ein paar Sekunden");let bm;try{bm=await createImageBitmap(file)}catch(_){toast("Foto konnte nicht geöffnet werden","");return}
  const sc=Math.min(1,1600/Math.max(bm.width,bm.height)),w=bm.width*sc,h=bm.height*sc,D=Math.ceil(Math.hypot(w,h));let best={c:0};
  try{const W0=await tessWorker();await W0.setParameters({tessedit_pageseg_mode:"11"});
    for(const ang of [0,-30,30,-15,15,-45,45]){const c=document.createElement("canvas");c.width=D;c.height=D;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,D,D);x.filter="grayscale(1)";x.translate(D/2,D/2);x.rotate(ang*Math.PI/180);x.drawImage(bm,-w/2,-h/2,w,h);
      const r=await W0.recognize(c),N=(r.data.text.match(/\d{1,3}/g)||[]).map(Number),f=mxFit(N);if(f.c>best.c)best=f;if(best.c>=10)break}
    await W0.setParameters({tessedit_pageseg_mode:"6"})}catch(err){toast("Texterkennung nicht verfügbar","Werte bitte selbst eintragen")}
  bm.close&&bm.close();
  if(best.c>=4){S.maxxTmp=S.maxxTmp||{};const T=S.maxxTmp[ex]||{},tb=num(T.b);S.maxxTmp[ex]={...T,a:best.a,s:best.s,b:isFinite(tb)&&tb>best.b?tb:best.b};queue("state");toast(`${best.c} Platten erkannt`,`${fmt(best.a)}–${fmt(best.b)} kg in ${fmt(best.s)}er-Schritten – schwerste Platte prüfen`)}
  else toast("Zahlen nicht sicher erkannt","Foto gerader und näher aufnehmen oder Werte eintragen");
  const y=window.scrollY;renderPlan();window.scrollTo(0,y)}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-mxopen],[data-mxsave],[data-mxdel],[data-mxx]");if(!t)return;const y=window.scrollY;
  if(t.dataset.mxopen){setMxEd(mxEd()===t.dataset.mxopen?null:t.dataset.mxopen)}
  else if(t.dataset.mxx){setMxEd(null)}
  else if(t.dataset.mxdel){if(S.maxx)delete S.maxx[t.dataset.mxdel];setMxEd(null)}
  else if(t.dataset.mxsave){const box=t.closest(".mxEd"),v=k=>num((box.querySelector(`[data-mxf="${k}"]`)||{}).value);const a=v("a"),s=v("s"),b=v("b");
    if(!(isFinite(a)&&isFinite(s)&&isFinite(b)&&s>0&&b>=a)){toast("Bitte leichteste Platte, Schritt und schwerste Platte eintragen","");return}
    S.maxx=S.maxx||{};const old=S.maxx[t.dataset.mxsave]||{};S.maxx[t.dataset.mxsave]={...old,a,s,b};if(S.maxxTmp)delete S.maxxTmp[t.dataset.mxsave];setMxEd(null);toast("Stapel gespeichert",Math.floor((b-a)/s+1)+" Platten")}
  renderPlan();window.scrollTo(0,y)});
document.addEventListener("change",e=>{const t=e.target;if(t&&t.dataset&&t.dataset.mxfile&&t.files&&t.files[0]){maxxScan(t.files[0],t.dataset.mxfile);t.value=""}});
/* jede Eingabe sofort speichern – auch wenn das Handy beim Foto-Auswählen die Seite neu lädt */
document.addEventListener("input",e=>{const t=e.target;if(!t.dataset||!t.dataset.mxf||!t.dataset.mxex)return;S.maxxTmp=S.maxxTmp||{};const T=S.maxxTmp[t.dataset.mxex]=S.maxxTmp[t.dataset.mxex]||{};const v=num(t.value);if(isFinite(v))T[t.dataset.mxf]=v;else delete T[t.dataset.mxf];queue("state")});
