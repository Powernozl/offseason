/* ---------- Automatische Erkennung (MediaPipe Pose Landmarker, Dateien liegen im Artifact unter mp/) ---------- */
const MPX={lm:null,p:null};
function mpLoad(msg){if(MPX.lm)return Promise.resolve(MPX.lm);if(MPX.p)return MPX.p;
  MPX.p=(async()=>{const base=new URL("mp/",location.href).href;msg("Lade Erkennung (einmalig, ca. 25 MB) …");
    const V=await import(base+"vision_bundle.mjs");
    const r=await fetch(base+"pose_full.b64.txt");if(!r.ok)throw new Error("Modell "+r.status);
    const tot=+r.headers.get("content-length")||12530932,rd=r.body.getReader(),ch=[];let got=0;
    for(;;){const{done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;msg(`Lade Erkennungsmodell … ${Math.min(99,Math.round(got/tot*100))} %`)}
    const raw=new Uint8Array(got);let o=0;for(const c of ch){raw.set(c,o);o+=c.length}
    /* Modell liegt als Base64-Text im Artifact; hier zurück in Bytes */
    const T=new Uint8Array(256).fill(255);"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("").forEach((c,i)=>T[c.charCodeAt(0)]=i);
    const buf=new Uint8Array(Math.floor(got*3/4));let bl=0,acc=0,bits=0;for(let i=0;i<got;i++){const v=T[raw[i]];if(v===255)continue;acc=(acc<<6)|v;bits+=6;if(bits>=8){bits-=8;buf[bl++]=(acc>>bits)&255}}
    const model=buf.subarray(0,bl);
    msg("Starte Erkennung …");const fs=await V.FilesetResolver.forVisionTasks(base.replace(/\/$/,""));
    const mk=d=>V.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetBuffer:model,delegate:d},runningMode:"IMAGE",numPoses:1,outputSegmentationMasks:true});
    let lm;try{lm=await mk("GPU")}catch(_){lm=await mk("CPU")}MPX.lm=lm;return lm})();
  MPX.p.catch(()=>{MPX.p=null});return MPX.p}
async function dpAuto(){if(!DP.img||DP.busy)return;DP.busy=true;const msg=t=>{DP.amsg=t;const s=$("dpS");if(s)s.innerHTML=`<span class="dpbusy"></span> ${t}`};
  dpDraw();
  try{const lm=await mpLoad(msg);msg("Suche Hüfte und Knie …");await new Promise(r=>setTimeout(r,30));
    const im=DP.img,m2=Math.min(1,1280/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*m2);cv.height=Math.round(im.height*m2);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
    const res=lm.detect(cv),R=dpPose(res,im.width,im.height);
    try{(res.segmentationMasks||[]).forEach(k=>k.close())}catch(_){}
    if(!R){DP.busy=false;dpDraw();toast("Keine Person erkannt","Tippe Hüftfalte und Knie selbst an");return}
    DP.H=R.H;DP.K=R.K;DP.pose=R.pose;DP.auto=R.info;DP.mode="edit";
    if(R.info.low)toast("Erkennung unsicher","Hüfte oder Knie schlecht sichtbar – Punkte prüfen")}
  catch(e){console.warn("Pose",e);toast("Automatische Erkennung ging nicht","Tippe Hüftfalte und Knie selbst an")}
  DP.busy=false;dpDraw()}
function dpPose(res,W,Hh){const L=res&&res.landmarks&&res.landmarks[0];if(!L)return null;
  const P=i=>({x:L[i].x*W,y:L[i].y*Hh,v:L[i].visibility??1,z:L[i].z??0});
  /* näheres Bein: besser sichtbar und kleineres z */
  const sc=(h,k)=>P(h).v+P(k).v-.5*(P(h).z+P(k).z),left=sc(23,25)>=sc(24,26);
  const hp=P(left?23:24),kp=P(left?25:26),ap=P(left?27:28),sp=P(left?11:12);
  const len=Math.hypot(hp.x-kp.x,hp.y-kp.y);if(!(len>10))return null;
  const u={x:(hp.x-kp.x)/len,y:(hp.y-kp.y)/len};let n={x:-u.y,y:u.x};if(n.y>0||(n.y===0&&n.x>0))n={x:-n.x,y:-n.y};
  const mk=res.segmentationMasks&&res.segmentationMasks[0];let d0,dh,hasM=false;
  if(mk){const mw=mk.width,mh=mk.height,md=mk.getAsFloat32Array(),sx=mw/W,sy=mh/Hh;
    const IN=(x,y)=>{const X=Math.round(x*sx),Y=Math.round(y*sy);return X>=0&&Y>=0&&X<mw&&Y<mh&&md[Y*mw+X]>.5};
    const step=Math.max(1,1/sx),max=.7*len;
    const edge=(q)=>{if(!IN(q.x,q.y))return null;let last=0,out=0;for(let s=step;s<=max;s+=step){if(IN(q.x+n.x*s,q.y+n.y*s)){last=s;out=0}else if(++out>=3)return last}return null};
    const ts=[],ds=[];for(let t=0;t<=.6001;t+=.05){const d=edge({x:kp.x+u.x*t*len,y:kp.y+u.y*t*len});if(d!=null){ts.push(t);ds.push(d)}}
    const near=ds.filter((_,i)=>ts[i]<=.11).sort((a,b)=>a-b);
    if(near.length){d0=near[Math.floor(near.length/2)];hasM=true;
      /* Oberkante zur Hüfte hin verlängern; Stellen, wo der Oberkörper aufliegt (Sprung nach oben), weglassen */
      const F=ts.map((t,i)=>[t,ds[i]]).filter(([t,d])=>t>=.1&&d>=d0*.5&&d<=d0*1.8);
      if(F.length>=3){const n0=F.length,mt=F.reduce((a,b)=>a+b[0],0)/n0,md2=F.reduce((a,b)=>a+b[1],0)/n0;let num=0,den=0;for(const[t,d]of F){num+=(t-mt)*(d-md2);den+=(t-mt)**2}const b=den?num/den:0;dh=md2+b*(1-mt)}
      else dh=d0*1.3;
      dh=Math.max(d0*.8,Math.min(d0*2.2,dh))}}
  if(d0==null){d0=.12*len;dh=.16*len}
  const K={x:kp.x+n.x*d0,y:kp.y+n.y*d0},H={x:hp.x+n.x*dh,y:hp.y+n.y*dh};
  const cl=q=>({x:Math.max(0,Math.min(W,q.x)),y:Math.max(0,Math.min(Hh,q.y))});
  return{H:cl(H),K:cl(K),pose:{hp,kp,ap,sp},info:{side:left?"linkes":"rechtes",mask:hasM,low:Math.min(hp.v,kp.v)<.5}}}
function dpSnapPt(p){if(!DP.lum)return p;const m=DP.lm,x=Math.round(p.x*m),y0=Math.round(p.y*m),w=DP.lw,h=DP.lh,r=Math.round(h*.04);let best=y0,bg=0;
  const L=(xx,yy)=>{xx=Math.max(0,Math.min(w-1,xx));yy=Math.max(0,Math.min(h-1,yy));return DP.lum[yy*w+xx]};
  for(let y=Math.max(3,y0-r);y<=Math.min(h-4,y0+r);y++){let g=0;for(let dx=-3;dx<=3;dx++)g+=Math.abs(L(x+dx,y+2)-L(x+dx,y-2));g*=1-.5*Math.abs(y-y0)/r;if(g>bg){bg=g;best=y}}
  return bg>60?{x:p.x,y:best/m}:p}
/* Bezug: echte Waagerechte aus Rack-Pfosten (senkrecht) oder Boden/Plattform (waagerecht) */
function dpU(){const a=DP.Ra,b=DP.Rb;if(!a||!b)return{x:1,y:0,t:0,ref:false};let vx=b.x-a.x,vy=b.y-a.y;const l=Math.hypot(vx,vy);if(l<8)return{x:1,y:0,t:0,ref:false};vx/=l;vy/=l;let ux,uy;
  if(DP.Rk==="v"){if(vy<0){vx=-vx;vy=-vy}ux=vy;uy=-vx}else{if(vx<0){vx=-vx;vy=-vy}ux=vx;uy=vy}
  return{x:ux,y:uy,t:Math.atan2(uy,ux)*180/Math.PI,ref:true}}
function dpEdge(p){if(!p||!DP.img)return 0;const W=DP.img.width,H=DP.img.height;return Math.max(Math.abs(p.x-W/2)/(W/2),Math.abs(p.y-H/2)/(H/2))}
function dpEval(){const H=DP.H,K=DP.K;if(!H||!K)return null;const u=dpU(),ex=H.x-K.x,ey=H.y-K.y,dy=-u.y*ex+u.x*ey,dx=Math.abs(ex*u.x+ey*u.y)||1,ang=Math.atan2(dy,dx)*180/Math.PI,len=Math.hypot(ex,ey);return{u,dy,ang,pc:dy/len*100,st:Math.abs(ang)<1.5?"mid":dy>0?"ok":"bad"}}
function dpDraw(){const C=$("dpC");if(!C||!DP.img)return;const W=C.parentElement.clientWidth||340,im=DP.img;DP.sc=W/im.width;const H=im.height*DP.sc,dpr=window.devicePixelRatio||1;C.style.width=W+"px";C.style.height=H+"px";C.width=W*dpr;C.height=H*dpr;const x=C.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);x.drawImage(im,0,0,W,H);
  dpOverlay(x,DP.sc,W,1);const E=dpEval(),st=$("dpS"),R=$("dpR");{const rx=$("dpRefX");if(rx)rx.hidden=!DP.Ra}
  if(st)st.innerHTML=DP.busy?`<span class="dpbusy"></span> ${DP.amsg}`:DP.mode==="ref"?`<b>Bezugslinie ${DP.Ra?"2/2":"1/2"}</b> Tippe ${DP.Ra?"den zweiten Punkt":"den ersten Punkt"} auf ${DP.Rk==="v"?"eine <b>sicher senkrechte</b> Kante – am besten ein Rack-Pfosten, möglichst lang und nah bei der Lifter*in":"eine <b>sicher waagerechte</b> Kante – Plattform-Kante oder Boden-Wand-Linie, möglichst weit auseinander"}.`:DP.auto&&DP.mode==="edit"?`<b>Automatisch gesetzt</b> (${DP.auto.side} Bein${DP.auto.mask?"":", ohne Umriss"}${DP.auto.low?", unsicher":""}). Prüfe vor allem die Hüftfalte H, dann Griffe ziehen oder mit den Pfeilen nachrücken.`:DP.mode==="tap"?`<b>${DP.H?"2/2":"1/2"}</b> Tippe auf ${DP.H?"die <b>Oberseite des Knies</b>":"die <b>Hüftfalte</b> (Oberkante Oberschenkel an der Hüfte)"}.`:"Griffe ziehen oder mit den Pfeilen nachrücken.";
  if(R)R.innerHTML=E?`<div class="dpv ${E.st}"><b>${E.st==="ok"?"Gültig":E.st==="mid"?"Grenzfall":"Zu hoch"}</b><span>${E.st==="ok"?"Hüftfalte liegt unter der Knie-Oberkante":E.st==="mid"?"Hüftfalte etwa auf Kniehöhe – entscheidet die Kampfrichter-Sicht":"Hüftfalte liegt über der Knie-Oberkante"}</span></div>${(()=>{const w=[];if(E.u.ref)w.push(`<p class="dpw2 ok">Gemessen gegen deine Bezugslinie – das Bild ist um ${fmt(Math.abs(Math.round(E.u.t*10)/10))}° gekippt, das ist herausgerechnet.</p>`);else if(Math.abs(E.ang)<4)w.push(`<p class="dpw2">Knapp und <b>ohne Bezugslinie</b>: Ist das Handy nur 1–2° schief gehalten, kippt das Ergebnis. Tippe einen Rack-Pfosten oder die Plattform-Kante als Bezug an.</p>`);
    const eg=Math.max(dpEdge(DP.H),dpEdge(DP.K));if(eg>.6)w.push(`<p class="dpw2">${eg>.8?"<b>Hüfte oder Knie liegen am Bildrand.</b>":"Hüfte oder Knie liegen weit außen im Bild."} Dort verzerrt die Linse am stärksten, besonders bei 0,5×. Für knappe Fälle: Lifter*in in die Bildmitte, 1× oder 2× mit mehr Abstand.</p>`);return w.join("")})()}<div class="dpn"><div><small>Neigung</small><b>${E.ang>0?"+":"−"}${fmt(Math.abs(Math.round(E.ang*10)/10))}°</b></div><div><small>${E.dy>0?"tiefer":"höher"} als Knie</small><b>${fmt(Math.abs(Math.round(E.pc*10)/10))} %</b><em>der Oberschenkellänge</em></div></div>`:"";
  const Z=$("dpZ");if(Z){if(DP.drag){Z.hidden=false;const p=DP[DP.drag],z=Z.getContext("2d"),s=40;z.clearRect(0,0,120,120);z.save();z.beginPath();z.arc(60,60,58,0,7);z.clip();z.drawImage(im,p.x-s/2,p.y-s/2,s,s,0,0,120,120);z.restore();z.strokeStyle="#fff";z.lineWidth=1;z.beginPath();z.moveTo(60,48);z.lineTo(60,72);z.moveTo(48,60);z.lineTo(72,60);z.stroke();z.beginPath();z.arc(60,60,58,0,7);z.strokeStyle=DP.drag==="H"?"#e0362c":"#4f9e94";z.lineWidth=3;z.stroke();Z.style.left=(p.x*DP.sc<W/2?W-130:10)+"px"}else Z.hidden=true}}
function dpOverlay(x,sc,W,ui){const H=DP.H,K=DP.K,E=dpEval(),col=!E?"#e6e1d6":E.st==="ok"?"#4f9e94":E.st==="mid"?"#b9b4aa":"#e0362c",lw=Math.max(2,W/220);
  const Q=DP.pose;if(ui&&Q){const pts=[Q.sp,Q.hp,Q.kp,Q.ap].filter(Boolean);x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=lw*.7;x.setLineDash([lw*2,lw*2]);x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q.x*sc,q.y*sc):x.moveTo(q.x*sc,q.y*sc));x.stroke();x.setLineDash([]);for(const q of pts){x.beginPath();x.arc(q.x*sc,q.y*sc,lw*1.4,0,7);x.fillStyle="rgba(255,255,255,.8)";x.fill()}}
  const U=dpU();
  if(DP.Ra){const a=DP.Ra,b=DP.Rb;x.strokeStyle="#f2c14e";x.lineWidth=lw;x.setLineDash([lw*4,lw*2]);if(b){const dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy)||1,e=4000;x.beginPath();x.moveTo((a.x-dx/l*e)*sc,(a.y-dy/l*e)*sc);x.lineTo((b.x+dx/l*e)*sc,(b.y+dy/l*e)*sc);x.stroke()}x.setLineDash([]);
    for(const[k,p]of[["Ra",a],["Rb",b]]){if(!p)continue;x.beginPath();x.arc(p.x*sc,p.y*sc,ui?10:lw*3.5,0,7);x.fillStyle="rgba(0,0,0,.35)";x.fill();x.strokeStyle="#f2c14e";x.lineWidth=lw;x.stroke()}}
  if(K){x.setLineDash([lw*3,lw*3]);x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=lw*.8;x.beginPath();x.moveTo((K.x-U.x*4000)*sc,(K.y-U.y*4000)*sc);x.lineTo((K.x+U.x*4000)*sc,(K.y+U.y*4000)*sc);x.stroke();x.setLineDash([])}
  if(H&&K){x.strokeStyle="rgba(0,0,0,.6)";x.lineWidth=lw*2.2;x.beginPath();x.moveTo(H.x*sc,H.y*sc);x.lineTo(K.x*sc,K.y*sc);x.stroke();x.strokeStyle=col;x.lineWidth=lw*1.3;x.stroke()}
  for(const[k,p]of[["H",H],["K",K]]){if(!p)continue;const r=ui?13:lw*5;x.beginPath();x.arc(p.x*sc,p.y*sc,r,0,7);x.fillStyle="rgba(0,0,0,.35)";x.fill();x.lineWidth=lw;x.strokeStyle=k==="H"?"#e0362c":"#4f9e94";x.stroke();x.beginPath();x.arc(p.x*sc,p.y*sc,lw*.9,0,7);x.fillStyle="#fff";x.fill();x.font=`800 ${Math.round(r*1.1)}px Inter,sans-serif`;x.fillStyle="#fff";x.textAlign="center";x.fillText(k,p.x*sc,p.y*sc-r-4)}}
document.addEventListener("click",async e=>{const t=e.target.closest("[data-dpn],[data-dpa]");if(!t)return;
  if(t.dataset.dpn){const[k,dx,dy]=t.dataset.dpn.split("|");const p=DP[k];if(!p)return;const st=Math.max(1,DP.img.width/400);DP[k]={x:p.x+dx*st,y:p.y+dy*st};dpDraw();return}
  const a=t.dataset.dpa;if(a==="reset"){DP.H=null;DP.K=null;DP.pose=null;DP.auto=null;DP.mode="tap";dpDraw();return}
  if(a==="auto"){dpAuto();return}
  if(a==="refv"||a==="refh"){DP.Rk=a==="refv"?"v":"h";DP.Ra=null;DP.Rb=null;DP.mode="ref";dpDraw();return}
  if(a==="refx"){DP.Ra=null;DP.Rb=null;if(DP.mode==="ref")DP.mode=DP.H&&DP.K?"edit":"tap";dpDraw();return}
  if(a==="snap"){if(DP.K)DP.K=dpSnapPt(DP.K);dpDraw();return}
  if(a==="save"){if(!DP.img||!DP.H||!DP.K){toast("Noch nicht fertig","Erst beide Punkte setzen");return}const im=DP.img,c=document.createElement("canvas");c.width=im.width;c.height=im.height+Math.round(im.width*.12);const x=c.getContext("2d");x.fillStyle="#0b0b0b";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);dpOverlay(x,1,im.width,0);const E=dpEval(),fs=Math.round(im.width*.05);x.fillStyle=E.st==="ok"?"#4f9e94":E.st==="mid"?"#b9b4aa":"#e0362c";x.font=`${fs}px Anton,Oswald,Impact,sans-serif`;x.textAlign="left";x.fillText((E.st==="ok"?"GÜLTIG":E.st==="mid"?"GRENZFALL":"ZU HOCH")+"  "+(E.ang>0?"+":"−")+fmt(Math.abs(Math.round(E.ang*10)/10))+"°",fs*.5,im.height+fs*1.5);x.fillStyle="#86827b";x.font=`${Math.round(fs*.45)}px Inter,sans-serif`;x.textAlign="right";x.fillText(new Date().toLocaleDateString("de-DE")+(E.u.ref?" · Bezug "+(DP.Rk==="v"?"senkrecht":"waagerecht"):""),im.width-fs*.5,im.height+fs*1.5);
    const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.9));try{await dlSave("Tiefe "+new Date().toLocaleDateString("de-DE").replace(/\./g,"-")+".jpg",new Uint8Array(await blob.arrayBuffer()));toast("Gespeichert","Bild liegt in deinen Downloads")}catch(_){toast("Speichern geht hier nicht","Mach einen Screenshot – die Linie bleibt stehen")}}});
window.addEventListener("resize",()=>{if(DP.img&&$("dpC"))dpDraw()});
