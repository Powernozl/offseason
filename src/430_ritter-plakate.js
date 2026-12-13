/* ---------- Ritter-Plakate ---------- */
const KN_CROSS=`<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2C23 8 23 12 21.5 16L24 18.5C28 17 32 17 38 20C32 23 28 23 24 21.5L21.5 24C23 28 23 32 20 38C17 32 17 28 18.5 24L16 21.5C12 23 8 23 2 20C8 17 12 17 16 18.5L18.5 16C17 12 17 8 20 2Z" fill="currentColor"/></svg>`;
const KN_FL=`<svg class="knFl" width="130" height="34" viewBox="0 0 200 60" aria-hidden="true"><path d="M100 6C106 16 112 18 120 14C114 22 116 30 126 32C116 34 110 40 108 52C104 42 100 40 100 40C100 40 96 42 92 52C90 40 84 34 74 32C84 30 86 22 80 14C88 18 94 16 100 6Z" fill="currentColor"/><path d="M4 50L70 50M130 50L196 50" stroke="currentColor" stroke-width="1.5"/></svg>`;
const knNs=(n,max,avail)=>{const L=Math.max(...String(n||"?").split(/\s+/).map(x=>x.length),Math.ceil(String(n||"?").length/2));const W=Math.min(window.innerWidth||390,440);return Math.max(20,Math.min(max,Math.floor(W*avail/(L*0.5))))};
const knN=(n,max,avail)=>`<b style="font-size:${knNs(n,max,avail)}px">${esc(n||"?")}</b>`;
const knT=(t,fs)=>`<b class="knT" style="--fs:${fs}px"><span>${t}</span></b>`;
const knFs=(t,max)=>Math.max(52,Math.min(max,Math.floor(Math.min(window.innerWidth||390,440)*0.93/(t.length*0.5))));
const knOrn=()=>`<i class="knOrn tl">${KN_CROSS}</i><i class="knOrn tr">${KN_CROSS}</i>`;
const KN_MOG=["Überrannt. Aufstehen, Helm richten – Montag reitest du zurück.","Die Reiter waren schneller. Diesmal.","Staub fressen, Rüstung flicken, zurückschlagen.","Eine Woche verloren, nicht die Fehde."];
function knShow(html){let m=$("bdM");if(!m){m=document.createElement("div");m.id="bdM";m.className="bdM";document.body.appendChild(m)}
  m.className="bdM knOn";m.innerHTML=html;m.hidden=false;m.scrollTop=0;m.classList.remove("go");void m.offsetWidth;m.classList.add("go")}
const knRows=(R,a,c)=>`<div class="knRows">${R.rows.map(r=>`<div><span class="${r.win===a?"w":""}${r.xg?" inv":""}">${r.xs??bdFmt(r.ct,r.x)}</span><em>${esc(bdCatLbl(r.ct))}</em><span class="${r.win===c?"w":""}${r.yg?" inv":""}">${r.ys??bdFmt(r.ct,r.y)}</span></div>`).join("")}</div>`;
const knAvH=p=>`<div class="knAv">${p&&p.img?`<img src="${esc(p.img)}" alt="">`:esc(((p&&p.name)||"?").slice(0,1).toUpperCase())}</div>`;
function bdScene(b,kw){const R=bdEval(b,kw),me=bdMe(),[a,c]=b.p,A=bdProf(a),C=bdProf(c),win=R.win,lose=win?(win===a?c:a):null,opp=b.p.find(x=>x!==me);
  const kick=`${bdKwLbl(kw)}${b.ti?" · Battle „"+esc(b.ti)+"“":" · Battle"}`,hi=Math.max(R.wa,R.wc),lo=Math.min(R.wa,R.wc);
  const legend=`<p class="knTx" style="font-size:12px;opacity:.8;margin-top:8px">links ${esc(A.name||"?")}, rechts ${esc(C.name||"?")}${R.rows.some(r=>r.x==null||r.y==null)?" · – = keine Daten diese Woche":""}</p>`;
  let h;
  if(lose===me){const L=KN_MOG[(+kw.split("-W")[1])%KN_MOG.length];
    h=`<div class="knP mog">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button>${knT("GEMOGGED",knFs("GEMOGGED",100))}<div class="knImg" style="background-image:url(img/kn_mog.jpg)"></div>
     <div class="knWho"><div><small>verliert ${bdKwLbl(kw)}</small>${knN(bdProf(me).name||"Du",58,.6)}</div><i>${fmt(lo)}:${fmt(hi)}</i></div><p class="knTx">${L}</p>${knRows(R,a,c)}${legend}
     <div class="knBtns"><button class="knB f" data-knrev="${opp}">Revanche ⚔</button><button class="knB" id="bdX2">Schließen</button></div></div>`}
  else if(win){const W=bdProf(win);
    h=`<div class="knP cha">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button><div class="knImg fd" style="background-image:url(img/kn_cha.jpg)"></div><p class="knK">${kick}</p>
     ${knAvH(W)}${knT("CHAMPION",knFs("CHAMPION",100))}<p class="knNm" style="font-size:${knNs(W.name,52,.85)}px">${esc(W.name||"?")}</p><p class="knSub">gewinnt die Woche · ${fmt(hi)} : ${fmt(lo)}</p>${knRows(R,a,c)}${legend}
     <div class="knBtns"><button class="knB f" id="bdX2">${win===me?"Ehre":"Schließen"}</button></div></div>`}
  else{h=`<div class="knP feh">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button><div class="knImg fd" style="background-image:url(img/kn_feh.jpg)"></div><p class="knK">${kick}</p>
     ${knT("PATT",110)}<div class="knVs">${knN(A.name,46,.34)}<i>${fmt(R.wa)} : ${fmt(R.wc)}</i>${knN(C.name,46,.34)}</div><p class="knTx">Niemand mogged diese Woche. Die Fehde geht weiter.</p>${knRows(R,a,c)}
     <div class="knBtns"><button class="knB f" id="bdX2">Schließen</button></div></div>`}
  knShow(h);S.btSeen=S.btSeen||{};if(!S.btSeen[b.id+"|"+kw]){S.btSeen[b.id+"|"+kw]=1;queue("state")}}
/* Monats- und Endabrechnung (Monat = 4 Battle-Wochen). Sieger: mehr gewonnene Wochen, bei Gleichstand die Kategorien des Zeitraums */
function bdSceneRng(b,k0,n,lbl,fin){const R=bdEvalRange(b,k0,n),me=bdMe(),[a,c]=b.p,A=bdProf(a),C=bdProf(c),win=R.win,lose=win?(win===a?c:a):null,opp=b.p.find(x=>x!==me);
  const kick=`${lbl}${b.ti?" · Battle „"+esc(b.ti)+"“":" · Battle"}`,wk=`Wochen ${R.ga} : ${R.gc}`+(R.ga===R.gc?` · Kategorien ${fmt(R.wa)} : ${fmt(R.wc)}`:"");
  const legend=`<p class="knTx" style="font-size:12px;opacity:.8;margin-top:8px">links ${esc(A.name||"?")}, rechts ${esc(C.name||"?")} · Bestwerte, die ${fin?"seit Beginn der Fehde":"in diesem Monat"} im Training erzielt wurden${R.miss.length?" · – = keine Daten":""}</p>`;
  let h;const W=win?bdProf(win):null,T=fin?"SIEGER":"CHAMPION";
  if(lose===me){const L=KN_MOG[(+k0.split("-W")[1]+(fin?1:0))%KN_MOG.length];
    h=`<div class="knP mog">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button>${knT("GEMOGGED",knFs("GEMOGGED",100))}<div class="knImg" style="background-image:url(img/kn_mog.jpg)"></div>
     <div class="knWho"><div><small>verliert ${esc(lbl)}</small>${knN(bdProf(me).name||"Du",58,.6)}</div><i>${Math.min(R.ga,R.gc)}:${Math.max(R.ga,R.gc)}</i></div><p class="knTx">${L}</p><p class="knSub">${wk}</p>${knRows(R,a,c)}${legend}
     <div class="knBtns">${fin?`<button class="knB f" data-knrev="${opp}">Revanche ⚔</button>`:""}<button class="knB" id="bdX2">Schließen</button></div></div>`}
  else if(win){h=`<div class="knP cha">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button><div class="knImg fd" style="background-image:url(img/kn_cha.jpg)"></div><p class="knK">${kick}</p>
     ${knAvH(W)}${knT(T,knFs(T,100))}<p class="knNm" style="font-size:${knNs(W.name,52,.85)}px">${esc(W.name||"?")}</p><p class="knSub">${fin?"gewinnt die Fehde":"gewinnt "+esc(lbl)} · ${wk}</p>${knRows(R,a,c)}${legend}
     <div class="knBtns"><button class="knB f" id="bdX2">${win===me?"Ehre":"Schließen"}</button></div></div>`}
  else{h=`<div class="knP feh">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button><div class="knImg fd" style="background-image:url(img/kn_feh.jpg)"></div><p class="knK">${kick}</p>
     ${knT("PATT",110)}<div class="knVs">${knN(A.name,46,.34)}<i>${R.ga} : ${R.gc}</i>${knN(C.name,46,.34)}</div><p class="knTx">${fin?"Die Fehde endet unentschieden.":"Niemand holt den Monat."}</p>${knRows(R,a,c)}${legend}
     <div class="knBtns"><button class="knB f" id="bdX2">Schließen</button></div></div>`}
  knShow(h);const sk=b.id+"|"+(fin?"end":"m"+k0);S.btSeen=S.btSeen||{};if(!S.btSeen[sk]){S.btSeen[sk]=1;queue("state")}}
function knFehde(b){const me=bdMe(),F=bdProf(b.from);const end=b.end?String(b.end).split("-").reverse().join("."):"";
  knShow(`<div class="knP feh">${knOrn()}<button class="knX" id="bdX" aria-label="Schließen">✕</button><div class="knImg fd" style="background-image:url(img/kn_feh.jpg)"></div><p class="knK">Herausforderung</p>
   ${knT("FEHDE",knFs("FEHDE",120))}<div class="knVs">${knN(F.name,46,.36)}<i>wider</i>${knN(bdProf(me).name||"Dich",46,.36)}</div>
   <p class="knTx"><strong>${b.ti?"„"+esc(b.ti)+"“ · ":""}${end?"bis "+end:b.weeks+" "+(b.weeks>1?"Wochen":"Woche")}</strong>${b.cats.length} ${b.cats.length===1?"Kategorie":"Kategorien"} · Wochenwertung ab ${bdKwLbl(b.kw0)}<br>Wer mehr Wochen holt, trägt den Titel.</p>
   <div class="knBtns"><button class="knB f" data-bdbt="acc|${b.id}">Annehmen ⚔</button><button class="knB" data-bdbt="dec|${b.id}">Ablehnen</button></div></div>`);
  S.knFeh=S.knFeh||{};if(!S.knFeh[b.id]){S.knFeh[b.id]=1;queue("state")}}
function knSplit(txt){const t=String(txt||"");const m=t.match(/^[^:!]*[:!]\s*(.*)$/);return m?m[1]:t}
function knMonster(e){const t=String(e.txt||"").replace(/^Monster-Einheit!\s*/,"");const[desc,set]=t.split(" – ");const d=new Date(e.t);
  const when=(fISO(d)===fISO(new Date())?"heute":d.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"}))+", "+d.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});
  knShow(`<div class="knP mon"><i class="knOrn tl" style="color:#0b0909">${KN_CROSS}</i><i class="knOrn tr" style="color:#0b0909">${KN_CROSS}</i><button class="knX" id="bdX" aria-label="Schließen">✕</button>${knT("MONSTER",knFs("MONSTER",110))}
   <div class="knImg" style="background-image:url(img/kn_mon.jpg)"></div><p class="knNm">Einheit</p><p class="knSub" style="overflow-wrap:anywhere;margin:4px 16px 0">${esc(e.name||"Buddy")} · ${when}</p>
   <p class="knSet">${set?esc(set)+"<br>":""}<span style="font:500 13px Poppins,Inter,sans-serif">${esc(desc||"")}</span></p><div class="knBtns"><button class="knB f" id="bdX2">Respekt 🔥</button></div></div>`)}
function knQueue(){if($("bdM")&&!$("bdM").hidden)return true;S.knMon=S.knMon||{};
  const m=(evFeed()||[]).filter(e=>e.type==="day"&&!S.knMon[e.uid+"|"+e.key+"|"+e.t]&&Date.now()-e.t<3*864e5).sort((a,b)=>a.t-b.t)[0];
  if(m){S.knMon[m.uid+"|"+m.key+"|"+m.t]=1;queue("state");knMonster(m);return true}
  const me=bdMe(),f=(BD.battles||[]).find(b=>b.st==="pending"&&b.to===me&&!(S.knFeh||{})[b.id]);if(f){knFehde(f);return true}return false}
function bdAutoScene(){if(!S.btFix1&&bdOn()){const pk=bdKwAdd(bdKw(),-1);S.btSeen=S.btSeen||{};for(const k in S.btSeen)if(k.endsWith("|"+pk))delete S.btSeen[k];S.btFix1=1;queue("state")}if($("bdM")&&!$("bdM").hidden)return;if(knQueue())return;const kw=bdKw();for(const b of BD.battles){if(b.st!=="active"&&b.st!=="done")continue;for(let i=0;i<b.weeks;i++){const k=bdKwAdd(b.kw0,i);if(k>=kw)break;if(!(S.btSeen||{})[b.id+"|"+k]){bdScene(b,k);return}}
  const seen=S.btSeen||{},endK=bdKwAdd(b.kw0,b.weeks);if(b.weeks>4)for(const m of bdMonths(b)){if(bdKwAdd(m.k0,m.n)>kw||bdKwAdd(m.k0,m.n)===endK)continue;if(!seen[b.id+"|m"+m.k0]){bdSceneRng(b,m.k0,m.n,"Monat "+m.i,false);return}}
  if(endK<=kw&&!seen[b.id+"|end"]){bdSceneRng(b,b.kw0,b.weeks,"Endabrechnung",true);return}}}
function knChronList(){const L=(evFeed()||[]).map(e=>({t:e.t,who:e.name||"?",lbl:{pr:"Neuer Bestwert",goal:"Ziel geknackt",day:"Monster-Einheit"}[e.type]||"Neuigkeit",det:e.type==="day"?String(e.txt||"").replace(/^Monster-Einheit!\s*/,"").split(" – ").reverse().join(" · "):knSplit(e.txt),ev:e}));
  const me=bdMe(),kw=bdKw();
  for(const b of BD.battles||[]){if(b.st!=="active"&&b.st!=="done")continue;const A=bdProf(b.p[0]).name||"?",C=bdProf(b.p[1]).name||"?";
    L.push({t:b.t||0,who:"",lbl:"Fehde erklärt",det:`${bdProf(b.from).name||"?"} wider ${bdProf(b.p.find(x=>x!==b.from)).name||"?"}${b.ti?" · „"+b.ti+"“":""}`,bt:b.id});
    for(let i=0;i<b.weeks;i++){const k=bdKwAdd(b.kw0,i);if(k>=kw)break;const R=bdEval(b,k);if(!R.win)continue;L.push({t:+addDays(bdKwStart(k),7),who:bdProf(R.win).name||"?",lbl:"Champion "+bdKwLbl(k),det:`${b.ti?"„"+b.ti+"“ · ":""}${A} ${R.wa} : ${R.wc} ${C}`,sc:b.id+"|"+k})}}
  return L.sort((x,y)=>y.t-x.t).slice(0,14)}
function evCard(){const L=knChronList();const dd=t=>{const d=new Date(t);return String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")};
  const perm=window.Notification&&Notification.permission==="default"?`<button class="lnk" id="evPerm">Auch als Mitteilung, wenn die App im Hintergrund offen ist</button>`:"";
  window.__knL=L;
  return`<div class="card knC"><div class="knImg fd ft" style="background-image:url(img/kn_chr.jpg)"></div>${knT("CHRONIK",80)}<p class="knK">Taten deiner Buddies</p>
   ${L.length?`<ul class="knTour">${L.map((e,i)=>`<li data-knch="${i}"><span class="d">${dd(e.t)}</span><span class="x">${e.who?esc(e.who)+" · ":""}${esc(e.lbl)}<em>${esc(e.det||"")}</em></span></li>`).join("")}</ul>`:`<p class="knNone">Hier landen Bestwerte, geknackte Ziele, Monster-Einheiten und Battle-Wochen deiner Buddies.</p>`}${KN_FL}${perm}</div>`}
document.addEventListener("click",e=>{const t=e.target;if(!t.closest)return;
  const ch=t.closest("[data-knch]");if(ch){const x=(window.__knL||[])[+ch.dataset.knch];if(!x)return;if(x.ev&&x.ev.type==="day")knMonster(x.ev);else if(x.sc){const[id,k]=x.sc.split("|");const b=BD.battles.find(y=>y.id===id);if(b)bdScene(b,k)}return}
  if(t.id==="bdX2"){$("bdM").hidden=true;setTimeout(bdAutoScene,400);return}
  const rv=t.closest("[data-knrev]");if(rv){$("bdM").hidden=true;BD.ch=rv.dataset.knrev;if(typeof setTab==="function")setTab("bud");else{const b=document.querySelector('#tabs button[data-tab="bud"]');if(b)b.click()}setTimeout(()=>{renderBud();const f=document.querySelector(".bdCh");if(f)f.scrollIntoView({behavior:"smooth",block:"center"})},120);return}});
