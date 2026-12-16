/* ---------- Render: Einstellungen ---------- */
function renderSet(){
  const o=S.set.orm[1];
  let h=`<div class="card ppCard">${planPopHTML(1)}</div>`+`<div class="card"><h3>Start-1RM (Block 1)</h3><p class="meta">Daraus rechnet die App Top-Singles und Startgewichte. Konservativ ansetzen – neue Sleeves.</p>`;
  for(const l of ["sq","bp","dl"])h+=`<div class="fld"><label for="s1${l}">${esc(LIFT[l].n)}</label><input id="s1${l}" inputmode="decimal" data-orm="1|${l}" value="${esc(o[l])}"></div>`;
  h+=`<div class="fld"><label for="bw">Körpergewicht (kg)</label><input id="bw" inputmode="decimal" data-bw="1" value="${esc(S.set.bw)}"></div></div>`;
  h+=S.guest&&!iaOwner()?"":iaOwner()?`<div class="card"><h3>Analyse</h3><p class="meta">Der Tab „Analyse“ ist auf diesem Konto freigeschaltet.</p><button class="btn" data-ialock="1">Wieder ausblenden</button></div>`:`<div class="card"><h3>Analyse freischalten</h3><p class="meta">Persönlicher Bereich – nur mit Code.</p><div class="fld"><label for="iaCode">Code</label><input id="iaCode" autocomplete="off"></div><button class="btn" data-iaunlock="1">Freischalten</button></div>`;
  h+=`<div class="card"><h3>Volumen Block 1</h3>`;
  for(const l of ["sq","bp","dl"]){const v=S.set.vol[1][l]||0;h+=`<div class="fld"><label for="sv${l}">${esc(LIFT[l].n)}</label><select id="sv${l}" data-vol="1|${l}"><option value="-1"${v===-1?" selected":""}>Niedrig (−1 Satz)</option><option value="0"${v===0?" selected":""}>Mittel</option><option value="1"${v===1?" selected":""}>Höher (+1 Satz)</option></select></div>`}
  h+=`</div><div class="card"><h3>Extras</h3><div class="fld"><label for="tmr">Pausentimer (still, ohne Ton)</label><select id="tmr" data-tmr="1"><option value="1"${S.set.timer!==false?" selected":""}>an</option><option value="0"${S.set.timer===false?" selected":""}>aus</option></select></div>`;
  h+=`<div class="fld"><label for="tfc">Tagesform-Check (letzten Aufwärmsatz filmen)</label><select id="tfc" data-tfc="1"><option value="1"${S.set.tf!==false?" selected":""}>an</option><option value="0"${S.set.tf===false?" selected":""}>aus</option></select></div>`;
  h+=`<div class="fld"><label for="vbtc">VBT (m/s pro Satz, Qwik, Video)</label><select id="vbtc" data-vbtc="1"><option value="1"${vbtOn()?" selected":""}>an</option><option value="0"${!vbtOn()?" selected":""}>aus</option></select></div>`;
  h+=`<p class="meta"><button class="lnk" data-ango="1">📖 Anleitung zur App</button></p>`;
  h+=`</div><div class="card"><h3>Speicher &amp; Backup</h3><p class="meta">${mode==="db"?"Deine Einträge werden in deinem Claude-Konto gespeichert und sind am Handy und iPad gleich. Nur du siehst sie.":"Speicherung im Konto gerade nicht verfügbar (z. B. nicht angemeldet). Einträge liegen nur in diesem Browser."}</p>
  <p class="meta"><b>Backup-Datei</b> enthält alles: alle Pläne und Zyklen, Sätze, VBT, Körperdaten, Wettkämpfe, Einstellungen. Am besten einmal im Monat speichern (z. B. in Google Drive). ${S.lastBak?`Letztes Backup: <b>${esc(fDate(pDate(S.lastBak)))}</b>.`:"Noch kein Backup gespeichert."} ${PERSIST===true?"· Gerätespeicher ist als dauerhaft markiert ✓":""}</p>
  <div class="seg"><button class="btn" id="expF">Backup-Datei speichern</button><button class="btn sec" data-export="xlsx">Excel-Export</button><button class="btn sec" data-export="pdf">PDF-Export</button></div>
  <p class="meta">Alternativ als Text: Code kopieren und irgendwo ablegen. Zum Wiederherstellen einfügen bzw. Datei wählen und laden.</p>
  <div class="seg"><button class="btn sec" id="exp">Backup kopieren</button><button class="btn sec" id="imp">Backup laden</button></div>
  <textarea id="io" style="width:100%;min-height:90px;margin-top:8px;font-size:14px;border:1px solid var(--line);border-radius:8px;background:var(--bg);padding:8px" placeholder="Hier erscheint bzw. hierhin kommt der Backup-Code"></textarea><p class="meta" id="ioMsg"></p></div>`;
  $("setBody").innerHTML=h;
}

