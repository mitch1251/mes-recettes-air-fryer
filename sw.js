"use strict";
/* Service worker — MES RECETTES AIR FRYER V1.5.2 PWA
   Hors connexion après le premier chargement.
   Cloisonnement (W08) : préfixe de cache propre à cette application ;
   le nettoyage ne supprime que les anciennes versions de SES caches,
   jamais ceux d’autres applications hébergées sur la même origine.
   Les recettes vivent dans le stockage local, jamais dans ce cache. */
var CACHE_PREFIX = "mes-recettes-air-fryer-";
var CACHE = CACHE_PREFIX + "v1.5.2";
var ASSETS = [
  ".",
  "index.html",
  "app.js?v=1.5.2",
  "manifest.webmanifest",
  "icons/icon-192-v148.png",
  "icons/icon-512-v148.png",
  "icons/apple-touch-icon-v148.png",
  "visite.html","guide/1.webp",
  "guide/2.webp",
  "guide/3.webp",
  "guide/d0.webp",
  "guide/d1.webp",
  "guide/d2.webp",
  "guide/d3.webp",
  "guide/s10.webp",
  "guide/s2.webp",
  "guide/s3.webp",
  "guide/s5.webp",
  "guide/s6.webp",
  "guide/s7.webp",
  "guide/s9.webp"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ASSETS.map(function (url) { return new Request(new URL(url, self.registration.scope).href, { cache: "reload" }); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf(CACHE_PREFIX) === 0 && key !== CACHE)
          return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin ||
      !url.href.startsWith(self.registration.scope)) return;
  event.respondWith(
    caches.open(CACHE).then(function (cache) {
      return cache.match(event.request).then(function (cached) {
        // Une génération de cache = une génération de code.
        // Jamais de remplacement en arrière-plan par le cache HTTP.
        if (cached) return cached;
        if (event.request.mode === "navigate" &&
            (url.pathname === new URL(self.registration.scope).pathname ||
             url.pathname === new URL("index.html", self.registration.scope).pathname))
          return cache.match(new URL("index.html", self.registration.scope).href);
        return fetch(event.request, { cache: "no-store" });
      });
    })
  );
});
