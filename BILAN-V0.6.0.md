# MES RECETTES AIR FRYER — V0.6.0 PWA (candidate)
## Bilan — Import individuel JSON d’une recette

Base exclusive : V0.5.1 PWA officiellement validée sur iPhone (lot 3
définitif, commit de fusion `8a5bbd6e48551039df431f473ccdd61c323bef34`).
Candidate sur branche distincte `v0.6.0` ; `main` et GitHub Pages inchangés.
Publication uniquement après contre-recette indépendante et autorisation
explicite de Michel. Objectif unique : importer UNE recette individuelle au
format JSON. Aucune refonte, aucun serveur, aucune dépendance nouvelle,
aucune intelligence artificielle embarquée, aucun import multiple, aucune
autre fonctionnalité. Format de données 5 conservé, même clé de stockage,
identité graphique iOS pastel inchangée.

## Réalisation

- Bouton **« Importer une recette »** sous « Nouvelle recette » sur l’écran
  d’accueil, sélecteur de fichier `.json` (Fichiers ou iCloud sur iPhone).
- **Prévisualisation simple** avant confirmation : titre, sous-titre,
  statut « À tester », catégories associées, personnes, coût estimé,
  programmation, compteurs (ingrédients, préparation, chronologie,
  vigilance/observations), tuiles de cuisson rendues comme dans la fiche
  (mode, température imposante, pastille à cœur, durées), et **points à
  signaler** (doublon potentiel, catégories inconnues, statut du fichier
  non repris, identifiant du fichier ignoré, champs inconnus ignorés).
- **Annulation** sans aucune modification (stockage strictement inchangé,
  prouvé par test). Après **confirmation**, la recette importée s’ouvre
  pour consultation ou modification.
- Contenu complet de la V0.5.1 pris en charge : titre, sous-titre,
  ingrédients (groupes `## Nom` compris), préparation, catégories,
  personnes, coût estimé, tuiles (couleur, mode dont personnalisé,
  température, aliment et température à cœur, cuissons), programmation
  Indépendantes/SYNC/MATCH, chronologie, vigilance, observations, favori,
  dernier essai, ajustements. Statut toujours **« À tester »**, quel que
  soit celui du fichier (signalé s’il diffère). Aucune information
  manquante inventée, quantités et durées libres conservées telles quelles.

## Format du fichier individuel — choix justifiés

Enveloppe explicite, distincte de la sauvegarde complète :

```json
{ "format": "mes-recettes-air-fryer-recette", "version": 1,
  "recipe": { "title": "…" } }
```

- Le marqueur `format`/`version` permet de distinguer sans ambiguïté une
  recette individuelle d’une sauvegarde complète du carnet
  (`mes-recettes-air-fryer`) : chaque fonction refuse le fichier de
  l’autre avec un message orientant vers la bonne (« Restaurer une
  sauvegarde » dans les Réglages, ou « Importer une recette » sur
  l’accueil), sans rien modifier.
- Catégories par **intitulé exact** (`categories: ["Volailles"]`), forme
  naturelle pour un générateur externe qui ne connaît pas les identifiants
  internes ; inconnues signalées et ignorées, jamais créées. Les
  `categoryIds` internes sont aussi tolérés.
- Tolérance raisonnable au générateur : objet recette nu sans enveloppe,
  libellés français des énumérations (« MATCH — Réglages identiques »),
  températures et montants en nombres ou en textes. Sécurité inchangée :
  seuls les champs connus sont repris, un par un ; tout champ inconnu est
  ignoré, signalé dans la prévisualisation et non conservé (y compris
  `__proto__`, testé sans effet de bord).
- Modèles livrés à la racine de l’archive et de la future branche, pour
  que Michel et ChatGPT les récupèrent facilement :
  `modele-recette-complete.json` (fictive, tous les champs),
  `modele-recette-minimale.json` (titre seul) et
  `MODELE-RECETTE-JSON.md` (champs obligatoires/facultatifs, énumérations
  exactes, bornes C10, durées libres, consigne type pour ChatGPT). Les
  deux modèles sont importés par le parcours réel dans les tests.

## Sécurité

- Réutilisation des contrôles existants : C10/W50-01 (température de
  cuisson > 0 et ≤ 400 °C, à cœur > 0 et ≤ 150 °C, durée purement
  numérique strictement positive) et validateur strict du format 5 sur le
  carnet candidat complet, avant toute écriture. Fichier invalide refusé
  avec message court, carnet inchangé.
- Nouvel identifiant unique toujours attribué (celui du fichier ignoré et
  signalé) ; doublon potentiel (même titre, carnet ou corbeille) signalé,
  ajout distinct, jamais d’écrasement automatique.
- Échec d’enregistrement : l’écriture vérifiée précède le remplacement en
  mémoire, donc un échec (quota, migration bloquée W21-01) laisse le
  carnet inchangé à l’écran comme dans le stockage, prévisualisation
  conservée pour réessayer ou annuler. Protections existantes préservées.
- Hors connexion garanti : aucun appel réseau dans l’application (testé).
- Recettes existantes intégralement conservées (comparaison avant/après
  dans les tests) ; données personnelles de Michel jamais incluses,
  exemples et tests fictifs uniquement.

## Tests

223 tests automatiques réussis (`node tests/tests-v0.6.0.js`, archive
autonome, chemins relatifs) : les 199 tests de la V0.5.1 réexécutés —
seules les assertions de version/cache adaptées à la V0.6.0, aucune
assertion de sécurité affaiblie, garde anti-doublon et tests rendus
W30-01/W50-01 verts — plus 24 tests d’import sur interface RENDUE et
gestionnaires réels (sélection de fichier simulée via FileReader,
prévisualisation lue dans le HTML produit, boutons Confirmer/Annuler
cliqués, relecture du stockage) : modèle complet et modèle minimal
importés par le parcours réel, annulation sans modification, conservation
intégrale des recettes existantes, doublon et identifiants, catégories
connues/inconnues, statut forcé, tolérances, champs inconnus, huit refus
sans modification (JSON invalide, sauvegarde complète, températures et
durée C10, titre manquant, programmation inconnue, personnes invalides),
réciproque restauration, échec d’écriture puis réessai, modification et
relecture après import, sauvegarde/restauration du carnet enrichi, hors
connexion. Suite réexécutée depuis une extraction propre du ZIP livré
(voir rapport de livraison).

Limite signalée simplement : essai dans un navigateur réel tenté, mais le
Chromium de cet environnement refuse de démarrer (politique du poste) ;
les preuves reposent donc sur la simulation fidèle — interface rendue,
événements réels dispatchés, parcours complet. Aucune validation iPhone
n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : bouton sous « Nouvelle recette » et
sélection depuis Fichiers/iCloud ; import du modèle complet puis du
modèle minimal ; lisibilité de la prévisualisation et des points signalés
(doublon, catégorie inconnue) ; annulation sans changement ; recette
importée ouverte en « À tester », modifiable ; ses deux recettes
inchangées ; sauvegarde complète refusée à l’import avec orientation ;
hors connexion.

## Retour arrière

Format 5 et clé de stockage inchangés : revenir à la V0.5.1 publiée
(branches conservées) relit le carnet, recettes importées comprises, sans
perte ni migration ; seul le bouton d’import disparaît. Fichiers pour la
future branche `v0.6.0` : `app.js`, `index.html` (style du bouton),
`sw.js`, `README.md` modifiés, ajout de `BILAN-V0.6.0.md`,
`MODELE-RECETTE-JSON.md`, `modele-recette-complete.json` et
`modele-recette-minimale.json`, suppression de `BILAN-V0.5.1.md` ;
`manifest.webmanifest` et `icons/` strictement inchangés ; tests et
preuves hors dépôt comme aux missions précédentes.
