# MES RECETTES AIR FRYER — V0.9.0 PWA (candidate lot 6)
## Bilan — A09 notation personnelle et G01 liste de courses, et rien d’autre

Base exclusive : V0.8.1 publiée et officiellement validée par Michel
(commit de fusion `8dd389d` sur `main`). Candidate sur branche distincte
`v0.9.0`, créée depuis `main` ; `main` et GitHub Pages inchangés, aucune
publication sans contre-recette indépendante et autorisation explicite de
Michel. Aucune autre évolution fonctionnelle avant la V1.0.0. Aucune
refonte, aucune dépendance nouvelle, identité graphique conservée, hors
connexion conservé. Impression et PDF maintenus au parking, non retouchés
hors non-régression. Données fictives uniquement dans les tests.

## A09 — Notation personnelle

Notation facultative de 1 à 5 étoiles sur chaque fiche, présentation
moderne, tactile et discrète : carte « Ta note » sous le titre, cinq
étoiles de 48 px, état écrit en toutes lettres (« Pas encore notée »,
« 4 sur 5 — touche la même étoile pour retirer la note »). Toucher une
étoile attribue ou modifie la note ; réappuyer sur l’étoile courante la
retire. Mise à jour des étoiles en place, sans re-rendu de la fiche :
la position de défilement est conservée (leçon W80-01). La note
s’affiche sur la fiche et, en étoiles discrètes avec « n/5 », sur la
carte de la recette dans la liste — uniquement si elle existe.

Aucune note attribuée automatiquement : recettes existantes migrées,
nouvelles recettes, copies dupliquées et imports sans note restent sans
note. Notation indépendante du statut À tester/Testée/Validée (prouvé
sur une recette « Validée » notée, modifiée puis dénotée sans toucher au
statut). Note conservée lors des modifications de la recette, de la
mise en corbeille et de la restauration depuis la corbeille, incluse
dans la sauvegarde JSON complète et restaurée avec elle, incluse aussi
dans l’export individuel et reprise à l’import individuel (prévisualisée,
statut « À tester » forcé comme avant).

## G01 — Liste de courses

Bouton « Liste de courses » dans les actions de chaque fiche. Liste
générée à partir des ingrédients de cette recette uniquement :
quantités libres conservées telles quelles, groupes d’ingrédients
conservés avec leurs titres, grandes cases à cocher tactiles (mêmes
cases de 56 px que le mode cuisine), compteur d’achats restants,
mise à jour en place sans perdre la position de défilement.

« Copier les achats restants » copie uniquement les articles non
cochés, en texte simple et lisible : titre de la liste, articles en
« - … », titres de groupes repris uniquement quand il y reste un
article. Copie par le presse-papiers natif avec retour visible ;
si elle est indisponible ou refusée, repli propre : la liste est
affichée dans une zone de texte sélectionnée, avec consigne de copie
manuelle. Tout coché : message clair, aucune copie vide.

Cocher ne modifie jamais les ingrédients de la recette originale, ni
le carnet, ni le stockage — prouvé par comparaison avant/après une
session complète. Coches de session uniquement, comme le mode cuisine :
conservées dans l’aller-retour fiche ↔ liste, remises à zéro après
avoir quitté la fiche. Recette sans ingrédients : message simple,
aucun blocage, sortie facile vers la fiche. Aucune gestion des stocks,
aucun catalogue de produits, aucun regroupement de plusieurs recettes,
aucun recalcul des quantités ni des prix.

## Format 6, migration sécurisée et compatibilités

La notation nécessite le passage au format 6, évalué honnêtement comme
pour le format 5 : le validateur strict refuse les champs inconnus, donc
un carnet enrichi du champ `rating` (vide, ou entier de 1 à 5) déclaré
au format 5 serait illisible par la V0.8.1 sans le dire. Réutilisation
exclusive du mécanisme de migration sécurisée existant : préservation
préalable du carnet original dans la sauvegarde de sécurité avant toute
écriture, validation des données migrées, blocage des écritures en cas
d’échec ou d’incertitude (règles W21-01/W60), relance sécurisée
possible, aucune perte silencieuse, aucune note inventée pendant la
migration. Prouvé sur carnet fictif de deux recettes, catégories et
corbeille : comparaison champ par champ avant/après hors nouveau champ
`rating` à vide, sauvegarde de sécurité contenant l’original format 5
tel quel ; échec de préservation simulé = original intact, écritures
bloquées (notation comprise), relance réussie ; carnet corrompu
(note à 9) refusé sans écrasement.

Compatibilités préservées : anciennes sauvegardes aux formats 1 à 5
acceptées en restauration et migrées sans note inventée (vérifié pour
chaque format) ; format d’import individuel inchangé (enveloppe
version 1), champ `rating` facultatif documenté dans
`MODELE-RECETTE-JSON.md` et illustré dans `modele-recette-complete.json`
(note fictive de 4), anciens fichiers sans note toujours importables,
note invalide (hors entier 1–5) refusée sans modifier le carnet.
Modèle minimal inchangé.

## Retour arrière

La V0.8.1 publiée ne sait pas lire le format 6 : face à un carnet
migré, elle affichera l’écran de récupération sans écraser les
données. Pour revenir réellement en arrière, restaurer la sauvegarde
pré-migration au format 5 (sauvegarde de sécurité créée automatiquement
avant la migration, ou sauvegarde JSON exportée avant la mise à jour) :
les recettes elles-mêmes sont préservées, mais les notes saisies depuis
la V0.9.0 — et toute modification postérieure à cette sauvegarde —
seront perdues. Recommandation documentée dans le README : exporter une
sauvegarde JSON avant la première ouverture de la V0.9.0.

## Tests

296 tests automatiques réussis (`node tests/tests-v0.9.0.js`, archive
autonome, chemins relatifs) : les 283 tests de la V0.8.1 réexécutés —
assertions de version/cache adaptées V0.9.0 et assertions de format
adaptées au format 6, fixtures des références anciennes conservées à
leur format d’origine pour les preuves avant W60/W70/W80, aucune
assertion de sécurité affaiblie, garde anti-doublon (aucune définition
dupliquée), non-régressions import/export, mode cuisine W80 et
impression W70-01 vertes — plus 13 contrôles lot 6 sur interface rendue
et gestionnaires réels : migration 5→6 et préservation intégrale,
validation de la note et hybride refusé, formats 1 à 5, parcours A09
complet (noter, modifier, retirer, carte, conservation
modification/corbeille/sauvegarde, import/export avec et sans note),
migration bloquée et carnet corrompu, parcours G01 complet (groupes,
quantités libres, coches, copie exacte des seuls restants, session,
replis de copie, tout coché, liste vide), ergonomie et hors connexion.
Suite réexécutée depuis une extraction propre du ZIP livré (voir rapport
de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle (interface rendue, clics réels dispatchés,
presse-papiers simulé) ; aucun navigateur n’est disponible dans cet
environnement, aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée, et sauvegarde JSON exportée avant la
première ouverture : migration du carnet réel (recettes, catégories,
corbeille inchangées, aucune note apparue toute seule) ; étoiles au
doigt sur la fiche, modification et retrait, affichage sur les cartes ;
liste de courses d’une vraie recette, coches au doigt, copie des
achats restants et collage réel (Notes, Messages…) ; recette sans
ingrédients ; import/export et mode cuisine inchangés ; hors connexion.

## Fichiers pour la future branche `v0.9.0` (créée depuis `main`)

Modifiés : `app.js`, `index.html` (styles notation et liste de
courses), `sw.js`, `README.md`, `MODELE-RECETTE-JSON.md`,
`modele-recette-complete.json` (champ `rating` illustré). Ajout :
`BILAN-V0.9.0.md`. Suppression : `BILAN-V0.8.1.md` (à la racine de la
branche). Strictement inchangés : `manifest.webmanifest`, `icons/`,
`modele-recette-minimale.json`. Tests et preuves hors dépôt comme aux
missions précédentes. Version affichée V0.9.0, cache
`mes-recettes-air-fryer-v0.9.0`.
