# MES RECETTES AIR FRYER — V0.3.0 PWA (candidate)
## Bilan synthétique — Mission 7 : lot 2B simplifié

Base exclusive : V0.2.2 publiée sur GitHub Pages (commit de fusion `f93c7d4`).
Candidate sur branche distincte `v0.3.0` ; `main` et GitHub Pages inchangés.
Publication uniquement après contre-recette indépendante et autorisation de Michel.
Lot 2C et lots suivants suspendus. Aucune refonte, aucun framework, aucune dépendance.

## Fonctions livrées
- **Catégories multiples** : pavés arrondis tactiles (44 px minimum) dans
  « Informations générales » ; toucher ajoute, toucher le pavé avec la croix
  retire, sans supprimer ni la recette ni ses autres catégories. Recherche et
  filtre de catégorie adaptés, jamais de doublon dans les résultats.
  Supprimer une catégorie la retire de toutes les recettes et de la corbeille,
  sans supprimer aucune recette.
- **Nombre de personnes** facultatif (entier 1 à 100, vide accepté), aucune
  valeur imposée aux recettes existantes, aucun recalcul automatique.
- **Groupes d’ingrédients** : solution très simple retenue, sans restructurer
  l’éditeur ni le format des ingrédients — une ligne « ## Marinade »
  (ou « [Marinade] ») dans le texte existant s’affiche en sous-titre ;
  aide courte dans l’éditeur ; recettes actuelles inchangées et lisibles ;
  la recherche trouve ingrédients et noms de groupes.
- **Statut** facultatif À tester / Testée / Validée, aucun statut attribué
  automatiquement, affichage discret en pavé pastel, filtre par statut
  (y compris « Sans statut »).
- **Suivi personnel** : date du dernier essai (champ date iPhone) et
  « Ajustements pour la prochaine fois », affichés dans « Suivi personnel »
  uniquement s’ils sont renseignés. Observations existantes conservées.
- **Prix de revient simplifié** : coût total estimé saisi manuellement
  (virgule décimale acceptée), prix par personne calculé automatiquement
  (ex. 9 € / 2 = 4,50 €), petit pavé pastel uniquement si personnes et coût
  sont renseignés, jamais de 0 € quand le coût est inconnu. Montants négatifs
  et personnes invalides refusés avec message clair, saisie conservée.

Parking respecté, rien de développé : adaptation automatique des quantités,
coût par ingrédient, adaptation du prix à d’autres portions, notation par
étoiles, historique des cuissons.

## Format de données et migration
Format 4 : `categoryId` devient `categoryIds` (liste) ; ajout de `servings`,
`status`, `lastTried`, `nextAdjustments`, `totalCost`, tous facultatifs
(null / texte vide par défaut, jamais inventés). Même clé de stockage local ;
cache service worker `mes-recettes-air-fryer-v0.3.0`.
Migration sécurisée réutilisant le mécanisme V0.2.2 / W21-01 : l’original est
préservé dans la sauvegarde de sécurité avant toute écriture ; en cas d’échec
de sécurisation, les écritures restent bloquées (y compris favori et
enregistrement ordinaire) jusqu’à relance réussie de la migration sécurisée.
Recettes, favoris, catégories et corbeille intégralement préservés.
Sauvegardes JSON des formats 1, 2, 3 et 4 acceptées à la restauration ;
structures hybrides et champs inconnus toujours refusés sans perte.

## Retour arrière (vérifié par test)
Exporter d’abord le carnet au format 4. Face à des données format 4, la V0.2.2
affiche son écran de récupération sans rien écraser (données préservées
telles quelles, export brut possible) ; elle ne peut pas les relire.
Revenir en arrière suppose donc de restaurer, dans la V0.2.2, une sauvegarde
JSON format 3 antérieure à la migration — les informations du lot 2B saisies
depuis seraient alors perdues — ou de réinstaller la V0.3.0, qui relit le
carnet format 4 intégralement.

## Tests
144 tests automatiques réussis (`node tests/tests-v0.3.0.js`, archive autonome,
chemins relatifs, données fictives uniquement) : les 106 tests de la V0.2.2
réexécutés, adaptés uniquement là où le format 4 rendait l’assertion caduque
(version, `categoryIds`), sans affaiblir les assertions de sécurité ; plus
38 nouveaux tests lot 2B : migration 3→4 et blocage après échec de
sécurisation (favori et enregistrement ordinaires inclus), catégories
multiples (affectation/retrait/recherche sans doublon/suppression utilisée),
enregistrement des infos facultatives via `saveDraft` (le parcours réel de
l’interface), validations personnes/coût/date, calcul et non-affichage du
prix, statut et filtres, groupes d’ingrédients (rendu, recherche,
rétrocompatibilité), duplication et corbeille enrichies, JSON format 4 et
anciens formats, retour arrière V0.2.2 face au format 4.
Suite réexécutée depuis une copie propre extraite du ZIP livré (voir rapport).
Simulation Node des parcours et handlers, pas un navigateur réel : les tests
navigateur/capture Chromium restent impossibles dans cet environnement
(téléchargement bloqué). Aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone
Pavés de catégories et croix au doigt, champs personnes/coût/date au clavier
iPhone, lisibilité du pavé prix et du statut, groupes « ## » dans ses
recettes, filtres statut/catégorie, hors connexion après mise à jour, et
présence de ses deux recettes après migration.
