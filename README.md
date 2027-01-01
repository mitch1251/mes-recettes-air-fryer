# MES RECETTES AIR FRYER — V1.5.4

**V1.5.4 — version validée par Michel le 2 janvier 2027.** Charte graphique harmonisée, balayage gauche avec suppression confirmée et restauration, protection contre les contacts involontaires après fermeture du volet. Contre-recette WORK et essais iPhone concluants, avec réserves ergonomiques mineures non bloquantes. Icône officielle V1.4.8, format JSON 6, stockage local et mode cuisine conservés.

**V1.5.2 — version validée par Michel le 28 décembre 2026.** Cuisine guidée, présentation des consignes personnelles, reprise des gestes et protection contre les doubles appuis. Icône V1.4.8, stockage local et format JSON 6 conservés.

**V1.4.8 — correction graphique autorisée par Michel le 26 décembre 2026.** Nouvelle icône validée sur une installation de test neuve. Actualisation immédiate de l’icône existante non constatée : installation neuve et sauvegarde JSON vérifiée si nécessaire. Aucun changement fonctionnel, format JSON 6 et stockage local inchangés. V1.4.7 conservée en secours.

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes
tuiles de cuisson pastel, chronologie verticale, enregistrement local,
sauvegarde et restauration JSON contrôlée avec sauvegarde de sécurité.
Aucun serveur de données, aucun compte utilisateur : les recettes vivent
dans le stockage local de l’appareil, et l’application fonctionne hors
connexion après le premier chargement.

**Historique : V1.4.7 — version officielle validée par Michel le 25 décembre 2026.**

Retouches graphiques de l’accueil, effacement rapide de la recherche, roue crantée dans les options, fermeture des menus et correction de leur superposition avec la recherche et les bandeaux. Format JSON 6 et stockage local inchangés. Contre-recette WORK et essais iPhone concluants.

**Historique : V1.4.2 — version officielle validée le 24 décembre 2026.**

Refonte ergonomique V1.4.0 et correctifs V1.4.1–V1.4.2 validés sur iPhone.
Accueil par catégories, mode cuisine à commandes fixes, liste de courses et partage vers Rappels via le raccourci dédié. Diagnostic hors connexion revérifié à chaque ouverture des Réglages. Le format 6 et les clés de stockage existantes sont conservés.

**Historique : V1.3.0 — version officielle du 23 décembre 2026.**

L’accueil, la fiche, le mode cuisine et les réglages ont été réorganisés.
Le repère initial « 00 min » s’affiche comme « Début de cuisson ».
Les recettes et le format de sauvegarde JSON 6 sont conservés.
Pour la mise à jour, conserver une sauvegarde JSON, fermer les anciennes vues
et rouvrir l’application en ligne depuis l’icône habituelle.
Vérifier la version dans Réglages.

Le guide ignore les actions vides en conservant les indices des coches.
Une fiche provisoire ne peut plus renommer la session réelle.
Mode cuisine : les lignes de préparation déjà enregistrées sont guidées
une à une avant les actions de la chronologie existante. Pas de nouvelle
consigne inventée ; si une rubrique est vide, elle est ignorée. Possibilité
de passer directement à la cuisson sans cocher la préparation.
Confirmation manuelle et avance en un geste, navigation libre et reprise
de session inchangées. Le chronomètre général disparaît ; les durées,
températures et moments prévus de la recette restent consultables.
Les temps de cuisson restent sous la responsabilité du cuisinier.

Acquis V1.1.9 :
Trois corrections retenues après WORK V1.1.8 : le bandeau de refus
intercepte les appuis et se ferme explicitement ; une copie directement
restaurable est prioritaire dans l'historique lorsque le carnet remplacé
contient d'anciens réglages incompatibles ; un geste cuisine à
vérification incertaine exige une relecture sans rejeu.
C01 : le verrou natif Web Locks est l’unique autorisation d’écrire,
sans attente ni repli ; une écriture refusée n’est jamais rejouée.
C02 : le carnet et jusqu’à deux sauvegardes distinctes sont enregistrés
ensemble dans une enveloppe interne atomique, avec relecture de vérification.
Le format public JSON 6 reste identique ; pas de serveur ni de dépendance.

Documents livrés :
- BILAN-V1.2.1.md et preuves/v1.2.1/ — correctif et contrôles.
- BILAN-V1.2.0.md — historique.
- tests/contre-recette-v1.2.0.py et tests/cache-v1.2.0.py — contrôles ciblés.
- tests/non-regression-v1.1.8-sur-v1.2.0.py et tests/non-regression-v1.1.9-sur-v1.2.0.py — contrôles adaptés au retrait du chronomètre.
- BILAN-V1.1.10.md — bilan historique.
- BILAN-V1.1.9.md — bilan historique.
- BILAN-V1.1.8.md — bilan historique.
- BILAN-V1.1.7.md — bilan historique.
- BILAN-V1.1.6.md — bilan historique.
- GUIDE-UTILISATEUR.md — guide utilisateur.
- MODELE-RECETTE-JSON.md et les deux modèles JSON.
- BILAN-V1.1.5.md, preuves et références historiques.
- tests/replay-v1.1.5.js — 446 tests historiques rejoués sur la base.
- tests/tests-v1.1.6.js — 48 contrôles ciblés (Mini-DOM).
- tests/contre-recette-v1.1.10.py et tests/cache-v1.1.10.py — contrôles ciblés et mise à jour.
- tests/contre-recette-v1.1.9.py et tests/cache-v1.1.9.py — scénarios Chromium réel.
- tests/contre-recette-v1.1.8.py et tests/cache-v1.1.8.py — scénarios historiques.
- tests/contre-recette-v1.1.7.py et tests/cache-v1.1.7.py — scénarios historiques.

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
Depuis la V1.1.3, si le carnet ou la session a changé dans une autre
vue partageant le même stockage, l’écriture issue de l’ancienne vue
est arrêtée et une relecture est exigée avant de refaire le geste ;
une écriture dont la relecture échoue est annoncée incertaine et
bloque de même écritures et exports du carnet courant jusqu’à
relecture. La précédente copie de sécurité utilisable est préservée
si un remplacement échoue. Depuis la V1.1.4, un brouillon
d’éditeur dont la fiche a changé depuis son ouverture est signalé
obsolète et ne peut plus être enregistré, même en réappuyant sur
Enregistrer : la saisie reste consultable et il faut choisir
explicitement de repartir de la recette actualisée. Si le carnet
ou la session ne peut pas être relu avant une action, l’action est
arrêtée avant exécution plutôt que tentée à l’aveugle. Une
sauvegarde de sécurité absente, invalide, brute ou temporairement
inaccessible est distinguée comme telle ; inaccessible, elle
interrompt restauration et réinitialisation tant que son état
n’est pas constaté. Depuis la V1.1.6, toutes les écritures passent par le même
verrou natif, sans repli. Si le verrou est absent, refusé ou occupé,
aucun enregistrement n’est effectué ni mis en attente. La lecture
et les exports vérifiés restent libres. L’écriture unique du carnet
et de ses copies de sécurité évite de les remplacer séparément
lors d’une restauration échouée.

## Format de données 6, sauvegarde, restauration, retour arrière

Le carnet est au **format 6** (champ `rating` : vide, ou entier de 1 à 5)
depuis la V0.9.0, par le mécanisme de migration sécurisée existant :
préservation préalable du carnet original, validation des données
migrées, blocage des écritures en cas d’échec, aucune note inventée. La
V1.2.1 ne modifie ni le format JSON ni l’enveloppe interne introduite en V1.1.6.
Pour les anciens carnets, le stockage interne est réorganisé lors de la première écriture. Les anciennes sauvegardes aux formats 1 à 5
restent acceptées en restauration et migrées de la même façon. L’import
individuel JSON accepte le champ facultatif `rating` ; les anciens
fichiers sans note restent importables, statut « À tester » forcé.

- **Sauvegarde** : Réglages → « Exporter la sauvegarde JSON », à
  enregistrer dans Fichiers ou iCloud, idéalement avec un nom daté.
- **Restauration** : Réglages → « Restaurer une sauvegarde JSON » ;
  remplace tout le carnet, après préservation du carnet actuel dans la
  sauvegarde de sécurité interne. À distinguer de l’import individuel,
  qui ajoute une seule recette.
- **Retour arrière vers V1.1.10 ou V1.1.9** : même enveloppe et mêmes clés ; exporter
  d’abord le carnet vérifié, terminer la session si possible, fermer les vues et rouvrir
  l’ancienne génération. La progression de préparation n’est pas comprise par ces versions.
- **Retour arrière vers V1.0.1 ou V0.9.2** : exporter le carnet courant
  vérifié au format 6 dans Fichiers/iCloud, fermer toutes les vues,
  ouvrir la version ancienne puis restaurer ce fichier. Les anciennes
  clés contiennent seulement l’état antérieur à la transition ; un simple
  changement de version n’est pas suffisant. La session cuisine n’est
  pas incluse. Si aucun export fiable n’est possible, ne pas revenir en arrière.
- **Retour arrière vers V0.8.1** : nécessite une sauvegarde au format 5 ;
  les modifications et notes postérieures à cette sauvegarde sont perdues.

## Fonctionnalités conservées au parking

**V1.3.0 — deux anomalies mineures en attente**

- **AF-130-01 — Filtres.** À 320 px avec une catégorie et un statut sélectionnés et le texte agrandi à 135 ou 150 %, le « s » de « Filtres » passe seul à la ligne. Prévoir le retour à la ligne du bouton entier.
- **AF-130-02 — Clavier physique.** Sur une carte de recette qui a le focus, Entrée ou Espace doit ouvrir la fiche une seule fois sans activer le cœur. Le toucher fonctionne. Déjà présent en V1.2.8.


Non réintroduites dans la V1.2.0, par décision de Michel :

- **P15 — Aides de saisie neutres dans « Modifier la recette »** : ingrédients « Saisir un ingrédient par ligne », préparation « Décrire une étape par ligne », vigilance « Indiquer les précautions éventuelles ». Exemples uniquement dans les champs vides, jamais enregistrés ; recettes existantes préservées. En attente, non développé.

- **Impression et PDF natifs dans la PWA installée** : réserve W70-01
  acceptée — l’impression native peut rester sans effet en mode installé
  selon la version d’iOS ; la solution retenue reste le partage d’une
  fiche imprimable autonome depuis « Imprimer / PDF », à imprimer ou
  enregistrer en PDF depuis Fichiers. Aucun moteur PDF embarqué.
- **Alertes sonores et minuteries multiples** en mode cuisine : non
  retenues ; le chronomètre général est retiré du mode cuisine depuis V1.2.0.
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

