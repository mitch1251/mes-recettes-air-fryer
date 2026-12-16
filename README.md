# MES RECETTES AIR FRYER — V0.5.0 PWA (candidate, lot 3 simplifié)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Candidate du lot 3 simplifié, limitée à trois évolutions d’assistance à la
cuisson : programmation facultative des cuissons (Cuissons indépendantes,
SYNC — Fin simultanée, MATCH — Réglages identiques, information seulement),
température cible à cœur facultative par tuile, associée à l’aliment concerné,
et contrôles élémentaires sur les champs structurés (températures et durées
purement numériques manifestement invalides, durées libres toujours
préservées). Aucune chronologie automatique, aucune minuterie, aucune
connexion au Ninja, aucun import individuel JSON dans cette version.
Format de données 5, migration sécurisée depuis les formats 1 à 4.
Préparée sur une branche distincte ; publication uniquement après
contre-recette indépendante et autorisation de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
