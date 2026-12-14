/* ---------- Neue Nutzer: Start-Link, VBT ausschalten, Anleitung ----------
   Start-Link: …/offseason/?start=in4 → auf einem leeren Gerät wird direkt RNG4 · 4 Tage angelegt, VBT aus. */
const GUEST_PLANS={in4:"RNG4 · 4 Tage",in5:"RNG4 · 5 Tage"};
function guestPending(){let p=null;try{const q=new URLSearchParams(location.search).get("start");if(q&&GUEST_PLANS[q]){localStorage.setItem("osl:start",q);history.replaceState(null,"",location.pathname+location.hash)}p=localStorage.getItem("osl:start")}catch(_){}return p&&GUEST_PLANS[p]?p:null}
function guestFresh(){if(S.owner||S.guest)return false;if(Array.isArray(S.cycles)&&S.cycles.some(c=>c.plan&&c.plan!=="off5"))return false;
  for(let w=1;w<=15;w++)if(W[w]&&Object.keys(W[w]).some(k=>/^\d-/.test(k)))return false;return true}
function guestInit(){const p=guestPending();if(!p)return;if(!guestFresh()){try{localStorage.removeItem("osl:start")}catch(_){}return}
  const t=new Date();t.setHours(0,0,0,0);t.setDate(t.getDate()-((t.getDay()+6)%7));/* Montag dieser Woche */
  const st=t.getFullYear()+"-"+String(t.getMonth()+1).padStart(2,"0")+"-"+String(t.getDate()).padStart(2,"0");
  S.cycles=[{id:1,plan:p,start:st,name:GUEST_PLANS[p]}];S.cur=1;S.set.vbt=false;S.set.tf=false;S.guest=1;S.auHint=1;S.ui={...(S.ui||{}),w:1,d:0};
  try{localStorage.removeItem("osl:start")}catch(_){}queue("state")}
const vbtOn=()=>S.set.vbt!==false;
function vbtCls(){document.body.classList.toggle("novbt",!vbtOn())}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset&&t.dataset.vbtc){S.set.vbt=t.value==="1";if(!vbtOn())S.set.tf=false;queue("state");vbtCls();render()}});

/* Begrüßung im Trainings-Tab (nur neue Nutzer, bis weggeklickt) */
function guestCard(){if(!S.guest||S.guestSeen)return"";
  return`<div class="card auHint"><button class="lnk" data-gstx="1" aria-label="Begrüßung schließen" style="float:right">✕</button><h3>Willkommen 👋</h3>
  <p>Dein Plan ist <b>RNG4 · 4 Tage</b>. Bevor du loslegst:</p>
  <ol class="ialist"><li><b>Setup</b> → deine <b>1RM</b> für Kniebeuge, Bank und Kreuzheben eintragen. Daraus rechnet die App alle Gewichte.</li>
  <li><b>Mission</b> → Plan-Start prüfen (steht auf dem Montag dieser Woche).</li>
  <li>Übungen nach deinem Geschmack tauschen – wie das geht, steht in der Anleitung.</li></ol>
  <div class="seg"><button class="btn" data-gstgo="1">Anleitung lesen</button><button class="btn sec" data-gstset="1">Zum Setup</button></div></div>`}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-gstx],[data-gstgo],[data-gstset],[data-ango]");if(!t)return;
  if(t.dataset.gstx){S.guestSeen=1;queue("state");renderPlan();return}
  if(t.dataset.gstgo||t.dataset.ango){S.ui.knv="an";show("know");window.scrollTo(0,0);return}
  if(t.dataset.gstset){show("set");window.scrollTo(0,0)}});

/* Anleitung (Tab „Regeln“ → „Anleitung“) */
function guideHTML(){const S2=(t,b,open)=>`<details class="anS"${open?" open":""}><summary>${t}</summary><div>${b}</div></details>`;
  let h=`<div class="card anG"><h3>So funktioniert die App</h3><p class="meta">Tippe auf ein Thema. Alles, was du einträgst, wird sofort gespeichert – mit Konto auch auf all deinen Geräten.</p>`;
  h+=S2("1 · Erste Schritte",`<ul class="ialist">
    <li><b>App aufs Handy:</b> Link im Browser öffnen → iPhone: Teilen → „Zum Home-Bildschirm“ · Android: ⋮ → „App installieren“.</li>
    <li><b>Konto:</b> Beim ersten Öffnen mit E-Mail + Passwort „Neues Konto erstellen“. Dann sind Handy und Tablet gleich und nichts geht verloren, wenn das Handy kaputtgeht. Nur du siehst deine Daten.</li>
    <li><b>Setup:</b> 1RM für Kniebeuge, Bank, Kreuzheben und dein Körpergewicht eintragen. Lieber etwas konservativ.</li>
    <li><b>Mission:</b> Startdatum des Plans prüfen bzw. ändern. Hier legst du später auch neue Pläne an (z. B. In-Season 5 Tage).</li></ul>`,1);
  h+=S2("2 · Ein Trainingstag",`<ul class="ialist">
    <li>Oben Woche und Tag wählen. Die App zeigt zu jeder Übung Sätze, Wdh, Ziel-RPE und eine <b>Gewichtsspanne</b> aus deinem 1RM.</li>
    <li>Pro Satz <b>kg</b> und <b>RPE</b> eintragen. Daraus rechnet die App deinen <b>e1RM</b> und passt die nächsten Gewichte an. Grauer Text im Feld = Vorschlag bzw. letzter Wert.</li>
    <li><b>✎ neben dem Satz:</b> Notiz zum Satz („Knie nach innen“, „zu tief“ …).</li>
    <li><b>Assistenzübungen:</b> Gewicht, Wdh und RPE eintragen. Die App schlägt beim nächsten Mal mehr Gewicht vor, wenn du am oberen Ende der Wdh-Spanne warst.</li>
    <li>Fertige Übungen klappen sich ein (✓). Antippen klappt sie wieder auf.</li>
    <li><b>Rack:</b> Bei Kniebeuge/Bank kannst du Ablage- und Safety-Höhe speichern, damit du sie nächstes Mal nicht suchen musst.</li>
    <li>Nach der letzten Übung gibt’s eine <b>Tagesauswertung</b> mit Feld für eigene Learnings.</li></ul>`);
  h+=S2("3 · Aufwärmen",`<ul class="ialist">
    <li>Oben am Tag stehen die Aufwärm-/Prehab-Übungen (übernommen aus Noahs Plan – tausch sie gern aus). <b>Abhaken</b> = gemacht, <b>✕</b> = heute ausgelassen.</li>
    <li>Hinzufügen, löschen oder verschieben: „anpassen“ neben „Aufwärmen &amp; Prehab“ oder Tab <b>Übungen → Aufwärmen</b>. Gilt pro Trainingstag.</li></ul>`);
  h+=S2("4 · Übungen ändern",`<ul class="ialist">
    <li><b>Assistenz tauschen:</b> an der Übung „Infos · Video · Tauschen · Notiz“ → <b>⇄ Übung wechseln</b> → neue Übung antippen. Gilt ab dann im Plan.</li>
    <li><b>Hauptübungen (Kniebeuge/Bank/Kreuzheben und Varianten):</b> Tab <b>Übungen → Hauptübungen</b>. Dort Variante wählen (z. B. Pause-Kniebeuge statt Highbar), Sätze/Wdh/RPE vorgeben, mit ↑↓ sortieren, Varianten aus der Bibliothek hinzufügen oder löschen. Unten stehen Empfehlungen, welche Variante wofür gut ist.</li>
    <li><b>Eigene Übung anlegen:</b> Tab <b>Übungen → Übungspool</b> → im passenden Bereich „eigene Übung“.</li>
    <li><b>Reihenfolge</b> der Assistenzen: Tab <b>Übungen → Reihenfolge</b>.</li>
    <li><b>Namen und Texte</b> (Übungsnamen, Cues, Hinweise): oben <b>✎ Bearbeiten</b> → Text antippen und ändern. Nochmal ✎ zum Beenden.</li></ul>`);
  h+=S2("5 · Sätze, Wdh und RPE anpassen",`<ul class="ialist">
    <li>An der Übung „Video · Sätze · Streichen“ (Hauptübungen) bzw. „Infos …“ (Assistenz) aufklappen → <b>Plan anpassen</b>.</li>
    <li><b>＋ 1 Satz / − 1 Satz:</b> nur heute, für den Rest des Blocks oder den Rest des Plans.</li>
    <li>Wdh oder RPE ändern → „ab dieser Woche speichern“. Frühere Wochen bleiben, wie sie waren.</li>
    <li><b>Übung streichen:</b> „heute streichen“ (z. B. Gerät besetzt) oder „ab dieser Woche aus dem Plan“.</li>
    <li><b>Schmerzen oder müde?</b> Oben am Tag <b>„Belastung anpassen“</b> – leicht oder deutlich. Die App nimmt RPE und Sätze bis Blockende zurück und schlägt schonendere Übungen vor.</li></ul>`);
  h+=S2("6 · Fortschritt sehen",`<ul class="ialist">
    <li><b>Verlauf:</b> e1RM-Kurven und PRs pro Übung.</li>
    <li><b>Block-Check:</b> nach jedem Block (am Ende der Deload-Woche) die Feedback-Fragen ausfüllen, dann neue 1RM und Volumen für den nächsten Block übernehmen – wie die Feedback-Bögen in RNG4.</li>
    <li><b>Wochenrückblick:</b> Sobald alle Tage einer Woche erledigt sind, erscheint „📜 Wochenrückblick einsehen“ – mit Punkten, Rängen und Abzeichen. Nach jedem Block zusätzlich ein Blockrückblick.</li>
    <li><b>Gewicht:</b> Körpergewicht und Maße eintragen.</li>
    <li><b>Mission:</b> Ziele, Wettkampf, Rekorde deiner Klasse und deine Pläne.</li></ul>`);
  h+=S2("7 · Alte Pläne hochladen (Analyse)",`<ol class="ialist">
    <li>Deine alten Pläne als <b>Excel-Datei</b> aufs Handy/Tablet holen (z. B. aus Google Drive). Sie müssen im RNG-Format sein, also mit Blättern „Woche 1“, „Woche 2“ …</li>
    <li>Tab <b>Analyse</b> → <b>„Excel-Pläne hinzufügen“</b> → Dateien wählen (mehrere auf einmal geht).</li>
    <li>Die App liest jede Datei durch und zeigt, wie viele Sätze sie gefunden hat. Mit ▲▼ <b>von alt nach neu</b> sortieren, Namen bei Bedarf ändern.</li>
    <li>Danach rechnet sie aus: e1RM-Verlauf über alle Pläne, welche Blöcke dich stärker gemacht haben, bei welcher Satzzahl und Intensität – und welche Varianten am meisten gebracht haben.</li>
    <li>Wichtig: In den Excel-Dateien müssen <b>Gewicht und Ist-RPE/RIR</b> eingetragen sein, sonst kann nichts gerechnet werden. Neue Trainingstage aus der App fließen automatisch mit ein.</li></ol>`);
  h+=S2("8 · Buddies",`<ul class="ialist">
    <li>Tab <b>Buddies</b>: Profil anlegen, Freunde über ihren Code hinzufügen (geht nur in der installierten App mit Konto), gegenseitig PRs sehen und wöchentliche Duelle (Sätze, PRs, Dots …).</li></ul>`);
  h+=S2("9 · VBT (Geschwindigkeit)",`<ul class="ialist">
    <li>Ist bei dir <b>${vbtOn()?"eingeschaltet":"ausgeschaltet"}</b>. Ein-/ausschalten: <b>Setup → Extras → VBT</b>.</li>
    <li>Eingeschaltet bekommt jeder Satz ein Feld für die m/s der letzten Wdh (z. B. aus der Qwik-App oder per Video), dazu der Tab „VBT“.</li></ul>`);
  h+=S2("10 · Backup & Export",`<ul class="ialist">
    <li>Setup → <b>Speicher &amp; Backup</b>: Backup-Datei speichern (einmal im Monat, z. B. in Google Drive), Excel- oder PDF-Export.</li></ul>`);
  return h+`</div>`}
