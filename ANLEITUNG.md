# Anleitung: Offseason-App pflegen – auch ohne Claude-Abo

App: https://powernozl.github.io/offseason/  ·  Code: https://github.com/Powernozl/offseason

---

## 1. Was läuft ohne Abo weiter?

Alles. Die App hängt nicht an Claude.

| Teil | Wo | Kosten |
|---|---|---|
| App | GitHub Pages (`index.html`) | kostenlos |
| Deine Trainingsdaten | auf deinen Geräten + in deinem Konto (Firebase) | kostenlos |
| Ranglisten-Daten | GitHub-Ablauf „OpenPowerlifting-Daten aktualisieren“, jeden Montag | kostenlos |
| App neu bauen nach Änderungen | GitHub-Ablauf „App bauen“ | kostenlos |

**Wichtig:** Nutzt die App immer über den GitHub-Link oben (bzw. das installierte Icon davon), nicht über den Claude-Link.

---

## 2. Deine Daten – wie sicher sind sie?

**So wird gespeichert:** Jede Eingabe landet sofort auf dem Gerät. Bist du angemeldet, zusätzlich nach Sekundenbruchteilen in deinem Konto. Ein leeres oder veraltetes Gerät kann den Stand im Konto nicht überschreiben.

**Wann könnten Daten verloren gehen?**
- Du bist **nicht angemeldet** und das Handy geht kaputt, wird zurückgesetzt oder du löschst die Browserdaten bzw. die App. → Lösung: angemeldet bleiben.
- Das Firebase-Konto wird gelöscht oder Google stellt den kostenlosen Dienst ein. Sehr unwahrscheinlich, aber möglich. → Lösung: Backup-Datei.

**Darum einmal im Monat:** Setup → *Speicher & Backup* → **Backup-Datei speichern** und z. B. in Google Drive ablegen. Die App erinnert dich nach 30 Tagen.
Die Backup-Datei enthält alles: alle Pläne/Zyklen, Sätze, RPE, m/s, VBT, Körperdaten, Wettkämpfe, Ziele, Einstellungen. Wiederherstellen: dieselbe Stelle → *Backup-Datei wählen*.

**Export zum Weiterarbeiten ohne App** (Setup → Speicher & Backup):
- **Excel-Export** – aufgebaut wie die RNG4-Datei: Blatt *Individualisierung* (1RM je Block), *Woche 1–15* (je Tag: Übung, 1RM, Sätze, Wdh, %, Soll, Gewichtsbereich, Gewicht genutzt, Vorgegebene/Tatsächliche RPE, Est. 1RM, Kommentar, m/s), *RIR - Rechner*, dazu *Alle Sätze*, *VBT-Analyse*, *Körper*, *Wettkämpfe*. Die Prozent-, Gewichtsbereich- und e1RM-Spalten sind Formeln: Trägst du in *Individualisierung* neue 1RM ein, rechnet die Datei weiter.
- **PDF-Export** – öffnet den Druckdialog → „Als PDF speichern“. Enthält alle trainierten Wochen, VBT-Kurven, Wettkämpfe, Körpergewicht.

---

## 3. Viele Änderungen gehen direkt in der App – ganz ohne KI

| Was | Wo in der App |
|---|---|
| Wdh oder RPE einer Übung ändern | Übung → *Infos* bzw. *Video · Sätze · Streichen* → **Plan anpassen** → „ab dieser Woche speichern“ |
| Sätze mehr/weniger | gleiches Menü → **＋ 1 Satz / − 1 Satz** (heute, Rest des Blocks, Rest des Plans) |
| Übung tauschen | Menü → **Übung wechseln** |
| Übung streichen | Menü → **heute streichen** / **ab dieser Woche aus dem Plan** |
| Reihenfolge der Assistenzen | Tab *Übungen* → **Reihenfolge** |
| Eigene Übung anlegen | Tab *Übungen* → **Übungspool** → „eigene Übung“ im jeweiligen Bereich |
| Namen, Cues, Texte ändern | oben **✎ Bearbeiten** → Text antippen |
| Aufwärmübungen | Tab *Übungen* → **Aufwärmen** |
| 1RM, Volumen, Plan-Start | Tab *Setup* bzw. *Pläne* |

---

## 4. Code ändern mit dem kostenlosen Claude

Die App ist in **kleine Dateien** im Ordner `src/` aufgeteilt (jede ca. 1–12 k Tokens). Ein kostenloser Chat schafft so eine Datei problemlos. Beim Speichern setzt GitHub die App automatisch wieder zusammen.

### Schritt für Schritt

1. **Neuen Chat** bei claude.ai starten (pro Thema ein neuer Chat – spart Limit).
2. **Wegweiser schicken:** Öffne https://github.com/Powernozl/offseason/blob/main/src/KARTE.md → oben rechts *Raw* → alles kopieren → mit Vorlage A (unten) in den Chat.
3. Claude sagt dir, **welche Datei** es braucht (z. B. `090_plan.js`).
4. **Datei holen:** `https://github.com/Powernozl/offseason/blob/main/src/090_plan.js` → *Raw* → alles kopieren → in den Chat (oder „Download raw file“ und hochladen).
5. Claude schickt dir die Änderung – am besten als **„Suche diese Stelle … ersetze durch …“** (siehe Vorlage B). Bei kleinen Dateien auch die ganze Datei.
6. **Auf GitHub ändern:** Datei öffnen → Stift-Symbol ✎ (*Edit this file*) → Stelle suchen (Strg+F bzw. im Handy-Browser „Auf Seite suchen“) → ersetzen → unten **Commit changes** → nochmal **Commit changes**.
7. **1–2 Minuten warten.** Im Reiter *Actions* läuft „App bauen“.
   - ✅ grün: fertig. App öffnen → unten erscheint „Neue Version – tippen zum Laden“.
   - ❌ rot: **Nichts ist kaputt** – die App bleibt auf dem alten Stand, weil der Bau vorher prüft, ob der Code fehlerfrei ist. Auf den roten Eintrag tippen → „build“ → Fehlermeldung kopieren → Claude zeigen.
8. **Rückgängig machen:** Datei auf GitHub öffnen → *History* → älteren Stand öffnen → *Raw* → alles kopieren → wie in Schritt 6 einfügen und speichern.

### Vorlage A – Einstieg (mit KARTE.md)

```
Ich habe eine Trainings-Web-App (eine HTML-Datei mit CSS + einem großen <script>, alles globaler Scope),
die in kleine Teil-Dateien unter src/ aufgeteilt ist. Beim Speichern auf GitHub werden alle Teile
in Namensreihenfolge unverändert aneinandergehängt. Unten die KARTE.md mit allen Dateien und Funktionen.

Mein Wunsch: <HIER BESCHREIBEN, z. B. „Bei Kreuzheben-Backoffs soll die Pause 3 statt 2 Sekunden sein“>

Sag mir bitte nur, welche Datei(en) du brauchst – ich schicke sie dir dann.

<KARTE.md HIER EINFÜGEN>
```

### Vorlage B – Änderung anfordern (mit Datei)

```
Hier ist die Datei <DATEINAME>. Bitte ändere: <WUNSCH>.
Antworte so, dass ich es auf GitHub per Suchen & Ersetzen einfügen kann:
für jede Änderung „SUCHE:“ mit einem exakten, eindeutigen Ausschnitt aus der Datei und „ERSETZE DURCH:“ mit dem neuen Text.
Regeln: nichts anderes ändern; keine neuen Bibliotheken; Variablen und Funktionen aus anderen Dateien
weiter benutzen (alles teilt sich einen gemeinsamen Scope); Zustand liegt in S, Einträge in W, speichern mit queue("state"),
neu zeichnen mit render().

<DATEI HIER EINFÜGEN>
```

### Limit sparen

- Immer nur die **eine** nötige Datei schicken, nicht alle.
- „Suchen & Ersetzen“ statt ganzer Datei anfordern – kürzere Antworten.
- Ein Thema pro Chat. Wenn ein Chat lang wird: neuen Chat mit Vorlage A beginnen.
- Das kostenlose Limit setzt sich alle 5 Stunden zurück.

---

## 5. Aufbau des Repositorys

| Pfad | Was |
|---|---|
| `src/` | **Hier wird geändert.** Die App in Teilen, `src/KARTE.md` = Wegweiser |
| `index.html` | fertige App (wird gebaut – nicht von Hand ändern) |
| `app.html` | dieselbe App ohne Konto-/Offline-Teile (Claude-Version, wird gebaut) |
| `data.json`, `version.txt`, `sw.js` | werden gebaut |
| `data/opl.json` | Ranglisten-Daten (montags automatisch) |
| `tools/build.py` | setzt `src/` zusammen und baut die Web-App |
| `tools/split.py` | hat die große Datei einmalig aufgeteilt |
| `tools/pwa_src/` | Bausteine für die Web-App (Anmeldung, Offline, Icons) |
| `.github/workflows/` | die zwei automatischen Abläufe |
| `img/`, `icons/`, `mp/`, `vendor/` | Bilder, Icons, Tiefe-Messer-Modell, Excel-Bibliothek |

Auf dem Computer bauen (optional): `python3 tools/build.py` (braucht Python 3 und Node.js).

---

## 6. Hinweise für Claude (technisch)

- Quelle sind ausschließlich die Dateien `src/NNN_*`. `index.html`/`app.html` werden erzeugt.
- Das ganze Programm ist **ein** `<script>`, eingeschlossen in einen äußeren Block `{ … }`: Die öffnende Klammer steht in `040_start-skript.js`, die schließende am Ende von `600_start.js`. Alle `const`/`let`/`function` dazwischen teilen sich diesen Scope – Funktionen aus anderen Dateien sind direkt nutzbar.
- Geschnitten wurde nur zwischen vollständigen Anweisungen (geprüft): Keine Funktion und kein Ausdruck läuft über eine Dateigrenze.
- Wichtige Bausteine: `plan(w)` baut den Wochenplan; `peek(w,d,k)`/`ex(w,d,k)` lesen/schreiben Einträge; `S` = Zustand/Einstellungen, `W[w]` = Wocheneinträge, `VBT`, `BODY`; `queue("state"|"vbt"|"body"|"w"+w)` speichert; `render()`/`renderPlan()` zeichnet neu; `toast(titel,text)` zeigt Hinweise.
- `build.py` bricht ab, wenn sich das JavaScript nicht übersetzen lässt – so kommt kein kaputter Stand online.
- Neue Teile: Datei mit passender Nummer zwischen zwei bestehenden anlegen (z. B. `095_neu.js`) – die Reihenfolge ergibt sich aus dem Namen.
