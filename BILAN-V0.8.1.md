# MES RECETTES AIR FRYER — V0.8.1 PWA (candidate corrective)
## Bilan — W80-01 et W80-02, et rien d’autre

Base exclusive : candidate V0.8.0 (branche `v0.8.0`, commits
`3d98a44` et `c3b46d1` ; `main` reste la V0.7.0 publiée `d7f5ac2`).
Candidate sur branche distincte `v0.8.1`, créée depuis `v0.8.0` ;
`main` et GitHub Pages inchangés, aucune publication sans
contre-recette indépendante et autorisation explicite de Michel.
Lot 6 suspendu. Aucune nouvelle fonctionnalité, aucune refonte,
aucune migration, aucune dépendance, format de données 5 inchangé,
identité graphique conservée, hors connexion conservé. Impression
et PDF maintenus au parking, non retouchés hors non-régression.

## W80-01 — Position de défilement en cochant un ingrédient

Reproduction avant correction, sur la référence V0.8.0 incluse dans
l’archive (`tests/reference/app-v0.8.0.js`) : fiche défilée à la
position 640 (simulation), clic réel sur une case d’ingrédient,
position ramenée à 0 — le gestionnaire re-rendait toute la fiche
(`renderRecipe`, qui repart en haut par `window.scrollTo(0, 0)`).

Correction, au plus simple : le clic met à jour la seule case en
place (classe `done`, `aria-pressed`, coche ✓, libellé accessible),
sans re-rendu de la fiche. Coches de session, groupes, quantités et
recette originale inchangés.

Résolution démontrée : cocher dans le premier groupe, cocher dans
le groupe « Légumes », décocher — position conservée à 640 à chaque
appui, mêmes éléments mis à jour en place, carnet en mémoire et
stockage strictement identiques avant/après.

## W80-02 — Demandes Wake Lock simultanées et libération garantie

Reproduction avant correction, sur la référence V0.8.0, promesses
contrôlées : trois appuis rapides sur le bouton de maintien pendant
qu’une demande `navigator.wakeLock.request` est en attente
produisent trois demandes simultanées ; à l’octroi, chaque verrou
écrase le précédent dans la session, et à la sortie du mode cuisine
seul le dernier est libéré — les deux premiers restent actifs,
orphelins. La désactivation pendant une demande en cours était en
outre impossible : le bouton relançait une demande au lieu
d’éteindre l’option. Précision honnête : la sortie pendant une
demande unique en cours libérait déjà le verrou à l’octroi en
V0.8.0 ; le défaut confirmé est la concurrence et ses orphelins.

Correction, au plus simple : une seule demande en vol à la fois
(état « demande en cours » gardé dans la session) ; appuis rapides,
bascules oui/non/oui et retour au premier plan pendant l’attente
réutilisent la même demande. Désactivation possible pendant la
demande. Libération systématique à chaque sortie du mode cuisine
(Quitter, retour à la fiche, navigation, fin de session) et, si le
verrou n’est accordé qu’après la sortie ou la désactivation,
libération immédiate dès l’octroi. Refus accordé après la sortie :
aucun état « refusé » fantôme. Bouton cohérent pendant l’attente
(« oui », `aria-pressed`), redemande au retour au premier plan
seulement si l’option est toujours activée et le mode toujours
actif, jamais bloquant si indisponible ou refusé.

Résolution démontrée, promesses contrôlées : demande unique malgré
bascules rapides et événement de visibilité ; sortie pendant
demande en cours puis octroi, aucun verrou actif ensuite ;
désactivation pendant demande en cours, verrou libéré à l’octroi,
mode toujours utilisable ; refus après sortie sans fantôme ; fin de
session pendant demande en cours, verrou libéré ; trois cycles
entrée/sortie répétés, une demande par cycle, aucun verrou
orphelin, carnet intact.

## Tests

283 tests automatiques réussis (`node tests/tests-v0.8.1.js`,
archive autonome, chemins relatifs) : les 275 tests de la V0.8.0
réexécutés — assertions de version/cache adaptées V0.8.1, une
assertion B04 adaptée à la mise à jour en place (coche vérifiée sur
l’élément rendu plutôt que dans le HTML re-rendu, même exigence),
aucune assertion de sécurité affaiblie, garde anti-doublon (aucune
définition dupliquée) et tests rendus W30-01/W50-01/W60 verts,
import/export et impression W70-01 en non-régression — plus 8
contrôles W80 : 2 preuves avant sur la référence V0.8.0 (anomalies
reproduites) et 6 démonstrations après sur la candidate, parcours
réels sur interface rendue et gestionnaires réels, données
fictives uniquement. Suite réexécutée depuis une extraction propre
du ZIP livré (voir rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède
est exécuté en simulation fidèle (interface rendue, clics réels
dispatchés, position de défilement et promesses Wake Lock
contrôlées) ; aucun navigateur n’est disponible dans cet
environnement, aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : cocher et décocher des ingrédients
au milieu d’une fiche longue sans perdre sa place ; appuis rapides
sur « Garder l’écran allumé », sortie du mode cuisine aussitôt
après activation (l’écran doit pouvoir s’éteindre normalement
ensuite), désactivation pendant l’attente ; le reste du lot 5 et
des fonctions validées inchangé, recettes/catégories/corbeille
inchangées, hors connexion.

## Retour arrière

Format 5 et clé de stockage inchangés, aucune donnée de session
persistée : revenir à la V0.8.0 (branches conservées) relit le
carnet sans perte ni migration ; seules les deux anomalies
réapparaissent. Fichiers pour la future branche `v0.8.1` (créée
depuis `v0.8.0`) : `app.js`, `sw.js`, `README.md` modifiés, ajout de
`BILAN-V0.8.1.md`, suppression de `BILAN-V0.8.0.md` ; `index.html`,
`manifest.webmanifest`, `icons/` et les modèles JSON officiels
(`modele-recette-complete.json`, `modele-recette-minimale.json`,
`MODELE-RECETTE-JSON.md`) strictement inchangés ; tests et preuves
hors dépôt comme aux missions précédentes.
