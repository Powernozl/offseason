/* ---------- Umfänge als wachsende Figur (Zeitraffer) ---------- */
const MZF=[["brust","Brust",88],["arm","Oberarm",104],["taille","Taille",142],["huefte","Hüfte",166],["bein","Oberschenkel",206]];
function mzList(){return(BODY.meas||[]).slice().sort((a,b)=>a.d<b.d?-1:1)}
function mzFirst(M,k){for(const m of M){const v=num(m[k]);if(isFinite(v))return v}return NaN}
function mzAt(M,i,k){for(let j=i;j>=0;j--){const v=num(M[j][k]);if(isFinite(v))return v}return NaN}
function mzSvg(M,i){const f={};for(const[k]of MZF){const v0=mzFirst(M,k),v=M.length?mzAt(M,i,k):NaN;f[k]=isFinite(v0)&&isFinite(v)&&v0>0?Math.max(.82,Math.min(1.35,Math.pow(v/v0,3))):1}
  const c=100,S=44*f.brust,C=39*f.brust,Wt=27*f.taille,Hp=33*f.huefte,A=10.5*f.arm,T=16.5*f.bein,lx=Math.max(Hp*.5,15);
  const torso=`M${c-9} 50 L${c-9} 58 Q${c-S+6} 60 ${c-S} 66 Q${c-C-2} 80 ${c-C} 92 Q${c-Wt-4} 118 ${c-Wt} 140 Q${c-Hp-1} 152 ${c-Hp} 166 L${c-Hp+2} 184 L${c+Hp-2} 184 L${c+Hp} 166 Q${c+Hp+1} 152 ${c+Wt} 140 Q${c+Wt+4} 118 ${c+C} 92 Q${c+C+2} 80 ${c+S} 66 Q${c+S-6} 60 ${c+9} 58 L${c+9} 50 Z`;
  const arm=s=>{const x0=c+s*(S-4),y0=66,ex=c+s*(S+7),ey=134,wx=c+s*(S+10),wy=178;return`M${x0} ${y0-4} Q${x0+s*(A*1.5)} ${y0+18} ${ex+s*(A*.55)} ${ey} Q${wx+s*5} ${wy-20} ${wx+s*4} ${wy} L${wx-s*5} ${wy} Q${wx-s*6} ${wy-22} ${ex-s*(A*.75)} ${ey} Q${x0-s*(A*.9)} ${y0+40} ${x0-s*11} ${y0+16} Z`};
  const leg=s=>{const x=c+s*lx;return`M${x-s*0} 178 Q${x+s*(T+4)} 186 ${x+s*T} 212 Q${x+s*(T*.7)} 236 ${x+s*10} 252 Q${x+s*11} 280 ${x+s*7} 306 L${x-s*6} 306 Q${x-s*9} 280 ${x-s*8} 252 Q${x-s*(T*.75)} 228 ${x-s*(T*.85)} 200 L${x-s*(T*.6)} 182 Z`};
  const band=(y,hw,k)=>`<ellipse class="mzB" cx="${c}" cy="${y}" rx="${hw+3}" ry="4.5" data-k="${k}"/>`;
  const armBand=s=>`<ellipse class="mzB" cx="${c+s*(S+3)}" cy="100" rx="${A+3}" ry="3.6" transform="rotate(${s*-14} ${c+s*(S+3)} 100)"/>`;
  const legBand=s=>`<ellipse class="mzB" cx="${c+s*lx}" cy="206" rx="${T+3}" ry="3.6"/>`;
  return`<svg viewBox="0 0 200 320" class="mzSvg" aria-hidden="true"><defs><radialGradient id="mzG" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#f2c14e" stop-opacity=".35"/><stop offset="1" stop-color="#f2c14e" stop-opacity="0"/></radialGradient><linearGradient id="mzBr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3b469"/><stop offset=".45" stop-color="#a8692a"/><stop offset="1" stop-color="#4d2c10"/></linearGradient></defs>
    <circle cx="100" cy="120" r="120" fill="url(#mzG)"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(j=>`<path d="M100 120 L${100+300*Math.cos(j*Math.PI/6)} ${120+300*Math.sin(j*Math.PI/6)} L${100+300*Math.cos((j+.5)*Math.PI/6)} ${120+300*Math.sin((j+.5)*Math.PI/6)}Z" fill="var(--acc)" opacity=".07"/>`).join("")}
    <g class="mzBody"><circle cx="100" cy="32" r="15"/><path d="${torso}"/><path d="${arm(-1)}"/><path d="${arm(1)}"/><path d="${leg(-1)}"/><path d="${leg(1)}"/></g>
    ${band(88,C,"brust")}${band(140,Wt,"taille")}${band(166,Hp,"huefte")}${armBand(-1)}${armBand(1)}${legBand(-1)}${legBand(1)}</svg>`}
function mzCard(){const M=mzList();if(!M.length)return"";const i=Math.min(M.length-1,MZI??M.length-1),m=M[i];
  const rows=MZF.map(([k,n])=>{const v=mzAt(M,i,k),v0=mzFirst(M,k);if(!isFinite(v))return"";const d=v-v0,good=d>0;
    return`<li><span>${n}</span><b>${fmt(v)} cm</b><em class="${Math.abs(d)<.05||k==="taille"?"":good?"mzUp":"mzDn"}">${Math.abs(d)<.05?"±0":(d>0?"+":"−")+fmt(Math.abs(d))}</em></li>`}).join("");
  return`<div class="card mzCard"><h3>Wachstum</h3><p class="meta">Die Figur wächst mit deinen Umfängen – Veränderung seit ${fDate(pDate(M[0].d))} (übertrieben dargestellt).</p>
   <div class="mzWrap"><div class="mzFig" id="mzFig">${mzSvg(M,i)}</div><ul class="mzL">${rows}</ul></div>
   ${M.length>1?`<div class="mzTl"><button class="btn sec" id="mzPlay">▶ Zeitraffer</button><input type="range" id="mzR" min="0" max="${M.length-1}" value="${i}" aria-label="Messung wählen"><span id="mzRd">${fDate(pDate(m.d))}</span></div>`:`<p class="meta">Ab der zweiten Messung siehst du hier, was wächst.</p>`}</div>`}
let MZI=null,MZT=null;
function mzSet(i){const M=mzList();MZI=i;const c=document.querySelector(".mzCard");if(!c)return;const tmp=document.createElement("div");tmp.innerHTML=mzCard();const n=tmp.firstElementChild;
  c.querySelector(".mzFig").innerHTML=n.querySelector(".mzFig").innerHTML;c.querySelector(".mzL").innerHTML=n.querySelector(".mzL").innerHTML;const d=$("mzRd");if(d)d.textContent=fDate(pDate(M[i].d));const r=$("mzR");if(r)r.value=i}
document.addEventListener("input",e=>{if(e.target.id==="mzR"){clearInterval(MZT);mzSet(+e.target.value)}});
document.addEventListener("click",e=>{if(e.target.id!=="mzPlay")return;const M=mzList();clearInterval(MZT);let i=0;mzSet(0);MZT=setInterval(()=>{i++;if(i>=M.length){clearInterval(MZT);MZI=null;return}mzSet(i)},700)});

