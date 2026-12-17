# MES RECETTES AIR FRYER — V0.9.1 PWA (corrective lot 6)
## Bilan — W90-01 (critique) et W90-02 (mineure), et rien d’autre

Base exclusive : candidate V0.9.0 (branche `v0.9.0`, commits `6177d7b`
et `99588a3` ; `main` reste la V0.8.1 publiée `8dd389d`). Candidate sur
branche distincte `v0.9.1`, créée depuis `v0.9.0` ; `main` et GitHub
Pages inchangés, aucune publication sans contre-recette indépendante et
autorisation explicite de Michel. Aucune nouvelle fonctionnalité,
aucune refonte, aucune nouvelle dépendance, format 6 et migration
sécurisée préservés, identité graphique conservée, hors connexion
conservé. Impression et PDF maintenus au parking, non retouchés hors
non-régression. Données fictives uniquement dans les tests.

## W90-01 — Critique : carnet original non relu au démarrage

Scénario : la lecture du carnet original échoue au démarrage
(stockage inaccessible), les données provisoires (recette initiale)
sont affichées, puis le stockage redevient accessible. En V0.9.0,
seul l’import individuel était gardé (W60-03) ; les autres écritures
partaient des données provisoires et remplaçaient le vrai carnet —
y compris si `setItem` répondait alors que la lecture échouait
encore, l’écrasement ayant lieu avant l’erreur de relecture.

Reproduction avant, sur la référence V0.9.0 incluse dans l’archive,
carnet fictif de deux recettes, deux catégories, une recette en
corbeille, sauvegarde de sécurité sentinelle :

- **Notation (A09)** : noter la recette provisoire écrase recettes,
  catégories et corbeille réelles (une seule recette stockée).
- **Favoris** : même écrasement.
- **Restauration complète** : écrase le carnet réel **et** la
  sauvegarde de sécurité (remplacée par les données provisoires).
- **Enregistrement** (création/modification, statut et ajustements
  compris, via `saveDraft`), **catégorie** (ajout) et **corbeille**
  (mise en corbeille) : même écrasement depuis le provisoire.

Chemins vérifiés un par un, avec leur état honnête en V0.9.0 :
renommage/suppression de catégorie et restauration/suppression
depuis la corbeille passent par les mêmes écritures non gardées
(les boutons corbeille sont absents sur le provisoire, corbeille
vide, mais les opérations et les gestionnaires Réglages mutaient
puis écrivaient sans garde) ; vidage de corbeille, idem via le
gestionnaire Réglages ; duplication, brouillon provisoire ensuite
enregistrable ; import individuel déjà bloqué (W60-03, préservé) ;
migration au démarrage, aucune tant que la lecture échoue ;
réinitialisation, seulement depuis l’écran de récupération d’un
carnet corrompu relu ; sauvegarde de sécurité écrite par la
restauration (écrasée, ci-dessus), par la migration et sa relance
(original réel préservé, chemins sains), et par la réinitialisation
(données brutes corrompues préservées, chemin sain). Constat
voisin corrigé dans le même périmètre : migration bloquée, une
restauration écrasait la sauvegarde de sécurité avant que
l’écriture du carnet ne soit bloquée.

Correction, au plus simple et central : un état « carnet original
non relu » (`originalNotebookUnread`, fondé sur l’état existant
`notebookReadable`/`state.status === "unavailable"`) :

- **Filet central dans `saveData`** : aucune écriture du carnet
  depuis les données provisoires, quel que soit le chemin.
  Pendant `loadState()` lui-même, les écritures partent du carnet
  réellement lu (premier enregistrement, migration sécurisée
  après préservation) et restent possibles.
- **Garde avant mutation** sur chaque opération et gestionnaire :
  notation, favoris (accueil et fiche), enregistrement et entrée
  en édition, duplication, catégories (opérations et Réglages),
  corbeille (mise, restauration, suppression, vidage, Réglages),
  restauration complète et sauvegarde de sécurité (avant toute
  écriture de la sauvegarde), réinitialisation, relance de
  migration, relance d’enregistrement, `persistOrWarn`.
- **Relecture exigée** : à la première action tentée, relecture du
  carnet original. Réussie : le véritable carnet est adopté,
  brouillon et sessions provisoires abandonnés, message clair
  « Action bloquée et non rejouée… refais ton geste sur ton vrai
  carnet », retour à l’accueil sur le vrai carnet. **Aucune action
  n’est jamais rejouée automatiquement.** Échouée : action bloquée,
  message clair, aucune écriture, données provisoires toujours
  signalées comme telles. Corrompue : écran de récupération
  existant, restauration et réinitialisation explicites préservées,
  rien écrasé avant. Format ancien : migration sécurisée existante
  sur le vrai original, sauvegarde de sécurité = original tel quel.
- **Migration bloquée** : restauration bloquée avant toute écriture
  de la sauvegarde de sécurité, relance de la migration sécurisée
  exigée d’abord.
- Protections précédentes préservées : W60-01/02/03 et résidu
  (incertitude d’écriture, navigation et écritures concurrentes
  bloquées, import bloqué sans relecture), W21-01, récupération des
  carnets corrompus, migration sécurisée format 5→6.

Démonstration après, chemin par chemin (notation, favori,
restauration, enregistrement avec statut/ajustements, catégorie
ajout/renommage/suppression, corbeille mise/restauration/
suppression, filet central, duplication, interface Réglages et
import) : écriture bloquée, carnet original et sauvegarde
sentinelle strictement inchangés, relecture réussie et véritable
carnet adopté, action non rejouée (note, favori, titres, catégories
et corbeille du vrai carnet inchangés), puis geste refait par
l’utilisateur avec succès sur le vrai carnet. Relecture encore
impossible : aucune écriture. Carnet corrompu relu : récupération
sans écrasement puis restauration explicite. Format 5 relu :
migration sécurisée, note non rejouée puis refaite. Migration
bloquée : restauration bloquée sans toucher la sauvegarde, relance
sécurisée réussie.

## W90-02 — Mineure : texte de secours des courses obsolète

Reproduction avant (V0.9.0) : presse-papiers indisponible, texte de
secours affiché, cocher un article — le texte visible contient
toujours l’article coché ; tout cocher — texte périmé toujours
affiché.

Correction : à chaque modification de coche, le texte de secours
est masqué et effacé, statut cohérent (« Liste modifiée… copie-les
à nouveau », ou « Tout est coché : aucun achat restant à copier »
si aucun achat ne reste). Même masquage si « Copier » est touché
alors que tout est coché, et si les coches changent pendant une
copie asynchrone : ni secours ni statut « copiée » périmés à la
résolution. Démontré après : secours masqué dès la coche, réaffiché
à jour à la copie suivante, tout coché sans texte périmé, copie
asynchrone résolue après coche sans texte ni statut obsolètes.

## Tests

315 tests automatiques réussis (`node tests/tests-v0.9.1.js`,
archive autonome, chemins relatifs) : les 296 tests de la V0.9.0
réexécutés — assertions de version/cache adaptées V0.9.1, aucune
assertion de sécurité affaiblie, garde anti-doublon (aucune
définition dupliquée), non-régressions migration, import/export,
mode cuisine W80 et impression W70-01 vertes — plus 19 contrôles
W90 (5 preuves avant sur la référence V0.9.0 incluse, 14
démonstrations après sur interface rendue et gestionnaires réels).
Suite réexécutée depuis une extraction propre du ZIP livré (voir
rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle (interface rendue, clics réels
dispatchés, stockage et presse-papiers simulés) ; aucun navigateur
n’est disponible dans cet environnement, aucune validation iPhone
n’est prétendue.

## Retour arrière

Inchangé par rapport à la V0.9.0 : la V0.8.1 publiée ne sait pas lire
le format 6 et affichera l’écran de récupération sans écraser les
données. Pour revenir réellement en arrière, restaurer la sauvegarde
pré-migration au format 5 : recettes préservées, notes saisies
depuis la V0.9.0/V0.9.1 et modifications postérieures à cette
sauvegarde perdues. Exporter une sauvegarde JSON avant la première
ouverture reste recommandé. Retour de la V0.9.1 à la V0.9.0 :
sans perte, même format 6.

## Reste à valider par Michel sur iPhone

Après publication autorisée : parcours normaux inchangés (notation,
favoris, catégories, corbeille, restauration, import) ; liste de
courses, copie de secours puis coches modifiées sans texte périmé ;
le scénario W90-01 lui-même (stockage inaccessible au démarrage)
n’est pas provoquable simplement sur l’iPhone et reste couvert par
les tests simulés. Hors connexion.

## Fichiers pour la future branche `v0.9.1` (créée depuis `v0.9.0`)

Modifiés : `app.js`, `sw.js` (cache `mes-recettes-air-fryer-v0.9.1`),
`README.md`. Ajout : `BILAN-V0.9.1.md`. Suppression :
`BILAN-V0.9.0.md` (à la racine de la branche). Strictement
inchangés : `index.html`, `manifest.webmanifest`, `icons/`,
`MODELE-RECETTE-JSON.md`, `modele-recette-complete.json`,
`modele-recette-minimale.json`. Tests et preuves hors dépôt comme
aux missions précédentes. Version affichée V0.9.1.
