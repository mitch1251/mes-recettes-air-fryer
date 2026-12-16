# MES RECETTES AIR FRYER — V0.3.1 PWA (candidate corrective W30-01)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Candidate corrective de l’anomalie W30-01 constatée sur iPhone avec la V0.3.0 :
l’ancien écran « Informations générales » restait affiché (catégorie unique,
aucun champ du lot 2B) parce que les fonctions d’édition étaient définies deux
fois dans `app.js`, la seconde définition — l’ancienne — écrasant la première.
La V0.3.1 ne contient qu’une seule définition de chaque fonction et affiche le
nouvel écran : catégories multiples en pavés avec croix, nombre de personnes,
coût total et prix par personne, statut, date du dernier essai et ajustements.
Aucune autre modification fonctionnelle ou ergonomique ; format de données 4
inchangé. Préparée sur une branche distincte ; publication uniquement après
autorisation de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
