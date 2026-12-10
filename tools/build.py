#!/usr/bin/env python3
"""Baut die App aus den Teilen in src/.
1. Alle Dateien src/NNN_* in Namensreihenfolge zusammensetzen → app.html (unverändert, Byte für Byte)
2. Daraus die installierbare Web-App bauen → index.html, data.json, version.txt, sw.js
3. Wegweiser src/KARTE.md neu schreiben (welche Datei enthält was)
Aufruf im Repository-Ordner:  python3 tools/build.py"""
import os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
files = sorted(f for f in os.listdir(SRC) if re.match(r"\d{3}_.+\.(html|css|js)$", f))
if not files: raise SystemExit("Keine Teile in src/ gefunden")
app = "".join(open(os.path.join(SRC, f), encoding="utf-8", newline="").read() for f in files)
open(os.path.join(ROOT, "app.html"), "w", encoding="utf-8", newline="").write(app)

# Kurzer Selbsttest: JavaScript muss sich übersetzen lassen
js = re.findall(r"<script>([\s\S]*?)</script>", app)
chk = subprocess.run(["node", "-e", "const fs=require('fs');for(const c of JSON.parse(fs.readFileSync(0,'utf8'))){new Function(c)}"],
                     input=__import__("json").dumps(js), capture_output=True, text=True)
if chk.returncode:
    raise SystemExit("FEHLER im JavaScript – nichts veröffentlicht:\n" + chk.stderr[-1500:])

P = os.path.join(ROOT, "tools", "pwa_src")
r = subprocess.run([sys.executable, os.path.join(P, "build_pwa.py"), os.path.join(ROOT, "app.html"), ROOT, os.path.join(P, "fbcfg.json")])
if r.returncode: raise SystemExit("Web-App-Build fehlgeschlagen")

# ---------- Wegweiser ----------
marker = re.compile(r"/\* -{5,} (.*?) -{5,} \*/")
fn = re.compile(r"^(?:async )?function ([A-Za-z_$][\w$]*)|^(?:const|let) ([A-Za-z_$][\w$]*)\s*=", re.M)
out = ["# Karte der App-Dateien", "",
       "Automatisch erzeugt von `tools/build.py` – nicht von Hand ändern.", "",
       "Die App ist **eine** Datei (`app.html` bzw. `index.html`), die beim Bauen aus diesen Teilen zusammengesetzt wird.",
       "Für eine Änderung brauchst du meist nur **einen** Teil. Suche hier nach dem Stichwort (z. B. „Kniebeuge“, „VBT“, „Export“) oder dem Funktionsnamen.", "",
       "| Datei | Größe | Inhalt |", "|---|---|---|"]
index = []
for f in files:
    t = open(os.path.join(SRC, f), encoding="utf-8").read()
    heads = [h for h in marker.findall(t)]
    names = [a or b for a, b in fn.findall(t)]
    for n in names: index.append((n, f))
    desc = "; ".join(dict.fromkeys(heads)) or {"css": "Aussehen (CSS)", "html": "Seitenaufbau (HTML)", "js": "Programmlogik"}[f.rsplit(".", 1)[1]]
    out.append(f"| `{f}` | {len(t)//1024} KB (~{len(t)//3500}k Tokens) | {desc} |")
out += ["", "## Funktionen → Datei", "", "Wenn Claude eine Funktion nennt, findest du hier die Datei dazu.", ""]
by = {}
for n, f in index: by.setdefault(f, []).append(n)
for f in files:
    if by.get(f): out.append(f"- `{f}`: " + ", ".join(f"`{n}`" for n in sorted(set(by[f]), key=str.lower)))
open(os.path.join(SRC, "KARTE.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print("fertig:", len(files), "Teile →", len(app) // 1024, "KB")
