#!/usr/bin/env python3
"""Einmalig: teilt die große App-Datei in kleine Teile unter src/ auf.
Die Teile werden von tools/build.py ohne jede Änderung wieder zusammengesetzt (Byte für Byte gleich)."""
import os, re, sys, unicodedata

SRC = sys.argv[1] if len(sys.argv) > 1 else "app.html"
OUT = sys.argv[2] if len(sys.argv) > 2 else "src"
MAXB = 38000  # Zielgröße je Teil (Zeichen) – passt bequem in einen kostenlosen Claude-Chat

s = open(SRC, encoding="utf-8").read()
lines = s.splitlines(keepends=True)
N = len(lines)

def find(pred, start=0):
    for i in range(start, N):
        if pred(lines[i]): return i
    raise SystemExit("nicht gefunden")

i_style = find(lambda l: l.strip() == "<style>")
i_body = find(lambda l: l.strip() == "<body>")
i_script = find(lambda l: l.strip() == "<script>", i_body)
i_send = find(lambda l: l.strip() == "</script>", i_script)
marker = re.compile(r"\s*/\* -{5,} (.*?) -{5,} \*/")

# Schnittstellen (Zeilenindex, an dem ein neuer Teil beginnt) + Titel
cuts = {0: ("kopf", "html"), i_style + 1: ("design-basis", "css"), i_body: ("seitenaufbau", "html"),
        i_script + 1: ("start-skript", "js"), i_send: ("design-themen", "css")}
for i in range(i_script + 1, i_send):
    m = marker.match(lines[i])
    if m: cuts[i] = (m.group(1), "js")
order = sorted(cuts)

def slug(t):
    t = t.replace("ä", "ae").replace("ö", "oe").replace("ü", "ue").replace("Ä", "Ae").replace("Ö", "Oe").replace("Ü", "Ue").replace("ß", "ss")
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode()
    t = re.sub(r"\(.*?\)", "", t); t = re.sub(r"[^A-Za-z0-9]+", "-", t).strip("-").lower()
    return "-".join(t.split("-")[:4]) or "teil"

parts = []
for k, a in enumerate(order):
    b = order[k + 1] if k + 1 < len(order) else N
    title, ext = cuts[a]
    chunk = lines[a:b]
    # zu große Abschnitte an guten Zeilengrenzen weiter teilen
    cur, size, sub = [], 0, 1
    def flush():
        global cur, size, sub
        if cur:
            parts.append((slug(title) + ("" if sub == 1 else f"-{sub}"), ext, "".join(cur))); sub += 1
        cur, size = [], 0
    for j, l in enumerate(chunk):
        if len(l) > 15000:  # sehr lange Zeile (Plandaten, eingebettetes Bild) → eigene Datei
            flush(); t0 = title
            nm = re.match(r"\s*(?:const|let) ([A-Za-z_$][\w$]*)", l)
            parts.append((slug(title) + ("-bild" if "base64," in l else "-daten" + ("-" + nm.group(1).lower() if nm else "")), ext, l)); continue
        good = re.match(r"(function |async function |const |let |document\.addEventListener|/\*|<style>|\.|[a-z#@])", l)
        if size > MAXB and good: flush()
        cur.append(l); size += len(l)
    flush()

os.makedirs(OUT, exist_ok=True)
for f in os.listdir(OUT):
    if re.match(r"\d{3}_", f): os.remove(os.path.join(OUT, f))
for n, (name, ext, txt) in enumerate(parts):
    open(os.path.join(OUT, f"{n*10:03d}_{name}.{ext}"), "w", encoding="utf-8", newline="").write(txt)
joined = "".join(p[2] for p in parts)
assert joined == s, "Zusammensetzen ergibt nicht exakt das Original!"
print(len(parts), "Teile, größter:", max(len(p[2]) for p in parts), "Zeichen")
