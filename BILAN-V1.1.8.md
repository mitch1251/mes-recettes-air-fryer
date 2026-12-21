# MES RECETTES AIR FRYER — Candidate V1.1.8
**20 décembre 2026 — Corrective non publiée.**

## Base et périmètre
Base exclusive : MES_RECETTES_AIR_FRYER_V1.1.7_PWA.zip, SHA-256 `567fe909c87fd732915aa61edcf8e2cc16a6da3b405480e02d9203475f2393ea`.
Rapport et preuves WORK V1.1.7 ; aucune nouvelle fonctionnalité, aucun serveur, aucune migration, aucun ajout de dépendance pour l’application. Verrou natif unique sans attente ni repli ; enveloppe atomique et format d’échange JSON 6 inchangés.

## Corrections
- M04 : le bouton « Relire le carnet et vérifier » constate uniquement le carnet réel ; aucun import rejoué. Si l’identifiant est actif ou à la corbeille, il reste à sa place. Si absent, la prévisualisation propose une nouvelle confirmation volontaire, nouvel identifiant unique et avertissement de doublon à jour. L’annulation ne recrée aucune recette.
- Mode cuisine : distinction entre le contrôle avant action et la vérification à l’affichage après action. Si la progression a été écrite et relue avec succès, un incident de lecture ultérieur ne conseille plus de répéter le geste. Si non confirmée, indication d’incertitude et reprise/relecture explicite. Aucun recalcul de chronologie.
- C01 : après la confirmation de reprise du brouillon obsolète, relecture sous le verrou natif sans attente, ou refus explicite. Changement pendant dialogue : brouillon préservé, nouvelle décision requise. Depuis une rubrique, les champs sont collectés avant retour aux rubriques ; aucune écriture du carnet.
- C10 : la restauration vérifie les contrôles de cuisson existants (actif et corbeille), y compris sauvegardes enveloppées ; refus entier si une valeur est invalide. Les anciennes recettes déjà stockées restent accessibles, éditables et exportables sans modification ; le mode cuisine refuse de démarrer ou réinitialiser une session sur une recette invalide. Cette décision rend volontairement non restaurables tels quels certains anciens fichiers contenant des valeurs incohérentes : corriger une copie du JSON, ne pas effacer l’original.
- C02 : métadonnée de date non textuelle dans une copie, affichage sans la date et sans crash ; contenu de la copie non modifié.
- Hors connexion : contrôle indépendant de l’issue d’une tentative réseau de réenregistrement du service worker ; contrôle du cache courant et de ses sept ressources réelles, avec contrôleur actif. Version et cache V1.1.8.

## Limites
P15 (aides de saisie neutres) inscrit au parking dans README, non codé. Impression/PDF et autres éléments du parking inchangés. Le sélecteur de catégorie obsolète, la collision possible de noms d’exports d’une même journée, la coexistence avec une ancienne version ignorant le verrou, et l’éviction du stockage restent des réserves ; pas de correction supplémentaire. Le carnet et ses copies partagent le même stockage local : un export JSON complet daté hors application reste la référence. Aucun test physique sur iPhone ; ne pas publier avant contre-recette et validation iPhone sur origine isolée. Aucun changement GitHub effectué ; V1.0.1 dernière production communiquée, non revérifiée ici. Aucune utilisation du carnet personnel.

## Contre-recette WORK demandée
Rejouer les cas exacts M04 (restauration, corbeille, réimport, annulation et modification concurrente après import incertain), mode cuisine (refus de lecture avant et après action, reprise, chronomètre, coches, réessai), C01 (dialogue et rubriques, concurrence), C02 (copies, double pannes, redémarrage, date non textuelle), C10 (restauration et import individuel), hors connexion (arrêt serveur et redémarrage) et M01–M03. Vérifier l'intégrité, le non-rejeu, les exports réellement téléchargés et la cohérence des fonctions validées. Fournir avis, rapport et preuves indépendants, sans modification ni publication.

## Résultats vérifiés
Chromium 153.0.8010.0 réel sous Linux, données fictives, interface tactile simulée. La base V1.1.7 réussit 7 des 20 contrôles communs ; 13 écarts constatés. La candidate passe ces 20 contrôles communs et 8 vérifications complémentaires de nouvel import volontaire et de reprise cuisine, soit **28/28**. Les 19 contrôles réels V1.1.7 sont également rejoués, **19/19**. Cache et hors connexion, y compris arrêt du serveur, fermeture complète et nouveau démarrage sans réseau : **6/6**. Total : **53/53 contrôles réels sur cette candidate**. Les refus ciblés de lecture sont injectés ; pour le scénario de quota réel de la suite V1.1.7, l’espace est effectivement saturé dans Chromium. Les conflits de dialogue se déroulent sans interception des API de stockage. 48/48 contrôles simulés ciblés de V1.1.6 rejoués sur la candidate. La suite historique de 446 tests réussit **sur la base V1.1.5 de référence**, pas sur la V1.1.8 ; ne pas additionner ces résultats au total de cette candidate. Tous les contrôles finaux ont été exécutés à partir d'une extraction propre du code livré.

Preuves : voir `preuves/chromium-v1.1.8-avant.txt`, `chromium-v1.1.8-apres.txt`, `chromium-v1.1.8-regression.txt`, `chromium-v1.1.8-cache.txt`, `tests-v1.1.8-regression-48.txt` et `tests-v1.1.8-historiques-v1.1.5.txt` dans le même dossier. Les essais ne remplacent pas la contre-recette exhaustive de WORK ni l’essai sur l’iPhone physique. Aucune réexécution des 292 paires de conflits WORK ici.

Rejeu :
```sh
export CHROMIUM=/chemin/vers/chromium
python tests/contre-recette-v1.1.8.py
python tests/contre-recette-v1.1.7.py
python tests/cache-v1.1.8.py
node tests/tests-v1.1.6.js
node tests/replay-v1.1.5.js
```
Le premier script accepte une racine d’une archive V1.1.7 extraite pour reproduire les écarts. La version V1.1.7 de référence pour le cache est fournie sous tests/reference (code, index et service worker) ; les ressources statiques sont identiques. Les modèles JSON, icônes et manifeste sont identiques à la base. Seuls app.js, index.html et sw.js changent pour l'application ; le reste relève du bilan, guide, documentation, tests et preuves. L’archive ne contient aucun dépôt Git.
