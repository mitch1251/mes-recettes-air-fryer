# MES RECETTES AIR FRYER — V0.7.0 PWA (candidate, lot 4B)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Lot 4B, uniquement deux fonctionnalités :

- **F04 — Export individuel JSON** : bouton « Exporter la recette » sur
  chaque fiche. Le fichier produit utilise le format JSON officiel de
  l’import individuel (`mes-recettes-air-fryer-recette`, version 1) et peut
  donc être réimporté tel quel. Toutes les informations de la recette sont
  préservées, catégories par intitulé uniquement (jamais d’identifiants),
  quantités et durées libres conservées telles quelles. Sur iPhone, le
  partage natif propose « Enregistrer dans Fichiers » (iCloud compris) ;
  à défaut, le fichier est téléchargé. L’export ne modifie jamais le
  carnet. À la réimportation, les règles existantes s’appliquent : statut
  « À tester », nouvel identifiant unique, doublon potentiel signalé.
- **F02 — Impression et PDF** : bouton « Imprimer / PDF » sur chaque fiche,
  fonctions natives du navigateur uniquement, sans moteur PDF
  supplémentaire. La présentation moderne et aérée est conservée — grandes
  tuiles pastel, chronologie — boutons et navigation sont masqués à
  l’impression, et les coupures de pages sur les tuiles et les étapes sont
  évitées. Sur iPhone, l’aperçu d’impression permet aussi l’enregistrement
  en PDF dans Fichiers.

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
Fonctionnement hors connexion. Lots 5 et 6 suspendus. Préparée sur une
branche distincte ; publication uniquement après contre-recette indépendante
et autorisation de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
