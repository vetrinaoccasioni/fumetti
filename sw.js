// Service worker Fumetti Bisesi Gianluca — cache leggera per avvio rapido dell'app installata.
// Nota: le librerie esterne (html2canvas e Firebase) arrivano da CDN e non vengono messe in cache qui.
var CACHE = "fumetti-v2";
var PAGINE = [
  "./",
  "./index.html",
  "./privacy.html",
  "./account.html",
  "./style.css",
  "./fumetti.js",
  "./auth.js",
  "./otp.js",
  "./accesso-editor.js",
  "./firebase-config.js",
  "./installa-app.js",
  "./manifest.webmanifest",
  "./logo.webp",
  "./icon-192.png",
  "./icon-512.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(PAGINE); })
      .then(function () { return self.skipWaiting(); })
  );
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copia = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});
