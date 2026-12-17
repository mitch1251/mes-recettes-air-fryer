# MES RECETTES AIR FRYER — V0.5.1 PWA (candidate)
## Bilan — Correctif ciblé W50-01

Base exclusive : V0.5.0 publiée (commit de fusion
`abda859ba5265f3f285ec2301ad68dd6c9c49a64`). Candidate sur branche distincte
`v0.5.1` ; `main` et GitHub Pages inchangés. Publication uniquement après
autorisation explicite de Michel. Aucune fonctionnalité nouvelle, aucune
migration supplémentaire (format de données 5 inchangé), aucune refonte,
identité graphique inchangée. Import individuel JSON toujours suspendu.

## Anomalie W50-01

Recette réelle sur iPhone de la V0.5.0 : l’application accepte
l’enregistrement d’une température de cuisson de 500 °C sans aucun
avertissement, alors que le contrôle C10 devait refuser toute température
de cuisson supérieure à 400 °C. Les six autres contrôles iPhone sont
validés par Michel.

## Reproduction avant correction (V0.5.0)

Parcours d’interface rendu complet, gestionnaires réels, avant toute
correction :

- Édition d’une recette → rubrique « Réglages de cuisson » → température
  500 → **« Valider la rubrique » : aucune alerte, retour au hub des
  rubriques, brouillon conservant 500 °C**. L’anomalie est reproduite à
  cette étape, exactement « accepté sans avertissement ».
- Le même parcours prolongé jusqu’à « Enregistrer la recette » sur le hub
  déclenche bien l’alerte C10 et n’enregistre rien : le contrôle final,
  lui, fonctionnait — c’est celui que les tests V0.5.0 exerçaient, en
  plaçant la valeur directement dans le brouillon, sans passer par la
  validation de la rubrique.

## Cause exacte

Dans `renderEditTiles` (app.js V0.5.0), les boutons « Valider la
rubrique » (`btn-done`) et « ‹ Rubriques » (`btn-hub`) se contentaient de
collecter la saisie (`collect()`) puis de revenir au hub, **sans exécuter
le contrôle C10** `cookingControlsError`. Ce contrôle n’était appelé que
dans `saveDraft()`, c’est-à-dire à l’enregistrement final depuis le hub.
La validation de la rubrique — l’étape que l’utilisateur perçoit comme
l’enregistrement de ses réglages de cuisson — acceptait donc 500 °C en
silence. Même angle mort pour la température à cœur et la durée
numérique, vérifié par les mêmes parcours.

## Correction

Minimale, sur le contrôle existant, sans mécanisme supplémentaire : dans
`renderEditTiles`, la sortie de la rubrique passe par `leaveToHub()`, qui
collecte la saisie puis exécute le même `cookingControlsError` que
l’enregistrement final. En cas d’erreur : même message court, saisie
conservée à l’écran, retour sur la rubrique « Réglages de cuisson »,
rien d’enregistré, aucune correction automatique. Le contrôle de
l’enregistrement final (`saveDraft`) est inchangé et reste en place.
Diff `app.js` limité à cette fonction et au numéro de version ;
`index.html`, `manifest.webmanifest` et `icons/` strictement inchangés
(diff vérifié), `sw.js` limité au nom de cache `mes-recettes-air-fryer-v0.5.1`.

## Preuves après correction (V0.5.1, interface rendue)

- 500 °C → « Valider la rubrique » : alerte « La température de cuisson
  de « Tiroir 1 » semble invalide (500)… », saisie 500 conservée à
  l’écran, aucun enregistrement ; correction à 200 °C puis validation et
  enregistrement réussis.
- 500 °C → « ‹ Rubriques » : même refus, saisie conservée.
- Température à cœur 500 °C et durées numériques « -5 min » et « 0 » :
  refusées dès la validation de la rubrique, messages existants, saisie
  conservée, rien enregistré — les trois contrôles sont donc
  effectivement exécutés depuis l’interface.
- Bornes explicites et testées : **400 °C pile et 150 °C pile à cœur
  acceptés** (bornes incluses, comme en V0.5.0) ; valeurs réelles
  180/240 °C et 74 °C à cœur acceptées ; durées libres (« environ
  25 min », « 3 à 5 min », « selon la cuisson ») préservées telles
  quelles jusqu’à l’enregistrement.

## Tests

199 tests automatiques réussis (`node tests/tests-v0.5.1.js`, archive
autonome, chemins relatifs, données fictives uniquement) : les 190 tests
de la V0.5.0 réexécutés — seules les assertions de version/cache adaptées
à la V0.5.1, aucune assertion de sécurité affaiblie, garde anti-doublon
et test rendu W30-01 verts — plus 9 tests de régression W50-01, dont la
preuve « avant » exécutée sur la référence V0.5.0 incluse dans l’archive
(`tests/reference/app-v0.5.0.js`) : le test échoue sur la base et passe
sur la candidate. Suite réexécutée depuis une extraction propre du ZIP
livré (voir rapport de livraison).

Limite signalée simplement : essai dans un navigateur réel tenté, mais le
Chromium de cet environnement refuse de démarrer (politique du poste) ;
les preuves reposent donc sur la simulation fidèle — interface rendue,
événements réels dispatchés, parcours d’enregistrement complet jusqu’à
l’alerte ou son absence. Aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : 500 °C refusé dès « Valider la rubrique »
avec message compréhensible et saisie conservée ; température à cœur
volontairement fausse et durée négative refusées de la même façon ;
réglages réels et durées libres toujours acceptés ; ses deux recettes
inchangées ; hors connexion.

## Retour arrière

Format 5 inchangé, même clé de stockage : revenir à la V0.5.0 publiée
(branches conservées) relit le carnet sans perte ni migration, seul le
correctif W50-01 disparaît. Fichiers modifiés pour la future branche
`v0.5.1` : `app.js`, `sw.js`, `README.md`, ajout de ce bilan, suppression
de `BILAN-V0.5.0.md` ; tests et preuves hors dépôt comme aux missions
précédentes.
