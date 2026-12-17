# MES RECETTES AIR FRYER — V0.8.1 PWA (candidate corrective lot 5)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Candidate corrective V0.8.1, base exclusive candidate V0.8.0
(lot 5 mode cuisine, quatre fonctionnalités B04/D02/D03/D08).
Uniquement deux anomalies corrigées : W80-01, cocher ou décocher un
ingrédient conserve la position de défilement, sans retour en haut de
la fiche ; W80-02, demandes simultanées de maintien de l’écran
allumé empêchées et libération garantie à chaque sortie du mode
cuisine, même lorsqu’une demande est encore en cours. Réserve
concernant l’impression acceptée — impression et génération PDF
maintenues au parking, sans retouche hors non-régression.

- **B04 — Ingrédients à cocher** : grande case tactile devant chaque
  ingrédient sur la fiche, groupes d’ingrédients conservés. Cocher ne
  modifie ni les quantités ni la recette originale : les coches vivent
  uniquement pendant la session, tant qu’on reste sur la fiche, et
  repartent à zéro quand on la quitte. Rien n’est enregistré.
- **D02 — Mode étape par étape** : bouton « Mode cuisine » en haut de
  chaque fiche, une seule grande étape de la chronologie à la fois,
  progression claire (« Étape 2 sur 7 » et repères), boutons
  Précédent et Suivant grands et accessibles, sortie facile à tout
  moment vers la fiche. Recette sans chronologie : message simple,
  aucun blocage.
- **D03 — Actions à cocher** : chaque étape peut être marquée comme
  terminée, distinction visuelle claire, coches conservées pendant la
  session de cuisine uniquement, jamais enregistrées dans la recette.
- **D08 — Maintien de l’écran allumé** : option facultative, uniquement
  pendant le mode cuisine, via la capacité native de l’iPhone
  (Wake Lock) quand elle est disponible ; libération à la sortie du
  mode ; si la fonction est indisponible ou refusée, le mode cuisine
  reste pleinement utilisable.

Aucun chronomètre ni alerte sonore, aucun recalcul automatique de la
chronologie, aucune modification du format de données 5, aucune
migration, aucune nouvelle dépendance, fonctionnement hors connexion
conservé. Import et export JSON intégralement préservés.

Import individuel JSON (V0.6.0, correctifs W60-01 à W60-03 et réserve
W60-02 en V0.6.1/V0.6.2) : bouton « Importer une recette » sous
« Nouvelle recette », sélection depuis Fichiers ou iCloud,
prévisualisation simple, confirmation, puis ouverture de la recette
importée avec le statut « À tester ». Catégories associées par intitulé
exact sans création automatique, identifiants externes ignorés et
signalés, doublons potentiels signalés sans écrasement, nouvel
identifiant unique, fichiers invalides refusés sans modifier le carnet,
état d’écriture incertain résolu par relecture avant toute navigation ou
écriture concurrente. L’import individuel est strictement distinct de la
restauration complète du carnet.

Modèle JSON officiel, pour générer des recettes compatibles (par exemple avec
ChatGPT) sans intervention de MUSE :

- `modele-recette-complete.json` — recette fictive complète, prête à importer ;
- `modele-recette-minimale.json` — modèle minimal valide (titre seul) ;
- `MODELE-RECETTE-JSON.md` — documentation concise des champs obligatoires,
  facultatifs et valeurs autorisées, avec consigne type pour ChatGPT.

Assistance à la cuisson du lot 3 conservée : programmation facultative des
cuissons (information seulement), température cible à cœur facultative par
tuile, contrôles élémentaires C10/W50-01 sur les champs structurés, durées
libres toujours préservées. Architecture et format de données 5 inchangés,
aucune migration, aucune dépendance supplémentaire, aucune refonte, aucun
serveur, aucune intelligence artificielle embarquée, aucun import multiple.
Fonctionnement hors connexion. Lot 6 suspendu. Préparée sur une
branche distincte ; publication uniquement après contre-recette indépendante
et autorisation de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
