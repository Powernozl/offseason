/* ---------- Video-Auswertung: Hantelgeschwindigkeit aus Video (Rahmen wie Qwik) + Sticking Point ---------- */
const VA_ROM=g=>/^(bp|bpP|dbench|tempoBp|larsen)$/.test(g)?.1:/^(dl|conv|sumoP)$/.test(g)?.14:.2;
let VA=null;Object.defineProperty(window,"__VA",{get:()=>VA});
const vaF2=x=>isFinite(x)?x.toFixed(2).replace(".",","):"–";
function vaOpen(o){o=o||{};if(VA&&VA.url)try{URL.revokeObjectURL(VA.url)}catch(_){}
  VA={g:o.g||"sq",kg:o.kg||"",rpe:o.rpe||"",n:o.n||"",dt:fISO(new Date()),D:num((S.set||{}).plateD)||45,tgt:o.tgt||null,step:"file",reps:[],off:new Set()};
  let m=$("vaM");if(!m){m=document.createElement("div");m.id="vaM";m.className="vaM";m.innerHTML=`<div class="vaIn"><div class="vaHd"><b>Video auswerten</b><button class="nb" id="vaX" aria-label="Schließen">✕</button></div><div id="vaBody"></div></div>`;document.body.appendChild(m)}
  m.hidden=false;document.documentElement.style.overflow="hidden";vaDraw()}
function vaClose(){const m=$("vaM");if(m)m.hidden=true;document.documentElement.style.overflow="";if(VA){VA.stop=true;if(VA.vid){try{VA.vid.pause();VA.vid.remove()}catch(_){}}if(VA.url)try{URL.revokeObjectURL(VA.url)}catch(_){}}VA=null}
function vaTgtTxt(){const t=VA.tgt;if(!t)return"";const it=plan(t.w).days[t.d].items.find(i=>i.k===t.k);return it?`Woche ${t.w} · Tag ${t.d+1} · ${esc(it.n)}`:""}
function vaHead(){const gs=Object.keys(VNAME);
  return`<div class="vaF"><label>Übung<select id="vaG">${gs.map(g=>`<option value="${g}"${g===VA.g?" selected":""}>${esc(VNAME[g])}</option>`).join("")}</select></label>
   <label>kg<input id="vaKg" inputmode="decimal" value="${esc(VA.kg)}"></label><label>Wdh gemacht<input id="vaN" inputmode="numeric" value="${esc(VA.n)}" placeholder="optional"></label><label>RPE<input id="vaRpe" inputmode="decimal" value="${esc(VA.rpe)}"></label>
   <label>Scheibe Ø cm<select id="vaD">${[45,40,35,30,25,20].map(d=>`<option value="${d}"${d===VA.D?" selected":""}>${d}${d===45?" (Wettkampf)":""}</option>`).join("")}</select></label></div>`}
function vaDraw(){const B=$("vaBody");if(!B||!VA)return;let h="";
  if(VA.tgt)h+=`<p class="meta">Für <b>${vaTgtTxt()}</b></p>`;
  if(VA.step==="file"){
    h+=vaHead()+`<div class="vaTip"><b>So filmen</b><ul><li>Handy fest hinstellen, möglichst seitlich. Schräg und mit 0,5× geht auch – gemessen wird über die <b>Höhe</b> der Scheibe, die bleibt bei schräger Sicht gleich.</li><li>Die äußere Scheibe muss die ganze Zeit <b>komplett</b> im Bild sein, möglichst nicht ganz am Bildrand (0,5× verzerrt dort).</li><li>60 Bilder/s machen die Werte genauer, 30 reichen.</li></ul></div>
    <label class="btn vaPick">Video wählen<input type="file" id="vaFile" accept="video/*" style="display:none"></label><p class="meta" id="vaMsg"></p>`}
  else if(VA.step==="mark"){
    h+=`<p class="vaStep">Schieb die <b>4 Linien</b> an die Außenkanten der <b>äußeren Scheibe</b> – oben, unten, links, rechts. Antippen in der Mitte verschiebt den ganzen Rahmen.</p>
    <div class="vaCv" id="vaCw"><canvas id="vaC"></canvas></div>
    <label class="vaSl">Startbild <input type="range" id="vaT0" min="0" max="${Math.max(0,VA.dur-.2).toFixed(2)}" step="0.04" value="${VA.t0.toFixed(2)}"><span>${VA.t0.toFixed(1).replace(".",",")} s</span></label>
    <p class="meta">Schieb auf ein Bild kurz vor der ersten Wiederholung, auf dem die Scheibe scharf zu sehen ist.</p>
    <div class="seg"><button class="btn sec" data-vaa="zoom">${VA.zoom?"Zoom aus":"🔍 Zoom auf Scheibe"}</button><button class="btn" data-vaa="run">Auswerten</button></div>`}
  else if(VA.step==="run"){h+=`<p class="vaStep"><span class="dpbusy"></span> <span id="vaProg">Verfolge die Hantel …</span></p><div class="vaCv"><canvas id="vaC"></canvas></div><div class="seg"><button class="btn sec" data-vaa="cancel">Abbrechen</button></div>`}
  else if(VA.step==="res"){h+=vaResHTML()}
  B.innerHTML=h;
  if(VA.step==="mark"||VA.step==="run")vaShow();
  if(VA.step==="res")vaResFig()}
async function vaLoad(file){const msg=t=>{const m=$("vaMsg");if(m)m.textContent=t};
  vaGrab();msg("Lade Video …");VA.url=URL.createObjectURL(file);
  const v=document.createElement("video");v.muted=true;v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("muted","");v.preload="auto";v.src=VA.url;
  v.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none";document.body.appendChild(v);VA.vid=v;
  try{await new Promise((res,rej)=>{v.onloadedmetadata=res;v.onerror=()=>rej(new Error("Format"));setTimeout(()=>rej(new Error("Zeit")),15000)});
    if(!v.videoWidth)await new Promise(r=>{v.onloadeddata=r;setTimeout(r,3000)});
    VA.vw=v.videoWidth;VA.vh=v.videoHeight;VA.dur=isFinite(v.duration)?v.duration:0;if(!VA.vw||!VA.dur)throw new Error("leer");
    VA.t0=Math.min(.1,VA.dur/2);await vaSeek(VA.t0);
    VA.zoom=0;const L=Math.min(VA.vw,VA.vh)*.12;VA.box={x0:VA.vw/2-L,x1:VA.vw/2+L,y0:VA.vh/2-L,y1:VA.vh/2+L};VA.step="mark";vaDraw()}
  catch(e){msg("Das Video lässt sich hier nicht öffnen ("+e.message+"). Probier ein anderes Video oder filme mit der normalen Kamera-App.")}}
function vaSeek(t){const v=VA.vid;return new Promise(r=>{let done=false;const f=()=>{if(done)return;done=true;v.removeEventListener("seeked",f);r()};v.addEventListener("seeked",f);v.currentTime=Math.max(0,Math.min(t,VA.dur-.02));setTimeout(f,2500)})}
/* Bild + Rahmen zeichnen; beim Ziehen eine Lupe */
function vaShow(){const C=$("vaC");if(!C||!VA||!VA.vid)return;const box=C.parentElement,maxH=Math.min(window.innerHeight*.62,760);let W=Math.min(box.clientWidth||340,720),k=W/VA.vw;if(VA.vh*k>maxH){k=maxH/VA.vh;W=VA.vw*k}const H=VA.vh*k,dpr=window.devicePixelRatio||1;
  if(C.width!==Math.round(W*dpr)||C.height!==Math.round(H*dpr)){C.style.width=W+"px";C.style.height=H+"px";C.width=Math.round(W*dpr);C.height=Math.round(H*dpr)}
  const x=C.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);const z=VA.step==="mark"&&VA.zoom?VA.zoom:1;let ox=0,oy=0;if(z>1){const vw=VA.vw/z,vh=VA.vh/z;ox=Math.max(0,Math.min(VA.vw-vw,VA.zc.x-vw/2));oy=Math.max(0,Math.min(VA.vh-vh,VA.zc.y-vh/2))}k*=z;VA.k=k;VA.ox=ox;VA.oy=oy;
  x.drawImage(VA.vid,ox,oy,W/k,H/k,0,0,W,H);
  if(VA.step==="mark"&&VA.box){const b=VA.box,X0=(b.x0-ox)*k,X1=(b.x1-ox)*k,Y0=(b.y0-oy)*k,Y1=(b.y1-oy)*k;
    x.fillStyle="rgba(0,0,0,.35)";x.fillRect(0,0,W,Y0);x.fillRect(0,Y1,W,H-Y1);x.fillRect(0,Y0,X0,Y1-Y0);x.fillRect(X1,Y0,W-X1,Y1-Y0);
    x.strokeStyle="#f2c14e";x.lineWidth=1.5;x.setLineDash([6,4]);x.beginPath();x.moveTo(0,Y0);x.lineTo(W,Y0);x.moveTo(0,Y1);x.lineTo(W,Y1);x.moveTo(X0,0);x.lineTo(X0,H);x.moveTo(X1,0);x.lineTo(X1,H);x.stroke();x.setLineDash([]);
    x.lineWidth=2.5;x.strokeRect(X0,Y0,X1-X0,Y1-Y0);x.beginPath();x.ellipse((X0+X1)/2,(Y0+Y1)/2,(X1-X0)/2,(Y1-Y0)/2,0,0,7);x.strokeStyle="rgba(242,193,78,.6)";x.lineWidth=1;x.stroke();
    x.fillStyle="#f2c14e";for(const[hx,hy]of[[(X0+X1)/2,Y0],[(X0+X1)/2,Y1],[X0,(Y0+Y1)/2],[X1,(Y0+Y1)/2]]){x.beginPath();x.arc(hx,hy,7,0,7);x.fill()}
    if(VA.drag&&VA.drag.p){const p=VA.drag.p,Z=3,S=Math.min(130,W*.38),sx=ox+p.x/k-S/(2*Z*k),sy=oy+p.y/k-S/(2*Z*k),qx=p.x>W/2?8:W-S-8;
      x.save();x.beginPath();x.rect(qx,8,S,S);x.clip();x.drawImage(VA.vid,sx,sy,S/(Z*k),S/(Z*k),qx,8,S,S);
      x.strokeStyle="#f2c14e";x.lineWidth=1.5;const mx=v=>qx+(v-sx)*Z*k,my=v=>8+(v-sy)*Z*k;x.beginPath();x.moveTo(qx,my(b.y0));x.lineTo(qx+S,my(b.y0));x.moveTo(qx,my(b.y1));x.lineTo(qx+S,my(b.y1));x.moveTo(mx(b.x0),8);x.lineTo(mx(b.x0),8+S);x.moveTo(mx(b.x1),8);x.lineTo(mx(b.x1),8+S);x.stroke();x.restore();
      x.strokeStyle="#fff";x.lineWidth=2;x.strokeRect(qx,8,S,S)}}
  if(VA.step==="run"&&VA.trk&&VA.trk.length>1){x.strokeStyle="#4fb3a9";x.lineWidth=2;x.beginPath();VA.trk.forEach((p,i)=>i?x.lineTo(p.x*k,p.y*k):x.moveTo(p.x*k,p.y*k));x.stroke();const p=VA.trk[VA.trk.length-1];x.strokeStyle="#f2c14e";x.beginPath();x.ellipse(p.x*k,p.y*k,VA.rx*k,VA.ry*k,0,0,7);x.stroke()}}
/* Rahmen ziehen (Finger oder Maus) */
function vaPt(e){const C=$("vaC"),r=C.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
document.addEventListener("pointerdown",e=>{if(!VA||VA.step!=="mark"||e.target.id!=="vaC")return;e.preventDefault();const p=vaPt(e),k=VA.k,b=VA.box,X0=(b.x0-VA.ox)*k,X1=(b.x1-VA.ox)*k,Y0=(b.y0-VA.oy)*k,Y1=(b.y1-VA.oy)*k,T=22;
  const d=[["y0",Math.abs(p.y-Y0)],["y1",Math.abs(p.y-Y1)],["x0",Math.abs(p.x-X0)],["x1",Math.abs(p.x-X1)]].sort((a,b)=>a[1]-b[1])[0];
  let mode;if(d[1]<T)mode=d[0];else if(p.x>X0&&p.x<X1&&p.y>Y0&&p.y<Y1)mode="move";else{const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,dx=VA.ox+p.x/k-cx,dy=VA.oy+p.y/k-cy;b.x0+=dx;b.x1+=dx;b.y0+=dy;b.y1+=dy;mode="move"}
  VA.drag={mode,last:p,p};try{e.target.setPointerCapture(e.pointerId)}catch(_){}vaShow()},{passive:false});
document.addEventListener("pointermove",e=>{if(!VA||!VA.drag)return;e.preventDefault();const p=vaPt(e),k=VA.k,b=VA.box,dx=(p.x-VA.drag.last.x)/k,dy=(p.y-VA.drag.last.y)/k,m=VA.drag.mode,min=8/k;
  if(m==="move"){b.x0+=dx;b.x1+=dx;b.y0+=dy;b.y1+=dy}else if(m==="x0")b.x0=Math.min(b.x0+dx,b.x1-min);else if(m==="x1")b.x1=Math.max(b.x1+dx,b.x0+min);else if(m==="y0")b.y0=Math.min(b.y0+dy,b.y1-min);else if(m==="y1")b.y1=Math.max(b.y1+dy,b.y0+min);
  VA.drag.last=p;VA.drag.p=m==="move"?null:p;vaShow()},{passive:false});
document.addEventListener("pointerup",()=>{if(!VA||!VA.drag)return;VA.drag=null;if(!VA.zoom)VA.zc=null;vaShow()});
document.addEventListener("pointercancel",()=>{if(VA&&VA.drag){VA.drag=null;vaShow()}});
/* Graustufen in kleiner Auflösung */
function vaGray(s){const v=VA.vid,w=Math.max(8,Math.round(VA.vw*s)),h=Math.max(8,Math.round(VA.vh*s));let c=VA.cv;if(!c||c.width!==w||c.height!==h){c=VA.cv=document.createElement("canvas");c.width=w;c.height=h;VA.cx=c.getContext("2d",{willReadFrequently:true})}
  VA.cx.drawImage(v,0,0,w,h);const d=VA.cx.getImageData(0,0,w,h).data,g=new Float32Array(w*h);for(let i=0,j=0;j<g.length;i+=4,j++)g[j]=.299*d[i]+.587*d[i+1]+.114*d[i+2];return{g,w,h}}
function vaPix(img,x,y){x=Math.round(x);y=Math.round(y);if(x<0)x=0;if(y<0)y=0;if(x>=img.w)x=img.w-1;if(y>=img.h)y=img.h-1;return img.g[y*img.w+x]}
/* Vorlage: Ellipse der Scheibe (bei schräger Sicht oval) */
function vaTmpl(img,cx,cy,rx,ry){const offs=[],val=[];const RX=Math.ceil(rx),RY=Math.ceil(ry),st=ry>14?2:1;for(let dy=-RY;dy<=RY;dy+=st)for(let dx=-RX;dx<=RX;dx+=st){if((dx/rx)**2+(dy/ry)**2>.92)continue;offs.push([dx,dy]);val.push(vaPix(img,cx+dx,cy+dy))}
  const n=val.length,m=val.reduce((a,b)=>a+b,0)/n;let ss=0;const z=new Float32Array(n);for(let i=0;i<n;i++){z[i]=val[i]-m;ss+=z[i]*z[i]}return{offs,z,sd:Math.sqrt(ss)||1,mx:RX+2,my:RY+2}}
function vaNCC(img,T,cx,cy){const o=T.offs,n=o.length;let s=0,s2=0,sp=0;const xi=Math.round(cx),yi=Math.round(cy);
  if(xi-T.mx<0||yi-T.my<0||xi+T.mx>=img.w||yi+T.my>=img.h){for(let i=0;i<n;i++){const p=vaPix(img,xi+o[i][0],yi+o[i][1]);s+=p;s2+=p*p;sp+=p*T.z[i]}}
  else{const g=img.g,w=img.w;for(let i=0;i<n;i++){const p=g[(yi+o[i][1])*w+xi+o[i][0]];s+=p;s2+=p*p;sp+=p*T.z[i]}}
  const v=s2-s*s/n;return v>1e-6?sp/(Math.sqrt(v)*T.sd):0}
function vaFind(img,T,px,py,R,st){let best=-2,bx=Math.round(px),by=Math.round(py);const x0=bx,y0=by;for(let dy=-R;dy<=R;dy+=st)for(let dx=-R;dx<=R;dx+=st){const c=vaNCC(img,T,x0+dx,y0+dy);if(c>best){best=c;bx=x0+dx;by=y0+dy}}
  if(st>1){const cx=bx,cy=by;for(let dy=-st+1;dy<st;dy++)for(let dx=-st+1;dx<st;dx++){if(!dx&&!dy)continue;const c=vaNCC(img,T,cx+dx,cy+dy);if(c>best){best=c;bx=cx+dx;by=cy+dy}}}
  const f=(dx,dy)=>vaNCC(img,T,bx+dx,by+dy),cl=f(-1,0),cr=f(1,0),cu=f(0,-1),cd=f(0,1);const sx=(cl-cr)/(2*(cl-2*best+cr)),sy=(cu-cd)/(2*(cu-2*best+cd));
  return{x:bx+(isFinite(sx)&&Math.abs(sx)<1?sx:0),y:by+(isFinite(sy)&&Math.abs(sy)<1?sy:0),c:best}}
/* Verfolgen: Video läuft in Echtzeit (bei Bedarf langsamer), jedes gelieferte Bild mit echtem Zeitstempel */
async function vaRun(){const b=VA.box;VA.rx=(b.x1-b.x0)/2;VA.ry=(b.y1-b.y0)/2;VA.mpp=(VA.D/100)/(b.y1-b.y0);
  if(VA.ry<10){toast("Rahmen zu klein","Die Scheibe muss größer im Bild sein");return}
  VA.step="run";VA.trk=[];VA.stop=false;vaDraw();const v=VA.vid,s=Math.min(1,18/VA.ry),rx=VA.rx*s,ry=VA.ry*s;
  await vaSeek(VA.t0);let img=vaGray(s);const cx0=(b.x0+b.x1)/2,cy0=(b.y0+b.y1)/2;const T0=vaTmpl(img,cx0*s,cy0*s,rx,ry);let Tp=T0;
  let px=cx0*s,py=cy0*s,vx=0,vy=0,lt=VA.t0,lost=0,nf=0;VA.trk.push({t:VA.t0,x:cx0,y:cy0,c:1});VA.lost=0;const t0w=performance.now();
  const step=(t)=>{if(t<=lt+1e-4)return;img=vaGray(s);nf++;const dt=t-lt,ex=px+vx*dt,ey=py+vy*dt,R=Math.round(Math.min(ry*1.3,4+Math.hypot(vx,vy)*dt*.7+ry*.3));
    let f=vaFind(img,Tp,ex,ey,R,2);if(f.c<.7){const f2=vaFind(img,T0,ex,ey,R,2);if(f2.c>f.c)f=f2}
    if(f.c<.5){const f3=vaFind(img,Tp,px,py,Math.round(ry*2.5),3);if(f3.c>f.c)f=f3}
    if(f.c>=.5){vx=.6*(f.x-px)/dt+.4*vx;vy=.6*(f.y-py)/dt+.4*vy;px=f.x;py=f.y;VA.trk.push({t,x:px/s,y:py/s,c:f.c});if(f.c>.8){const Tn=vaTmpl(img,px,py,rx,ry);for(let i=0;i<Tp.z.length;i++)Tn.z[i]=.5*Tn.z[i]/Tn.sd*T0.sd+.5*Tp.z[i]/Tp.sd*T0.sd;let ss=0;for(const z of Tn.z)ss+=z*z;Tn.sd=Math.sqrt(ss)||1;Tp=Tn}lost=0}else{lost++;VA.lost++}
    lt=t;if(nf%4===0){const P=$("vaProg");if(P)P.textContent=`Verfolge die Hantel … ${Math.min(99,Math.round((t-VA.t0)/(VA.dur-VA.t0)*100))} %${lost>3?" · Scheibe gerade nicht gefunden":""}`;vaShow()}};
  try{if("requestVideoFrameCallback" in HTMLVideoElement.prototype){
      await new Promise((res)=>{let fin=false,rate=1;const end=()=>{if(fin)return;fin=true;v.pause();res()};v.onended=end;
        const cb=(now,meta)=>{if(VA.stop)return end();step(meta.mediaTime);const el=meta.mediaTime-VA.t0;if(el>.6&&rate>.3&&nf/el<24){rate=rate/2;v.playbackRate=rate}if(meta.mediaTime>=VA.dur-.03)return end();v.requestVideoFrameCallback(cb)};
        v.requestVideoFrameCallback(cb);v.playbackRate=rate;const p=v.play();if(p&&p.catch)p.catch(()=>end());
        const wd=setInterval(()=>{if(fin)return clearInterval(wd);if(v.ended||VA.stop)end()},400)})}
    else{const fps=30;for(let t=VA.t0+1/fps;t<VA.dur&&!VA.stop;t+=1/fps){await vaSeek(t);step(v.currentTime)}}}
  catch(e){console.warn(e)}
  if(!VA||VA.stop)return;VA.secs=(performance.now()-t0w)/1000;
  if(VA.trk.length<8){VA.step="mark";vaDraw();toast("Scheibe nicht verfolgbar","Rahmen genauer an die Scheibe legen oder Startbild ändern");return}
  vaSignal();vaDetect(num(VA.n));VA.step="res";vaDraw()}
/* Signal: 100 Hz, geglättet, Höhe in m (nach oben positiv) */
function vaSignal(){const P=VA.trk,mpp=VA.mpp,dt=.01,t0=P[0].t,t1=P[P.length-1].t,n=Math.floor((t1-t0)/dt)+1;
  const h=new Float64Array(n),x=new Float64Array(n);let j=0;for(let i=0;i<n;i++){const t=t0+i*dt;while(j<P.length-2&&P[j+1].t<t)j++;const a=P[j],b=P[j+1]||a,u=b.t>a.t?Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t))):0;h[i]=-(a.y+(b.y-a.y)*u-P[0].y)*mpp;x[i]=(a.x+(b.x-a.x)*u-P[0].x)*mpp}
  const sm=(A,sg)=>{const k=Math.ceil(sg*3),w=[];for(let i=-k;i<=k;i++)w.push(Math.exp(-i*i/(2*sg*sg)));const o=new Float64Array(A.length);for(let i=0;i<A.length;i++){let s=0,ws=0;for(let q=-k;q<=k;q++){const ii=i+q;if(ii<0||ii>=A.length)continue;s+=A[ii]*w[q+k];ws+=w[q+k]}o[i]=s/ws}return o};
  const fps=P.length/(t1-t0||1),sg=fps>45?3:4;const hs=sm(h,sg),xs=sm(x,sg),vel=new Float64Array(n);for(let i=1;i<n-1;i++)vel[i]=(hs[i+1]-hs[i-1])/(2*dt);
  /* Start/Ende der Konzentrik: 30 ms geglättet, Schwelle 0,05 m/s (an Testvideos mit bekannter Geschwindigkeit abgestimmt) */
  const h2=sm(h,3),v2=new Float64Array(n);for(let i=1;i<n-1;i++)v2[i]=(h2[i+1]-h2[i-1])/(2*dt);
  const v3=sm(v2,5);
  VA.sig={t0,dt,h:hs,x:xs,v:vel,h2,v2,v3,fps}}
/* Wiederholungen + Sticking Point */
function vaFindReps(minRom){const{h,v,dt,h2,v2,v3}=VA.sig,n=h.length,piv=[];const del=Math.min(.04,minRom*.5);let mode=0,ext=0,imax=0,imin=0;
  for(let i=1;i<n;i++){if(mode===0){if(h[i]>h[imax])imax=i;if(h[i]<h[imin])imin=i;if(h[imax]-h[i]>del){piv.push({i:imax,t:"H"});mode=-1;ext=i}else if(h[i]-h[imin]>del){piv.push({i:imin,t:"L"});mode=1;ext=i}continue}
    if(mode===1){if(h[i]>=h[ext])ext=i;else if(h[ext]-h[i]>del){piv.push({i:ext,t:"H"});mode=-1;ext=i}}
    else{if(h[i]<=h[ext])ext=i;else if(h[i]-h[ext]>del){piv.push({i:ext,t:"L"});mode=1;ext=i}}}
  if(mode!==0)piv.push({i:ext,t:mode===1?"H":"L"});
  const reps=[];for(let k=0;k<piv.length-1;k++){const a=piv[k],b=piv[k+1];if(a.t!=="L"||b.t!=="H")continue;const rise=h[b.i]-h[a.i];if(rise<minRom)continue;
    let pk=a.i;for(let i=a.i;i<=b.i;i++)if(v[i]>v[pk])pk=i;let s=pk;while(s>a.i&&v2[s]>.05)s--;
    let e=pk;const top=h[a.i]+.9*rise;while(e<b.i&&!(h2[e]>=top&&v2[e]<=.05))e++;
    const rom=h2[e]-h2[s],dur=(e-s)*dt;if(dur<=0)continue;
    /* Sticking Point: nach dem ersten Geschwindigkeitsgipfel das Minimum, nach dem die Hantel wieder deutlich schneller wird */
    let st=null;{let p1=-1;for(let i=s+2;i<e-2;i++){if(v3[i]>v3[i-1]&&v3[i]>=v3[i+1]&&v3[i]>.1){p1=i;break}}
      if(p1>0){let mi=p1;for(let i=p1;i<e;i++){if(v3[i]<v3[mi])mi=i;if(v3[i]-v3[mi]>.05&&mi>p1){const hh=h2[mi]-h2[s];if(hh>.02&&hh<rom-.02)st={i:mi,v:v3[mi],cm:Math.round(hh*100),pct:Math.round(hh/rom*100),drop:v3[p1]-v3[mi]};break}}}}
    reps.push({s,e,lo:a.i,pk,mv:rom/dur,pv:v[pk],rom,t:VA.sig.t0+a.i*dt,st})}
  return reps}
function vaDetect(N){const base=VA_ROM(VA.g);let reps=vaFindReps(base);VA.note="";
  if(N>0&&reps.length!==N){let got=reps;for(const f of[.75,.55,.4,.3]){const r=vaFindReps(base*f);got=r;if(r.length>=N)break}
    if(got.length>N){const keep=new Set([...got].sort((a,b)=>b.rom-a.rom).slice(0,N));got=got.filter(r=>keep.has(r))}
    VA.note=got.length===N?(reps.length<N?`Auf ${N} Wdh geprüft – ${N-reps.length} zusätzlich gefunden (genauer hinschauen).`:`Auf ${N} Wdh geprüft – ${reps.length-N} Bewegung(en) aussortiert.`):`Nur ${got.length} von ${N} Wdh im Video gefunden. War die Scheibe die ganze Zeit sichtbar?`;reps=got}
  if(VA.lost>VA.trk.length*.15)VA.note=(VA.note?VA.note+" ":"")+"Die Scheibe war in vielen Bildern nicht sicher zu finden – Werte mit Vorsicht nehmen.";
  VA.reps=reps;VA.off=new Set()}
function vaOn(){return VA.reps.filter((_,i)=>!VA.off.has(i))}
function vaResHTML(){const on=vaOn(),R=VA.reps;const first=on[0],last=on[on.length-1];
  const loss=on.length>1?(1-last.mv/first.mv)*100:NaN;
  let h=`<div class="vaSum"><div><small>Wdh</small><b>${on.length}</b></div><div><small>letzte Wdh</small><b>${last?vaF2(last.mv):"–"}</b><small>m/s</small></div><div><small>schnellste</small><b>${on.length?vaF2(Math.max(...on.map(r=>r.mv))):"–"}</b><small>m/s</small></div><div><small>Geschw.-Verlust</small><b>${isFinite(loss)?Math.round(loss)+" %":"–"}</b></div></div>`;
  if(VA.note)h+=`<p class="vaNote">${esc(VA.note)}</p>`;
  h+=`<div class="vaFig" id="vaFig"><svg></svg></div><p class="meta">Linie = Hantelhöhe in cm. Farbige Abschnitte = gezählte Wiederholungen, Punkt = Sticking Point.${VA.secs?` · ausgewertet in ${Math.round(VA.secs)} s`:""}</p>`;
  h+=`<table class="vt vaT"><thead><tr><td>Wdh</td><td>m/s</td><td>Spitze</td><td>Weg</td><td>Sticking Point</td><td></td></tr></thead><tbody>${R.map((r,i)=>{const off=VA.off.has(i),k=R.slice(0,i).filter((_,j)=>!VA.off.has(j)).length+1;
    return`<tr class="${off?"vaOff":""}"><td>${off?"–":k}</td><td><b>${vaF2(r.mv)}</b></td><td>${vaF2(r.pv)}</td><td>${Math.round(r.rom*100)} cm</td><td>${r.st?`${r.st.cm} cm <small class="meta">(${r.st.pct} %)</small>`:`<small class="meta">keiner</small>`}</td><td><button class="nb" data-vaoff="${i}" aria-label="${off?"Wieder zählen":"Nicht zählen"}">${off?"↺":"×"}</button></td></tr>`}).join("")}</tbody></table>`;
  const sts=on.filter(r=>r.st);if(sts.length)h+=`<p class="meta">Sticking Point = Stelle, an der die Hantel nach dem Start wieder langsamer wird, bevor sie erneut beschleunigt (Höhe über dem tiefsten Punkt). Liegt er bei mehreren Wdh an der gleichen Stelle, ist das dein schwacher Bereich.</p>`;
  h+=`<div class="vaRe"><label>Ich habe <input id="vaN2" inputmode="numeric" value="${esc(VA.n||on.length)}"> Wdh gemacht</label><button class="btn sec" data-vaa="recheck">Neu prüfen</button></div>`;
  const tg=VA.tgt;let tsel="";if(tg){const it=plan(tg.w).days[tg.d].items.find(i=>i.k===tg.k);if(it)tsel=`<label>Eintragen in<select id="vaSet"><option value="">nur VBT-Liste</option>${[...Array(it.sets).keys()].map(s=>`<option value="${s}"${s===(tg.s||0)?" selected":""}>Satz ${s+1}</option>`).join("")}</select></label>`}
  h+=`<div class="card vaSave"><h3>Speichern</h3>${vaHead()}<div class="vaF"><label>Datum<input type="date" id="vaDt" value="${esc(VA.dt)}"></label>${tsel}</div>
    <p class="meta">Gespeichert wird jede Wdh. Für RPE-Modell und Plan zählt wie bisher die <b>letzte</b> Wdh.</p>
    <div class="seg"><button class="btn" data-vaa="save"${on.length?"":" disabled"}>Speichern</button><button class="btn sec" data-vaa="again">Anderes Video</button></div></div>`;
  return h}
function vaResFig(){const f=$("vaFig");if(!f||!VA.sig)return;const sv=f.querySelector("svg"),W=sv.clientWidth||340,H=170,p={l:34,r:8,t:8,b:22};sv.setAttribute("viewBox",`0 0 ${W} ${H}`);sv.style.height=H+"px";
  const{h,dt,h2}=VA.sig,n=h.length;let lo=Infinity,hi=-Infinity;for(const y of h){if(y<lo)lo=y;if(y>hi)hi=y}const span=Math.max(.1,hi-lo);
  const X=i=>p.l+i/(n-1)*(W-p.l-p.r),Y=y=>p.t+(hi-y)/span*(H-p.t-p.b);let o="";
  for(let c=Math.ceil(lo*10)/10;c<=hi;c+=.1)o+=`<line x1="${p.l}" x2="${W-p.r}" y1="${Y(c)}" y2="${Y(c)}" stroke="var(--line)"/><text x="${p.l-4}" y="${Y(c)+4}" font-size="10" text-anchor="end" fill="var(--mut)">${Math.round((c-lo)*100)}</text>`;
  VA.reps.forEach((r,i)=>{if(VA.off.has(i))return;o+=`<rect x="${X(r.s)}" y="${p.t}" width="${Math.max(2,X(r.e)-X(r.s))}" height="${H-p.t-p.b}" fill="var(--bp)" opacity=".18"/><text x="${(X(r.s)+X(r.e))/2}" y="${H-6}" font-size="10" text-anchor="middle" fill="var(--ink)">${vaF2(r.mv)}</text>`;if(r.st)o+=`<circle cx="${X(r.st.i)}" cy="${Y(h2[r.st.i])}" r="4" fill="var(--gold)" stroke="#000" stroke-width="1"/>`});
  const st=Math.max(1,Math.floor(n/400));let d="";for(let i=0;i<n;i+=st)d+=(i?"L":"M")+X(i).toFixed(1)+" "+Y(h[i]).toFixed(1);o+=`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
  o+=`<text x="${p.l}" y="${H-6}" font-size="10" fill="var(--mut)">cm · ${(n*dt).toFixed(1).replace(".",",")} s</text>`;sv.innerHTML=o}
function vaGrab(){const q=id=>$(id);if(!VA)return;if(q("vaG"))VA.g=q("vaG").value;if(q("vaKg"))VA.kg=q("vaKg").value.trim();if(q("vaN"))VA.n=q("vaN").value.trim();if(q("vaRpe"))VA.rpe=q("vaRpe").value.trim();if(q("vaD"))VA.D=num(q("vaD").value)||45;if(q("vaDt"))VA.dt=q("vaDt").value||VA.dt}
function vaSave(){vaGrab();const on=vaOn();if(!on.length)return;const last=on[on.length-1],sel=$("vaSet"),si=sel&&sel.value!==""?+sel.value:null;
  if(num(VA.D)!==num((S.set||{}).plateD)){S.set.plateD=VA.D;queue("state")}
  const rec={id:"v"+Date.now().toString(36),g:VA.g,kg:String(VA.kg),rp:String(on.length),mv:last.mv.toFixed(2),rpe:String(VA.rpe),dt:VA.dt,src:"vid",
    reps:on.map(r=>{const o={mv:+r.mv.toFixed(3),pv:+r.pv.toFixed(2),rom:Math.round(r.rom*100)};if(r.st){o.st=r.st.cm;o.stp=r.st.pct}return o})};
  if(si!=null&&VA.tgt){const t=VA.tgt,E=ex(t.w,t.d,t.k);E.s[si]=E.s[si]||{};const q=E.s[si];q.mv=last.mv.toFixed(2);if(!q.w&&VA.kg)q.w=String(VA.kg);if(!q.rpe&&VA.rpe)q.rpe=String(VA.rpe);if(!q.dt)q.dt=VA.dt;queue("w"+t.w);rec.inPlan=t.w+"|"+t.d+"|"+t.k+"|"+si}
  VBT.list=VBT.list||[];VBT.list.push(rec);queue("vbt");VMC={};
  toast("Gespeichert",`${on.length} Wdh · letzte ${vaF2(last.mv)} m/s${rec.inPlan?" · im Plan eingetragen":""}`);vaClose();render()}
document.addEventListener("change",e=>{if(!VA)return;const t=e.target;
  if(t.id==="vaFile"&&t.files[0]){vaLoad(t.files[0]);return}
  if(t.id==="vaG"){VA.g=t.value;return}
  if(t.id==="vaD"){VA.D=num(t.value)||45;return}});
document.addEventListener("input",e=>{if(!VA||e.target.id!=="vaT0")return;VA.t0=num(e.target.value);const sp=e.target.nextElementSibling;if(sp)sp.textContent=VA.t0.toFixed(1).replace(".",",")+" s";
  clearTimeout(VA._sk);VA._sk=setTimeout(async()=>{await vaSeek(VA.t0);vaShow()},100)});
window.addEventListener("resize",()=>{if(VA&&(VA.step==="mark"||VA.step==="run"))vaShow()});
document.addEventListener("click",e=>{const t=e.target;
  const vb=t.closest("[data-va]");if(vb){const[w,d,k,g]=vb.dataset.va.split("|");const E=peek(+w,+d,k)||{s:[]};const it=plan(+w).days[+d].items.find(i=>i.k===k);let si=0;if(it){for(let s=0;s<it.sets;s++){const q=(E.s||[])[s];if(!q||!q.mv){si=s;break}}}const q=(E.s||[])[si]||{};
    vaOpen({g,kg:q.w||"",rpe:q.rpe||"",n:it?String(it.reps):"",tgt:{w:+w,d:+d,k,s:si}});return}
  if(t.closest("[data-vaopen]")){vaOpen({});return}
  if(!VA)return;
  if(t.id==="vaX"||t.id==="vaM"){vaClose();return}
  const a=t.closest("[data-vaa]");if(a){const x=a.dataset.vaa;vaGrab();
    if(x==="zoom"){const b=VA.box;if(VA.zoom)VA.zoom=0;else{VA.zoom=Math.max(1.5,Math.min(6,Math.min(VA.vw,VA.vh)/((b.y1-b.y0)*2.6)));VA.zc={x:(b.x0+b.x1)/2,y:(b.y0+b.y1)/2}}vaDraw();return}
    if(x==="run"){VA.zoom=0;vaRun()}
    else if(x==="cancel"){VA.stop=true;try{VA.vid.pause()}catch(_){}VA.step="mark";setTimeout(()=>{if(VA){VA.stop=false;vaDraw()}},300)}
    else if(x==="recheck"){const n=num(($("vaN2")||{}).value);if(n>0){VA.n=String(n);vaDetect(n);vaDraw()}}
    else if(x==="save")vaSave();
    else if(x==="again"){const v=VA.vid;if(v)v.remove();VA.step="file";VA.reps=[];VA.sig=null;vaDraw()}
    return}
  const o=t.closest("[data-vaoff]");if(o){const i=+o.dataset.vaoff;VA.off.has(i)?VA.off.delete(i):VA.off.add(i);vaDraw();return}});

