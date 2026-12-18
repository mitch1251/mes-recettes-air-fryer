# MES RECETTES AIR FRYER — V1.0.1 PWA
## Bilan P14 — optimisation ergonomique de l’accueil

Base exclusive : V1.0.0 publiée et officiellement validée par Michel
(commit de fusion `cfa9d61` sur `main`). Candidate sur branche
distincte `v1.0.1`, créée depuis `main` ; `main` et GitHub Pages
inchangés, rien publié avant la contre-recette indépendante et
l’autorisation explicite de Michel.

Périmètre strict : écran d’accueil uniquement. Aucune modification des
fiches de cuisine, aucune nouvelle fonctionnalité métier, format de
données 6 inchangé, aucune migration, aucune dépendance, hors
connexion et mécanismes de sécurité préservés. Données fictives
uniquement dans les tests ; les recettes et données personnelles de
Michel ne figurent ni dans l’archive ni dans le dépôt.

## P14, point par point

- **Titre plus compact** : « Mes recettes Air Fryer » sur une ligne
  (24 px, contre le grand titre deux lignes en 30 px de la V1.0.0).
- **Sous-titre supprimé** : « Mon carnet personnel de recettes »
  n’apparaît plus sur l’accueil.
- **Boutons côte à côte** : « + Nouvelle » et « Importer » sur une
  même ligne, à parts égales ; libellés accessibles complets
  (« Nouvelle recette », « Importer une recette »), fonctions et
  parcours inchangés (création, sélecteur Fichiers/iCloud, protections
  W60-03 comprises).
- **Recherche légèrement moins haute** : hauteur minimale 44 px et
  remplissage réduit (contre environ 50 px), taille de texte 17 px
  conservée ; recherche, focus et position du curseur inchangés.
- **Une ligne « Toutes » / « Favoris » / « Filtres »** : trois boutons
  à parts égales, sans retour à la ligne ; « Toutes » remplace
  « Toutes les recettes », comportement identique.
- **Panneau dépliable catégorie/statut, fermé par défaut** : les deux
  listes déroulantes vivent dans le panneau, avec libellés visibles ;
  ouverture/fermeture en place, sans réaffichage, sans changement de
  filtre, position de défilement conservée ; l’état d’ouverture
  survit aux réaffichages de l’accueil (recherche, changement de
  filtre), en mémoire uniquement, rien n’est enregistré.
- **Filtres actifs signalés panneau fermé** : pastille comptant les
  filtres catégorie/statut actifs sur le bouton « Filtres », contour
  accentué et libellé accessible « Filtres (n actif(s)) ».
  « Réinitialiser les filtres » reste visible dès qu’une recherche ou
  un filtre est actif, panneau fermé compris, et referme le panneau.
- **Zones tactiles ≥ 44 px** : actions 50 px, recherche 44 px,
  ligne de filtres 44 px, listes du panneau 44 px, réinitialisation
  44 px — vérifiées dans les styles rendus par les tests.
- **Grandes cartes et identité pastel conservées** : cartes de
  recettes, chips, couleurs et navigation inférieure inchangées.

Comportements préservés exactement : recherche, filtres
Toutes/Favoris/catégories/statuts et leur combinaison, affichage des
cartes, création, import individuel, navigation inférieure, états
vides, messages. Le diff de `app.js` contre la V1.0.0 se limite à
l’en-tête, au numéro de version, à l’état du panneau et à
`renderHome` ; aucune fiche (recette, mode cuisine, liste de courses,
notation, actions) n’est touchée.

## Largeurs iPhone 375, 390 et 430 px

Méthode honnête : aucun navigateur réel n’est disponible dans cet
environnement ; vérification par mesures CSS/DOM simulées dans les
tests. Contenu utile = largeur − 36 px de marges ; boutons flexibles à
parts égales (actions : (contenu − 10) / 2 ; filtres :
(contenu − 16) / 3) ; largeur de texte estimée à 0,55 em par
caractère en moyenne, remplissages et pastille comptés. Aux trois
largeurs : titre sur une ligne, « + Nouvelle » et « Importer »
utilisables côte à côte, ligne Toutes/Favoris/Filtres avec pastille
tient sans débordement, panneau lisible en pleine largeur,
`overflow-x:hidden` conservé. Limite : ce sont des mesures simulées,
pas un rendu Safari réel ; l’aspect exact reste à valider sur
l’iPhone de Michel, aucune validation iPhone n’est prétendue.

## Tests et preuves

**341/341 tests réussis** : les 326 tests de la V1.0.0 réexécutés
(assertions de version/cache et de balisage d’accueil adaptées V1.0.1
uniquement, aucune assertion de sécurité ou fonctionnelle affaiblie,
garde anti-doublon verte) + 13 contrôles ciblés P14 sur interface
rendue et gestionnaires réels : preuve avant sur la référence V1.0.0
incluse dans l’archive, titre compact sans sous-titre, boutons côte à
côte et fonctionnels, recherche, ligne Toutes/Favoris/Filtres,
panneau fermé par défaut, ouverture/fermeture, filtres
catégorie/statut depuis le panneau et leur combinaison, pastille de
filtres actifs panneau fermé, réinitialisation visible, cibles
tactiles ≥ 44 px, trois largeurs sans débordement selon la méthode
déclarée, cartes conservées, fiche inchangée en non-régression
+ 2 contrôles W101-01 (avant/après, voir ci-dessous).

Suite réexécutée depuis une extraction propre du ZIP livré : sortie
complète dans `preuves/tests-v1.0.1.txt`, historique des preuves
conservé dans `preuves/`. Simulation fidèle (interface rendue, clics
réels dispatchés, stockage, partage et presse-papiers simulés).

## Correctif W101-01 — padding du champ de recherche de l’accueil

Constat confirmé par reproduction en cascade simulée sur les styles
réels de `index.html` (spécificité puis ordre des règles) : la règle
générale `input[type=text]` (spécificité 0,1,1, plus loin dans la
feuille, `padding:13px 14px`) neutralisait le padding réduit de
`.home-search` (0,1,0, `padding:9px 14px`) ; le padding
effectivement appliqué au champ de recherche de l’accueil était donc
13 px, et la réduction de hauteur P14 n’avait pas l’effet prévu
(la hauteur minimale de 44 px, sans règle concurrente, s’appliquait).

Correction, ce point uniquement : sélecteur qualifié
`input[type=text].home-search` (spécificité 0,2,1), limité au champ
de recherche de l’accueil. Démontré après par la même cascade :
padding réduit 9 px effectivement appliqué sur l’accueil, hauteur
minimale 44 px conservée, autres champs `input[type=text]` sans la
classe inchangés à 13 px, largeurs 375/390/430 toujours sans
débordement selon la méthode simulée déclarée. Aucune autre
modification : version affichée V1.0.1 et cache
`mes-recettes-air-fryer-v1.0.1` inchangés (la V1.0.1 n’étant pas
publiée, la correction partira avec sa première installation, aucun
changement de cache n’est nécessaire). Preuve avant conservée dans
`tests/reference/index-v1.0.1-avant-w101-01.html`, candidate
actualisée sur la même branche `v1.0.1`.

## Retour arrière

Vers la V1.0.0 : **sans perte**, même format de données 6, aucune
migration dans un sens ni dans l’autre ; recettes, catégories,
corbeille et notes préservées. Exporter une sauvegarde JSON avant la
mise à jour reste une bonne habitude. Le retour vers la V0.8.1 reste
celui documenté en V1.0.0 (sauvegarde pré-migration format 5, notes
perdues).

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.0.1, accueil
compact lisible au doigt, panneau Filtres et pastille, recherche,
création et import depuis les boutons côte à côte, recettes,
catégories, corbeille et notes inchangées, parcours normaux (fiche,
mode cuisine, liste de courses), hors connexion.

## Fichiers pour la future branche `v1.0.1` (créée depuis `main`)

Modifiés : `app.js`, `index.html`, `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md`. Ajout : `BILAN-V1.0.1.md`. Suppression :
`BILAN-V1.0.0.md` (à la racine de la branche). Strictement inchangés :
`manifest.webmanifest`, `icons/`, `MODELE-RECETTE-JSON.md`,
`modele-recette-complete.json`, `modele-recette-minimale.json`.
Tests et preuves dans l’archive seule, hors dépôt, comme aux missions
précédentes. Version affichée V1.0.1, cache
`mes-recettes-air-fryer-v1.0.1`, format de données 6.
