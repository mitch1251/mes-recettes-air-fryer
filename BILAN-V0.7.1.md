# MES RECETTES AIR FRYER — V0.7.1 PWA (candidate)
## Bilan — W70-01 impression/PDF en PWA installée, P13 navigation rapide

Base exclusive : V0.7.0 publiée (commit de fusion `d7f5ac2`). Candidate
sur branche distincte `v0.7.1`, créée depuis `main` ; `main` et GitHub
Pages inchangés, publication uniquement après contre-recette
indépendante et autorisation de Michel. Uniquement les deux points
demandés : aucune autre fonctionnalité, aucune refonte, lot 5
suspendu. Fonctionnalités validées préservées intégralement, import et
export JSON compris. Format de données 5 inchangé, aucune migration,
aucune dépendance supplémentaire, identité graphique conservée, hors
connexion conservé.

## W70-01 — Impression / PDF : cause recherchée

Symptôme sur l’iPhone de Michel : le bouton « Imprimer / PDF » ne
déclenche aucune action, dans la PWA installée sur l’écran d’accueil.

Cause code écartée, par reproduction en simulation : le bouton livré
en V0.7.0 est bien rendu, son gestionnaire est branché sur le bon
élément, et un clic réel appelle bien `window.print()` (preuve
« avant » sur la référence V0.7.0 incluse dans l’archive : appel
constaté, aucun partage, aucun retour visible). Aucune erreur du code
ne bloque l’appel.

Cause plateforme, degré de certitude : explication la plus probable et
cohérente avec le symptôme, documentée publiquement, mais non prouvée
sur l’appareil de Michel. En mode standalone (application lancée
depuis l’écran d’accueil), `window.print()` peut rester sans aucun
effet ni erreur selon la version d’iOS — régression WebKit documentée
(bug WebKit 327504 : aucun aperçu, aucune exception, aucun événement
d’impression en standalone, alors que la même page imprime dans
Safari ; corrigée dans une version ultérieure d’iOS selon les retours
publics). Le bouton n’était donc pas cassé dans le code : l’appel
aboutissait dans un conteneur qui l’ignore silencieusement. Ouvrir la
même adresse dans Safari ne serait pas une solution : le stockage
local de Safari est séparé de celui de la PWA installée, les recettes
de Michel n’y seraient pas (leçon cabillaud).

## W70-01 — Solution retenue, compatible PWA installée

Le bouton produit désormais toujours un effet visible, selon le
contexte :

- **Dans Safari et sur ordinateur** : comportement validé inchangé,
  `window.print()` ouvre l’aperçu natif (impression et enregistrement
  PDF), feuille de style d’impression de `index.html` : tuiles pastel,
  chronologie, boutons et navigation masqués, coupures évitées.
- **Dans la PWA installée (mode standalone détecté)** : le bouton
  partage, via le partage natif déjà utilisé par l’export, une fiche
  imprimable autonome — document HTML complet (par exemple
  `poulet-marine-riz-courgettes-et-champignons-forestiers-fiche.html`)
  contenant la fiche avec la présentation validée : grandes tuiles
  pastel, températures imposantes, pastille de température à cœur,
  chronologie, prix de revient ; aucun bouton, aucune navigation.
  Le contenu voyage dans le fichier : aucune dépendance au stockage
  de Safari, aucune donnée exposée ailleurs que dans le fichier que
  Michel choisit de partager ou d’enregistrer. Le carnet n’est jamais
  modifié.
- Si le partage est indisponible, la fiche est téléchargée et une
  consigne claire s’affiche sur la fiche. Si `window.print()` lève
  une erreur dans un navigateur, même repli sur la fiche partagée.

Parcours exact sur l’iPhone de Michel, depuis l’application installée :

1. Ouvrir la recette, toucher « Imprimer / PDF » (en bas de la fiche,
   ou via « Actions ↓ » en haut).
2. La feuille de partage iOS s’ouvre avec la fiche imprimable.
3. Choisir « Imprimer » si l’option est proposée, ou « Enregistrer
   dans Fichiers » (iCloud compris).
4. Depuis Fichiers, ouvrir la fiche, toucher Partager → Imprimer :
   aperçu, impression, ou pincement de l’aperçu pour l’enregistrer
   en PDF dans Fichiers.

Limites dites honnêtement : c’est une étape de plus que l’aperçu
direct, imposée par la plateforme ; le rendu exact de la fiche dans
Fichiers et l’option « Imprimer » de la feuille de partage restent à
constater sur l’iPhone de Michel — le point W70-01 ne sera
définitivement prouvé que là. Si une mise à jour d’iOS rétablit
l’aperçu en standalone, la voie partagée continuera de fonctionner ;
revenir à l’aperçu direct serait alors un choix ultérieur, pas une
nécessité. Aucun moteur PDF, aucune dépendance : générer un PDF
complet en code aurait été disproportionné (anti-usine-à-gaz).

## P13 — Navigation rapide « Actions ↓ »

Bouton discret « Actions ↓ » en haut de chaque fiche, à droite du
retour « ‹ Recettes », libellé accessible « Aller aux actions en bas
de la recette », cible tactile de 44 px minimum, esthétique cohérente
(pastille beige). Un appui fait défiler la fiche jusqu’à la barre
d’actions du bas (Modifier, Exporter, Imprimer / PDF, Dupliquer,
favori, corbeille). Masqué à l’impression comme les autres boutons
(ligne du haut marquée `no-print`, règle d’impression `button`).
Aucune autre modification de navigation.

## Tests

259 tests automatiques réussis (`node tests/tests-v0.7.1.js`, archive
autonome, chemins relatifs) : les 253 tests de la V0.7.0 réexécutés —
seules les assertions de version/cache adaptées à la V0.7.1, et une
assertion de balisage adaptée au nouveau haut de fiche P13
(`top-row no-print` au lieu de `back no-print`), aucune assertion de
sécurité affaiblie, garde anti-doublon et tests rendus
W30-01/W50-01/W60 verts, parcours export → import → relecture
réexécuté — plus 6 contrôles ciblés W70-01/P13 sur interface rendue
et gestionnaires réels : preuve « avant » sur la référence V0.7.0,
fiche autonome partagée en standalone (contenu, nom de fichier, type,
absence de boutons/navigation, carnet inchangé), repli téléchargement
avec consigne, aperçu natif conservé en navigateur, bouton
« Actions ↓ » rendu en haut et défilement constaté, masquage à
l’impression. Suite réexécutée depuis une extraction propre du ZIP
livré (voir rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle ; aucun navigateur n’est disponible dans
cet environnement (tenté), aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : bouton « Imprimer / PDF » depuis
l’application installée — feuille de partage ouverte, fiche
enregistrée dans Fichiers ou iCloud, ouverte depuis Fichiers,
impression et enregistrement PDF, lisibilité des tuiles pastel et de
la chronologie, aucun bouton ni navigation dans le document ;
bouton « Actions ↓ » en haut de fiche et arrivée directe aux actions
du bas ; export et import JSON inchangés ; recettes, catégories et
corbeille inchangées ; hors connexion.

## Retour arrière

Format 5 et clé de stockage inchangés : revenir à la V0.7.0 publiée
(branches conservées) relit le carnet sans perte ni migration ; seuls
le partage de fiche imprimable en standalone et le bouton
« Actions ↓ » disparaissent, et le bouton d’impression redevient sans
effet dans la PWA installée. Fichiers pour la future branche
`v0.7.1` (créée depuis `main`) : `app.js`, `index.html` (styles du
haut de fiche), `sw.js`, `README.md` modifiés, ajout de
`BILAN-V0.7.1.md`, suppression de `BILAN-V0.7.0.md` ;
`manifest.webmanifest`, `icons/` et les modèles JSON officiels
(`modele-recette-complete.json`, `modele-recette-minimale.json`,
`MODELE-RECETTE-JSON.md`) strictement inchangés ; tests et preuves
hors dépôt comme aux missions précédentes.
