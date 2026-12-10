/* ---------- Speichern ---------- */
const timers={},busy={},again={};
let LSFAIL=0;function lsSave(k,v){try{localStorage.setItem("osl:"+k,JSON.stringify(v))}catch(e){LSFAIL++;if(LSFAIL===1||LSFAIL%20===0)setTimeout(()=>{try{toast("Gerätespeicher voll","Bitte jetzt „Backup-Datei speichern“ (Setup). Mit Konto ist alles zusätzlich in der Cloud.")}catch(_){}},0)}}
function lsLoad(k){try{const v=localStorage.getItem("osl:"+k);return v?JSON.parse(v):null}catch(e){return null}}
/* Jede Änderung sofort lokal sichern (mit Zeitstempel), Konto-Speicherung gebündelt nach 0,7 s. Schützt vor Verlust, wenn der Tab abstürzt oder das Netz weg ist. */
function docOf(k){return k==="state"?S:k==="vbt"?VBT:k==="body"?BODY:W[k.slice(1)]}
function skOf(k){return k[0]==="w"?wkey(S.cur,+k.slice(1)):k}
/* _base = Stand des Kontos, auf dem diese lokale Änderung aufbaut. Lokal gewinnt beim Laden nur, wenn es auf genau dem Konto-Stand aufbaut und neuer ist –
   ein leeres oder veraltetes Gerät kann so nie den Konto-Stand überschreiben. */
const BASE={};
function queue(k){VMC={};if(window.FBUID&&typeof bdPublish==="function")setTimeout(()=>bdPublish(),0);const b=docOf(k);if(b&&typeof b==="object"){b._t=Date.now();if(k in BASE)b._base=BASE[k];lsSave(skOf(k),b)}clearTimeout(timers[k]);timers[k]=setTimeout(()=>{delete timers[k];flush(k)},250);status("Ungespeichert …")}
const remT=rem=>num(rem&&rem._t)||0;
const newer=(loc,rem)=>!!(loc&&isFinite(num(loc._t))&&num(loc._t)>remT(rem)&&loc._base!==undefined&&loc._base!==null&&num(loc._base)===remT(rem));
/* Wie viel echter Inhalt steckt in einem App-Zustand? (Schutz gegen einen zurückgesetzten Konto-Stand) */
const RICHK=["goals","meets","cycles","swap","pre","txt","cueLog","pb","comp","extra","maxed","cueSel","gym","bestKgArch","bestArch","cueRate","fold","pd"];
function richness(o){if(!o||typeof o!=="object")return 0;let n=o.gInit?1:0;for(const k of RICHK){const v=o[k];if(v&&(Array.isArray(v)?v.length:typeof v==="object"?Object.keys(v).length:true))n++}return n}
function bakSave(k,loc){try{if(!loc)return;const old=lsLoad("bak:"+k);if(!old||richness(loc)>=richness(old))lsSave("bak:"+k,loc)}catch(e){}}
async function flush(k){
  const body=k==="state"?S:k==="vbt"?VBT:k==="body"?BODY:W[k.slice(1)];const sk=k[0]==="w"?wkey(S.cur,+k.slice(1)):k;
  lsSave(sk,body);
  if(!db||!uid){status(mode==="local"?"Nur auf diesem Gerät gespeichert":"Gespeichert");return}
  if(busy[k]){again[k]=true;return}
  busy[k]=true;
  try{{const sz=JSON.stringify(body||{}).length;if(sz>900000)toast("Datenblock sehr groß","„"+k+"“ hat "+Math.round(sz/1024)+" KB – bitte Backup-Datei speichern und Bescheid geben.")}await db.doc("data/users/"+uid+"/"+sk).set(JSON.parse(JSON.stringify(body)));if(body&&body._t){BASE[k]=body._t;body._base=body._t;lsSave(sk,body)}status("Gespeichert ✓")}
  catch(e){if(e&&e.code==="unavailable"){setTimeout(()=>{busy[k]=false;flush(k)},800+Math.random()*800);return}status("Speichern fehlgeschlagen – Daten bleiben lokal")}
  busy[k]=false;if(again[k]){again[k]=false;flush(k)}
}
function status(t){document.getElementById("status").textContent=t}

async function loadRemote(){
  if(!db||!uid)return;
  const keys=["state","vbt","body"];
  const snaps=await Promise.all(keys.map(k=>db.doc("data/users/"+uid+"/"+k).get().catch(()=>null)));
  snaps.forEach((s,ix)=>{if(!s||!s.exists)return;const d=JSON.parse(JSON.stringify(s.data()));const k=keys[ix];const loc=lsLoad(k);
    if(newer(loc,d)){BASE[k]=remT(d);setTimeout(()=>queue(k),0);return}
    if(k==="state"){const bak=lsLoad("bak:state"),best=[loc,bak].filter(Boolean).sort((a,b)=>richness(b)-richness(a))[0];
      if(best&&richness(best)>=richness(d)+2){/* Konto-Stand wurde zurückgesetzt, dieses Gerät hat mehr: wiederherstellen */
        S={...DEF,...best,set:{...DEF.set,...best.set,vol:{...DEF.set.vol,...(best.set||{}).vol}}};BASE[k]=remT(d);RESTORED=true;setTimeout(()=>queue(k),0);return}}
    bakSave(k,loc);d._base=remT(d);BASE[k]=d._base;
    if(k==="state"){S={...DEF,...d,set:{...DEF.set,...d.set,vol:{...DEF.set.vol,...(d.set||{}).vol}}}}else if(k==="vbt"){VBT={list:[],...d}}else if(k==="body"){BODY={log:[],meas:[],goal:{},...d}}});await loadCycle();VMC={};
}

