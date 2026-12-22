# MES RECETTES AIR FRYER — Candidate V1.2.8

Base V1.2.7. Essai privé, sans publication. Aucun carnet personnel utilisé. Format JSON 6, stockage, sauvegardes, gestion de la progression et durées estimées inchangés.

## Simplification

Les recettes suivent toutes la même règle. La fiche et le guide présentent les instructions enregistrées. Aucun rapprochement avec un modèle, aucun matériel choisi par déduction, aucun ajout de température ou de durée. Une tuile manquante ou en double ne masque plus la consigne. Les trois volets restent accessibles quand leur contenu existe.

L’exemple des nouvelles installations contient directement les indications détaillées. Il ne répète plus la durée de marinade au départ ni la température initiale quand il faut retourner ou contrôler le poulet. Les anciens carnets ne sont pas réécrits.

## Limites assumées

Les réglages et le texte sont indépendants. L’éditeur le précise et le volet Réglages le rappelle. Un texte enregistré à 200 °C restera à 200 °C si seul le réglage passe à 210 °C. Vérifier les valeurs et les repères horaires manuellement. Attention notamment aux exports V1.2.6 et V1.2.7 où le texte brut pouvait différer de l’affichage. Les anciennes fiches succinctes restent succinctes. La compatibilité de retour en V1.1.10 avec une durée estimée n’a pas changé.

## Vérifications sur copies

- node tests/guide-v1.2.8.js — 18 contrôles sur neuf cas incluant les dix étapes et l’intégrité du carnet.
- node tests/duree-v1.2.5.js — 12 contrôles.
- node tests/non-regression-v1.1.6-sur-v1.2.0.js — 47 contrôles.
- python tests/controle-v1.2.8.py — Playwright Python et Chromium (variable CHROMIUM pour préciser le chemin). Quatre fichiers fictifs extraits des preuves WORK V1.2.7, reproduits dans tests/cas-v1.2.8. Deux restaurations de carnet et deux imports individuels issus des V1.1.10 et V1.2.5. Comparaison des paragraphes de chronologie sur fiche et des dix étapes du guide avec les fichiers. Deux reprises à l’étape 7 après fermeture du navigateur hors connexion, ouverture et fermeture des trois volets.

Journaux dans preuves/v1.2.8. Les tests de guidage antérieurs sont historiques et exigent parfois l’enrichissement désormais supprimé. Les 77 contrôles simulés ne sont donc pas les 90 de la V1.2.7. Aucun essai physique sur iPhone, aucune cuisson réelle, aucun déploiement.
