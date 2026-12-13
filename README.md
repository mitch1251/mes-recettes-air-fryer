# MES RECETTES AIR FRYER

Mon carnet personnel de recettes.

Application web installable (PWA), pensée d’abord pour iPhone, utilisable aussi sur PC.
Aucun serveur de données, aucun compte : les recettes sont enregistrées localement
sur l’appareil, avec sauvegarde et restauration JSON.

## Version

MES RECETTES AIR FRYER — V0.1.1 PWA (lot 1)

- Accueil et consultation complète des recettes
- Création et modification par rubriques
- Grandes tuiles de cuisson personnalisables (tiroir 1, tiroir 2, poêle…)
- Chronologie manuelle modifiable
- Enregistrement local sur l’appareil
- Sauvegarde JSON complète et restauration JSON contrôlée
- Fonctionnement hors connexion après le premier chargement

## Installation sur iPhone

1. Ouvrir l’adresse de l’application dans Safari.
2. Toucher le bouton Partager.
3. Choisir « Sur l’écran d’accueil », puis « Ajouter ».

## Fichiers

- `index.html` — page et styles
- `app.js` — logique de l’application et recette initiale
- `manifest.webmanifest` — manifeste PWA
- `sw.js` — service worker (hors connexion)
- `icons/` — icônes de l’application
