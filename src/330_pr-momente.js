/* ---------- PR-Momente ---------- */
const PEANUT=["Ain't nothin' but a peanut!","Light weight, baby!","Yeah buddy!"];
let PRSEEN=new Set(),PRK=new Map();
function toast(msg,sub){const el=$("toast");el.innerHTML=`<b>${esc(msg)}</b>${sub?`<small>${esc(sub)}</small>`:""}`;el.className="toast show";clearTimeout(el._t);el._t=setTimeout(()=>el.className="toast",2600)}
function bestKgBefore(lift,w,d,k,s){let m=num((S.bestKgArch||{})[lift]);const o=orm(1,lift);if(isFinite(o)&&!(o<=m))m=o;for(let x=1;x<=15;x++)plan(x).days.forEach((dd,y)=>dd.items.forEach(it=>{if(it.lift!==lift||!(it.t==="top"||it.t==="bo"||it.t==="att"))return;const e=peek(x,y,it.k);(e&&e.s||[]).forEach((st,i)=>{if(x===w&&y===d&&it.k===k&&i===s)return;const v=num(st&&st.w);if(isFinite(v)&&!(v<=m))m=v})}));return m}
function prBreak(v,gain,lift){const el=$("prfx");const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  el.innerHTML=`${reduce?"":`<svg viewBox="0 0 300 120" class="bb"><g class="hl"><rect x="20" y="30" width="16" height="60" rx="3"/><rect x="40" y="38" width="12" height="44" rx="3"/><rect x="52" y="57" width="98" height="6"/></g><g class="hr"><rect x="264" y="30" width="16" height="60" rx="3"/><rect x="248" y="38" width="12" height="44" rx="3"/><rect x="150" y="57" width="98" height="6"/></g><path class="crack" d="M150 46 L144 56 L156 62 L146 74"/></svg>`}<div class="prn" style="--lc:${LIFT[lift].c}"><small>Neuer ${esc(LIFT[lift].n.split(" ")[0])}-PR</small><b>${fmt(r05(v))} kg</b><span>e1RM · +${fmt(r05(gain))} kg</span></div>`;
  el.className="prfx show";clearTimeout(el._t);el._t=setTimeout(()=>{el.className="prfx"},2400)}
function prCheck(it,w,d,s,field){if(!(it.t==="top"||it.t==="bo"||it.t==="att"))return;const q=(peek(w,d,it.k)||{s:[]}).s[s]||{};const key=w+"|"+d+"|"+it.k+"|"+s;
  if(field==="w"){const kg=num(q.w),b=bestKgBefore(it.lift,w,d,it.k,s),pr=isFinite(kg)&&isFinite(b)&&kg>b;const evk="pr|"+w+"|"+d+"|"+it.k+"|"+s;if(!pr){PRK.delete(key);if(it.t!=="att")evDel(evk)}else{if(it.t!=="att"){const rp=isFinite(num(q.rp))?num(q.rp):it.reps;evSet(evk,{type:"pr",txt:`neuer Bestwert: ${fmt(kg)} kg ${EV_LN[it.lift]||""}${rp>1?" × "+rp:""}`})}}if(pr&&PRK.get(key)!==kg){PRK.set(key,kg);if(!(typeof lrBeatLift==="function"&&lrBeatLift(it.lift,kg)))prPop(kg,it.lift)}}
  if(it.t!=="att"&&!(q.w&&q.rpe&&q.mv))PRSEEN.delete("e1"+key);if(it.t!=="att"&&q.w&&q.rpe&&q.mv&&!PRSEEN.has("e1"+key)){const v=setE1(q,it.reps,it.rir,it.k);let b=bestE1Before(it,w,d,s);const a=num((S.bestArch||{})[it.lift]),o=orm(1,it.lift);if(isFinite(a)&&!(a<=b))b=a;if(isFinite(o)&&!(o<=b))b=o;if(isFinite(v)&&isFinite(b)&&v>=b*1.02){PRSEEN.add("e1"+key);prBreak(v,v-b,it.lift)}else PRSEEN.delete("e1"+key)}}
let GPEND=null,PRCUR=null;
function prPop(kg,lift){let el=$("prpop");if(!el){el=document.createElement("div");el.id="prpop";el.className="prpop";el.setAttribute("role","dialog");document.body.appendChild(el);
    el.addEventListener("click",e=>{if(e.target.closest("[data-prsave]")){prSave();return}if(e.target.closest("[data-prgoal]")){el.classList.remove("show");goGoals();return}if(e.target.closest(".pp")&&!e.target.closest("[data-prx]"))return;el.classList.remove("show")})}
  const q=PEANUT[Math.floor(Math.random()*PEANUT.length)],f=Math.random()<.5?"rc":"rs",ln={sq:"Kniebeuge",bp:"Bankdrücken",dl:"Kreuzheben"}[lift]||"",dt=new Date().toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",year:"numeric"});
  PRCUR={kg,ln,q,f,dt};
  el.innerHTML=`<div class="pp"><i class="ppfig fg-${f}" aria-hidden="true"></i><b class="ppd">${dt}</b><small>Neues Bestgewicht${ln?" · "+ln:""}</small><b class="ppt">Neuer PR</b><div class="ppk">${fmt(kg)}<span> kg</span></div><i class="pps">${esc(q)}</i></div>
  <div class="ppbar"><button class="btn" data-prsave="1">Als Bild speichern</button><button class="btn sec" data-prx="1">Schließen</button></div><div class="ppgoal"></div>`;
  el.classList.add("show");if(GPEND)prGoalBtn()}
function prGoalBtn(){const g=document.querySelector("#prpop.show .ppgoal");if(g&&GPEND)g.innerHTML=`<button class="btn gbtn" data-prgoal="1">🎯 Ziel geknackt: ${esc(GPEND.g.n||LN[GPEND.g.lift])} – ansehen</button>`}
function goGoals(){show("saison");window.scrollTo({top:0})}
async function prSave(){if(!PRCUR)return;const P=PRCUR,W=1080,H=1350,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
  try{await document.fonts.ready}catch(e){}
  x.fillStyle="#0b0b0b";x.fillRect(0,0,W,H);x.save();x.translate(W/2,H/2);x.rotate(-1.5*Math.PI/180);x.fillStyle="#e6e1d6";x.fillRect(-470,-560,940,1120);x.restore();
  const src=(getComputedStyle(document.querySelector(".ppfig")).getPropertyValue("--x").match(/url\(["']?([^"')]+)/)||[])[1];
  if(src){const im=new Image();im.src=src;try{await im.decode()}catch(e){}const iw=470,ih=iw*im.height/im.width;const ox=W/2,oy=H/2-560;
    const t=document.createElement("canvas");t.width=iw;t.height=1120;const tx=t.getContext("2d");const sc=Math.max(iw/im.width,1120/im.height);tx.drawImage(im,(iw-im.width*sc)/2,(1120-im.height*sc)*.2,im.width*sc,im.height*sc);tx.globalCompositeOperation="source-in";tx.fillStyle="#111";tx.fillRect(0,0,iw,1120);x.drawImage(t,ox,oy)}
  const L=W/2-440;x.fillStyle="#111";x.font="64px Anton,Oswald,Impact,sans-serif";x.fillText(P.dt,L,H/2-460);x.fillStyle="#5a554d";x.font="800 26px Inter,sans-serif";x.fillText(("NEUES BESTGEWICHT"+(P.ln?" · "+P.ln.toUpperCase():"")),L,H/2-410);
  x.fillStyle="#111";x.font="150px Anton,Oswald,Impact,sans-serif";x.fillText("NEUER",L,H/2-270);x.fillText("PR",L,H/2-120);
  x.font="190px Anton,Oswald,Impact,sans-serif";const ks=fmt(P.kg);x.fillText(ks,L,H/2+90);const kw=x.measureText(ks).width;x.fillStyle="#5a554d";x.font="64px Anton,Oswald,Impact,sans-serif";x.fillText(" kg",L+kw,H/2+90);
  x.save();x.translate(L,H/2+250);x.rotate(-6*Math.PI/180);x.fillStyle="#e0362c";x.shadowColor="rgba(224,54,44,.5)";x.shadowBlur=18;x.font="92px 'Sedgwick Ave Display','Permanent Marker',cursive";x.fillText(P.q,0,0);x.restore();
  
  const tt=((S.txt||{}).title||"").toUpperCase();x.fillStyle="#111";x.font="44px Anton,Oswald,Impact,sans-serif";x.fillText(tt,L,H/2+500);
  const blob=await new Promise(r=>c.toBlob(r,"image/png"));const data=new Uint8Array(await blob.arrayBuffer());
  try{await dlSave("PR "+(P.ln||"")+" "+P.kg+" kg "+P.dt.replace(/\./g,"-")+".png",data);toast("Gespeichert","Bild liegt in deinen Downloads")}catch(e){toast("Speichern geht hier nicht","Mach einfach einen Screenshot – das Plakat bleibt offen")}}
