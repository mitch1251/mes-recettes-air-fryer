# MES RECETTES AIR FRYER — V0.9.2 PWA (corrective lot 6)
## Bilan — résiduel W90-01 : exports depuis un carnet provisoire, et rien d’autre

Base exclusive : candidate V0.9.1 (branche `v0.9.1`, commits `9b335c0`
et `93eef2d` ; `main` reste la V0.8.1 publiée `8dd389d`). Candidate sur
branche distincte `v0.9.2`, créée depuis `v0.9.1` ; `main` et GitHub
Pages inchangés, aucune publication sans contre-recette indépendante et
autorisation explicite de Michel. Aucune nouvelle fonctionnalité,
aucune refonte, aucune migration, aucune nouvelle dépendance, format 6
inchangé, identité graphique conservée, hors connexion conservé.
Impression et PDF maintenus au parking, non rouverts au-delà de ce
résiduel. Données fictives uniquement dans les tests.

## Le résiduel

La V0.9.1 bloquait toutes les écritures depuis les données provisoires
(carnet original illisible au démarrage, recette initiale affichée,
stockage redevenu accessible ensuite), mais pas les exports : on
pouvait exporter le carnet provisoire ou sa recette et obtenir un
fichier incomplet, présenté comme une sauvegarde fiable, alors que le
vrai carnet contient davantage ou autre chose.

Inventaire des chemins produisant un fichier, un partage ou un aperçu
depuis le carnet courant ou une de ses recettes :

- **Sauvegarde JSON complète** (Réglages, « Exporter la sauvegarde
  JSON ») — traitée.
- **Export du bandeau « modifications non enregistrées »**
  (« Exporter une sauvegarde JSON ») — traité, même garde, par
  cohérence, même si ce bandeau n’est pas atteignable depuis le
  provisoire dans le parcours normal.
- **Export individuel d’une recette** (F04, partage natif ou
  téléchargement) — traité.
- **Fiche imprimable partagée** (W70-01, mode standalone) et
  **aperçu d’impression** (`window.print()`, Safari/ordinateur) :
  ils partent d’une recette du carnet courant, donc traités de façon
  cohérente, sans rouvrir l’impression au-delà de ce point.
- **Filet central** dans `exportJson` : l’export du carnet courant
  (`source === data`) exige la relecture, quel que soit l’appelant.

Chemins préservés tels quels, car ils exportent des données réelles
déjà préservées et non le provisoire :

- **Export brut de récupération** (« Exporter les données brutes »,
  écran de récupération) : contenu réel illisible, inchangé.
- **Export de la véritable sauvegarde de sécurité** (données ou
  données brutes préservées, Réglages) : source distincte du carnet
  courant, disponible et inchangé, y compris depuis l’état
  provisoire ; son contenu est bien le réel préservé.
- **Liste de courses et sa copie** : ce n’est pas un export du
  carnet ; non touchées.

## Reproduction avant (référence V0.9.1 incluse dans l’archive)

Scénario indépendant de l’export incomplet, carnet fictif réel de deux
recettes, deux catégories, une recette en corbeille, sauvegarde de
sécurité sentinelle ; lecture initiale échouée, données provisoires
affichées, stockage redevenu accessible :

- **Sauvegarde complète** : fichier d’une seule recette (la recette
  initiale provisoire), corbeille vide, catégories provisoires,
  recettes réelles absentes — avec le message « Sauvegarde JSON
  exportée (1 recette(s)) », donc présentée comme fiable.
- **Export individuel** : la recette provisoire exportée, vrai carnet
  absent du fichier.
- **Fiche imprimable** : fiche de la recette provisoire partagée.

## Correction

Réutilisation de la protection existante de W90-01
(`blockUntilOriginalNotebookReread()`, état « carnet original non
relu »), appliquée avant chaque export du carnet courant ou d’une
recette, gestionnaires rendus et fonctions d’export compris, plus le
filet central dans `exportJson` pour le carnet courant uniquement :

- Relecture réussie : le véritable carnet est adopté, l’export tenté
  depuis le provisoire est bloqué **sans aucun fichier produit et
  sans rejeu automatique**, message clair « Action bloquée et non
  rejouée… refais ton geste sur ton vrai carnet » ; Michel refait
  l’export sur le vrai carnet.
- Relecture encore impossible : export bloqué, aucun fichier, données
  provisoires toujours signalées comme telles.
- Relecture révélant des données corrompues : écran de récupération
  existant, rien écrasé, export brut réel disponible tel quel.
- Aucun message de réussite d’export n’est affiché pour un export
  bloqué : les gestionnaires s’arrêtent avant le message, et
  `exportJson` signale son blocage à l’appelant.

## Démonstration après, chemin par chemin

Interface rendue et gestionnaires réels, clics dispatchés, fichiers
capturés et comparés au vrai carnet :

- Sauvegarde complète Réglages : bloquée sans fichier, carnet et
  sauvegarde sentinelle strictement inchangés, vrai carnet adopté,
  export refait complet (2 recettes dont la note, corbeille,
  catégories) avec son message de réussite.
- Bandeau non enregistré : même blocage sans fichier, export refait
  complet sur le réel.
- Export individuel : bloqué sans fichier, refait sur la vraie
  recette (titre, note, catégories par intitulé).
- Impression : partage de fiche et aperçu navigateur bloqués sans
  fichier ni aperçu, refaits sur la vraie recette.
- Relecture impossible puis réussie : aucun fichier, adoption sans
  rejeu, export refait.
- Corrompu relu : export courant bloqué, récupération affichée,
  export brut identique octet pour octet aux données réelles.
- Sauvegarde de sécurité (données, puis données brutes préservées) :
  export réel préservé depuis l’état provisoire, contenu vérifié ;
  l’export du carnet courant reste ensuite bloqué jusqu’à relecture
  et adoption.

## Tests

326 tests automatiques réussis (`node tests/tests-v0.9.2.js`, archive
autonome, chemins relatifs) : les 315 tests de la V0.9.1 réexécutés —
assertions de version/cache adaptées V0.9.2, aucune assertion de
sécurité affaiblie, garde anti-doublon (aucune définition dupliquée),
non-régressions W90-01 écritures, migration, import/export normaux,
mode cuisine W80 et impression W70-01 vertes — plus 11 contrôles du
résiduel (3 preuves avant sur la référence V0.9.1 incluse, 8
démonstrations après). Suite réexécutée depuis une extraction propre
du ZIP livré (voir rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle (interface rendue, clics réels
dispatchés, stockage, téléchargements et partage simulés) ; aucun
navigateur n’est disponible dans cet environnement, aucune validation
iPhone n’est prétendue.

## Retour arrière

Inchangé : retour de la V0.9.2 à la V0.9.1 ou à la V0.9.0 sans perte,
même format 6. La V0.8.1 publiée ne sait pas lire le format 6 et
affichera l’écran de récupération sans écraser les données ; pour
revenir réellement en arrière, restaurer la sauvegarde pré-migration
au format 5 : recettes préservées, notes saisies depuis la
V0.9.0/V0.9.1/V0.9.2 et modifications postérieures à cette sauvegarde
perdues. Exporter une sauvegarde JSON avant la première ouverture
reste recommandé — désormais, cet export ne peut plus partir de
données provisoires.

## Reste à valider par Michel sur iPhone

Après publication autorisée : parcours normaux inchangés (sauvegarde
complète, export d’une recette, fiche imprimable, export de la
sauvegarde de sécurité) ; le scénario du résiduel lui-même (stockage
inaccessible au démarrage) n’est pas provoquable simplement sur
l’iPhone et reste couvert par les tests simulés. Hors connexion.

## Fichiers pour la future branche `v0.9.2` (créée depuis `v0.9.1`)

Modifiés : `app.js`, `sw.js` (cache `mes-recettes-air-fryer-v0.9.2`),
`README.md`. Ajout : `BILAN-V0.9.2.md`. Suppression :
`BILAN-V0.9.1.md` (à la racine de la branche). Strictement inchangés :
`index.html`, `manifest.webmanifest`, `icons/`,
`MODELE-RECETTE-JSON.md`, `modele-recette-complete.json`,
`modele-recette-minimale.json`. Tests et preuves hors dépôt comme aux
missions précédentes. Version affichée V0.9.2.
