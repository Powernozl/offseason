#!/usr/bin/env python3
"""Baut data/opl.json aus dem OpenIPF-Datensatz (gemeinfrei, openpowerlifting.org).
Classic (Raw) Kraftdreikampf, bestes Ergebnis je Heber, ohne Disqualifikationen.
Gruppen: Geschlecht | Verband (bvdk = BVDK-Wettkämpfe + deutsche Lifter bei EPF/IPF, wie die OPL-Rangliste 'BVDK'; ipf = alle IPF-Verbände) | Klasse oder 'all' | Zeitraum (a = alle Jahre, y = letzte 12 Monate)
Werte: DOTS (auf 0,5 gerundet), je Klasse und über alle Klassen, als [Wert, Anzahl] absteigend."""
import csv, io, json, sys, zipfile, urllib.request, datetime, collections, os
URL = "https://openpowerlifting.gitlab.io/opl-csv/files/openipf-latest.zip"
CLS = {"M": ["53", "59", "66", "74", "83", "93", "105", "120", "120+"], "F": ["43", "47", "52", "57", "63", "69", "76", "84", "84+"]}
src = sys.argv[1] if len(sys.argv) > 1 else None
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), "..", "data", "opl.json")
raw = open(src, "rb").read() if src else urllib.request.urlopen(URL, timeout=600).read()
z = zipfile.ZipFile(io.BytesIO(raw))
name = [n for n in z.namelist() if n.endswith(".csv")][0]
rows = []
maxd = ""
with z.open(name) as fh:
    for r in csv.DictReader(io.TextIOWrapper(fh, encoding="utf-8")):
        if r["Event"] != "SBD" or r["Equipment"] != "Raw" or not r["Place"].isdigit() or not r["TotalKg"]:
            continue
        if r["Sex"] not in CLS:
            continue
        try:
            t = float(r["TotalKg"]); d = float(r["Dots"] or 0)
        except ValueError:
            continue
        fed = "BVDK" if (r["Federation"] == "BVDK" or r["Country"] == "Germany") else r["Federation"]
        if r["Federation"] == "BVDK": fed = "BVDK*"
        rows.append((r["Name"], r["Sex"], r["WeightClassKg"], fed, r["Date"], t, d, r["MeetName"], r["Division"]))
        maxd = max(maxd, r["Date"])
cut = (datetime.date.fromisoformat(maxd) - datetime.timedelta(days=365)).isoformat()
best = collections.defaultdict(dict)  # key -> name -> value
for (n, s, c, fed, dt, t, d, mn, dv) in rows:
    for per in ("a", "y"):
        if per == "y" and dt < cut:
            continue
        for sc in ("ipf", "bvdk"):
            if sc == "bvdk" and not fed.startswith("BVDK"):
                continue
            if c in CLS[s] and d > 0:
                k = f"{s}|{sc}|{c}|{per}"
                if d > best[k].get(n, -1): best[k][n] = d
            if d > 0:
                for k in (f"{s}|{sc}|all|{per}", f"X|{sc}|all|{per}"):
                    if d > best[k].get(n, -1): best[k][n] = d
g = {}
for k, m in best.items():
    step = 0.5
    cnt = collections.Counter(round(v / step) * step for v in m.values())
    g[k] = [[round(v, 1), c] for v, c in sorted(cnt.items(), reverse=True)]
# Letzte Deutsche Meisterschaft Classic Aktive (Open) je Klasse: Totals der Plätze
dm = {}
for (n, s, c, fed, dt, t, d, mn, dv) in rows:
    if fed != "BVDK*" or dv != "Open" or "Deutsche Meisterschaft" not in mn and not mn.startswith("DM "):
        continue
    if any(x in mn for x in ("Jugend", "Junior", "Master", "Senior", "Bank", "Kreuzheben", "Equipped")) and "Classic" not in mn and "Aktive" not in mn:
        continue
    k = f"{s}|{c}"
    cur = dm.get(k)
    if cur is None or dt > cur["date"] or (dt == cur["date"] and mn == cur["name"]):
        if cur is None or dt > cur["date"]:
            cur = dm[k] = {"date": dt, "name": mn, "t": []}
        cur["t"].append(t)
for v in dm.values():
    v["t"] = sorted(v["t"], reverse=True)[:10]
# Letzte Landesmeisterschaft Schleswig-Holstein KDK (Classic, Aktive/Open) je Klasse
lm = {}
for (n, s, c, fed, dt, t, d, mn, dv) in rows:
    if fed != "BVDK*" or dv != "Open" or "Landesmeisterschaft Schleswig-Holstein" not in mn or "Bank" in mn or "Kreuzheben" in mn:
        continue
    k = f"{s}|{c}"
    cur = lm.get(k)
    if cur is None or dt > cur["date"]:
        cur = lm[k] = {"date": dt, "name": mn, "t": []}
    if dt == cur["date"]:
        cur["t"].append(t)
for v in lm.values():
    v["t"] = sorted(v["t"], reverse=True)[:5]
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
json.dump({"date": maxd, "file": name.split("/")[-1], "src": "OpenPowerlifting (OpenIPF), gemeinfrei", "g": g, "dm": dm, "lm": lm}, open(out, "w"), separators=(",", ":"))
print("ok", maxd, len(g), "groups", os.path.getsize(out), "bytes")
