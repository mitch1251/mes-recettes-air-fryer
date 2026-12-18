# MES RECETTES AIR FRYER — V1.1.3 PWA
## Bilan — sécurisation des données C01, C02, M01 à M04

Base exclusive : candidate V1.1.2, branche `v1.1.2`, commit
`44458c9bcc1d647747c86664e6ee5be8bfb02510`. Candidate V1.1.3 sur
branche distincte `v1.1.3`, créée depuis `main` comme les
candidates précédentes ; `main` (V1.0.1 publiée `4574e53`), GitHub
Pages et les branches précédentes inchangés, rien publié avant la
contre-recette indépendante et l’autorisation explicite de Michel.

Source des constats : audit général indépendant de WORK fourni par
Michel (`WORK_Audit_Mes_Recettes_Air_Fryer_V1.1.2.pdf`, 7 pages,
avis défavorable en l’état, 379/379 tests fournis réussis, W111
confirmés dans leur périmètre) et son archive de preuves
(`WORK_Preuves_Mes_Recettes_Air_Fryer_V1.1.2.zip`, journaux
`comparaison.txt`, `securite.txt`, `recuperation.txt`,
`restauration-interface.txt`, `export-incertain.txt`,
`reprise-exemple.txt`, `lignes-cuisson.txt`, `deux-onglets.txt`,
`brouillon.txt` lus avant correction). Chaque constat a été
vérifié par reproduction, pas corrigé sur la seule lecture.

Périmètre strict de Michel : uniquement C01, C02, M01, M02, M03
et M04. M05 à M08, les points mineurs m01 à m10 et les suggestions
de confort restent suspendus et n’ont pas été corrigés, même
simples. Aucune publication, aucune nouvelle fonctionnalité,
toutes les autres améliorations suspendues. Mécanismes existants
réutilisés : vérification de lecture du carnet, blocages W60/W90/
W110/W111, relecture avant écriture/export, sauvegarde de
sécurité, arrêt clair suivi d’une relecture sans rejeu. Aucun
mécanisme nouveau disproportionné : une référence de dernière
valeur connue par vue (carnet et session), une préservation de
copie avec restauration de la précédente en cas d’échec, et
l’extension de l’état incertain de l’import individuel aux
écritures du carnet. Fonctionnalités, recettes, ergonomie et
format JSON 6 préservés. Données fictives uniquement dans les
tests ; les recettes et données personnelles de Michel ne figurent
ni dans l’archive ni dans le dépôt.

## Les six anomalies, avant / après

Chaque anomalie est reproduite avant correction sur la référence
V1.1.2 incluse dans l’archive (`tests/reference/app-v1.1.2.js`),
parcours réel sur interface rendue et gestionnaires réels, puis
démontrée résolue après. Deux vues simulées dans des contextes
séparés partageant le même stockage pour C01 et sa variante
session ; quota simulé par limite de taille du stockage et
échecs ciblés de lecture, relecture et écriture pour C02/M02/M04,
comme dans les preuves de l’audit. Valeurs réellement relues
après fermeture et contenu des exports vérifiés quand l’audit le
demande.

- **C01 — Un autre onglet peut effacer une recette enregistrée**
  (audit p. 2, `comparaison.txt`, app.js V1.1.2 545–592,
  1686–1698, 1796–1811). Avant : fiche ouverte dans B, « Cabillaud »
  créé et enregistré dans A, cœur touché dans B, la nouvelle
  recette a disparu du stockage, sans corbeille ni copie de
  sécurité. Après : chaque vue retient la dernière valeur du
  carnet qu’elle a lue ou écrite et vérifiée ; avant toute
  écriture du carnet (filet central dans l’enregistrement, et
  garde aux points d’entrée : favori, note, éditeur, catégories,
  corbeille, duplication, restauration, réinitialisation,
  migration, import, entrée en mode cuisine) comme avant tout
  export du carnet courant, d’une recette ou de la fiche
  imprimable, une divergence arrête l’action, relit et adopte le
  carnet réel, sans rejeu automatique ; Michel refait son geste
  sur le réel. Démontré pour le cœur, l’export périmé (aucun
  fichier produit, export refait contenant Cabillaud en format 6),
  l’éditeur (enregistrement arrêté, saisie conservée et signalée
  comme partant de l’ancien carnet, second enregistrement
  préservant l’autre recette) et l’entrée en cuisine depuis une
  fiche périmée. **Variante session** (`deux-onglets.txt`) :
  avant, session terminée dans B puis « Suivant » dans A recréait
  session, coches et étape ; après, même détection sur la clé
  session avant écriture ou suppression : arrêt clair, carte
  « Session de cuisine modifiée ailleurs », aucune recréation
  silencieuse, relecture constatant l’absence ou adoptant la
  progression de l’autre vue, nouveau démarrage ensuite libre.
  Le cas suppose deux vues partageant le même stockage ; il n’est
  pas supposé que Safari et la PWA installée le partagent.
- **C02 — La sauvegarde interne peut disparaître pendant un
  échec** (audit p. 2, `securite.txt`, `recuperation.txt`, app.js
  V1.1.2 3255–3275, 2948–2957). Avant : quota atteint, carnet A
  devenu copie de sécurité, restauration C échouée à l’écriture,
  actif B et copie B aussi, recette propre à A disparue des deux
  emplacements ; même perte quand « Récupérer la sauvegarde de
  sécurité » échouait. Après : la préservation dans la copie de
  sécurité retient la précédente copie ; si son remplacement
  échoue, elle est réécrite telle quelle et l’opération est
  interrompue ; si l’écriture du carnet restauré échoue de façon
  prouvée (quota), la précédente copie utilisable est restaurée
  au lieu de rester écrasée par le carnet encore actif. Démontré
  au quota simulé (actif B inchangé, copie A préservée puis
  récupérée ensuite), à l’échec du bouton de récupération et à
  l’échec de la préservation elle-même. **Variante corruption**
  (app.js V1.1.2 1815–1859) : avant, l’écran de récupération ne
  proposait pas d’exporter la copie valide A et une
  réinitialisation confirmée la remplaçait par le brut illisible
  sans annoncer l’effet ; après, l’écran propose « Exporter la
  sauvegarde de sécurité » avec son contenu vérifié, la
  confirmation de restauration comme de réinitialisation annonce
  le remplacement de la copie valide, annuler la garde, et un
  échec de réinitialisation la préserve. Une copie valide n’est
  jamais écrasée silencieusement ; son remplacement réussi reste
  le fonctionnement à emplacement unique, désormais annoncé.
- **M01 — Après restauration, l’ancien brouillon remplace la
  fiche** (audit p. 1 et 3, `restauration-interface.txt`,
  `brouillon.txt`, app.js V1.1.2 1595–1605, 1782–1787,
  3276–3282, 3873–3889). Avant : éditeur ouvert, restauration
  réussie (210 °C, note 5, favori, 4 pilons), ajout de la seule
  observation « Très bon », l’ancien brouillon (200 °C, sans note
  ni favori, 2 pilons) remplaçait la fiche restaurée sans
  avertissement. Après : une restauration réussie invalide le
  brouillon et l’import en attente ; l’éditeur repart toujours de
  la fiche restaurée, valeurs relues après fermeture (210 °C,
  note 5, favori, 4 pilons, observation ajoutée). Si une saisie
  réelle est en cours, la confirmation de restauration l’annonce
  avant remplacement ; une restauration annulée laisse la saisie
  intacte, démontré dans les deux sens.
- **M02 — Une session peut reprendre sur la recette d’exemple**
  (audit p. 3, `reprise-exemple.txt`, app.js V1.1.2 629–632,
  711–753, 825–853, 1394–1453). Avant : lecture du carnet seul
  refusée une fois au redémarrage, accueil proposant la reprise,
  cuisine sur les 200 °C de l’exemple au lieu des 210 °C stockés,
  étape et coches réelles sans alerte. Après : carnet original
  non lu, la carte de session bloque la reprise et la remise des
  coches à zéro, propose « Relire le carnet » et garde la fin de
  session possible ; entrée et affichage du mode cuisine,
  coches de fiche de la session et remise à zéro exigent la
  lecture du vrai carnet, action non rejouée. Après relecture,
  reprise sur 210 °C avec étape et coches réelles ; avec une
  étape personnalisée, aucune fausse incompatibilité et aucune
  perte de progression.
- **M03 — Retirer une ligne vidée supprime aussi la suivante**
  (audit p. 3, `lignes-cuisson.txt`, app.js V1.1.2 4117–4125 et
  4168–4172). Avant : vider aliment et durée de « Poulet » dans le
  tiroir 1, toucher « Retirer » sur cette ligne, « Courgettes ·
  12 min » disparaissait aussi, aucune ligne après
  validation/enregistrement/réouverture. Après : la ligne visée,
  au numéro affiché, est retirée avant le filtrage des lignes
  vides ; « Courgettes · 12 min » reste seule, démontré après
  validation de la rubrique, enregistrement et réouverture.
- **M04 — Une écriture réussie peut être présentée comme un
  échec** (audit p. 3, `securite.txt`, `export-incertain.txt`,
  app.js V1.1.2 545–558, 1758–1767, 2973–2989, 3267–3282).
  Avant : relecture refusée après écriture d’une restauration
  d’une recette sur un carnet de deux, stockage à une recette,
  écran annonçant un échec et conservant les deux anciennes, un
  cœur les réenregistrait. Après : la règle de l’import
  individuel W60-02 est généralisée aux écritures du carnet —
  écriture à relecture échouée = état incertain annoncé comme
  tel, jamais comme échec certain ; tant qu’il dure, écritures
  et exports du carnet courant, d’une recette et de la fiche
  imprimable sont arrêtés et déclenchent la relecture et
  l’adoption de l’état réel, sans rejeu. Démontré pour la
  restauration (cœur arrêté, aucune réécriture des anciennes,
  geste refait sur le réel), pour le bandeau de secours (aucun
  export périmé produit, export refait après relecture au contenu
  vérifié, export de la véritable sauvegarde de sécurité resté
  disponible pendant l’incertitude) et pour une écriture
  ordinaire de favori. L’export brut de récupération et l’export
  des véritables sauvegardes de sécurité restent disponibles.

## Intégrité et non-régression

Recettes, carnet, sauvegardes et exports JSON vérifiés : format
6, session toujours indépendante sous sa clé distincte
`mes-recettes-air-fryer-session-cuisine`, jamais incluse dans la
sauvegarde complète ni dans l’export individuel, aucune empreinte
de session dans les exports, carnet strictement inchangé hors
actions explicites démontrées. Les 379 tests de la V1.1.2 sont
réexécutés (assertions de version/cache adaptées V1.1.3
uniquement, aucune assertion affaiblie, garde anti-doublon
verte), plus 27 contrôles ciblés C01, C02, M01 à M04 et
intégrité : 8 reproductions avant sur la référence V1.1.2, 19
démonstrations après sur interface rendue.

**406/406 tests réussis**, suite réexécutée depuis une extraction
propre du ZIP livré, sortie complète dans
`preuves/tests-v1.1.3.txt`, historique des preuves conservé.
Simulation fidèle (interface rendue, clics réels dispatchés,
stockage partagé entre deux vues, quota par limite de taille,
échecs ciblés de lecture/relecture/écriture) ; aucun navigateur
réel ni iPhone dans cet environnement, le quota navigateur réel
d’environ 6 Mo de l’audit n’est pas rejoué tel quel.

## Limites restantes

- La détection avant écriture repose sur une relecture du
  stockage local, sans verrou transactionnel : une écriture de
  l’autre vue dans l’intervalle infime entre contrôle et écriture
  reste théoriquement possible. Le contrôle est revérifié après
  les confirmations (restauration, réinitialisation) et en filet
  central dans l’enregistrement du carnet et de la session.
- Double panne simultanée (changement dans une autre vue et
  lecture de contrôle impossible) : l’écriture tentée reste
  vérifiée par relecture et l’état incertain bloque la suite,
  mais la détection préalable ne peut pas conclure sans lecture.
- La sauvegarde de sécurité reste à emplacement unique : un
  remplacement réussi, annoncé avant confirmation, remplace la
  précédente copie ; en restauration incertaine, la copie du
  carnet précédent est conservée pour récupération. Elle ne
  remplace pas un export JSON daté dans Fichiers ou iCloud.
- Après un conflit C01, une saisie d’éditeur en cours est
  conservée et signalée : à Michel de la vérifier avant de
  l’enregistrer, elle partait de l’ancien carnet.
- Anomalies suspendues explicitement non traitées : M05
  catégorie supprimée bloquant le brouillon, M06 réglages hors
  limites acceptés en restauration, M07 impression directe sans
  ingrédients, M08 moment en toutes lettres illisible en
  chronologie, points mineurs m01 à m10 et suggestions de
  confort de l’audit p. 7. Aucun de ces points n’a été corrigé
  ni contourné dans cette candidate.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de
données 6, aucune migration dans un sens ni dans l’autre. Une
session de cuisine en cours est simplement abandonnée : la
V1.0.1 ignore la clé temporaire, qui ne contient aucune recette ;
elle sera retrouvée telle quelle si la V1.1.3 est réinstallée
ensuite, ou effacée par la fin explicite de session. Exporter une
sauvegarde JSON avant la mise à jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.3,
recettes, catégories, corbeille, notes et favoris inchangés ;
restauration d’une sauvegarde exportée puis ajout d’une seule
observation sans perte des réglages restaurés ; retrait d’une
ligne de cuisson vidée ; mode cuisine, chronomètre
démarrage/pause/reprise au doigt, reprise après interruption et
fermeture depuis l’icône, fin de session ; maintien de l’écran
allumé réel et sa libération ; hors connexion ; export dans
Fichiers et réimportation. Les scénarios de panne (autre vue,
quota, relecture refusée) sont démontrés en simulation et ne
sont pas à provoquer sur le carnet réel.

## Fichiers pour la future branche `v1.1.3` (créée depuis `main`)

À déposer depuis `main` : `app.js`, `index.html` (inchangé par
rapport à la V1.1.2), `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md` modifiés, ajout de `BILAN-V1.1.3.md`,
suppression de `BILAN-V1.0.1.md` à la racine de la branche, comme
aux missions précédentes. Strictement inchangés :
`manifest.webmanifest`, `icons/`, `MODELE-RECETTE-JSON.md`,
`modele-recette-complete.json`, `modele-recette-minimale.json`.
Tests, références et preuves dans l’archive seule, hors dépôt.
Version affichée V1.1.3, cache `mes-recettes-air-fryer-v1.1.3`,
format de données 6.
