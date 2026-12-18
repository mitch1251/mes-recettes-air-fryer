# MES RECETTES AIR FRYER — V1.1.1 PWA
## Bilan — corrective W110-01 à W110-04

Base exclusive : candidate V1.1.0, branche `v1.1.0`, commit
`bb1f86660f5981720dd00fb64b09a9dd3e8c6d78` (gestion du temps et
progression en mode cuisine T01 à T08, depuis la V1.0.1 publiée
`4574e53` sur `main`). Candidate V1.1.1 sur branche distincte
`v1.1.1`, créée depuis `main` comme les candidates précédentes ;
`main` et GitHub Pages inchangés, rien publié avant la contre-recette
indépendante et l’autorisation explicite de Michel.

Périmètre strict : uniquement les quatre anomalies confirmées lors de
la contre-recette indépendante de la V1.1.0. Chronomètre,
pause/reprise, gestion de la veille (Wake Lock) et ergonomie
inchangés en dehors des corrections nécessaires. Format de données 6
inchangé, aucune migration, aucune dépendance, aucune nouvelle
fonctionnalité, mécanismes de sécurité existants (W60/W90, W101-01)
conservés, fonctions au parking non réintroduites. Données fictives
uniquement dans les tests ; les recettes et données personnelles de
Michel ne figurent ni dans l’archive ni dans le dépôt.

Décision consignée — pause/reprise du chronomètre conservée telle
qu’implémentée en V1.1.0, sans aucun changement de code : en
situation réelle, une interruption avant mise en cuisson ou entre
deux opérations rendrait les moments prévus inutilisables et le
chronomètre contraignant sans pause ; les applications de cuisine
font de la pause/reprise la norme pour leurs minuteurs ; le risque
(l’aliment, lui, ne se met pas en pause) est contenu parce que la
pause est uniquement manuelle et délibérée, l’état « en pause » est
affiché, la reprise est explicite, aucune alerte ni validation
automatique ne dépend du chronomètre, et le moment prévu reste
affiché inchangé.

## Les quatre anomalies, avant / après

Chaque anomalie est reproduite avant correction sur la référence
V1.1.0 incluse dans l’archive (`tests/reference/app-v1.1.0.js`),
parcours réel sur interface rendue, puis démontrée résolue après.

- **W110-01 — Cohérence des confirmations.** Avant : coches et
  étape repérées par position ; après réorganisation des ingrédients
  et de la chronologie, la coche et le « ✓ Étape terminée »
  suivaient les positions et étaient attribués à un autre ingrédient
  et à une autre étape, sans aucun signalement. Après : la session
  conserve une empreinte simple du seul contenu auquel les coches se
  rapportent — lignes d’ingrédients et étapes de la chronologie
  (moment, intitulé, texte). Si ce contenu a changé
  (modification, réorganisation ou restauration de la recette), la
  session est déclarée incompatible : ni étape, ni confirmations, ni
  coches d’ingrédients ne sont affichées sur les nouvelles
  positions, la reprise directe est refusée, et le cuisinier décide
  explicitement — « Reprendre, coches remises à zéro » (coches et
  étape repartent à zéro, chronomètre conservé) ou « Terminer la
  session » ; sans décision, la session est conservée telle quelle.
  Aucun mécanisme de rapprochement ou de recalcul des coches.
  Périmètre exact de la détection : seuls les ingrédients et la
  chronologie déclenchent l’incompatibilité ; titre, tuiles et
  réglages, note, favori, catégories, prix et statut peuvent changer
  pendant une session sans rien bloquer (favori et note démontrés en
  test, restauration modifiant une étape détectée). Une session
  d’avant W110-01, sans empreinte, avec une progression existante,
  est traitée de même (attribution invérifiable) ; sans progression,
  l’empreinte est adoptée à la reprise.
- **W110-02 — Échec d’effacement.** Avant : `removeItem` en échec
  était avalé en silence, la fin de session était annoncée
  « terminée et remise à zéro », et la session réapparaissait à la
  réouverture. Après : l’effacement est tenté et vérifié par
  relecture avant tout changement d’état, comme les écritures. Refus
  du stockage ou effacement silencieux sans effet : l’échec est
  signalé clairement (« n’a pas pu être effacée… toujours active et
  n’est pas terminée »), la session reste active et affichée comme
  telle, aucun message de fin, et « Terminer la session » reste
  disponible pour un nouvel essai, démontré réussi ensuite sans
  réapparition après réouverture. Commencer une session sur une
  autre recette avorte de même si l’ancienne ne peut pas être
  effacée : rien n’est commencé ni écrasé.
- **W110-03 — Échec de lecture.** Avant : lecture de la clé session
  en échec au démarrage, la session conservée était invisible, et
  démarrer le mode cuisine l’écrasait en silence ; une session
  illisible était remplacée au premier démarrage sans que le
  cuisinier sache qu’elle existait. Après, même principe que
  W60-03/W90-01 pour le carnet : session non lue ou illisible
  signalée par une carte dédiée, conservée telle quelle, et aucune
  écriture de session — filet central dans `persistCookingSession`
  et garde à l’entrée du mode cuisine — tant qu’une relecture
  réussie n’a pas constaté son état réel. La tentative de démarrage
  déclenche la relecture ; si elle réussit, l’état réel est adopté
  et affiché, l’action bloquée n’est jamais rejouée automatiquement,
  le cuisinier refait son geste (reprise démontrée ensuite). Le
  contenu constaté illisible ne peut partir que par effacement
  explicite et confirmé, lui-même vérifié (W110-02). Même blocage si
  la relecture de vérification après une écriture de session échoue :
  état incertain, aucune autre écriture, relecture adoptant l’état
  réel démontrée.
- **W110-04 — Échec d’enregistrement.** Avant : modification de
  session non conservée signalée seulement dans le mode cuisine ;
  cocher un ingrédient sur la fiche échouait sans aucun
  avertissement visible. Après : avertissement immédiat et durable
  (« Modification de session n’a pas pu être conservée… »), présent
  dans le DOM de la fiche, de l’accueil et du mode cuisine, affiché
  en place dès l’échec — y compris au toucher d’une coche sur la
  fiche, sans réaffichage ni perte de position — et persistant à la
  navigation tant qu’un enregistrement réussi ne l’a pas levé.
  Bouton « Réessayer l’enregistrement » (cible ≥ 44 px réellement
  appliquée) ; disparition démontrée après enregistrement réussi,
  session alors conservée avec toutes ses coches. La cuisine n’est
  pas bloquée pour autant, sauf le blocage W110-03 quand la lecture
  elle-même est en cause.

## Intégrité et non-régression

Recettes, carnet, sauvegardes et exports JSON vérifiés : session
toujours indépendante sous sa clé distincte
`mes-recettes-air-fryer-session-cuisine`, empreinte jamais incluse
dans la sauvegarde complète ni dans l’export individuel, format 6,
carnet strictement inchangé par les sessions et par les corrections.
Les 356 tests de la V1.1.0 sont réexécutés (assertions de
version/cache adaptées V1.1.1 ; le parcours « session illisible »
adapté au comportement W110-03 plus strict — signalement et
effacement explicite au lieu du remplacement au démarrage — aucune
assertion de sécurité ou fonctionnelle affaiblie, garde
anti-doublon verte), plus 13 contrôles ciblés W110-01 à W110-04 et
intégrité : 4 reproductions avant sur la référence V1.1.0, 9
démonstrations après sur interface rendue, échecs de stockage ciblés
sur la seule clé session (lecture, écriture, effacement refusé et
effacement silencieux sans effet).

**369/369 tests réussis**, suite réexécutée depuis une extraction
propre du ZIP livré, sortie complète dans
`preuves/tests-v1.1.1.txt`, historique des preuves conservé.
Simulation fidèle (interface rendue, clics réels dispatchés,
stockage, horloge, partage et presse-papiers simulés) ; aucun
navigateur réel dans cet environnement.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de données
6, aucune migration dans un sens ni dans l’autre. Une session de
cuisine en cours est simplement abandonnée : la V1.0.1 ignore la clé
temporaire, qui ne contient aucune recette ; elle sera retrouvée
telle quelle si la V1.1.1 est réinstallée ensuite (empreinte
comprise), ou effacée par la fin explicite de session. Exporter une
sauvegarde JSON avant la mise à jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.1,
chronomètre démarrage/pause/reprise au doigt, temps réel écoulé
application fermée puis rouverte depuis l’icône, reprise après
interruption réelle, session incompatible après modification d’une
recette (décision coches à zéro ou fin), avertissements de session
en situation réelle si le stockage refuse, lisibilité, recettes,
catégories, corbeille et notes inchangées, maintien de l’écran
allumé réel et sa libération, hors connexion.

## Fichiers pour la future branche `v1.1.1` (créée depuis `main`)

Modifiés : `app.js`, `index.html`, `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md`. Ajout : `BILAN-V1.1.1.md`. Suppression :
`BILAN-V1.0.1.md` (à la racine de la branche, comme aux missions
précédentes). Strictement inchangés : `manifest.webmanifest`,
`icons/`, `MODELE-RECETTE-JSON.md`, `modele-recette-complete.json`,
`modele-recette-minimale.json`. Tests, références et preuves dans
l’archive seule, hors dépôt. Version affichée V1.1.1, cache
`mes-recettes-air-fryer-v1.1.1`, format de données 6.
