/* ---------- Start ---------- */
const lsB=lsLoad("body");if(lsB)BODY={log:[],meas:[],goal:{},...lsB};const lsV=lsLoad("vbt");if(lsV)VBT={list:[],...lsV};const lsS=lsLoad("state");if(lsS)S={...DEF,...lsS,set:{...DEF.set,...lsS.set}};for(let w=1;w<=15;w++){const v=lsLoad(wkey(S.cur,w));if(v)W[w]=v}
try{guestInit()}catch(_){}
render();status("Lokal geladen …");
(async()=>{
  try{
    for(let i=0;i<30&&!(window.claude&&window.claude.use);i++)await new Promise(r=>setTimeout(r,100));
    const C=window.claude&&window.claude.use?window.claude:null;
    const[dbx,user]=await Promise.all([C?C.use("db"):null,C?C.use("user"):null]);
    const id=user?await user.id():null;
    if(dbx&&id){db=dbx;uid=id;mode="db";const t=setTimeout(()=>status("Server antwortet nicht – lokal weiter"),10000);await loadRemote();clearTimeout(t);status(RESTORED?"Daten von diesem Gerät wiederhergestellt ✓":"Synchronisiert ✓");render()}
    else status("Nur auf diesem Gerät gespeichert");
  }catch(e){status("Nur auf diesem Gerät gespeichert")}
  document.addEventListener("visibilitychange",async()=>{if(document.visibilityState==="visible"&&db&&!Object.values(busy).some(Boolean)&&!Object.values(timers).some(Boolean)){await loadRemote();render()}});
})();
}
