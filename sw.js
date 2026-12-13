"use strict";
/* Service worker — MES RECETTES AIR FRYER V0.1.1 PWA
   Met l’application en cache pour le fonctionnement hors connexion.
   Les recettes vivent dans le stockage local du navigateur, jamais dans ce cache :
   une mise à jour de l’application ne touche donc pas aux données. */
var CACHE = "mes-recettes-air-fryer-v0.1.1";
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
        if (key !== CACHE) return caches.delete(key);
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
      /* Réponse immédiate depuis le cache si disponible, mise à jour en arrière-plan. */
      return cached || network;
    })
  );
});
