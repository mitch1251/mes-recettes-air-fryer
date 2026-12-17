# MES RECETTES AIR FRYER — V0.5.1 PWA (candidate, correctif ciblé W50-01)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Correctif ciblé W50-01 sur la V0.5.0 publiée : le contrôle élémentaire des
températures et durées numériques s’exécute aussi à la validation de la
rubrique « Réglages de cuisson », qui acceptait par exemple 500 °C sans
avertissement. Aucune fonctionnalité nouvelle, format de données 5 inchangé.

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
