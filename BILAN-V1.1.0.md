# MES RECETTES AIR FRYER — V1.1.0 PWA
## Bilan — gestion du temps et progression en mode cuisine

Base exclusive : V1.0.1 publiée et officiellement validée par Michel
(commit de fusion `4574e53` sur `main`). Candidate sur branche
distincte `v1.1.0`, créée depuis `main` ; `main` et GitHub Pages
inchangés, rien publié avant la contre-recette indépendante et
l’autorisation explicite de Michel.

Périmètre strict : T01 à T08 uniquement, sur le mode cuisine
existant du lot 5. Accueil P14 et fiches inchangés hors accès à la
session (bannière de reprise). Format de données 6 inchangé, aucune
migration, aucune dépendance, aucun serveur, aucune intelligence
artificielle embarquée, aucune minuterie multiple, aucune
notification sonore, fonctions au parking non réintroduites.
Maintien facultatif de l’écran allumé préservé sans aucune
évolution de la gestion de mise en veille, libéré à chaque sortie
du mode cuisine. Données fictives uniquement dans les tests ; les
recettes et données personnelles de Michel ne figurent ni dans
l’archive ni dans le dépôt.

## T01 à T08, point par point

- **T01 — Chronomètre général à déclenchement manuel** : carte
  « Temps écoulé » en haut du mode cuisine, bouton
  « Démarrer le chronomètre », puis « Pause » / « Reprendre ».
  Affichage mm:ss (h:mm:ss au-delà d’une heure), mis à jour chaque
  seconde en place, sans réaffichage de l’écran. Un seul
  chronomètre, aucune alerte sonore.
- **T02 — Utilisation complète sans chronomètre** : sans
  démarrage, navigation, confirmation, chronologie et fin de
  session fonctionnent à l’identique ; l’aide le dit explicitement
  (« Facultatif : tu peux cuisiner sans chronomètre »).
- **T03 — Distinction claire** : « Temps écoulé » dans sa carte,
  « Moment prévu » libellé dans la carte d’étape (moment libre de
  la recette, par exemple « 09 min » ou « Assemblage », jamais
  interprété ni recalculé). Aucune mention de retard, aucune
  validation automatique : étape prévue à 9 minutes non réalisée
  à 13:00 démontrée en test, passage et retour libres, confirmation
  ensuite à la main.
- **T04 — Navigation libre** : « ‹ Précédent » / « Suivant › »
  sans aucune validation imposée, plus panneau « Chronologie
  complète » dépliable donnant accès direct à chaque étape
  (moment, intitulé, coche éventuelle), retour possible sur une
  opération non réalisée.
- **T05 — Confirmation manuelle** : « Confirmer : action
  réalisée », état « ✓ Étape terminée », annulable en retouchant.
  Le chronomètre ne confirme jamais rien.
- **T06 — Étape suivante discrète** : ligne « Ensuite : 13 min —
  Retourner » sous la carte, moment et intitulé seulement.
  Réglages de cuisson résumés en chips pastel discrètes
  (tuile, mode, température déjà renseignés, jamais modifiés).
- **T07 — Conservation et reprise** : dès l’entrée en mode
  cuisine, la session devient la session active unique, conservée
  temporairement sous la clé distincte
  `mes-recettes-air-fryer-session-cuisine` (voir mécanisme
  ci-dessous). Quitter le mode, naviguer (fiche, accueil,
  réglages), interrompre ou fermer complètement l’application ne
  l’efface pas : carte « Session de cuisine en cours » sur
  l’accueil et les fiches, avec recette, temps écoulé, étape et
  confirmations, boutons « Reprendre la session » et
  « Terminer la session ». Temps écoulé recalculé depuis
  l’horodatage de démarrage conservé, y compris application
  fermée ; pause conservée telle quelle.
- **T08 — Fin et remise à zéro explicites** : « Terminer la
  session » dans le mode cuisine et sur la carte de reprise,
  toujours après confirmation ; coches, étape et chronomètre
  remis à zéro, clé de session effacée, recette jamais modifiée.
  Annuler la confirmation conserve tout.

## Règles métier

- Aucune étape automatiquement validée par le chronomètre, aucun
  blocage si une étape n’est pas cochée, retour libre sur une
  opération non réalisée.
- Aucune modification automatique des durées, températures ou
  modes ; aucun recalcul automatique de la chronologie ; le moment
  prévu reste le texte libre de la recette.
- Une seule session de cuisine active. Commencer le mode cuisine
  sur une autre recette alors qu’une session est active demande
  confirmation explicite (terminer l’ancienne et commencer la
  nouvelle) ; refuser conserve tout, y compris les coches
  éphémères de la fiche consultée. Aucun effacement silencieux :
  navigation, interruption, fermeture, restauration du carnet et
  même recette devenue absente (corbeille, restauration) conservent
  la session, signalée comme orpheline avec fin explicite possible.
- Aucune modification de la recette originale pendant une session :
  carnet strictement identique avant/après dans les tests, session
  jamais incluse dans les sauvegardes ni les exports JSON.
- Avant l’entrée en mode cuisine, les coches d’ingrédients de la
  fiche restent éphémères comme au lot 5 ; elles rejoignent la
  session conservée dès l’entrée en mode cuisine.
- Session illisible ou d’un autre format : ignorée sans crash et
  sans effacement silencieux, remplacée seulement au démarrage
  explicite d’une nouvelle session. Échec de conservation
  (stockage inaccessible) : signalé dans le mode cuisine, session
  utilisable en mémoire, jamais de blocage.
- Maintien facultatif de l’écran allumé : mécanisme D08/W80-02
  strictement préservé, libéré à la sortie du mode, à la
  navigation et à la fin explicite de session, y compris demande
  encore en cours.

## Mécanisme de session retenu

Réutilisation du mécanisme existant : l’objet de session du lot 5
(coches ingrédients/étapes, étape courante, Wake Lock) est étendu
du chronomètre (`timerStartedAt`, `timerAccumulatedMs`,
`timerRunning`) et d’un état « actif ». À l’activation, un
instantané minimal est écrit sous la clé distincte
`mes-recettes-air-fryer-session-cuisine` : version 1, identifiant
et titre de la recette, étape courante, coches, état du
chronomètre, horodatage de mise à jour. Écriture vérifiée par
relecture (même `storageSet` que le carnet), à chaque changement
(étape, coche, confirmation, démarrage/pause/reprise). Le carnet
(`mes-recettes-air-fryer-v1`), la sauvegarde de sécurité, les
exports et le format 6 sont totalement indépendants. Au démarrage,
la session conservée est relue et assainie (coches et valeurs
validées, valeurs aberrantes écartées) ; le temps écoulé est
recalculé, jamais stocké comme compteur figé. Pause/reprise
retenues car simples avec ce mécanisme (accumulation + horodatage),
sans aucune contrainte ajoutée.

Limites connues du mécanisme, assumées en simplicité : coches et
étape sont repérées par position ; si la recette est modifiée
pendant une session (étapes ou ingrédients réordonnés/supprimés),
la reprise borne l’étape à la chronologie actuelle et les coches
suivent les positions. La session est propre à l’appareil et au
contexte d’ouverture (icône d’écran d’accueil), comme le carnet.

## Parcours obligatoires et résultats

Les 13 parcours sont reproduits sur interface rendue, gestionnaires
réels, horloge simulée, données fictives (recettes « Fictive temps
A/B », étapes 00/09/13/25 min), avec preuve avant sur la référence
V1.0.1 incluse dans l’archive (aucun chronomètre, session effacée
en quittant la fiche) :

1. Sans chronomètre : navigation, confirmation, annulation,
   chronologie, fin — réussi.
2. Démarrage du chronomètre : manuel, affichage 00:00 puis
   écoulé — réussi.
3. Étape 09 min non réalisée à 13:00 : ni validation automatique,
   ni blocage, ni mention de retard, distinction affichée — réussi.
4. Passage à une autre étape sans valider : libre — réussi.
5. Retour à l’étape non réalisée : Précédent et chronologie — réussi.
6. Confirmation et annulation manuelles : bouton décochable — réussi.
7. Interruption et reprise : fiche, accueil, réglages, bannière et
   reprise — réussi.
8. Fermeture complète et réouverture : rechargement sur le même
   stockage, bannière de reprise à l’accueil — réussi.
9. Conservation du temps écoulé et des coches : 15:00 → 18:00
   après navigation, 28:00 après fermeture simulée de 10 minutes,
   coches ingrédients et étapes retrouvées — réussi.
10. Fin et remise à zéro explicites : annulation conserve,
    confirmation efface la clé et repart à zéro — réussi.
11. Absence de modification des recettes : carnet brut strictement
    identique, sauvegarde et export recette sans trace de session,
    format 6 — réussi.
12. Hors connexion : aucun appel réseau ajouté, un seul affichage
    de chronomètre local, cache `mes-recettes-air-fryer-v1.1.0` —
    réussi en simulation.
13. Non-régression : les 341 tests V1.0.1 réexécutés (imports,
    exports, sauvegardes, restaurations, catégories, favoris,
    notes, listes de courses, protections W60/W90, accueil P14,
    W101-01), plus favori/note/liste de courses pendant une session
    active — réussi.

## Tests et preuves

**356/356 tests réussis** : 341 tests V1.0.1 réexécutés (assertions
de version/cache adaptées V1.1.0 ; deux parcours lot 5 adaptés au
nouveau comportement T07/T08 — quitter la fiche conserve désormais
la session, seule la fin explicite remet à zéro — et l’assertion
« aucun chronomètre » devenue « un seul affichage de chronomètre,
aucun réseau », aucune assertion de sécurité ou fonctionnelle
affaiblie, garde anti-doublon verte) + 15 contrôles T01–T08 sur
interface rendue : preuve avant V1.0.1, sans chronomètre,
9 min à 13:00, pause/reprise, navigation et fermeture/réouverture,
indépendance des exports, non-régression pendant session, session
unique refus/accord, fin annulée/confirmée, session illisible,
session orpheline, cibles tactiles ≥ 44 px réellement appliquées
(cascade simulée sur les styles, leçon W101-01), hors connexion.

Suite réexécutée depuis une extraction propre du ZIP livré : sortie
complète dans `preuves/tests-v1.1.0.txt`, historique des preuves
conservé dans `preuves/`. Simulation fidèle (interface rendue,
clics réels dispatchés, stockage, horloge, partage et
presse-papiers simulés) ; aucun navigateur réel dans cet
environnement.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de
données 6, aucune migration dans un sens ni dans l’autre. Une
session de cuisine en cours est simplement abandonnée : la V1.0.1
ignore la clé temporaire, qui ne contient aucune recette ; elle
sera retrouvée telle quelle si la V1.1.0 est réinstallée ensuite,
ou effacée par la fin explicite de session. Exporter une
sauvegarde JSON avant la mise à jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.0,
démarrage/pause/reprise du chronomètre au doigt, temps réel écoulé
application fermée puis rouverte depuis l’icône, reprise de session
après interruption réelle (appel, verrouillage), lisibilité
moment prévu / temps écoulé, chronologie complète, fin de session,
recettes, catégories, corbeille et notes inchangées, maintien de
l’écran allumé réel et sa libération, hors connexion.

## Fichiers pour la future branche `v1.1.0` (créée depuis `main`)

Modifiés : `app.js`, `index.html`, `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md`. Ajout : `BILAN-V1.1.0.md`. Suppression :
`BILAN-V1.0.1.md` (à la racine de la branche). Strictement
inchangés : `manifest.webmanifest`, `icons/`,
`MODELE-RECETTE-JSON.md`, `modele-recette-complete.json`,
`modele-recette-minimale.json`. Tests et preuves dans l’archive
seule, hors dépôt, comme aux missions précédentes. Version
affichée V1.1.0, cache `mes-recettes-air-fryer-v1.1.0`, format de
données 6.
