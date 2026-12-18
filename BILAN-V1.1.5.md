# MES RECETTES AIR FRYER — V1.1.5 PWA
## Bilan — corrective C01 et C02, causes structurelles

Base exclusive : candidate V1.1.4, branche `v1.1.4`, commit
`2d91fd4fd61af8373aa638bb6c9d0c3d783189ed`. Candidate V1.1.5 sur
branche distincte `v1.1.5`, créée depuis `main` comme les
candidates précédentes ; `main` (V1.0.1 publiée `4574e53`), GitHub
Pages et les branches précédentes inchangés, rien publié avant la
contre-recette indépendante et l’autorisation explicite de Michel.

Source des constats : rapport de contre-recette indépendante WORK
du 18 décembre 2026 fourni par Michel (3 pages, avis défavorable
pour C01 et C02, M01, M02, M03 et M04 confirmés, 427/427 tests
fournis passent, essais Chromium 158.0.8127.0 tactile simulé
390 × 844, données fictives, aucun iPhone réel) et archive de
preuves `WORK_Preuves_Mes_Recettes_Air_Fryer_V1.1.4.zip`
(44 fichiers ; `LIRE-EN-PREMIER.txt`, `essais/durable.txt`,
`essais/simultane.txt`, `essais/relance.txt`,
`editeur/corbeille.txt`, `editeur/editeur.txt`,
`cuisine/simultane.txt`, `cuisine/cuisine.txt`,
`cuisine/session.txt`, `copie/c02.txt`, `copie/reimport.txt`,
`m04/m04.txt` lus, exports fictifs ouverts comme texte uniquement,
jamais restaurés dans un carnet personnel). Chaque constat a été
reproduit avant correction sur la référence V1.1.4 incluse dans
l’archive (`tests/reference/app-v1.1.4.js`), pas corrigé sur la
seule lecture.

Périmètre strict de Michel : uniquement C01 et C02, en traitant
leurs causes structurelles. Aucune nouvelle fonctionnalité, aucune
refonte ergonomique, format JSON 6 inchangé, aucun serveur ni
dépendance supplémentaire, anti-usine-à-gaz. Non-régression de
M01, M02, M03 et M04 vérifiée par leurs contrôles existants, tous
verts. M05 à M08, points mineurs et confort restent suspendus et
n’ont pas été touchés.

## Mécanisme structurel retenu et justification de simplicité

Deux causes, deux mécanismes centraux uniques, aucun correctif
ponctuel ajouté bouton par bouton :

- **C01 — un verrou d’écriture inter-onglets unique.** La cause
  était la séparation entre le contrôle de fraîcheur et l’écriture
  qui le suit : deux onglets pouvaient franchir le contrôle avant
  que l’un écrive, puis confirmer chacun un succès dont un seul
  persistait. Tous les gestes qui peuvent modifier le carnet ou la
  session de cuisine passent désormais par un seul point de
  liaison (`bindGesture`) qui les sérialise sous un verrou nommé
  de l’API Web Locks (`navigator.locks.request`), partagé par tous
  les onglets et vues de même origine. Le geste entier — relecture,
  contrôle, écriture vérifiée, annonce — se déroule sous le
  verrou ; le geste concurrent attend, puis constate le carnet
  réel et est arrêté et signalé par les mécanismes existants
  (arrêt clair et relecture sans rejeu, brouillon obsolète),
  saisie conservée, aucune fusion automatique, aucun succès
  annoncé sans conservation constatée. Par défaut, tout clic ou
  changement est sérialisé : un geste futur qui écrirait est
  protégé sans inventaire à tenir. Seuls les gestes sans écriture
  dont l’activation doit rester immédiate échappent au verrou :
  partage, impression, copie de la liste de courses, ouverture du
  sélecteur de fichier, exports, recherche, filtres, navigation
  pure et maintien de l’écran. La restauration depuis un fichier
  choisi, asynchrone par nature, prend le même verrou à son point
  d’entrée central.
- **C02 — un second emplacement, la copie précédente.** La cause
  était l’emplacement unique de sécurité, écrasé par la nouvelle
  copie avant l’opération : si l’opération puis la remise en place
  de l’ancienne copie échouaient, celle-ci ne survivait que dans
  la mémoire de la session. Avant de remplacer l’emplacement
  principal, la copie valide actuelle est désormais conservée et
  vérifiée par relecture dans un second emplacement
  (`mes-recettes-air-fryer-sauvegarde-securite-precedente`),
  récupérable et exportable dans les Réglages et sur l’écran de
  récupération. Aucune étape n’écrase la dernière copie valide
  avant que son remplacement soit constaté ; une copie principale
  invalide, brute ou absente n’écrase jamais une copie précédente
  valide. Le prix est une copie supplémentaire dans le stockage
  local, de la taille du carnet ; un quota insuffisant interrompt
  l’opération avant tout écrasement, copie principale intacte,
  comme le cas quota déjà protégé.

Compatibilité Safari et PWA iPhone, honnêtement : l’API Web Locks
est disponible depuis Safari et Safari iOS 15.4, en contexte
sécurisé uniquement — GitHub Pages est en HTTPS, la condition est
remplie. Une source consultée recommande de vérifier séparément
le contexte de la PWA installée sur l’écran d’accueil et signale
une stabilité pratique à partir d’iOS 16.4 ; aucun essai Safari,
PWA installée ou iPhone réel n’a été réalisé dans cet
environnement, cette validation reste à faire sur l’iPhone de
Michel après publication autorisée. Dégradation sûre si la
primitive est absente (ancien Safari, contexte non sécurisé) ou
si la demande de verrou est refusée : les écritures centrales du
carnet et de la session déposent une intention d’écriture unique
(base constatée, horodatage, expiration 30 secondes), revérifient
base et intentions concurrentes, puis écrivent et retirent
l’intention ; base changée ou intention concurrente sur la même
base = conflit explicite avant tout écrasement, saisie conservée,
jamais de perte silencieuse. Le démarrage et la migration, hors
geste, passent par la même intention. Le repli suppose chaque
opération du stockage local indivisible et visible dès son retour,
ce qui est le comportement de `localStorage` ; sa limite est dite
ci-dessous.

Le bandeau M04 annonçant à tort une perte certaine à la fermeture,
signalé par WORK, relevait directement du mécanisme C02 : les
messages de double panne disent désormais que la copie précédente
reste récupérable dans les Réglages même après fermeture, ce qui
est maintenant vrai et démontré. M04 lui-même n’a pas été corrigé
au-delà de ce libellé ; sa non-régression est vérifiée.

## C01 et C02, avant / après, scénarios WORK rejoués

Parcours réels sur interface rendue et gestionnaires réels, deux
vues simulées dans des contextes séparés partageant le même
stockage. Les gestes simultanés de WORK sont rejoués en
entrelacement fidèle : le second geste s’exécute pendant
l’écriture du premier, comme deux onglets déclenchés à la même
échéance, sans ralentir ni remplacer le stockage. Le verrou partagé
est simulé par une file d’attente équivalente à Web Locks.
**Simulation uniquement** : aucun navigateur réel disponible dans
cet environnement (ni Chromium, ni Firefox), aucun iPhone ; les
journaux WORK, eux, proviennent d’un Chromium réel, et leurs
scénarios sont rejoués ici en simulation fidèle, sans prétendre à
un essai Chromium, Safari ou iPhone.

- **C01 créations simultanées** (`essais/simultane.txt`,
  `essais/relance.txt` : 36/40, « Pomme »/« Poire »). Avant, sur
  V1.1.4 : deux succès annoncés, « Poire » absente après relance,
  « Pomme » seule conservée. Après, sous verrou : premier succès
  seul confirmé, second geste arrêté avec avertissement visible
  dans l’éditeur (« Enregistrement arrêté… ta saisie est
  conservée »), saisie intacte, second appui conserve « Pomme »
  et « Poire », vérifié après relance. Sans Web Locks, repli par
  intention : un seul succès, conflit signalé sans succès
  mensonger, saisie conservée, nouvel enregistrement conserve les
  deux, intentions retirées.
- **C01 modifications simultanées** (39/40). Avant : deux succès,
  220 °C de B écrasé par 210 °C de A. Après, sous verrou :
  210 °C conservé, brouillon 220 °C obsolète visible et bloqué au
  premier comme aux appuis suivants, reprise explicite sur la
  fiche réelle. Gestes successifs et reprises explicites de
  `editeur/editeur.txt` préservés par les contrôles existants.
- **C01 corbeille depuis l’autre onglet** (`editeur/corbeille.txt`,
  3/3). Avant : premier Enregistrer remplace le brouillon par une
  fiche vide sans prévenir, observation « Très bon » perdue,
  recette d’origine en corbeille. Après : brouillon et observation
  conservés, signalés obsolètes, enregistrement bloqué aux appuis
  suivants, reprise explicite sans toucher la corbeille.
- **C01 coches simultanées** (`cuisine/simultane.txt`, 10/10).
  Avant : deux coches affichées, une seule relue après
  rechargement. Après, sous verrou comme en repli par intention :
  une coche confirmée, conflit signalé avec carte de relecture,
  relecture puis geste refait conserve les deux coches. Actions
  de cuisine successives et décalage de 100 ms préservés par les
  contrôles existants.
- **C01 verrou refusé par la plateforme** : dégradation sûre, le
  geste s’exécute sous protection par intention et est conservé,
  jamais perdu en silence.
- **C02 double panne restauration** (`essais/durable.txt`, 3/3).
  Avant, sur V1.1.4 : bouton temporaire avant fermeture, copie A
  (« Cabillaud A seul exemplaire ») absente du stockage après
  relance même profil, récupération ne rendant que B. Après :
  copie précédente A conservée et vérifiée avant l’opération,
  proposée dans les Réglages après fermeture complète, récupérée
  sans export préalable ; la sauvegarde de sécurité devient alors
  le carnet B, comme avant.
- **C02 double panne récupération, migration, réinitialisation**
  (`essais/durable.txt`, `copie/c02.txt` cas 7c). Après, dans les
  trois variantes : A reste récupérable après fermeture complète
  et réouverture. Migration format 5 vers 6 : migration bloquée
  sans perte pendant la panne, relance migre en format 6, copie
  précédente A toujours récupérable. Réinitialisation :
  vérification des données illisibles sauvegardées et remise en
  place de A refusées, A récupérable après fermeture.
- **C02 fichier temporaire directement restaurable**
  (`copie/reimport.txt`). Avant : fichier reproduisant A mais
  refusé à la restauration à cause du champ `savedAt`. Après :
  l’export de la copie temporaire et celui de la copie précédente
  produisent le carnet lui-même, format 6, sans `savedAt`,
  restaurés tels quels ; l’ancien fichier temporaire
  `{savedAt, data}` déjà exporté est aussi accepté tel quel quand
  le carnet qu’il contient est valide, refus strict inchangé
  sinon. Les exports bruts et invalides restent nommés comme tels,
  jamais présentés comme sauvegardes.
- **C02 cas déjà protégés préservés** : quota réel simulé, refus
  unique d’écriture, refus ponctuel de vérification, copie
  inaccessible bloquant la confirmation, copie invalide signalée,
  réinitialisation échouant dès la première écriture — contrôles
  existants rejoués verts. Copie principale invalide avec copie
  précédente valide : la précédente n’est jamais écrasée.

Non-régression M01, M02, M03 et M04 : leurs contrôles existants
(éditeur sur fiche restaurée, saisie annoncée et annulation
intacte ; reprise de session exigeant le vrai carnet ; ligne de
cuisson visée retirée avant filtrage ; écritures et exports du
carnet courant bloqués pendant l’incertitude, copie distincte
exportable) sont réexécutés et verts.

## Tests

Les 427 tests existants sont réexécutés : assertions de
version/cache adaptées V1.1.5 uniquement, aucune assertion
affaiblie, garde anti-doublon verte. Deux adaptations de harnais,
sans toucher aux assertions : le `navigator` des tests est défini
explicitement sans `locks` (Node expose `navigator.locks`, ce qui
rendait les gestes asynchrones alors que les tests existants
visaient un navigateur sans la primitive), et le stockage simulé
des deux vues devient énumérable comme un vrai navigateur, avec un
crochet d’entrelacement pour rejouer les gestes simultanés.
19 contrôles ciblés ajoutés : 6 reproductions avant sur la
référence V1.1.4 (créations, modifications, corbeille, coches,
double panne restauration, export temporaire refusé) et
13 démonstrations après (créations, modifications et coches sous
verrou ; corbeille ; créations et coches en repli par intention ;
verrou refusé ; double panne restauration, récupération,
migration et réinitialisation avec fermeture et réouverture ;
exports directement restaurables ; copie principale invalide).

**446/446 tests réussis**, suite réexécutée depuis une extraction
propre du ZIP livré, sortie complète dans
`preuves/tests-v1.1.5.txt`, historique des preuves conservé.
Intégrité vérifiée : recettes, carnet, sauvegardes et exports JSON
au format 6 directement restaurables, session toujours
indépendante sous sa clé distincte et absente des exports, carnet
strictement inchangé hors actions explicites démontrées, modèles
et documentation du format inchangés.

## Limites restantes

- Aucun navigateur réel ni iPhone dans cet environnement : le
  verrou Web Locks, son comportement dans la PWA installée sur
  l’écran d’accueil et les gestes tactiles simultanés restent à
  valider sur l’iPhone de Michel après publication autorisée. La
  simulation prouve la logique de sérialisation et de repli, pas
  la primitive de la plateforme.
- Sans Web Locks, le repli par intention suppose chaque opération
  du stockage local indivisible et visible dès son retour ; une
  vue d’une version antérieure, qui ne dépose pas d’intention et
  ne prend pas le verrou, ouverte en même temps que la V1.1.5,
  garde l’ancien comportement pendant la transition. Fermer les
  anciennes vues après la mise à jour supprime ce cas.
- La copie précédente occupe la taille d’un carnet supplémentaire
  dans le stockage local. Elle remplace l’ancienne copie
  précédente à chaque opération annoncée ; elle ne remplace pas un
  export JSON daté dans Fichiers ou iCloud.
- Repartir de la recette actualisée abandonne toujours le
  brouillon obsolète sans fusion : la saisie reste consultable
  avant la décision, à Michel de noter ce qu’il veut garder.
- Anomalies suspendues explicitement non traitées : M05 à M08,
  points mineurs et suggestions de confort. Aucun de ces points
  n’a été corrigé ni contourné dans cette candidate.

## Retour arrière

Vers la V1.0.1 : **sans perte des recettes**, même format de
données 6, aucune migration dans un sens ni dans l’autre. Une
session de cuisine en cours est simplement abandonnée : la
V1.0.1 ignore sa clé temporaire, qui ne contient aucune recette.
La copie précédente reste dans son emplacement, ignorée par les
versions antérieures, et retrouvée telle quelle si la V1.1.5 est
réinstallée ensuite. Exporter une sauvegarde JSON avant la mise à
jour reste une bonne habitude.

## Reste à valider par Michel sur iPhone

Après publication autorisée uniquement : affichage V1.1.5,
recettes, catégories, corbeille, notes et favoris inchangés ;
modifier une fiche, restaurer une sauvegarde exportée ; mode
cuisine, chronomètre démarrage/pause/reprise au doigt, reprise
après interruption et fermeture depuis l’icône, fin de session ;
maintien de l’écran allumé réel et sa libération ; hors
connexion ; export dans Fichiers et réimportation. Les scénarios
de panne (onglets simultanés, quota, lecture ou relecture
refusées) sont démontrés en simulation et ne sont pas à provoquer
sur le carnet réel.

## Fichiers pour la future branche `v1.1.5` (créée depuis `main`)

À déposer depuis `main` : `app.js`, `sw.js`, `README.md`,
`GUIDE-UTILISATEUR.md` modifiés, ajout de `BILAN-V1.1.5.md`,
suppression de `BILAN-V1.0.1.md` à la racine de la branche, comme
aux missions précédentes. Strictement inchangés : `index.html`,
`manifest.webmanifest`, `icons/`, `MODELE-RECETTE-JSON.md`,
`modele-recette-complete.json`, `modele-recette-minimale.json`.
Tests, références et preuves dans l’archive seule, hors dépôt.
Version affichée V1.1.5, cache `mes-recettes-air-fryer-v1.1.5`,
format de données 6.
