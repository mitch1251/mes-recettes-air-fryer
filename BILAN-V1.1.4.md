# MES RECETTES AIR FRYER — V1.1.4 PWA
## Bilan — corrective C01, C02 et M04 résiduels

Base exclusive : candidate V1.1.3, branche `v1.1.3`, commit
`b22d3adb43b413dd5604fa3f46ae0d86db56c0f3`. Candidate V1.1.4 sur
branche distincte `v1.1.4`, créée depuis `main` comme les
candidates précédentes ; `main` (V1.0.1 publiée `4574e53`), GitHub
Pages et les branches précédentes inchangés, rien publié avant la
contre-recette indépendante et l’autorisation explicite de Michel.

Source des constats : archive de preuves de la contre-recette
indépendante WORK sur la V1.1.3 fournie par Michel
(`WORK_Preuves_Mes_Recettes_Air_Fryer_V1.1.3.zip`, 28 fichiers ;
`LIRE-EN-PREMIER.txt`, journaux `conflit.txt`, `exemple.txt`,
`editeur.txt`, `variantes.txt`, `cuisine.txt`, `c02.txt`,
`m04.txt` lus, exports fictifs C01-1/C01-2 et M04-1/M04-2 comparés
comme texte uniquement, jamais restaurés ; scripts de reproduction
lus pour rejouer les scénarios exacts, non exécutés tels quels).
Le rapport PDF de contre-recette n’a pas été transmis ; le cahier
des charges de Michel fait foi pour le périmètre. Chaque constat
a été reproduit avant correction sur la référence V1.1.3 incluse
dans l’archive (`tests/reference/app-v1.1.3.js`), pas corrigé sur
la seule lecture.

Périmètre strict de Michel : uniquement les anomalies résiduelles
C01, C02 et M04. Aucune nouvelle fonctionnalité, aucune refonte
ergonomique, format JSON 6 inchangé, mécanismes de sécurité
existants réutilisés (dernière valeur connue par vue, arrêt clair
et relecture sans rejeu, sauvegarde de sécurité, état incertain
W60-02 généralisé), anti-usine-à-gaz : un état « brouillon
obsolète », un contrôle de fraîcheur à trois issues
(inchangé / changé / illisible ou inconnu) et un état de copie de
sécurité distingué. M05 à M08, points mineurs et confort restent
suspendus et n’ont pas été touchés. Préservation de M01, M02 et
M03 vérifiée par leurs contrôles existants, tous verts.

## Les trois anomalies résiduelles, avant / après

Parcours réels sur interface rendue et gestionnaires réels, deux
vues simulées dans des contextes séparés partageant le même
stockage, échecs ciblés de lecture, relecture, écriture et quota
simulé. **Simulation uniquement** : aucun navigateur réel ni
iPhone dans cet environnement ; les journaux WORK, eux,
proviennent d’un Chromium réel (158.0.8127.0), et leurs scénarios
sont rejoués ici en simulation fidèle, sans prétendre à un essai
Chromium, Safari ou iPhone.

- **C01 — Enregistrer un brouillon obsolète** (`conflit.txt`
  répété trois fois, `exemple.txt`, `editeur.txt`,
  `variantes.txt`, `cuisine.txt`). Avant, sur V1.1.3 : même fiche
  modifiée dans deux onglets, le premier Enregistrer de B est
  arrêté sans avertissement visible (le message est consommé par
  l’accueil avant le retour à l’éditeur), le carnet réel est
  adopté, et le deuxième Enregistrer écrit le brouillon périmé :
  210 °C, note 5, favori et 4 pilons de A redeviennent 200 °C,
  sans note ni favori, 2 pilons, observation « Très bon » — champs
  `tiles[0].temp`, `rating`, `favorite`, `ingredients[0]`,
  `observations` des exports C01-1/C01-2. Même perte quand A
  restaure, quand B n’avait rien saisi avant le conflit constaté
  depuis les Réglages, et après une restauration incertaine
  relue (M04 puis édition, un seul onglet). Lecture du carnet
  refusée en B mais écriture autorisée : le cœur de B efface
  « Cabillaud » créé en A. Session terminée en B et lecture de
  session refusée en A : « Suivant » recrée la session. Recette
  corrigée en B pendant la cuisson en A : « Suivant » ou la
  confirmation sont déjà accomplis malgré l’avertissement
  « non rejouée », et refaire le geste avance encore ou retire
  la confirmation. Après : à la relecture et adoption du carnet
  réel, si la fiche du brouillon a changé, le brouillon devient
  **obsolète** — avertissement visible durable dans l’éditeur
  (« Brouillon obsolète — enregistrement bloqué »), saisie
  conservée et consultable, enregistrement bloqué au premier,
  deuxième et troisième appui, aucune fusion automatique ;
  seule la décision explicite « Repartir de la recette
  actualisée » (confirmée, brouillon abandonné sans être
  enregistré) rouvre l’éditeur sur la fiche réelle. Si la fiche
  visée n’a pas changé (autre recette créée ailleurs, nouvelle
  recette en saisie), la saisie reste enregistrable sur le
  carnet actualisé, comme dans `variantes.txt` fiches
  différentes. Le véritable état du carnet et de la session est
  vérifié avant toute modification : lecture impossible ou état
  inconnu = action arrêtée avant exécution, jamais tentée à
  l’aveugle, avertissement visible ; actions de cuisine
  (Suivant, Précédent, confirmation, étape de chronologie,
  chronomètre, coches d’ingrédients de session, remise des
  coches à zéro, fin et effacement de session) vérifiées avant
  exécution, geste bloqué jamais déjà accompli, refait une seule
  fois sur le réel après reprise à 210 °C. Démontré pour les
  deux éditeurs, la variante restauration, le sans-saisie, les
  fiches différentes, la lecture refusée (cœur), la session
  illisible et le mixte Suivant/confirmation.
- **C02 — Sécurité des sauvegardes** (`c02.txt`, cas 1 à 7).
  Cas 1 à 4 (quota, bouton de récupération, corruption,
  vérification de copie refusée) déjà corrects en V1.1.3 et
  rejoués verts. Avant, cas 5 : lecture de la copie A refusée
  uniquement à la préparation de la confirmation, dialogue sans
  avertissement, actif C, copie B, A disparu. Cas 6 : copie
  invalide (titre vide) qualifiée « sauvegarde de sécurité
  valide » sur l’écran de récupération, export réimporté refusé.
  Cas 7 : double échec à la réinitialisation, message
  « précédente est préservée » alors que A a disparu, les deux
  emplacements contenant le brut illisible. Après : copie
  **absente, valide** (validation complète du carnet, comme une
  restauration), **invalide, brute préservée ou temporairement
  inaccessible** distinguées partout (Réglages, récupération,
  confirmations) ; inaccessible, restauration et
  réinitialisation sont interrompues avant confirmation, sans
  toucher ni le carnet ni la copie, réessai possible ; invalide,
  elle n’est jamais présentée comme valide ni récupérable, seul
  son contenu brut est exportable, et son remplacement est
  annoncé avant confirmation ; la réinitialisation écrit et
  vérifie le carnet initial **avant** de remplacer la copie par
  les données illisibles, donc un échec, même double, laisse la
  copie précédente intacte dans son emplacement et le message
  dit vrai ; une récupération ou une préservation n’est jamais
  annoncée réussie ni une copie annoncée préservée si ce n’est
  pas constaté — si la remise en place de la précédente copie
  échoue (double panne en restauration ou migration), le message
  le dit et son contenu exact reste exportable depuis les
  Réglages ou la récupération pendant la session. Démontré pour
  les cas 1 à 7 rejoués et la distinction absent/inaccessible.
- **M04 — État incertain des données** (`m04.txt`,
  `variantes.txt`). Avant, sur V1.1.3 : refus d’écriture du
  favori, import enregistrant « Pomme » avec lectures de
  vérification refusées, l’export du bandeau non enregistré
  produit pendant l’incertitude omet « Pomme » déjà écrite
  (M04-1), l’export après vérification la contient sans import
  supplémentaire (M04-2). Après : tant que le véritable contenu
  du carnet n’a pas été relu et vérifié — écriture incertaine,
  état inconnu ou incertitude d’un import individuel — écritures
  et exports du carnet courant sont bloqués au filet central,
  aucun fichier périmé produit, prévisualisation d’import
  conservée et résolution par relecture inchangée ; l’export
  brut de récupération et l’export des véritables sauvegardes de
  sécurité restent disponibles. Démontré pour le scénario
  import/export exact de WORK et pour l’édition après
  restauration incertaine (brouillon obsolète, ci-dessus) ;
  restauration, favori et export incertains déjà corrects en
  V1.1.3 rejoués verts.

## Tests

Les 406 tests précédents sont réexécutés : assertions de
version/cache adaptées V1.1.4 uniquement, aucune assertion
affaiblie, garde anti-doublon verte. Trois simulations existantes
ont été ciblées sur le scénario exact de WORK — refus des lectures
de **vérification après écriture** au lieu d’un refus de lecture
avant écriture — parce qu’un refus avant écriture bloque
désormais avant d’écrire (C01) ; leurs assertions d’incertitude,
de blocage et de constat sont préservées, et le blocage avant
écriture est démontré par les nouveaux contrôles. 21 contrôles
ciblés ajoutés : 7 reproductions avant sur la référence V1.1.3
(C01 deux éditeurs, lecture refusée, mixte ; C02 cas 5, 6, 7 ;
M04 import/export) et 14 démonstrations après rejouant les
scénarios WORK (enregistrements successifs premier, deuxième et
troisième appui ; variante restauration ; sans-saisie ; fiches
différentes ; lecture refusée ; session illisible ; mixte
Suivant/confirmation ; C02 cas 1 à 4, 5, 6, 7 et distinction
absent/inaccessible ; M04 import/export et édition ; intégrité).

**427/427 tests réussis**, suite réexécutée depuis une extraction
propre du ZIP livré, sortie complète dans
`preuves/tests-v1.1.4.txt`, historique des preuves conservé.
Intégrité vérifiée : recettes, carnet, sauvegardes et exports
JSON au format 6, session toujours indépendante sous sa clé
distincte et absente des exports, carnet strictement inchangé
hors actions explicites démontrées, modèles et documentation du
format inchangés.

## Limites restantes

- La détection avant écriture repose sur une relecture du
  stockage local, sans verrou transactionnel : une écriture de
  l’autre vue dans l’intervalle infime entre contrôle et écriture
  reste théoriquement possible.
- La sauvegarde de sécurité reste à emplacement unique : un
  remplacement réussi, annoncé avant confirmation, remplace la
  précédente copie ; elle ne remplace pas un export JSON daté
  dans Fichiers ou iCloud. En double panne simultanée pendant
  une restauration ou une migration (écriture du carnet échouée
  et remise en place de la précédente copie refusée), cette
  copie ne peut pas être réécrite dans son emplacement : le
  message le dit sans annoncer de préservation fausse, et son
  contenu exact reste exportable pendant la session ; après
  fermeture sans export, elle est perdue. Aucun journal
  supplémentaire n’a été ajouté, par anti-usine-à-gaz.
- Réinitialisation à écriture incertaine (relecture échouée) :
  la copie précédente n’est pas touchée, mais les données
  illisibles ne sont pas encore préservées dans la copie ; elles
  restent exportables en brut depuis l’écran de récupération
  tant que l’état n’est pas relu.
- Repartir de la recette actualisée abandonne le brouillon
  obsolète sans fusion : la saisie reste consultable avant la
  décision, à Michel de noter ce qu’il veut garder puis de le
  ressaisir sur la fiche réelle.
- Anomalies suspendues explicitement non traitées : M05 à M08,
  points mineurs et suggestions de confort. Aucun de ces points
  n’a été corrigé ni contourné dans cette candidate.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de
données 6, aucune migration dans un sens ni dans l’autre. Une
session de cuisine en cours est simplement abandonnée : la
V1.0.1 ignore la clé temporaire, qui ne contient aucune recette ;
elle sera retrouvée telle quelle si la V1.1.4 est réinstallée
ensuite, ou effacée par la fin explicite de session. Exporter une
sauvegarde JSON avant la mise à jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.4,
recettes, catégories, corbeille, notes et favoris inchangés ;
modifier une fiche, restaurer une sauvegarde exportée, ajouter
une seule observation sans perte des réglages restaurés ; mode
cuisine, chronomètre démarrage/pause/reprise au doigt, reprise
après interruption et fermeture depuis l’icône, fin de session ;
maintien de l’écran allumé réel et sa libération ; hors
connexion ; export dans Fichiers et réimportation. Les scénarios
de panne (autre vue, quota, lecture ou relecture refusées) sont
démontrés en simulation et ne sont pas à provoquer sur le carnet
réel.

## Fichiers pour la future branche `v1.1.4` (créée depuis `main`)

À déposer depuis `main` : `app.js`, `index.html` (inchangé par
rapport à la V1.1.3), `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md` modifiés, ajout de `BILAN-V1.1.4.md`,
suppression de `BILAN-V1.0.1.md` à la racine de la branche, comme
aux missions précédentes. Strictement inchangés :
`manifest.webmanifest`, `icons/`, `MODELE-RECETTE-JSON.md`,
`modele-recette-complete.json`, `modele-recette-minimale.json`.
Tests, références et preuves dans l’archive seule, hors dépôt.
Version affichée V1.1.4, cache `mes-recettes-air-fryer-v1.1.4`,
format de données 6.
