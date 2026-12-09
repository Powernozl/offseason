#!/usr/bin/env python3
"""Baut aus der Claude-App (app/index.html) die installierbare Web-App (pwa/).
Aufruf: python3 build_pwa.py <quelle index.html> <zielordner> [firebase-config.json]"""
import sys, re, json, subprocess, time, os, shutil

src, out = sys.argv[1], sys.argv[2]
cfg = open(sys.argv[3]).read().strip() if len(sys.argv) > 3 and os.path.exists(sys.argv[3]) else "null"
s = open(src, encoding="utf-8").read()
VER = time.strftime("%Y%m%d-%H%M%S")

def rep(old, new, cnt=1):
    global s
    n = s.count(old)
    if n != cnt:
        raise SystemExit(f"{n}x gefunden: {old[:90]!r}")
    s = s.replace(old, new)

# ---------- Wochen-Daten (OPLD, LREC, CAL0) nach data.json ----------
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
    lit = literal(name)
    js = subprocess.run(["node", "-e", f"process.stdout.write(JSON.stringify((function(){{return {lit}}})()))"], capture_output=True, text=True)
    if js.returncode: raise SystemExit(js.stderr)
    data[name] = json.loads(js.stdout)
    rep(f"const {name}=", f"let {name}=")
data["_v"] = VER

# ---------- Kopf: Manifest, Icons, Firebase ----------
rep('<meta name="viewport" content="width=device-width,initial-scale=1">',
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
    '<meta name="theme-color" content="#121316">\n<link rel="manifest" href="manifest.webmanifest">\n'
    '<link rel="icon" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">\n'
    '<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n'
    '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<meta name="apple-mobile-web-app-title" content="Offseason">\n'
    '<script src="https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js"></script>\n'
    '<script src="https://www.gstatic.com/firebasejs/10.12.5/firebase-auth-compat.js"></script>\n'
    '<script src="https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js"></script>')
s = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', s)
s = re.sub(r'<link rel="artifact-thumbnail"[^>]*>\n?', '', s)
# Safe-Area (Notch/Statusleiste im Vollbild)
i = s.index('</style>')
s = s[:i] + ('\nbody{padding-top:env(safe-area-inset-top)}'
 '.login{position:fixed;inset:0;z-index:20000;display:none;place-items:center;padding:20px;background:rgba(10,10,12,.92);backdrop-filter:blur(4px)}.login.show{display:grid}'
 '.login .lc{width:min(380px,100%);background:var(--card);color:var(--ink);border-top:4px solid var(--acc);padding:22px 20px;box-shadow:0 12px 40px rgba(0,0,0,.5)}'
 '.login h2{margin:0 0 4px;font:400 34px/1 var(--cond);text-transform:uppercase}.login p{margin:6px 0 14px;color:var(--mut);font-size:14px}'
 '.login input{width:100%;min-height:46px;font-size:16px;margin:0 0 10px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}'
 '.login .lb{display:grid;gap:8px;margin-top:4px}.login .lb .btn{width:100%;min-height:46px}.login .lerr{color:var(--acc);font-size:14px;min-height:1.2em;margin:0 0 6px}'
 '.login .lnk{display:block;margin:12px auto 0}'
 '.updb{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:19000;display:none;background:var(--acc);color:#fff;border:0;border-radius:999px;padding:12px 18px;font:700 15px Inter,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);cursor:pointer}.updb.show{display:block}\n') + s[i:]

# ---------- Speicherort: Firebase statt Claude ----------
a = s.index("(async()=>{\n  try{\n    for(let i=0;i<30&&!(window.claude&&window.claude.use)")
b = s.index("})();", a) + len("})();")
START = r'''/* ---------- Konto & Synchronisierung (Firebase) ---------- */
const FBCFG=__FBCFG__,APPV="__APPV__";let ACCT=null,AUTH=null;
function fsWrap(fs){return{doc:p=>{const r=fs.doc(p);return{
  get:async()=>{const x=await r.get();const d=x.exists?x.data():null;return{exists:!!d,data:()=>d&&typeof d.j==="string"?JSON.parse(d.j):d}},
  set:async v=>r.set({j:JSON.stringify(v),t:Date.now()})}}}}
function loginShow(on){let el=$("login");if(!el){el=document.createElement("div");el.id="login";el.className="login";el.innerHTML=`<div class="lc" role="dialog" aria-label="Anmelden"><h2>Anmelden</h2><p>Mit deinem Konto sind Handy und iPad synchron.</p>
  <input id="lgE" type="email" autocomplete="username" placeholder="E-Mail" aria-label="E-Mail"><input id="lgP" type="password" autocomplete="current-password" placeholder="Passwort (mind. 6 Zeichen)" aria-label="Passwort">
  <div class="lerr" id="lgErr"></div><div class="lb"><button class="btn" id="lgIn">Anmelden</button><button class="btn sec" id="lgNew">Neues Konto erstellen</button></div>
  <button class="lnk" id="lgPw">Passwort vergessen?</button><button class="lnk" id="lgSkip">Ohne Konto weiter (nur dieses Gerät)</button></div>`;document.body.appendChild(el)}
  el.classList.toggle("show",!!on)}
const AERR={"auth/invalid-email":"Die E-Mail-Adresse ist ungültig.","auth/missing-password":"Bitte ein Passwort eingeben.","auth/weak-password":"Das Passwort braucht mindestens 6 Zeichen.","auth/email-already-in-use":"Für diese E-Mail gibt es schon ein Konto – bitte anmelden.","auth/invalid-credential":"E-Mail oder Passwort stimmt nicht.","auth/wrong-password":"E-Mail oder Passwort stimmt nicht.","auth/user-not-found":"Kein Konto mit dieser E-Mail.","auth/network-request-failed":"Keine Verbindung – bitte mit Internet erneut versuchen.","auth/too-many-requests":"Zu viele Versuche – bitte kurz warten."};
document.addEventListener("click",async e=>{const t=e.target.closest("#lgIn,#lgNew,#lgPw,#lgSkip,#lgOut");if(!t)return;const em=($("lgE")||{}).value||"",pw=($("lgP")||{}).value||"",er=$("lgErr");
  try{if(t.id==="lgSkip"){try{localStorage.setItem("osl:nologin","1")}catch(_){}loginShow(false);return}
    if(t.id==="lgOut"){if(AUTH){await AUTH.signOut()}try{localStorage.removeItem("osl:nologin")}catch(_){}location.reload();return}
    if(!AUTH){er.textContent="Anmeldung gerade nicht verfügbar.";return}
    if(t.id==="lgPw"){if(!em){er.textContent="Bitte zuerst die E-Mail eintragen.";return}await AUTH.sendPasswordResetEmail(em.trim());er.textContent="E-Mail zum Zurücksetzen ist unterwegs.";return}
    er.textContent="…";if(t.id==="lgNew")await AUTH.createUserWithEmailAndPassword(em.trim(),pw);else await AUTH.signInWithEmailAndPassword(em.trim(),pw);er.textContent=""}
  catch(x){er.textContent=AERR[x&&x.code]||("Fehler: "+(x&&x.message||x))}});
(async()=>{
  if(!window.firebase||!FBCFG){status("Nur auf diesem Gerät gespeichert");return}
  try{firebase.initializeApp(FBCFG);AUTH=firebase.auth();const fs=firebase.firestore();try{await fs.enablePersistence({synchronizeTabs:true})}catch(_){}
    AUTH.onAuthStateChanged(async u=>{
      if(u){loginShow(false);db=fsWrap(fs);uid=u.uid;ACCT=u.email;mode="db";window.FSR=fs;window.FBUID=u.uid;status("Synchronisiere …");
        const t=setTimeout(()=>status("Server antwortet nicht – lokal weiter"),10000);await loadRemote();clearTimeout(t);
        /* neues Konto: was auf diesem Gerät liegt, hochladen */
        try{const st=await db.doc("data/users/"+uid+"/state").get();if(!st.exists){queue("state");queue("vbt");queue("body");for(let w=1;w<=15;w++)if(W[w]&&Object.keys(W[w]).length)queue("w"+w)}}catch(_){}
        status(RESTORED?"Daten von diesem Gerät wiederhergestellt ✓":"Synchronisiert ✓");render();try{if(S.prof&&S.prof.name&&(!S.prof.uid||S.prof.uid===u.uid)){if(!S.prof.uid){S.prof.uid=u.uid;queue("state")}bdEnsureCode().then(()=>bdPublish(true))}bdLoad(true)}catch(_){}}
      else{db=null;uid=null;ACCT=null;mode="local";window.FSR=null;window.FBUID=null;status("Nicht angemeldet – nur auf diesem Gerät");let skip=false;try{skip=!!localStorage.getItem("osl:nologin")}catch(_){}if(!skip)loginShow(true);render()}});
  }catch(e){console.warn(e);status("Nur auf diesem Gerät gespeichert")}
  document.addEventListener("visibilitychange",async()=>{if(document.visibilityState==="visible"&&db&&!Object.values(busy).some(Boolean)&&!Object.values(timers).some(Boolean)){await loadRemote();render()}});
})();
/* ---------- Wochen-Daten (Rangliste, Rekorde, Kalender) aus data.json ---------- */
let DATA_READY=false;
(async()=>{try{const r=await fetch("data.json",{cache:"no-store"});if(r.ok){const d=await r.json();if(d.OPLD)OPLD=d.OPLD;if(d.LREC)LREC=d.LREC;if(d.CAL0)CAL0=d.CAL0}}catch(_){}DATA_READY=true;try{render()}catch(_){}})();
/* ---------- App-Update ---------- */
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{})}
async function verCheck(){try{const r=await fetch("version.txt",{cache:"no-store"});if(!r.ok)return;const v=(await r.text()).trim();if(v&&v!==APPV){let b=$("updb");if(!b){b=document.createElement("button");b.id="updb";b.className="updb";b.textContent="Neue Version – tippen zum Laden";b.onclick=async()=>{try{const rg=await navigator.serviceWorker.getRegistration();if(rg)await rg.update()}catch(_){}await flushAll();location.reload()};document.body.appendChild(b)}b.classList.add("show")}}catch(_){}}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")verCheck()});setInterval(verCheck,30*60*1000);setTimeout(verCheck,4000);'''
START = START.replace("__FBCFG__", cfg).replace("__APPV__", VER)
s = s[:a] + START + s[b:]

# Rekord- und Ranglisten-Meldungen erst, wenn die aktuellen Wochen-Daten geladen sind (keine falschen Meldungen mit älteren Daten)
rep('function lrCheck(){try{if(typeof LREC==="undefined")return;', 'function lrCheck(){try{if(typeof LREC==="undefined"||!DATA_READY)return;')
rep('function rankCheck(){if(tab!=="saison")return;', 'function rankCheck(){if(tab!=="saison"||!DATA_READY)return;')

# Bild speichern: normaler Download statt Claude-Funktion
rep('async function dlSave(filename,data){const C=window.claude&&window.claude.use?window.claude:null;const dl=C?await C.use("downloads"):null;if(!dl)throw new Error("Speichern ist in dieser Ansicht nicht verfügbar");return dl.save({filename,data})}',
    'async function dlSave(filename,data){const blob=data instanceof Blob?data:new Blob([data]);const f=new File([blob],filename,{type:blob.type||"application/octet-stream"});'
    'try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==="AbortError")return}'
    'const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}')


# Backup: Datei laden + toleranter Import
rep('<button class="btn sec" id="imp">Backup laden</button></div>',
    '<button class="btn sec" id="imp">Backup laden</button></div><p style="margin-top:8px"><label class="btn sec" style="display:inline-block;cursor:pointer">Backup-Datei wählen<input type="file" id="impF" style="display:none"></label></p>')
rep('const o=JSON.parse($("io").value);if(!o.S||!o.W)throw 0;',
    'const raw=$("io").value,a=raw.indexOf("{"),z=raw.lastIndexOf("}");const o=JSON.parse(raw.slice(a,z+1));if(!o.S||!o.W)throw 0;delete o.S._t;delete o.S._base;')
s = s.replace("/* ---------- Start ---------- */", 'document.addEventListener("change",e=>{if(e.target.id!=="impF"||!e.target.files[0])return;const f=e.target.files[0];f.text().then(t=>{$("io").value=t;$("imp").click()}).catch(()=>{$("ioMsg").textContent="Datei nicht lesbar."})});\n/* ---------- Start ---------- */',1)

rep('$("ioMsg").textContent="Backup geladen.";render()', 'render();setTimeout(()=>{const m=$("ioMsg");if(m)m.innerHTML="<b style=\\"color:#3fb950\\">Backup geladen ✓</b>"},60)')
# Setup-Text: Konto statt Claude
rep('${mode==="db"?"Deine Einträge werden in deinem Claude-Konto gespeichert und sind am Handy und iPad gleich. Nur du siehst sie.":"Speicherung im Konto gerade nicht verfügbar (z. B. nicht angemeldet). Einträge liegen nur in diesem Browser."}',
    '${mode==="db"?`Angemeldet als <b>${esc(ACCT||"")}</b>. Deine Einträge sind auf Handy und iPad gleich – nur du siehst sie.`:"Nicht angemeldet – Einträge liegen nur auf diesem Gerät."}</p><p><button class="btn sec" id="lgOut">${mode==="db"?"Abmelden":"Anmelden"}</button> <small class="meta">Version ${APPV}</small>')

os.makedirs(out, exist_ok=True)
open(os.path.join(out, "index.html"), "w", encoding="utf-8").write(s)
json.dump(data, open(os.path.join(out, "data.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
open(os.path.join(out, "version.txt"), "w").write(VER + "\n")
sw = open(os.path.join(os.path.dirname(__file__), "sw.js")).read().replace("__APPV__", VER)
open(os.path.join(out, "sw.js"), "w").write(sw)
print("gebaut", VER)
