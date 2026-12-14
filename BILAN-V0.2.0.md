# MES RECETTES AIR FRYER — V0.2.0 PWA (candidate, lot 2A)
## Bilan — Mission 4 : Organisation du carnet de recettes

Base exclusive : V0.1.3 officielle (commit de fusion `ac14d4f`, lot 1 validé
le 14 décembre 2026). Candidate sur la branche `v0.2.0` ; `main` et GitHub Pages
inchangés. Lots 2B et 2C suspendus, aucun élément du périmètre exclu développé.

| Fonction | Réalisation |
|---|---|
| A03 Duplication | Bouton Dupliquer sur la fiche : copie intégrale en brouillon, nouvel identifiant unique, titre suffixé « (copie) », ouverture directe en modification, favori non repris, annulation sans création, originale jamais modifiée. |
| A04 Corbeille | « Placer dans la corbeille » avec confirmation ; corbeille dans les Réglages (titre, date de suppression, Restaurer, Supprimer définitivement, Vider avec confirmation) ; aucune expiration ni suppression automatique ; catégorie, identifiant et favori conservés ; incluse dans les sauvegardes. |
| A05 Catégories | 8 catégories initiales ; création, renommage, retrait et nombre de recettes dans les Réglages ; choix facultatif dans les Informations générales, une par recette ; retrait = « Sans catégorie », jamais de recette supprimée, corbeille comprise ; vides et doublons refusés. |
| A06 Favoris | Cœur vide/plein sur la carte et la fiche, enregistrement immédiat avec signalement d'échec, conservés après fermeture, restauration et mise à jour ; aucun favori automatique. |
| A07 Recherche et filtres | Barre de recherche immédiate sur l'accueil (titre, ingrédients, catégorie), insensible à la casse et aux accents ; filtres Toutes/Favoris + catégorie, combinables, réinitialisation, message si aucun résultat ; corbeille jamais affichée. |

## Données et migration
Format 3 : catégories, favoris et corbeille ajoutés, même clé de stockage.
Migration depuis V0.1.1/V0.1.2/V0.1.3 (formats 1 et 2) sans perte : identifiants
et contenus préservés, aucune catégorie ni favori attribués automatiquement,
catégories initiales proposées, corbeille vide. Sauvegardes anciennes acceptées ;
sauvegarde complète V0.2.0 incluant recettes, catégories, favoris et corbeille.
Protections conservées : refus des fichiers invalides et des identifiants en
double (actives et corbeille), sauvegarde de sécurité avant restauration,
protection des données corrompues, erreurs d'écriture signalées.
Aucune recette personnelle publiée sur GitHub : données fictives uniquement.

## Tests
83 tests automatiques, tous réussis (`preuves/tests-v0.2.0.txt`) : les 62 de la
V0.1.3 (adaptés au format 3) + 21 nouveaux (migration d'un carnet V0.1.3 à deux
recettes fictives, favoris, recherche/filtres, corbeille, catégories, duplication).
Archive autonome, chemins relatifs, références V0.1.1/V0.1.2/V0.1.3 incluses,
commande unique `node tests/tests-v0.2.0.js`, portabilité vérifiée depuis une
copie vierge. Tests navigateur toujours impossibles dans l'environnement ;
l'ergonomie se validera sur iPhone après contre-recette.

## Retour arrière
V0.1.3 officielle sur `main` (`ac14d4f`) conservée ; la candidate ne remplace
rien tant qu'elle n'est pas fusionnée après contre-recette et accord explicite.
Un carnet migré au format 3 reste lisible par la V0.2.0 ; revenir à la V0.1.3
après migration nécessiterait de restaurer une sauvegarde antérieure.
