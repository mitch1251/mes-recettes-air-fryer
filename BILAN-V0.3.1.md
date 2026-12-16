# MES RECETTES AIR FRYER — V0.3.1 PWA (candidate corrective)
## Bilan synthétique — Anomalie W30-01

Base exclusive : V0.3.0 publiée sur GitHub Pages (commit de fusion `57cfea6`).
Candidate exclusivement consacrée à W30-01. Aucune refonte ergonomique,
aucune nouvelle fonctionnalité, format de données 4 inchangé, mécanismes de
migration sécurisée et de blocage W21-01 intacts.
Publication uniquement après autorisation de Michel. Lot 2B non validé,
lot 2C suspendu.

## Constat iPhone (Michel, 16/12/2026)
Version V0.3.0 affichée, deux recettes personnelles conservées, hors
connexion opérationnel, mais ancien écran « Informations générales » :
sélection d’une seule catégorie, absence des pavés avec croix, du nombre de
personnes, du prix de revient, du statut et de la date du dernier essai,
après plus de 30 minutes et plusieurs fermetures/réouvertures.

## Cause prouvée — ce n’était pas le cache
Dans `app.js` V0.3.0 (1774 lignes), six définitions existaient en double :
`renderEditHub` (lignes 1255 et 1428), `renderEditSection` (1354 et 1527),
`listToText`, `textToList`, `KIND_LABELS` et `sectionShell`. La première
définition de `renderEditSection` contenait le nouvel écran lot 2B (pavés
`cat-chip` avec croix, `f-servings`, `f-total-cost`, `f-status`,
`f-last-tried`, `f-next-adjustments`) mais se terminait par un fragment de
`sectionSummary` égaré au lieu des branches d’édition tuiles/chronologie/
listes. La seconde définition, plus loin, était l’ancien écran V0.2.2
(select `f-category` unique, `draft.categoryId`) suivi des branches
d’édition. En JavaScript, la dernière déclaration de fonction écrase la
première : l’interface exécutée affichait donc l’ancien écran, exactement le
constat iPhone. Les deux `renderEditHub` et les helpers dupliqués étaient
identiques entre eux (vérifié par diff) ; seule la seconde
`renderEditSection` différait, et c’est elle qui gagnait.
Le service worker (cache `mes-recettes-air-fryer-v0.3.0`, `skipWaiting`,
`clients.claim`) et les fichiers publiés sur `main` (vérifiés identiques à la
candidate lors de la publication) ne sont pas en cause : la V0.3.0 affichée
et le hors connexion prouvent que les nouveaux fichiers étaient bien servis
et exécutés — c’est leur contenu qui contenait l’ancien écran en double.

Pourquoi les 144 tests ne l’ont pas vu : le seul test d’interface vérifiait
la présence de `data-cat-toggle` et de la croix dans le texte source de
`app.js` et de `min-height:44px` dans `index.html` — présents, mais dans la
définition écrasée. Aucun test n’ouvrait la rubrique ni ne lisait le HTML
rendu. Les tests de données (enregistrement via `saveDraft`, migration,
prix, filtres) passaient parce que la logique lot 2B, elle, était correcte
et unique.

## Correction (la plus simple)
Une seule définition de chaque fonction, dans `app.js` (1644 lignes) :
`renderEditHub` (version lot 2B avec alertes personnes/coût/date),
`renderEditSection` combinant le nouvel écran « Informations générales »
lot 2B et les branches existantes tuiles / chronologie / listes (ingrédients
avec aide groupes `##`, préparation, vigilance, observations), `sectionSummary`,
`sectionShell`, `listToText`, `textToList`, `KIND_LABELS` : chacun une fois.
Le bloc dupliqué et le fragment `sectionSummary` égaré sont supprimés.
Inventaire vérifié fonction par fonction : aucune autre fonction dupliquée,
aucune fonction de la V0.2.2 perdue (seules s’ajoutent les fonctions lot 2B).
Version affichée V0.3.1, cache service worker `mes-recettes-air-fryer-v0.3.1`.
`index.html`, `manifest.webmanifest` et `icons/` strictement inchangés
(vérifié par diff). Fichiers modifiés : `app.js`, `sw.js`, `README.md`,
ajout de ce bilan ; tests et preuves hors dépôt comme aux missions
précédentes.

## Preuves avant / après
Nouveau test sur l’interface **rendue** (pas le texte source) : chargement de
`app.js` en contexte simulé, ouverture réelle de la rubrique « infos » via
`renderEditSection`, lecture du HTML produit. La référence V0.3.0 est
incluse dans `tests/reference/app-v0.3.0.js`.
- Avant (V0.3.0) : HTML rendu contient `id="f-category"`, aucun `cat-chip`,
  aucun `f-servings`, aucun `f-status` — défaut reproduit, test conforme.
- Après (V0.3.1) : pavés `cat-chip selected` avec `data-cat-toggle` et
  croix, champs `f-servings`, `f-total-cost`, `f-status`, `f-last-tried`,
  `f-next-adjustments` présents, ancien select absent.
- Parcours réel : saisie dans les champs rendus, collecte via
  `collectCurrentSection`, enregistrement via `saveDraft`, relecture
  (3 personnes, 12 €, statut, suivi, catégorie conservés).
- Rubriques voisines rendues : tuiles, chronologie, ingrédients (aide `##`),
  observations.
- Garde anti-récidive : aucune fonction définie deux fois dans `app.js`.

## Tests
149 tests automatiques réussis (`node tests/tests-v0.3.1.js`, archive
autonome, chemins relatifs, données fictives uniquement) : les 144 tests de
la V0.3.0 réexécutés, adaptés uniquement sur les assertions de version/cache
(V0.3.1), plus 5 nouveaux tests W30-01 ci-dessus. Migration format 3→4,
blocage après échec de sécurisation, sauvegarde/restauration JSON et retour
arrière inchangés et toujours couverts. Suite réexécutée depuis une copie
propre extraite du ZIP livré (voir rapport de livraison).
Simulation Node des parcours et du rendu, pas un navigateur réel : les tests
navigateur/capture Chromium restent impossibles dans cet environnement.
Aucune validation iPhone n’est prétendue.

## Retour arrière
Format 4 inchangé : revenir à la V0.3.0 ou à la V0.2.2 suit la procédure
déjà documentée (branches toutes conservées ; exporter d’abord le carnet ;
la V0.2.2 face au format 4 affiche son écran de récupération sans rien
écraser, retour par restauration d’une sauvegarde format 3 antérieure ou
réinstallation d’une version lisant le format 4). Les recettes personnelles
et la sauvegarde de sécurité de migration ne sont pas touchées par cette
correction, qui ne modifie que l’écran d’édition.

## Reste à valider par Michel sur iPhone
Après publication autorisée : nouvel écran « Informations générales » avec
pavés de catégories et croix au doigt, champs personnes/coût/date au clavier
iPhone, prix par personne, statut, suivi, présence de ses deux recettes,
hors connexion. Validation officielle du lot 2B après ces essais.
