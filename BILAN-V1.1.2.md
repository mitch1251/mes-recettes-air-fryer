# MES RECETTES AIR FRYER — V1.1.2 PWA
## Bilan — corrective W111-01 et W111-02

Base exclusive : candidate V1.1.1, branche `v1.1.1`, commit
`789c65c07f519dcc2ffc1731abef599ab1c92672` (corrective W110-01 à
W110-04 de la candidate V1.1.0, depuis la V1.0.1 publiée `4574e53`
sur `main`). Candidate V1.1.2 sur branche distincte `v1.1.2`, créée
depuis `main` comme les candidates précédentes ; `main`, GitHub
Pages et la branche `v1.1.0` inchangés, rien publié avant la
contre-recette indépendante et l’autorisation explicite de Michel.

Périmètre strict : uniquement les deux anomalies résiduelles
identifiées par la contre-recette indépendante de la V1.1.1.
Fonctionnalités, ergonomie, chronomètre facultatif (pause/reprise
manuelle conservée, décision consignée au bilan V1.1.1), recettes et
format JSON 6 intégralement préservés. Aucune nouvelle
fonctionnalité, aucune refonte, aucun mécanisme superflu : le
blocage W110-03 existant est réutilisé. La gestion de la mise en
veille n’évolue pas au-delà de la libération demandée en W111-02.
Données fictives uniquement dans les tests ; les recettes et données
personnelles de Michel ne figurent ni dans l’archive ni dans le
dépôt.

## Les deux anomalies, avant / après

Chaque anomalie est reproduite avant correction sur la référence
V1.1.1 incluse dans l’archive (`tests/reference/app-v1.1.1.js`),
parcours réel sur interface rendue, puis démontrée résolue après.

- **W111-01 — Effacement à vérification échouée.** Avant :
  l’effacement réussissait mais la relecture de vérification
  échouait ; l’application annonçait avec certitude une session
  « toujours active », puis une écriture ultérieure (coche sur la
  fiche) recréait la session pourtant effacée. Après :
  l’effacement distingue trois issues — absence constatée,
  session constatée toujours présente (échec certain, réessai
  possible, comportement W110-02 inchangé), et vérification
  impossible. Dans ce dernier cas, l’état est annoncé incertain,
  ni terminé ni toujours actif, la carte « Session de cuisine à
  relire » remplace la bannière « en cours », et le blocage
  W110-03 s’applique : aucune écriture de session (filet central
  existant) et aucune suppression — ni fin de session, ni
  effacement du contenu illisible — tant qu’une relecture réussie
  n’a pas constaté l’état réel. La relecture adopte l’état réel
  (session toujours là ou absence) sans rejouer automatiquement
  l’action bloquée ; une session réellement effacée n’est jamais
  recréée, démontré dans les deux sens (effacement sans effet et
  effacement réel, vérification échouée dans les deux cas), ainsi
  que pour l’effacement explicite d’une session illisible.
- **W111-02 — Maintien de l’écran et relecture.** Avant : une
  relecture réussie remplaçait la session en mémoire sans libérer
  le Wake Lock détenu par l’ancienne ; le verrou restait orphelin,
  la nouvelle session affichant aucun maintien. Après : le
  maintien de la session affichée et, si elle diffère, de la
  session active est libéré avant tout remplacement lors d’une
  relecture, demande encore en cours comprise (octroi ultérieur
  libéré immédiatement, W80-02). Libération également vérifiée à
  la sortie du mode cuisine, à la fin de session (y compris
  session affichée et session active distinctes, effacement
  explicite illisible), lors de la relecture suivant une fin
  incertaine, et lors d’un remplacement de la session affichée
  par navigation vers une autre fiche, la session active restant
  conservée. Aucune nouvelle demande automatique : le maintien
  reste facultatif et inchangé par ailleurs.

## Intégrité et non-régression

Recettes, carnet, sauvegardes et exports JSON vérifiés : session
toujours indépendante sous sa clé distincte
`mes-recettes-air-fryer-session-cuisine`, jamais incluse dans la
sauvegarde complète ni dans l’export individuel, format 6, carnet
strictement inchangé par les sessions et par les corrections. Les
369 tests de la V1.1.1 sont réexécutés (assertions de version/cache
adaptées V1.1.2 uniquement, aucune assertion de sécurité ou
fonctionnelle affaiblie, garde anti-doublon verte), plus 10
contrôles ciblés W111-01/W111-02 et intégrité : 2 reproductions
avant sur la référence V1.1.1, 8 démonstrations après sur interface
rendue, échecs de stockage ciblés sur la seule clé session
(lecture, effacement silencieux sans effet, vérification
impossible) et Wake Lock simulé (verrou détenu, demande en cours).

**379/379 tests réussis**, suite réexécutée depuis une extraction
propre du ZIP livré, sortie complète dans
`preuves/tests-v1.1.2.txt`, historique des preuves conservé.
Simulation fidèle (interface rendue, clics réels dispatchés,
stockage, horloge et Wake Lock simulés) ; aucun navigateur réel
dans cet environnement.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de données
6, aucune migration dans un sens ni dans l’autre. Une session de
cuisine en cours est simplement abandonnée : la V1.0.1 ignore la clé
temporaire, qui ne contient aucune recette ; elle sera retrouvée
telle quelle si la V1.1.2 est réinstallée ensuite, ou effacée par
la fin explicite de session. Exporter une sauvegarde JSON avant la
mise à jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.2,
chronomètre démarrage/pause/reprise au doigt, temps réel écoulé
application fermée puis rouverte depuis l’icône, reprise après
interruption réelle, session incompatible après modification d’une
recette, avertissements de session en situation réelle si le
stockage refuse, lisibilité, recettes, catégories, corbeille et
notes inchangées, maintien de l’écran allumé réel et sa libération
(sortie du mode, fin de session, relecture), hors connexion.

## Fichiers pour la future branche `v1.1.2` (créée depuis `main`)

Modifiés : `app.js`, `index.html`, `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md`. Ajout : `BILAN-V1.1.2.md`. Suppression :
`BILAN-V1.0.1.md` (à la racine de la branche, comme aux missions
précédentes). Strictement inchangés : `manifest.webmanifest`,
`icons/`, `MODELE-RECETTE-JSON.md`, `modele-recette-complete.json`,
`modele-recette-minimale.json`. Tests, références et preuves dans
l’archive seule, hors dépôt. Version affichée V1.1.2, cache
`mes-recettes-air-fryer-v1.1.2`, format de données 6.
