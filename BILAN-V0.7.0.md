# MES RECETTES AIR FRYER — V0.7.0 PWA (candidate)
## Bilan — Lot 4B : F04 export individuel JSON, F02 impression/PDF

Base exclusive : V0.6.2 officiellement validée par Michel (commit de
fusion `f835198`). Candidate sur branche distincte `v0.7.0`, créée depuis
`main` ; `main` et GitHub Pages inchangés, publication uniquement après
contre-recette indépendante et autorisation explicite de Michel.
Uniquement les deux fonctionnalités du lot 4B : aucune autre
fonctionnalité, aucune refonte ergonomique, lots 5 et 6 suspendus.
Priorité iPhone, architecture et format de données 5 inchangés, aucune
migration, aucune dépendance supplémentaire, identité graphique iOS
pastel conservée, hors connexion conservé.

## F04 — Export individuel JSON

Bouton « Exporter la recette » sur chaque fiche recette, dans la barre
d’actions existante, sans refonte.

Le fichier produit utilise le format JSON officiel de l’import
individuel existant : même enveloppe
`{ "format": "mes-recettes-air-fryer-recette", "version": 1, "recipe": { … } }`,
mêmes champs que le modèle officiel. Il est donc réimportable tel quel
par le parcours d’import existant.

Toutes les informations de la recette sont préservées : titre,
sous-titre, ingrédients et groupes, préparation, catégories **par
intitulé uniquement** (jamais d’identifiants de catégories dans le
fichier exporté, leçon W60-01), personnes, coût estimé, tuiles
(couleur, mode dont personnalisé, température, aliment et température
à cœur, cuissons), programmation, chronologie, vigilance,
observations, favori, statut, dernier essai et ajustements. Quantités
libres et durées libres sont conservées telles quelles. Ne sont pas
exportés, volontairement : l’identifiant interne de la recette et les
identifiants de tuiles — la réimportation attribue un nouvel
identifiant unique, comme pour tout import.

Enregistrement sur iPhone : partage natif du fichier JSON quand le
navigateur le supporte, ce qui propose « Enregistrer dans Fichiers »
(iCloud compris) ; à défaut, ou si le partage échoue autrement que par
une annulation de l’utilisateur, téléchargement classique du fichier.
Nom de fichier clair dérivé du titre, sans accent (par exemple
`fictive-complete-volaille-et-legumes.json`).

L’export ne modifie jamais le carnet : aucune écriture, aucun statut ni
date touchés, prouvé par comparaison du stockage et de la mémoire
avant/après. Les règles d’import existantes sont conservées à la
réimportation : statut « À tester » attribué (le statut exporté n’est
pas repris, et la prévisualisation le signale), nouvel identifiant,
doublon potentiel signalé sans écrasement, catégories associées par
intitulé exact sans création automatique.

Parcours complet prouvé sur interface rendue et gestionnaires réels,
sur un carnet fictif de deux recettes, trois catégories et une recette
en corbeille : export d’une recette fictive complète par le bouton de
la fiche, réimportation du fichier produit par le parcours d’import
existant (sélection, prévisualisation lue, confirmation cliquée),
relecture et comparaison champ par champ — catégories par intitulé,
quantités et durées libres, tuiles et mode personnalisé, programmation,
température à cœur, chronologie, vigilance, observations, coût,
personnes, favori, dernier essai, ajustements — statut « À tester » et
nouvel identifiant vérifiés, recettes, catégories et corbeille
d’origine intégralement préservées. Recette minimale également
exportée et réimportée, rien d’inventé. Partage natif simulé et
vérifié (fichier JSON partagé, carnet inchangé) ; repli téléchargement
vérifié.

## F02 — Impression et PDF

Bouton « Imprimer / PDF » sur chaque fiche recette, à côté du bouton
d’export. Fonctions natives du navigateur uniquement
(`window.print()`), aucun moteur PDF supplémentaire, aucune
dépendance. Sur iPhone, l’aperçu d’impression natif permet
l’impression et l’enregistrement en PDF dans Fichiers.

Feuille de style d’impression dédiée dans `index.html` : présentation
moderne et aérée conservée, grandes tuiles pastel et chronologie
lisibles, couleurs pastel conservées à l’impression
(`print-color-adjust: exact`), marges de page raisonnables (14 mm),
températures et moments de chronologie en grands caractères adaptés
au papier. Boutons et éléments de navigation masqués à l’impression
(navigation inférieure, barre d’actions de la fiche, bouton retour,
bandeaux, pied de page). Coupures inappropriées évitées : tuiles,
cartes d’étapes et tuile prix non coupées entre pages
(`break-inside: avoid`), titres non orphelins (`break-after: avoid`).

Rendu imprimable contrôlé par les moyens disponibles : fiche rendue
contenant tuiles pastel, pastille de température à cœur et chronologie,
barre d’actions et bouton retour marqués `no-print`, règles CSS
d’impression vérifiées (masquage, coupures, couleurs, marges), appel
natif `window.print()` vérifié par le bouton, carnet inchangé par
l’impression. Limite dite honnêtement : aucun navigateur n’est
disponible dans cet environnement (tenté), donc pas d’aperçu
d’impression réel ni de PDF généré ici ; les preuves reposent sur la
simulation fidèle — interface rendue, gestionnaires réels, CSS
d’impression vérifiée. L’aperçu d’impression iOS et l’enregistrement
PDF dans Fichiers restent à vérifier sur iPhone.

## Tests

253 tests automatiques réussis (`node tests/tests-v0.7.0.js`, archive
autonome, chemins relatifs) : les 240 tests de la V0.6.2 réexécutés —
seules les assertions de version/cache adaptées à la V0.7.0, aucune
assertion de sécurité affaiblie, garde anti-doublon et tests rendus
W30-01/W50-01/W60 verts — plus 13 tests F04/F02 sur interface rendue
et gestionnaires réels, boutons de la fiche compris : rendu des deux
boutons, contenu exporté et absence d’identifiants, carnet inchangé
par l’export, nom de fichier, partage natif, parcours
export → import → relecture champ par champ, préservation du carnet
fictif, recette minimale, impression native, contenu imprimable, CSS
d’impression, hors connexion. Suite réexécutée depuis une extraction
propre du ZIP livré (voir rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle ; aucune validation iPhone n’est
prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : ses recettes, catégories et corbeille
inchangées ; export d’une recette et enregistrement dans Fichiers ou
iCloud via le partage natif, nom de fichier lisible ; réimportation du
fichier exporté, prévisualisation, doublon signalé, recette ouverte en
« À tester » ; impression et aperçu PDF, lisibilité des tuiles pastel
et de la chronologie, boutons et navigation absents, coupures de pages
propres, enregistrement du PDF dans Fichiers ; hors connexion.

## Retour arrière

Format 5 et clé de stockage inchangés : revenir à la V0.6.2 publiée
(branches conservées) relit le carnet sans perte ni migration ; seuls
l’export individuel et le bouton d’impression disparaissent. Fichiers
pour la future branche `v0.7.0` (créée depuis `main`) : `app.js`,
`index.html` (feuille de style d’impression), `sw.js`, `README.md`
modifiés, ajout de `BILAN-V0.7.0.md`, suppression de `BILAN-V0.6.2.md` ;
`manifest.webmanifest`, `icons/` et les modèles JSON officiels
(`modele-recette-complete.json`, `modele-recette-minimale.json`,
`MODELE-RECETTE-JSON.md`) strictement inchangés ; tests et preuves
hors dépôt comme aux missions précédentes.
