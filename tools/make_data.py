#!/usr/bin/env python3
"""Erzeugt data.json (OPLD, LREC, CAL0) aus der index.html der Claude-Version.
Aufruf: python3 tools/make_data.py <claude-index.html> <data.json>"""
import json, subprocess, sys, datetime
src, dst = sys.argv[1], sys.argv[2]
s = open(src, encoding="utf-8").read()
def literal(name):
    i = s.index(f"const {name}=") + len(f"const {name}=")
    op = s[i]; cl = {"{": "}", "[": "]"}[op]; d = 0; k = i; ins = None; esc = False
    while True:
        c = s[k]
        if ins:
            if esc: esc = False
            elif c == "\\": esc = True
            elif c == ins: ins = None
        elif c in "\"'`": ins = c
        elif c == op: d += 1
        elif c == cl:
            d -= 1
            if d == 0: break
        k += 1
    return s[i:k + 1]
data = {}
for name in ("OPLD", "LREC", "CAL0"):
    js = subprocess.run(["node", "-e", f"process.stdout.write(JSON.stringify((function(){{return {literal(name)}}})()))"], capture_output=True, text=True)
    if js.returncode: raise SystemExit(js.stderr)
    data[name] = json.loads(js.stdout)
if not data["LREC"].get("m", {}).get("Aktive") or not data["CAL0"]:
    raise SystemExit("Daten unvollständig – data.json nicht geschrieben")
data["_v"] = datetime.date.today().isoformat()
json.dump(data, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("data.json:", {k: (len(v) if hasattr(v, "__len__") else v) for k, v in data.items()})
