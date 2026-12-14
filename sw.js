"use strict";
/* Service worker — MES RECETTES AIR FRYER V0.2.0 PWA
   Hors connexion après le premier chargement.
   Cloisonnement (W08) : préfixe de cache propre à cette application ;
   le nettoyage ne supprime que les anciennes versions de SES caches,
   jamais ceux d’autres applications hébergées sur la même origine.
   Les recettes vivent dans le stockage local, jamais dans ce cache. */
var CACHE_PREFIX = "mes-recettes-air-fryer-";
var CACHE = CACHE_PREFIX + "v0.2.0";
var ASSETS = [
  ".",
  "index.html",
  "app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) { return cache.addAll(ASSETS); })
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
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(event.request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
