# MES RECETTES AIR FRYER — V0.8.0 PWA (candidate)
## Bilan — Lot 5 mode cuisine : B04, D02, D03, D08

Base exclusive : V0.7.1 candidate (branche `v0.7.1`, commits
`14660e1` et `e62790e` ; `main` reste la V0.7.0 publiée `d7f5ac2`),
avec la réserve concernant l’impression acceptée par Michel —
impression et génération PDF maintenues au parking, aucune retouche
hors non-régression. Candidate sur branche distincte `v0.8.0`, créée
depuis `v0.7.1` ; `main` et GitHub Pages inchangés, publication
uniquement après contre-recette indépendante et autorisation explicite
de Michel. Lot 6 suspendu. Format de données 5 inchangé, aucune
migration, aucune nouvelle dépendance, identité graphique conservée,
hors connexion conservé. Aucun chronomètre ni alerte sonore, aucun
recalcul automatique de la chronologie.

Principe de session, commun à B04 et D03 : les coches vivent
uniquement en mémoire, jamais écrites dans la recette, le carnet ou le
stockage. La session vit tant qu’on reste sur la fiche de la recette
(aller-retour fiche ↔ mode cuisine compris, pour cocher un ingrédient,
suivre les étapes, revenir vérifier la fiche) ; quitter la fiche —
retour aux recettes, navigation inférieure, modification — termine la
session et remet toutes les coches et l’étape courante à zéro.

## B04 — Ingrédients à cocher

Grande case tactile (zone de 56 px minimum, case de 34 px) devant
chaque ingrédient sur la fiche, groupes d’ingrédients conservés avec
leurs titres, quantités libres affichées telles quelles. Un appui
coche (coche verte, texte barré et atténué, `aria-pressed`), un second
décoche. La fiche imprimable autonome et la prévisualisation d’import
restent sans cases : le contenu partagé/imprimé est inchangé.
Preuve de non-modification : carnet en mémoire et stockage comparés
avant/après cocher/décocher et après une session complète, strictement
identiques.

## D02 — Mode étape par étape

Bouton « Mode cuisine » en haut de chaque fiche, à côté de
« Actions ↓ » (P13 conservé), sans surcharge. Une seule grande étape
de la chronologie à la fois : moment en très gros caractères (54 px),
titre, instructions en 22 px, carte pastel aérée. Progression claire :
« Étape 2 sur 7 » en haut et repères numérotés, l’étape courante
entourée, les terminées en vert avec ✓. Boutons Précédent et Suivant
grands (62 px), désactivés proprement aux bornes, mention
« Dernière étape » à la fin. Sortie facile à tout moment par
« ‹ Quitter » en haut, retour direct à la fiche ; la navigation
inférieure reste aussi disponible et termine alors la session.
Recette sans chronologie : message simple (« Aucune chronologie pour
cette recette… »), aucun écran vide ni blocage, sortie propre.
Aucun recalcul : les moments et textes sont ceux de la recette,
affichés tels quels.

## D03 — Actions à cocher

Dans le mode cuisine, grand bouton « Marquer comme terminée »
(60 px) sous l’étape ; une fois terminée : « ✓ Étape terminée » en
vert, carte atténuée, moment en vert, repère de progression coché.
Décochable d’un appui. Les coches sont conservées pendant la session
(en naviguant entre étapes et en revenant à la fiche), jamais
enregistrées dans la recette, remises à zéro en fin de session
(quitter la fiche). Preuve : session complète cochée, carnet et
stockage strictement identiques avant/après ; réouverture de la fiche,
tout est reparti à zéro, étape 1, rien de terminé.

## D08 — Maintien de l’écran allumé

Option facultative, uniquement pendant le mode cuisine : bouton
« Garder l’écran allumé : oui/non » dans le mode, capacité native
Wake Lock (`navigator.wakeLock.request("screen")`) quand elle est
disponible. Libération du maintien à chaque sortie du mode cuisine
(bouton Quitter, retour à la fiche, navigation inférieure, fin de
session), ainsi qu’à la désactivation par le bouton. Si l’iPhone
libère le maintien en arrière-plan, il est redemandé au retour au
premier plan si l’option était activée et le mode toujours ouvert.
Indisponible ou refusé : message discret sous le bouton, mode cuisine
pleinement utilisable, navigation entre étapes jamais bloquée —
prouvé en simulation dans les trois cas (présent, refusé, absent),
libération système comprise. Le maintien réel sur l’iPhone de Michel
reste à constater là-bas.

## Ergonomie

Priorité absolue iPhone : grandes tuiles pastel très aérées, gros
caractères (moment 54 px, instructions 22 px, ingrédients 18 px),
boutons facilement accessibles avec les doigts (cases 56 px, étapes
60 px, navigation 62 px, haut de fiche 44 px minimum), aucune
surcharge visuelle, présentation existante respectée (pastels
beige/bleu/vert, commandes bleues). Recette sans ingrédients : aucune
case, fiche propre ; sans chronologie : message simple en mode
cuisine.

## Tests

275 tests automatiques réussis (`node tests/tests-v0.8.0.js`, archive
autonome, chemins relatifs) : les 259 tests de la V0.7.1 réexécutés —
seules les assertions de version/cache adaptées à la V0.8.0, aucune
assertion de sécurité affaiblie, garde anti-doublon (aucune définition
dupliquée) et tests rendus W30-01/W50-01/W60 verts, parcours
export → import → relecture et impression W70-01 en non-régression —
plus 16 contrôles lot 5 sur interface rendue et gestionnaires réels :
rendu B04 avec groupes, cocher/décocher, entrée en mode cuisine,
étape unique et progression, bornes Précédent/Suivant, marquer/
démarquer une étape, sortie et conservation en session, remise à zéro
en fin de session, recette sans ingrédients ni chronologie, Wake Lock
activé/libéré/refusé/indisponible/libéré par le système puis
redemandé, fiche imprimable sans cases, aucun appel réseau ni
chronomètre ajouté. Carnet fictif de deux recettes, catégories et
corbeille : recettes originales strictement intactes, stockage et
mémoire comparés avant/après chaque session. Suite réexécutée depuis
une extraction propre du ZIP livré (voir rapport de livraison).

Distinction tests exécutés / essais iPhone : tout ce qui précède est
exécuté en simulation fidèle (interface rendue, clics réels
dispatchés) ; aucun navigateur n’est disponible dans cet
environnement (tenté), aucune validation iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : bouton « Mode cuisine » en haut de
fiche, lisibilité en cuisine (gros caractères, une étape à la fois),
cases ingrédients et étapes au doigt, progression, Précédent/Suivant,
sortie facile, remise à zéro après avoir quitté la fiche, maintien de
l’écran réel pendant le mode et libération à la sortie, recette sans
chronologie, import/export et impression inchangés,
recettes/catégories/corbeille inchangées, hors connexion.

## Retour arrière

Format 5 et clé de stockage inchangés, aucune donnée de session
persistée : revenir à la V0.7.1 (branches conservées) relit le carnet
sans perte ni migration ; seul le mode cuisine disparaît. Fichiers
pour la future branche `v0.8.0` (créée depuis `v0.7.1`) : `app.js`,
`index.html` (styles du mode cuisine), `sw.js`, `README.md` modifiés,
ajout de `BILAN-V0.8.0.md`, suppression de `BILAN-V0.7.1.md` ;
`manifest.webmanifest`, `icons/` et les modèles JSON officiels
(`modele-recette-complete.json`, `modele-recette-minimale.json`,
`MODELE-RECETTE-JSON.md`) strictement inchangés ; tests et preuves
hors dépôt comme aux missions précédentes.
