/* Service Worker: macht die App installierbar und offline nutzbar.
   App-Seite und Wochen-Daten: erst Netz (immer aktuell), sonst Speicher.
   Bilder, Schriften, Firebase-Skripte, Erkennungsmodell: erst Speicher, sonst Netz. */
const V = "osl-20261210-083207";
const SHELL = ["./", "index.html", "manifest.webmanifest", "data.json", "img/poster.jpg", "img/poster_week.jpg", "img/poster_block.jpg", "img/kn_mog.jpg", "img/kn_cha.jpg", "img/kn_mon.jpg", "img/kn_feh.jpg", "img/kn_chr.jpg", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png",
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k.startsWith("osl-")).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const netFirst = async req => {
  const c = await caches.open(V);
  try {
    const r = await fetch(req, { cache: "no-store" });
    if (r && r.ok) c.put(req, r.clone());
    return r;
  } catch (_) {
    return (await c.match(req, { ignoreSearch: true })) || (await c.match("index.html")) || Response.error();
  }
};
const cacheFirst = async req => {
  const c = await caches.open(V), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone());
  return r;
};

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  /* Firebase-Login und Datenbank nie abfangen */
  if (/(firestore|identitytoolkit|securetoken|firebaseinstallations)\.googleapis\.com$/.test(u.hostname) || u.hostname.endsWith("firebaseapp.com")) return;
  if (u.origin === location.origin) {
    if (req.mode === "navigate" || u.pathname.endsWith("/") || u.pathname.endsWith("index.html") || u.pathname.endsWith("data.json") || u.pathname.endsWith("opl.json")) { e.respondWith(netFirst(req)); return }
    if (u.pathname.endsWith("version.txt")) return;
    e.respondWith(cacheFirst(req)); return;
  }
  if (/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|www\.gstatic\.com/.test(u.hostname)) { e.respondWith(cacheFirst(req)); return }
});
