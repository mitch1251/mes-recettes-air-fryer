# MES RECETTES AIR FRYER — V0.6.1 PWA (candidate)
## Bilan — Correctifs W60-01 à W60-03

Base exclusive : V0.6.0 candidate (import individuel JSON, branche
`v0.6.0`, commits `1fe0b50` et `c67a749`) ; `main` reste la V0.5.1
publiée (`8a5bbd6`) et GitHub Pages est inchangé. Candidate sur branche
distincte `v0.6.1` ; publication uniquement après autorisation explicite
de Michel. Uniquement les trois anomalies de la contre-recette
indépendante : aucune nouvelle fonctionnalité, aucune refonte, aucun
mécanisme superflu. Format de données 5, ergonomie de l’import, modèles
JSON officiels, identité graphique, clé de stockage et hors connexion
conservés. Chaque anomalie a été reproduite sur la V0.6.0 avant
correction, puis démontrée résolue sur un carnet fictif contenant deux
recettes, trois catégories et une recette en corbeille, avec conservation
intégrale des deux recettes, des catégories et de la corbeille dans
chaque scénario.

## W60-01 — Catégories par intitulé uniquement

- **Reproduction avant (V0.6.0)** : un fichier portant
  `categories: ["Légumes"]` et `categoryIds: ["c-dessert", "c-vol"]`
  associait aussi « Desserts » et « Volailles » par les identifiants
  externes, sans aucun intitulé correspondant — un identifiant externe
  peut désigner une autre catégorie du carnet, ou une inexistante.
- **Cause** : la préparation de l’import tolérait `categoryIds` et
  résolvait chaque identifiant dans les catégories du carnet.
- **Correction** : association exclusivement par intitulé exact
  (`categories`). Les identifiants fournis par le fichier —
  `categoryIds` (même mal formé) et `categoryId` — sont ignorés et
  signalés dans les points à signaler de la prévisualisation :
  « Identifiant(s) de catégorie fourni(s) par le fichier ignoré(s) :
  les catégories sont associées uniquement par leur intitulé exact ».
  Catégories inconnues toujours signalées/ignorées, jamais créées.
- **Preuve après** : même fichier, seule « Légumes » est associée ;
  identifiants seuls, aucune association ; carnet fictif intégralement
  préservé. Les modèles JSON officiels, qui n’utilisent que des
  intitulés, sont inchangés.

## W60-02 — Échec d’écriture contre échec de relecture

- **Reproduction avant (V0.6.0)** : écriture réussie puis relecture de
  vérification impossible → message « Ton carnet actuel est inchangé »
  alors que le stockage contenait déjà la recette importée (trois
  recettes stockées, deux en mémoire) ; l’annulation annonçait ensuite
  « rien n’a changé » dans le même état.
- **Cause** : `storageSet` confondait l’échec de `setItem` et l’échec
  ou la différence de la relecture qui suit, et la confirmation
  d’import annonçait « inchangé » dans les deux cas.
- **Correction** : `storageSet` distingue la phase `write` (rien n’est
  écrit, carnet inchangé, réessai/annulation sûrs comme avant) de la
  phase `verify` (écriture faite, vérification échouée ou différente :
  état incertain). Dans ce cas, une relecture immédiate constate l’état
  réel : recette présente, l’import est confirmé sans doublon ; recette
  absente prouvée, le carnet est annoncé inchangé seulement alors ;
  relecture toujours impossible, l’incertitude est annoncée
  honnêtement — jamais « inchangé » — la prévisualisation est conservée
  avec des boutons « Relire le carnet et vérifier » / « Annuler après
  relecture ». Le réessai relit d’abord : présente, aucun doublon ;
  absente, réécriture avec le même identifiant depuis le carnet relu ;
  relecture impossible, aucune écriture à l’aveugle. L’annulation relit
  d’abord : présente, elle est déclarée impossible et la recette déjà
  enregistrée est montrée ; absente, annulation réelle ; relecture
  impossible, l’annulation reste bloquée sur la prévisualisation. Le
  message générique d’enregistrement distingue aussi les deux phases.
- **Preuves après** : réessai après incertitude, recette unique ;
  annulation bloquée sans relecture puis état réel constaté ; écriture
  sans effet prouvée absente par relecture puis réessai unique ; carnet
  fictif intégralement préservé dans chaque scénario.

## W60-03 — Import bloqué sans relecture du carnet original

- **Reproduction avant (V0.6.0)** : stockage inaccessible au démarrage
  (carnet en mémoire = recette initiale), stockage redevenu accessible,
  import confirmé → le carnet réel stocké était écrasé par la graine
  plus la recette importée : les deux recettes, les catégories et la
  corbeille du carnet fictif disparaissaient du stockage.
- **Cause** : aucun état ne distinguait « carnet original lu » de
  « carnet de substitution en mémoire » ; l’import partait de ce
  dernier.
- **Correction** : l’import exige un carnet original lu avec succès.
  Si la lecture au démarrage a échoué (stockage inaccessible ou carnet
  corrompu), le bouton d’import et la sélection de fichier tentent
  d’abord une relecture : réussie, le vrai carnet est adopté et
  réaffiché avant l’import ; échouée, l’import est bloqué avec un
  message clair et le stockage original reste intact. Une confirmation
  préparée sans relecture réussie est interrompue et le fichier doit
  être resélectionné pour une prévisualisation à jour. Restauration,
  réinitialisation et migration sécurisée réussies rétablissent l’état
  lisible.
- **Preuves après** : import bloqué sans relecture, stockage intact ;
  stockage redevenu accessible, relecture réussie puis import sur le
  vrai carnet, deux recettes, catégories et corbeille préservées ;
  carnet corrompu, import refusé, données brutes inchangées.

## Tests

236 tests automatiques réussis (`node tests/tests-v0.6.1.js`, archive
autonome, chemins relatifs) : les 223 tests de la V0.6.0 réexécutés —
seules les assertions de version/cache adaptées à la V0.6.1, aucune
assertion de sécurité affaiblie, garde anti-doublon et tests rendus
W30-01/W50-01 verts — plus 13 tests W60 sur interface rendue et
gestionnaires réels : 4 preuves « avant » sur la référence V0.6.0
incluse dans l’archive (elles démontrent les anomalies sur la base) et
9 preuves « après » sur la candidate, sur le carnet fictif deux
recettes + catégories + corbeille, échecs d’écriture et de relecture
simulés de manière contrôlée. Suite réexécutée depuis une extraction
propre du ZIP livré (voir rapport de livraison).

Limite signalée simplement : essai dans un navigateur réel tenté, mais
aucun navigateur n’est disponible dans cet environnement ; les preuves
reposent donc sur la simulation fidèle — interface rendue, événements
réels dispatchés, parcours complet. Aucune validation iPhone n’est
prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : import d’un fichier portant des
`categoryIds` externes, signalés et sans association ; import normal
des deux modèles, inchangé ; ses deux recettes, ses catégories et sa
corbeille inchangées après import ; hors connexion. Les échecs
d’écriture/relecture et le démarrage sans lecture du carnet sont des
scénarios de simulation, difficilement provoquables à la main sur
iPhone.

## Retour arrière

Format 5 et clé de stockage inchangés : revenir à la V0.5.1 publiée
(branches conservées) relit le carnet, recettes importées comprises,
sans perte ni migration ; seul l’import individuel disparaît. Fichiers
pour la future branche `v0.6.1` : `app.js`, `sw.js`, `README.md`
modifiés, ajout de `BILAN-V0.6.1.md`, suppression de `BILAN-V0.6.0.md` ;
`index.html`, `manifest.webmanifest`, `icons/` et les modèles JSON
officiels (`modele-recette-complete.json`,
`modele-recette-minimale.json`, `MODELE-RECETTE-JSON.md`) strictement
inchangés ; tests et preuves hors dépôt comme aux missions précédentes.
