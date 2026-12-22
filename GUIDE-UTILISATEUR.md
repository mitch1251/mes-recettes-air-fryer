# MES RECETTES AIR FRYER — Guide utilisateur (V1.2.8 candidate)

Ton carnet personnel de recettes, sur ton iPhone. Tout reste sur ton
appareil : aucun compte, aucun serveur. L'application fonctionne aussi
sans connexion, après son premier chargement.

## Ouvrir l'application

Touche l'icône **Recettes Air Fryer** sur ton écran d'accueil. C'est
toujours par cette icône qu'il faut ouvrir ton carnet : dans Safari, le
même adresse affiche un carnet séparé, qui peut sembler vide alors que
tes recettes sont bien là (voir « Une recette semble manquante »).

En bas de l'écran, deux onglets : **Recettes** et **Réglages**.

## Créer ou modifier une recette

1. Onglet **Recettes** → **« + Nouvelle »** (en haut, à côté de **« Importer »**).
2. Remplis les rubriques une par une : informations générales,
   ingrédients, préparation, tuiles de cuisson (tiroir 1, tiroir 2,
   poêle), chronologie, vigilance. Tout est facultatif sauf le titre.
3. Dans chaque rubrique, touche **« Valider la rubrique »** pour revenir
   à la liste des rubriques. Si une température ou une durée purement
   numérique est manifestement impossible (par exemple 500 °C), la
   rubrique te le signale et garde ta saisie : corrige, puis revalide.
   Les durées libres (« environ 25 min », « 3 à 5 min ») sont toujours
   acceptées telles quelles.
4. Touche **« Enregistrer la recette »**. Elle apparaît dans la liste.

Pour modifier : ouvre la recette, touche **« Modifier la recette »** en
bas de la fiche (le bouton **« Actions ↓ »** en haut de la fiche t'y
amène directement). Même parcours, puis **« Enregistrer la recette »**.

Sur la fiche, tu peux aussi **dupliquer** une recette, la **placer dans
la corbeille** (elle y reste récupérable), ou la marquer **favorite**
avec le cœur.

## Catégories, favoris, recherche

- Une recette peut porter plusieurs catégories, choisies dans la
  rubrique informations générales. Les catégories se créent, se
  renomment et se suppriment dans **Réglages → Catégories** ; supprimer
  une catégorie ne supprime aucune recette.
- Le cœur sur une fiche marque la recette comme favorite.
- En haut de la liste, la recherche retrouve une recette en quelques
  touches. **« Toutes »** et **« Favoris »** sont sur la même ligne que
  **« Filtres »** : touche **« Filtres »** pour déplier les filtres par
  catégorie et statut, retouche-le pour les replier. Une pastille sur
  **« Filtres »** indique combien de filtres catégorie/statut sont
  actifs, même panneau fermé. **« Réinitialiser les filtres »** efface
  recherche et filtres. Si la liste semble vide, vérifie d'abord
  qu'aucun filtre n'est actif.

La corbeille est dans **Réglages → Corbeille** : chaque recette s'y
restaure ou se supprime définitivement, après confirmation.

## Ta note (1 à 5 étoiles)

Sur chaque fiche, la carte **« Ta note »** : touche une étoile pour
noter, touche une autre étoile pour changer, réappuie sur l'étoile
courante pour retirer la note. La note s'affiche aussi sur la carte de
la recette dans la liste. Elle est facultative, jamais attribuée
automatiquement, et indépendante du statut À tester / Testée / Validée.

## Mode cuisine

Avant la mise à jour, termine si possible ta session puis ferme toutes les
anciennes fenêtres de l’application et les onglets du carnet. Rouvre depuis
l’icône habituelle et vérifie la version avant de commencer. Une ancienne
fenêtre peut faire perdre les coches de préparation. La sauvegarde JSON
ne contient pas la progression. Ne désinstalle pas l’application.

Sur une fiche, touche **« Mode cuisine »** en haut :

- L’application commence par les lignes de préparation de ta recette,
  par exemple préparer la marinade. Chaque ligne renseignée forme une étape. Les lignes vides et les repères horaires sans consigne sont ignorés dans le guide.
- Elle enchaîne ensuite sur les actions de cuisson et de service
  déjà inscrites dans la chronologie, sans inventer d’étapes.
- Une seule grande étape à la fois, avec la phase et la progression.
  **« Confirmer : action réalisée »** coche l’étape et avance en un geste.
  À la dernière étape, elle confirme seulement l’action.
- **« ‹ Précédent »** et **« Suivant › »** permettent de naviguer sans
  confirmer. **« Toutes les étapes »** permet d’accéder librement à
  n’importe quelle étape, y compris une action non cochée.
  Pour annuler une confirmation, reviens sur l’étape et touche
  **« ✓ Étape terminée »** : tu restes sur cette étape.
- Si la préparation est déjà faite, **« Préparation déjà réalisée → Cuisson »**
  permet de passer directement à la cuisson, sans cocher automatiquement.
- Les ingrédients restent cochables sur la fiche. Le maintien facultatif
  de l’écran allumé reste disponible en mode cuisine.

### Les temps de cuisson, sans chronomètre général

Tu n’as aucun chronomètre à démarrer dans l’application.
Les moments prévus de la chronologie restent des repères indicatifs,
pas des délais à respecter. Les réglages saisis, dont les durées et
températures, sont visibles en résumé et dans **« Réglages »**.
L’application ne mesure pas la cuisson et n’envoie pas d’alerte :
utilise les minuteurs de ton Air Fryer ou un minuteur séparé si nécessaire.
Tu avances quand l’action est réellement réalisée.

### Session conservée, reprise et fin

La session unique conserve séparément la position et les confirmations
de préparation, de cuisson et les coches d’ingrédients, sans modifier
le carnet ni ses sauvegardes. Quitter, naviguer ou fermer l’application
ne l’efface pas : **« Reprendre la session »** permet de continuer
là où tu en étais. Une ancienne session ouverte sous V1.1.10 reprend
sa position de cuisson sans attribuer de coches à la préparation.

Une seule session à la fois : commencer le mode cuisine sur une
autre recette te demande d’abord de confirmer la fin de la session
en cours, jamais d’écrasement silencieux.

**« Terminer la session »** (dans le mode cuisine ou sur la carte de
reprise) termine explicitement la session et remet coches et progression
à zéro, après confirmation. La recette n’est jamais
modifiée par une session.

Si tu modifies, réorganises ou restaures la recette pendant une
session (ingrédients, préparation ou chronologie), l’application le détecte et te
demande de choisir : **« Reprendre, coches remises à zéro »** ou
**« Terminer la session »** — tes confirmations ne sont jamais
attribuées à une autre étape ou à un autre ingrédient. Changer le
titre, la note ou le favori ne bloque rien.

Si une modification de session ne peut pas être conservée sur
l’appareil, un avertissement durable s’affiche sur la fiche comme en
mode cuisine, avec **« Réessayer l’enregistrement »** ; il disparaît
dès qu’un enregistrement réussit. Si une écriture a eu lieu mais que sa
vérification a échoué, elle est incertaine : utilise **« Relire la session »**
plutôt que de répéter le geste. Si la session enregistrée ne peut
pas être lue, elle est signalée et conservée telle quelle, jamais
remplacée en silence : **« Relire la session »** constate son état
réel avant toute reprise. Si l’effacement de fin de session échoue
alors que la session est constatée toujours là, l’application te le
dit et elle reste active, à terminer à nouveau quand le stockage
répond. Si l’effacement ne peut pas être vérifié, l’application
annonce un état incertain — ni terminée ni toujours active — et
bloque toute écriture ou suppression de session jusqu’à ce que
**« Relire la session »** constate son état réel ; une session
effacée n’est jamais recréée.

## Liste de courses

Sur une fiche, touche **« Liste de courses »** : la liste reprend les
ingrédients de cette recette, quantités et groupes tels quels, avec de
grandes cases à cocher. **« Copier les achats restants »** copie les
articles non cochés, prêts à coller où tu veux (Notes, Messages…). Si
la copie automatique est indisponible, la liste s'affiche sélectionnée
pour copie manuelle. Cocher ne modifie jamais la recette.

## Importer et exporter une recette

- **Importer** : onglet Recettes → **« Importer »** → choisis
  un fichier `.json` dans Fichiers ou iCloud → vérifie la
  prévisualisation → **« Confirmer l'import »**. La recette s'ouvre avec
  le statut « À tester ». Les catégories sont reconnues par leur
  intitulé exact ; une catégorie inconnue est signalée et ignorée,
  jamais créée sans toi. Un doublon possible est signalé, sans jamais
  écraser une recette existante.
- **Exporter** : sur une fiche, **« Exporter la recette »** envoie le
  fichier JSON de cette seule recette vers Fichiers, iCloud ou un
  partage. Réimporté, il donne une recette distincte, statut « À
  tester ».

Le format officiel est décrit dans `MODELE-RECETTE-JSON.md`, avec deux
modèles prêts à l'emploi : tu peux demander à ChatGPT de générer une
recette compatible, puis l'importer directement.

**« Imprimer / PDF »**, en bas de fiche : depuis l'application
installée, ce bouton partage une fiche imprimable propre (sans boutons)
que tu peux imprimer ou enregistrer dans Fichiers, puis en PDF depuis
Fichiers. Dans Safari, il ouvre l'aperçu d'impression habituel.

## Sauvegarde et restauration du carnet entier

À faire de temps en temps, et toujours avant une mise à jour importante :

1. **Réglages → « Exporter la sauvegarde JSON »**.
2. Enregistre le fichier dans Fichiers ou iCloud, avec un nom daté.

Une température ou une durée numérique manifestement invalide entraîne le refus de la restauration entière, sans modification du carnet ni des copies de sécurité.

Pour restaurer : **Réglages → « Restaurer une sauvegarde JSON »** →
choisis le fichier → confirme. La restauration remplace tout le carnet
par le contenu du fichier ; le carnet précédent et son historique
sont conservés dans le même enregistrement atomique. La confirmation
t’annonce la limite de deux copies distinctes : le carnet remplacé
et, si possible, une copie directement restaurable. Une copie non
restaurable telle quelle est clairement signalée, exportable pour
récupération mais ne peut pas être restaurée sans correction. Exporte
les copies à garder avant de continuer. La confirmation indique aussi
si une saisie en cours dans l’éditeur sera abandonnée ; annuler ne
change rien et garde ta saisie. Après une restauration réussie,
l’éditeur repart toujours de la fiche restaurée. Les anciennes
sauvegardes restent acceptées.

Si le carnet ou la session a changé dans une autre vue (par exemple
un deuxième onglet sur le même stockage), l’application arrête
l’action issue de l’ancienne vue avant de l’exécuter, relit l’état
réel et te demande de refaire ton geste : rien n’est écrasé ni
recréé en silence, et un geste bloqué n’est jamais déjà accompli.
Si tu étais en train de modifier une fiche qui a changé depuis,
ton brouillon est signalé **obsolète** : ta saisie reste affichée
et consultable, mais Enregistrer reste bloqué, même en réappuyant
dessus, pour ne pas écraser la fiche actualisée. Note ce que tu
veux garder, puis touche « Repartir de la recette actualisée ».
Si la fiche a changé dans la même vue (note, favori, corbeille),
le brouillon est également protégé. Un enregistrement refusé
laisse ta saisie dans l’éditeur tant que tu ne l’abandonnes pas,
et le carnet affiché ne reçoit pas les modifications non vérifiées.
Si le carnet ne peut pas être relu, l’action est de même arrêtée
plutôt que tentée à l’aveugle. Si un enregistrement est annoncé
**incertain** (écriture faite, relecture échouée), refais un geste
d’écriture ou d’export pour déclencher la relecture qui constate
l’état réel ; en attendant, aucun export du carnet courant n’est
produit, et l’export de la sauvegarde de sécurité dans les
Réglages reste disponible. Une sauvegarde de sécurité absente,
invalide ou temporairement inaccessible est annoncée comme telle ;
inaccessible, elle interrompt restauration et réinitialisation
tant qu’elle ne peut pas être relue. En cas de verrou occupé, absent ou refusé, l’application affiche
un message : aucune écriture n’est faite, aucun geste n’est mis en
attente. Ferme le bandeau avec **« Fermer le message »** ; un appui
sur son texte ne déclenche jamais une commande située derrière.
Recommence volontairement quand le verrou est disponible.
La consultation et l’export sont possibles si les données sont vérifiées.
Les restaurations réussies conservent jusqu’à deux versions précédentes
distinctes ; les restaurations échouées ne les font pas tourner.
Si les copies affichées ont changé, l’application actualise la liste
et te demande de choisir de nouveau, sans télécharger ni restaurer
la mauvaise copie.
Continue à exporter régulièrement ton carnet dans Fichiers/iCloud :
une copie interne ne protège pas de la suppression du stockage.

Ne confonds pas les deux : **importer une recette** ajoute une recette
au carnet ; **restaurer une sauvegarde** remplace le carnet entier.

Après un import incertain, « Relire le carnet et vérifier » ne produit jamais de nouvel import. Si la recette tentée est absente, tu peux confirmer volontairement un nouvel import ou annuler.
Chaque fonction refuse le fichier de l'autre et t'oriente vers la bonne.

## Une recette semble manquante

**Ne restaure rien tout de suite.** Dans l'ordre :

1. Ouvre l'application depuis l'**icône de l'écran d'accueil**, pas
   depuis Safari : Safari et l'application installée ont des carnets
   séparés, et celui de Safari peut ne contenir que la recette initiale.
2. Vérifie la recherche et les filtres en haut de la liste.
3. Regarde dans **Réglages → Corbeille**.
4. Seulement ensuite, si la recette est vraiment absente, restaure ta
   dernière sauvegarde JSON exportée.

## Hors connexion et données

Après le premier chargement et la mise en cache, la consultation et
les fonctions de cuisine, d’import et d’export restent prévues hors connexion.
Les écritures exigent le verrou natif disponible ; la candidate doit encore
être validée sur iPhone en mode avion. Tes
recettes vivent uniquement dans le stockage local de l'application sur
ton iPhone : la sauvegarde JSON exportée dans iCloud est ta protection
en cas de perte ou de changement d'appareil. Pense à l'exporter
régulièrement.

## Consulter la recette pendant le guidage
Touche Ingrédients, Réglages ou Notes pour consulter une seule rubrique à la fois. Touche son nom à nouveau pour la refermer. Fais défiler le contenu dans la rubrique si nécessaire. Le bouton bleu confirme l’action et avance. Précédent et Suivant permettent de consulter une autre étape sans la confirmer.

## Durée totale estimée

Dans Modifier la recette, ouvre Informations générales. Saisis en minutes le temps à prévoir du début de la préparation jusqu’au service, marinade et repos compris. Compte une seule fois les tâches menées en parallèle. Pour 1 h 10, indique 70. Enregistre la recette pour voir la durée sur l’accueil et la fiche. Efface la valeur pour la masquer.

### Consignes et réglages en V1.2.8

La fiche et le mode cuisine affichent ce que tu as écrit. Indique dans chaque étape le tiroir ou la poêle et ce que tu dois faire. Ouvre « Réglages » pour consulter les valeurs sans perdre ta place.

Si tu passes de 200 à 210 °C dans les réglages, corrige aussi le texte des étapes concernées. Garde les températures différentes prévues pour la finition. Si tu modifies une durée, vérifie les horaires de la chronologie. Ces changements restent manuels.

Sur un ancien carnet, vérifie les consignes avant la première cuisson. Une précision ajoutée à l’écran par une version de test peut disparaître si elle ne figurait pas dans ton texte enregistré.
