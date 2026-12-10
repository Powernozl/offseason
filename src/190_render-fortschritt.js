/* ---------- Render: Fortschritt ---------- */
const WARM=new Map(),OPENC=new Set();let VIEWK="",DAO=new Set(),FRESH=false;
function dayState(w,d){const it=plan(w).days[d].items.filter(x=>x.t!=="prep");let tot=0,f=0;for(const x of it){const e=peek(w,d,x.k);for(let s=0;s<x.sets;s++){tot++;const q=e&&e.s&&e.s[s];if(q&&(q.w||q.rp))f++}}return{started:f>0,done:tot>0&&f/tot>=.6}}
function goToday(){let last=null;for(let w=1;w<=15;w++){const nd=plan(w).days.length;for(let d=0;d<nd;d++)if(dayState(w,d).started)last=[w,d]}
  let [w,d]=last||[1,0];if(last&&dayState(w,d).done){d++;if(d>=plan(w).days.length){d=0;w=Math.min(15,w+1)}}S.ui.w=w;S.ui.d=d;queue("state");show("plan");window.scrollTo({top:0})}
document.addEventListener("click",e=>{if(e.target.id==="todayBtn")goToday()});
function doneCard(it,w,d,e,kind){const sets=(e.s||[]).slice(0,it.sets).map(q=>kind==="main"?esc(fmt(num(q.w)))+(q.rpe?" @"+esc(q.rpe):"")+(isFinite(num(q.mv))?" · "+f2(num(q.mv))+" m/s":""):(q.w?esc(q.w)+"×":"")+esc(q.rp||"?")+(q.rpe?" @"+esc(q.rpe):""));
  return`<button class="card donec${kind==="main"?" m":""}" style="${kind==="main"?"--lc:"+LIFT[it.lift].c:""}" data-unfold="${it.k}"><b>✓ ${esc(it.n)}</b><span>${sets.join(" · ")}</span><i class="stamp">Erledigt</i></button>`}
let EDIT=false;
const TX=(key,val,def)=>`<span data-tx="${esc(key)}" data-def="${esc(def??val)}">${esc(val)}</span>`;
function applyTitle(){const t=(S.txt||{}).title||"Off-Season Log";const h=$("ttl");if(h&&document.activeElement!==h.firstChild){const m=t.match(/^(.*\S)\s+(\d{2,4})$/);h.innerHTML=!EDIT&&m?`<span class="tt1">${esc(m[1])}</span><i class="tt2" aria-hidden="true">${esc(m[2].length===2?"20"+m[2]:m[2])}</i><span class="vh"> ${esc(m[2])}</span>`:TX("title",t,"Off-Season Log")}document.title=t}
function applyEdit(){document.body.classList.toggle("editing",EDIT);for(const el of document.querySelectorAll("[data-tx]")){const v=EDIT?"true":"false";if(el.getAttribute("contenteditable")!==v)el.setAttribute("contenteditable",v)}}
new MutationObserver(()=>{if(EDIT)applyEdit()}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("click",e=>{if(e.target.closest("#editBtn")){EDIT=!EDIT;$("editBtn").setAttribute("aria-pressed",EDIT);$("editBtn").textContent=EDIT?"✓ Fertig":"✎ Bearbeiten";render();applyTitle();applyEdit();if(EDIT)status("Bearbeiten: Text antippen und ändern");else status("Gespeichert");return}
  if(EDIT&&e.target.closest("[data-tx]")){if(e.target.closest("label,summary,button"))e.preventDefault()}},true);
document.addEventListener("keydown",e=>{if(e.target.dataset&&e.target.dataset.tx!==undefined&&e.key==="Enter"){e.preventDefault();e.target.blur()}});
document.addEventListener("focusout",e=>{const t=e.target;if(!t.dataset||t.dataset.tx===undefined)return;const k=t.dataset.tx,v=t.textContent.replace(/\s+/g," ").trim();S.txt=S.txt||{};
  if(!v||v===t.dataset.def){delete S.txt[k];if(!v)t.textContent=t.dataset.def}else S.txt[k]=v;queue("state");if(k==="title")document.title=v||"Off-Season Log"});
let chartRO=null;
function renderProg(){renderPlans();{const mb=$("musBody");if(mb)mb.innerHTML=musCard()}
  const series={};for(const l of ["sq","bp","dl"]){series[l]=[];for(let w=1;w<=15;w++)series[l].push(topE1(w,l))}
  $("kpis").innerHTML=["sq","bp","dl"].map(l=>{const vals=series[l].filter(isFinite);const best=vals.length?Math.max(...vals):NaN;return`<div class="kpi" style="--lc:${LIFT[l].c}"><div class="lbl">${esc(LIFT[l].n.split(" ")[0])} · bestes e1RM</div><div class="num">${isFinite(best)?fmt(r05(best)):"–"}</div><div class="lbl">Start ${fmt(orm(1,l))} kg</div></div>`}).join("");
  $("legend").innerHTML=["sq","bp","dl"].map(l=>`<span><i style="background:${LIFT[l].c}"></i>${esc(LIFT[l].n.split(" ")[0])}</span>`).join("");
  const s=$("chartSvg");
  const draw=()=>{const Wd=s.clientWidth,H=s.clientHeight;if(!Wd)return;const pad={l:44,r:12,t:12,b:26};
    const all=[];for(const l in series)series[l].forEach(v=>isFinite(v)&&all.push(v));for(const l of ["sq","bp","dl"])if(isFinite(orm(1,l)))all.push(orm(1,l));if(!all.length){s.innerHTML="";return}
    const lo=Math.floor((Math.min(...all)-10)/10)*10,hi=Math.ceil((Math.max(...all)+10)/10)*10;
    const x=w=>pad.l+(w-1)/14*(Wd-pad.l-pad.r),y=v=>pad.t+(1-(v-lo)/(hi-lo))*(H-pad.t-pad.b);
    let g="";const step=(hi-lo)>120?40:20;
    for(let v=lo;v<=hi;v+=step)g+=`<line x1="${pad.l}" x2="${Wd-pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pad.l-6}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="var(--mut)">${v}</text>`;
    for(let w=1;w<=15;w+=Wd<520?2:1)g+=`<text x="${x(w)}" y="${H-6}" text-anchor="middle" font-size="12" fill="var(--mut)">${w}</text>`;
    [5,10,15].forEach(w=>g+=`<rect x="${x(w)-6}" y="${pad.t}" width="12" height="${H-pad.t-pad.b}" fill="var(--soft)"/>`);
    for(const l of ["sq","bp","dl"]){let p="",pts="";series[l].forEach((v,ix)=>{if(!isFinite(v))return;p+=(p?"L":"M")+x(ix+1)+","+y(v);pts+=`<circle cx="${x(ix+1)}" cy="${y(v)}" r="4" fill="${LIFT[l].c}"/>`});
      g+=`<line x1="${pad.l}" x2="${Wd-pad.r}" y1="${y(orm(1,l))}" y2="${y(orm(1,l))}" stroke="${LIFT[l].c}" stroke-dasharray="4 4" opacity=".5"/><path d="${p}" fill="none" stroke="${LIFT[l].c}" stroke-width="2.5"/>${pts}`}
    s.innerHTML=g};
  $("cueRank").innerHTML=cueRank();
  {const ser={};for(const l of ["sq","bp","dl"]){ser[l]=[];for(let w=1;w<=15;w++){let v=NaN;plan(w).days.forEach((dd,y)=>dd.items.forEach(it=>{if(it.t==="top"&&it.lift===l){const q=peek(w,y,it.k);if(q&&isFinite(num(q.wu)))v=num(q.wu)}}));ser[l].push(v)}}
   const all=Object.values(ser).flat().filter(isFinite);$("legend2").innerHTML=["sq","bp","dl"].map(l=>`<span><i style="background:${LIFT[l].c}"></i>${esc(LIFT[l].n.split(" ")[0])}</span>`).join("");
   let g="";if(all.length>=2){const lo=Math.min(...all)-.03,hi=Math.max(...all)+.03,x=w=>30+(w-1)/14*560,y=v=>10+(1-(v-lo)/(hi-lo))*170;
     for(const v of [lo+.03,(lo+hi)/2,hi-.03])g+=`<line x1="30" x2="590" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="26" y="${y(v)+4}" text-anchor="end" font-size="11" fill="var(--mut)">${f2(v)}</text>`;
     for(const l of ["sq","bp","dl"]){let pth="",pts="";ser[l].forEach((v,ix)=>{if(!isFinite(v))return;pth+=(pth?"L":"M")+x(ix+1)+","+y(v);pts+=`<circle cx="${x(ix+1)}" cy="${y(v)}" r="4" fill="${LIFT[l].c}"/>`});g+=`<path d="${pth}" fill="none" stroke="${LIFT[l].c}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>${pts}`}}
   else g=`<text x="300" y="100" text-anchor="middle" font-size="14" fill="var(--mut)">Noch keine Tagesform-Messungen</text>`;$("mvSvg").innerHTML=g}
  if(!chartRO){chartRO=new ResizeObserver(draw);chartRO.observe(s)}
  draw();
}

