# MES RECETTES AIR FRYER — V1.1.1 PWA

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes
tuiles de cuisson pastel, chronologie verticale, enregistrement local,
sauvegarde et restauration JSON contrôlée avec sauvegarde de sécurité.
Aucun serveur de données, aucun compte utilisateur : les recettes vivent
dans le stockage local de l’appareil, et l’application fonctionne hors
connexion après le premier chargement.

**V1.1.1 — corrective de la candidate V1.1.0** (gestion du temps et
progression en mode cuisine, T01 à T08, depuis la V1.0.1 publiée et
officiellement validée par Michel, accueil P14 conservé), corrigeant
uniquement les quatre anomalies W110-01 à W110-04 de la contre-recette
indépendante : cohérence des confirmations après modification,
réorganisation ou restauration de la recette (empreinte simple des
ingrédients et de la chronologie, décision explicite avant reprise
incompatible, aucun rapprochement des coches), effacement de session
vérifié et jamais annoncé terminé s’il a échoué, session non lue
jamais remplacée en silence (relecture réussie exigée avant toute
écriture), avertissement immédiat et durable si une modification de
session n’a pas pu être conservée, sur la fiche comme en mode
cuisine. Chronomètre manuel avec pause/reprise conservé tel quel,
une aide jamais une contrainte ; format de données 6 inchangé,
aucune migration ni dépendance, session jamais incluse dans les
sauvegardes ou exports JSON, maintien facultatif de l’écran allumé
préservé sans évolution et libéré à la sortie du mode cuisine,
fonctions au parking non réintroduites. Candidate sur la branche
distincte `v1.1.1`, créée depuis `main` ; rien n’est publié avant la
contre-recette indépendante et l’autorisation explicite de Michel.

Documents livrés avec la V1.1.1 :

- `GUIDE-UTILISATEUR.md` — guide simple d’utilisation sur iPhone ;
- `BILAN-V1.1.1.md` — bilan W110-01 à W110-04 et preuves de tests ;
- `MODELE-RECETTE-JSON.md` — documentation du format JSON officiel ;
- `modele-recette-complete.json` et `modele-recette-minimale.json` —
  modèles importables tels quels.

## Les six lots, tels que validés

- **Lot 1 — socle** : fiches recettes, grandes tuiles pastel (tiroir 1
  beige, tiroir 2 bleu, poêle vert), températures en très grands
  caractères, chronologie verticale, création et modification par
  rubriques, sauvegarde et restauration JSON, hors connexion.
- **Lot 2A — organisation** : duplication, corbeille récupérable,
  catégories, favoris, recherche et filtres.
- **Lot 2B — informations facultatives** : catégories multiples,
  nombre de personnes, groupes d’ingrédients, statut À tester / Testée /
  Validée, dernier essai, ajustements pour la prochaine fois, coût total
  manuel et prix par personne.
- **Lot 2C — ergonomie** : menus de modes de cuisson, étiquettes de
  couleur courtes, commandes d’étapes compactes, tuiles de rubriques
  lisibles, navigation basse adaptée à l’iPhone, tuile prix de revient.
- **Lot 3 — assistance à la cuisson** : programmation facultative des
  cuissons (information seulement), température cible à cœur facultative
  par tuile, contrôles élémentaires C10 sur les champs structurés
  (températures et durées purement numériques), durées libres toujours
  préservées.
- **Lot 4A — import individuel JSON** : bouton « Importer »,
  prévisualisation, statut « À tester » forcé, catégories associées par
  intitulé exact sans création automatique, identifiants externes
  ignorés et signalés, doublons signalés sans écrasement, strictement
  distinct de la restauration complète.
- **Lot 4B — export individuel et fiche imprimable** : « Exporter la
  recette » dans la même enveloppe officielle, catégories par intitulé
  uniquement ; « Imprimer / PDF » avec la réserve W70-01 acceptée (voir
  parking ci-dessous) et le bouton « Actions ↓ » en haut de fiche.
- **Lot 5 — mode cuisine** : ingrédients et étapes à cocher en session
  uniquement (jamais enregistrés dans la recette), mode étape par étape
  avec progression, maintien facultatif de l’écran allumé pendant le
  mode cuisine uniquement, libéré à chaque sortie.
- **Lot 6 — notation et liste de courses** : A09 notation personnelle
  facultative de 1 à 5 étoiles, jamais automatique, indépendante du
  statut, affichée sur la fiche et la carte, conservée modification,
  corbeille, restauration et sauvegarde ; G01 liste de courses par
  recette, quantités libres et groupes conservés, grandes cases, copie
  des seuls achats restants, recette originale jamais modifiée.

## Sécurité des données

Jamais d’écrasement silencieux. Validation stricte du carnet, migration
sécurisée avec préservation préalable dans la sauvegarde de sécurité et
blocage des écritures en cas d’échec ou d’incertitude. Écriture incertaine
résolue par relecture avant toute navigation ou écriture concurrente.
Si le carnet original n’a pas pu être lu au démarrage, toutes les
écritures et tous les exports du carnet courant ou d’une recette depuis
les données provisoires sont bloqués jusqu’à relecture réussie et
adoption du véritable carnet, sans rejeu automatique : jamais de
sauvegarde provisoire ou incomplète présentée comme fiable. L’export brut
de récupération et l’export des véritables sauvegardes de sécurité, qui
exportent des données réelles déjà préservées, restent disponibles.

## Format de données 6, sauvegarde, restauration, retour arrière

Le carnet est au **format 6** (champ `rating` : vide, ou entier de 1 à 5)
depuis la V0.9.0, par le mécanisme de migration sécurisée existant :
préservation préalable du carnet original, validation des données
migrées, blocage des écritures en cas d’échec, aucune note inventée. La
La V1.1.1 ne migre rien de plus. Les anciennes sauvegardes aux formats 1 à 5
restent acceptées en restauration et migrées de la même façon. L’import
individuel JSON accepte le champ facultatif `rating` ; les anciens
fichiers sans note restent importables, statut « À tester » forcé.

- **Sauvegarde** : Réglages → « Exporter la sauvegarde JSON », à
  enregistrer dans Fichiers ou iCloud, idéalement avec un nom daté.
- **Restauration** : Réglages → « Restaurer une sauvegarde JSON » ;
  remplace tout le carnet, après préservation du carnet actuel dans la
  sauvegarde de sécurité interne. À distinguer de l’import individuel,
  qui ajoute une seule recette.
- **Retour arrière vers la V1.0.1** : sans perte des recettes, même
  format 6 ; une session de cuisine en cours est simplement abandonnée
  (la V1.0.1 ignore sa clé temporaire, qui ne contient aucune recette).
- **Retour arrière vers la V0.9.2** : sans perte, même format 6.
- **Retour arrière vers la V0.8.1** : elle ne sait pas lire le format 6
  et affichera l’écran de récupération sans écraser les données. Pour
  revenir réellement en arrière, restaurer la sauvegarde pré-migration
  au format 5 : recettes préservées, mais notes saisies depuis la
  V0.9.0 et modifications postérieures à cette sauvegarde perdues.

## Fonctionnalités conservées au parking

Non réintroduites dans la V1.1.1, par décision de Michel :

- **Impression et PDF natifs dans la PWA installée** : réserve W70-01
  acceptée — l’impression native peut rester sans effet en mode installé
  selon la version d’iOS ; la solution retenue reste le partage d’une
  fiche imprimable autonome depuis « Imprimer / PDF », à imprimer ou
  enregistrer en PDF depuis Fichiers. Aucun moteur PDF embarqué.
- **Alertes sonores et minuteries multiples** en mode cuisine : non
  retenues ; seul le chronomètre général manuel T01 existe,
  sans aucune notification sonore.
- **Gestion des stocks, catalogue de produits, regroupement de
  plusieurs recettes, recalcul des quantités ou des prix** : écartés au
  lot 6.
- **Serveur de données, compte utilisateur, intelligence artificielle
  embarquée, import multiple** : jamais retenus — principe anti-usine
  à gaz, simplicité et fiabilité d’abord.

## Modèle JSON officiel

Pour générer des recettes compatibles (par exemple avec ChatGPT) sans
intervention de MUSE :

- `modele-recette-complete.json` — recette fictive complète, prête à importer ;
- `modele-recette-minimale.json` — modèle minimal valide (titre seul) ;
- `MODELE-RECETTE-JSON.md` — documentation des champs obligatoires,
  facultatifs et valeurs autorisées, avec consigne type pour ChatGPT.
