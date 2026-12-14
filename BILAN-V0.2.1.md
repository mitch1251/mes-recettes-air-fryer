# MES RECETTES AIR FRYER — V0.2.1 PWA (candidate, lot 2A corrigé)
## Bilan — Mission 5 : corrections W20-01 à W20-05

Base exclusive : V0.2.0 (branche `v0.2.0`, commits `d0f8c25`/`6514751`), non publiée.
Candidate sur la branche `v0.2.1` ; V0.1.3 officielle sur `main` et GitHub Pages
inchangés. Aucune nouvelle fonctionnalité, lots 2B/2C suspendus.
Preuves : `preuves/avant-v0.2.0.txt`, `preuves/tests-v0.2.1.txt` (101 tests).

| # | Constat confirmé sur V0.2.0 | Correction V0.2.1 | Preuve après |
|---|---|---|---|
| W20-01 | Reproduit : le bouton Enregistrer validait sans catégories ni corbeille, message « La liste des catégories est absente ou invalide », création/modification/duplication bloquées. | `saveDraft()` valide le carnet complet au format 3 avant écriture ; les gestionnaires d'interface et les tests exercent les mêmes fonctions d'opérations. | Parcours testés : création sans/avec catégorie, modification, duplication (original intact), favoris+corbeille présents, échec d'écriture signalé. |
| W20-02 | Migration sans copie systématique de l'original. | Original préservé dans la sauvegarde de sécurité avant écriture, données migrées validées, écriture vérifiée ; échec = migration interrompue, original intact, carnet utilisable en mémoire, aucune réinitialisation. | Migration 2 recettes complètes, comparaison, sauvegarde originale vérifiée, échec de sauvegarde simulé, réouverture sans répétition. |
| W20-03 | Condition `\|\| true` dans un test favoris. | Assertion corrigée, ensemble vérifié, aucune condition toujours vraie ; persistance testée activation/désactivation/relecture et échec d'écriture réel. | Tests W20-03, dont neutralisation volontaire en environnement isolé (jamais dans la candidate). |
| W20-04 | Reproduit : format 2 hybride avec catégories/corbeille accepté puis ignoré à la migration. | Structures hybrides refusées avec message explicite ; formats 1, 2 et 3 réellement valides toujours acceptés ; import refusé sans modification. | Tests W20-04. |
| W20-05 | Retour arrière non transparent : la V0.1.3 ne relit pas le format 3. | Comportement vérifié et procédure documentée ci-dessous ; aucune conversion descendante développée. | Simulation complète testée : migration, ajouts format 3, sauvegarde récente, V0.1.3 en écran de récupération données préservées, récupération intégrale en version compatible. |

## Procédure sécurisée de migration et de retour arrière
Migration (automatique à la première ouverture de la V0.2.1) : le carnet
original V0.1.3 est d'abord copié dans la sauvegarde de sécurité, puis le carnet
migré au format 3 est validé et écrit avec vérification. En cas d'échec, rien
n'est remplacé et un message l'indique.

Retour arrière vers la V0.1.3 — NON transparent, à suivre dans cet ordre :
1. Dans la V0.2.1, exporter une sauvegarde JSON complète du carnet récent
   (format 3) et la conserver (iCloud par exemple). C'est elle qui contient
   catégories, favoris et corbeille, incompatibles avec la V0.1.3.
2. Revenir aux fichiers V0.1.3 sur GitHub Pages (historique conservé).
3. À l'ouverture, la V0.1.3 rencontre un carnet format 3 : elle affiche
   l'écran de récupération et préserve les données brutes, sans les écraser.
   Exporter ces données brutes si ce n'est pas déjà fait.
4. Pour utiliser la V0.1.3, restaurer la sauvegarde antérieure à la migration
   (ou la sauvegarde de sécurité d'origine). Les recettes ajoutées depuis la
   migration ne seront pas dans la V0.1.3, mais restent dans l'export format 3.
5. Pour récupérer le carnet récent : réinstaller une version compatible
   (V0.2.1 ou ultérieure) et restaurer l'export format 3 de l'étape 1.
Aucune donnée récente n'est perdue si l'étape 1 est respectée.

## Tests et limites
101 tests automatiques réussis : 83 précédents (assertions corrigées) + 18
scénarios W20, exerçant les mêmes fonctions que les gestionnaires d'interface
(simulation, pas un navigateur réel — toujours impossible dans l'environnement).
Archive autonome, chemins relatifs, références V0.1.1 à V0.2.0 incluses,
commande unique `node tests/tests-v0.2.1.js`, portabilité vérifiée en copie vierge.
Ergonomie et parcours tactiles à valider sur iPhone après contre-recette.
