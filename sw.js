// Service Worker: hält die Präsentation offline verfügbar (Hörsaal ohne WLAN).
// Seite und Skripte: erst Netz (immer aktuell), sonst Zwischenspeicher. Schrift, Bilder, Video: aus dem Zwischenspeicher.
const V = "sap-c5bda0db6a";
const CORE = ["./", "index.html", "styles.css", "content.js", "welt.js", "app.js", "fonts/Inter.ttf", "manifest.webmanifest",
  "img/gruender-schild.jpg", "img/titel-hintergrund.png", "img/weltkarte-regionen.png", "media/intro-poster.jpg", "media/qr.svg", "media/icon.svg"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.headers.has("range")) return; // Video-Teilanfragen (Safari) direkt ans Netz
  const isStatic = /\/(fonts|img|media)\//.test(r.url);
  if (isStatic) {
    e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { if (res.ok && res.status === 200) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; })));
  } else {
    // Netz zuerst – hängt das WLAN länger als 3 s, kommt die gespeicherte Fassung
    const net = fetch(r).then((res) => { if (res.ok) { const cp = res.clone(); caches.open(V).then((c) => c.put(r, cp)); } return res; });
    const cached = () => caches.match(r).then((hit) => hit || caches.match("index.html"));
    e.respondWith(new Promise((ok) => {
      let done = false; const fin = (x) => { if (!done && x) { done = true; ok(x); } };
      const t = setTimeout(() => cached().then(fin), 3000);
      net.then((res) => { clearTimeout(t); fin(res); }).catch(() => { clearTimeout(t); cached().then((h) => fin(h || Response.error())); });
    }));
  }
});
