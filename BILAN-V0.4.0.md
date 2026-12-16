# MES RECETTES AIR FRYER — V0.4.0 PWA (candidate)
## Bilan synthétique — Mission 8 : lot 2C, ergonomie et finition

Base exclusive : V0.3.1 PWA officiellement validée par Michel le 16/12/2026
(commit de fusion `d6a0bc8581ce53ff18ec81c37c2a1d62bc62e8be`).
Candidate sur branche distincte `v0.4.0` ; `main` et GitHub Pages inchangés.
Publication uniquement après contre-recette indépendante et autorisation
explicite de Michel. Lot 3 et lots suivants suspendus. Aucune refonte, aucun
framework, aucune dépendance, aucune fonctionnalité hors périmètre.

## Les huit améliorations

- **P01 — Modes de cuisson.** Constat : saisie libre du mode dans l’éditeur de
  tuile. Correction : liste déroulante AIR FRY / ROAST / MAX CRISP / BAKE /
  REHEAT / DEHYDRATE / Autre ; « Autre » affiche un champ « Mode
  personnalisé ». Un mode existant de la liste apparaît sélectionné ; un mode
  existant hors liste (par exemple « Feu moyen » de la poêle) apparaît en
  « Autre » avec sa valeur et est conservé à l’enregistrement ; un mode vide
  reste vide. Preuve : parcours rendu complet — ROAST choisi, « GRILL » saisi
  via Autre, « Feu moyen » modifié en « Feu doux », les trois relus après
  enregistrement.
- **P02 — Libellés des couleurs.** « Beige pastel », « Bleu pastel »,
  « Vert pastel », « Rose pastel » dans la liste déroulante, sans les
  précisions entre parenthèses qui tronquaient l’affichage. Couleurs et
  valeurs stockées (`kind`) inchangées, vérifiées après collecte.
- **P03 — Boutons des étapes.** Les gros boutons Monter / Descendre /
  Retirer l’étape deviennent des commandes compactes ↑ / ↓ / × de 44 px
  minimum, alignées à droite, avec `aria-label` explicites nommant l’étape.
  Flèches désactivées aux extrémités ; le retrait d’une étape non vide demande
  désormais confirmation (la V0.3.1 ne confirmait pas et ne désactivait pas :
  protections renforcées, jamais affaiblies). Preuve : descendre/monter
  réordonnent réellement, bouton désactivé sans effet, retrait annulé conserve
  l’étape, retrait confirmé la supprime.
- **P06 — Catégories dans les Réglages.** Chaque catégorie : intitulé, nombre
  de recettes en ligne secondaire (« 2 recettes »), icônes crayon ✎ et
  corbeille 🗑 de 44 px alignées uniformément à droite, libellés accessibles,
  plus de gros boutons ni de chevauchement. Confirmation avant retrait
  conservée ; règles inchangées (retrait des recettes et de la corbeille,
  aucune recette supprimée, autres catégories conservées). Preuve : renommage
  via l’icône relu depuis le stockage, retrait annulé puis confirmé vérifiés.
- **P09 — Pavés « Modifier la recette ».** Titre de rubrique sur la première
  ligne, résumé sur la seconde, espacement régulier, flèche alignée à droite
  sans déborder. Résumés raccourcis : « 8 lignes », « 3 tuiles »,
  « 7 étapes » (la première ligne du contenu n’est plus reprise dans le
  résumé). Titre long tronqué proprement par ellipse sur le résumé, nom de
  rubrique en retour à la ligne si nécessaire. Preuve : structure rendue des
  7 rubriques vérifiée (nom, résumé, flèche dans cet ordre).
- **P10 — Bouton « Nouvelle recette ».** Le bouton flottant qui masquait les
  cartes est supprimé ; le bouton, pleine largeur, est en haut de l’accueil,
  sous le titre et avant la recherche. Il ne recouvre plus aucune recette.
  Preuve : position avant le champ de recherche dans l’accueil rendu, clic
  ouvrant réellement la création, accueil vide lisible (« bouton ci-dessus »).
- **P11 — Barre de navigation inférieure.** Espacement inférieur du contenu
  porté à `170px + safe-area-inset-bottom`, `scroll-padding-bottom` de
  `120px + safe-area-inset-bottom`, barre respectant la zone de sécurité,
  boutons de navigation de 52 px minimum. Toutes les commandes, notamment
  « Enregistrer la recette » et « Annuler », restent entièrement accessibles
  en faisant défiler, sur l’accueil, la fiche, l’édition, les rubriques et
  les Réglages (rendus vérifiés).
- **P12 — Pavé prix de revient.** Présentation uniquement, fond vert pastel
  conservé : titre « PRIX DE REVIENT », « Pour 2 personnes », deux colonnes
  « Coût total » / « Par personne » avec montants en gros caractères
  (34 px, ex. 9,50 € / 4,75 €), mention « Coût estimé » conservée, une seule
  colonne sous 360 px. Calculs et règles de saisie inchangés ; aucun montant
  affiché si les données sont absentes, jamais de 0 € inconnu ; singulier
  « Pour 1 personne » respecté.

## Sécurité et non-régression
Format de données 4 inchangé, même clé de stockage, **aucune migration** :
un carnet enregistré par la V0.4.0 est relu tel quel par la V0.3.1 (testé
avec la référence V0.3.1 incluse dans l’archive). Recettes personnelles,
catégories multiples, favoris, corbeille, portions et prix, statuts et
observations, sauvegardes JSON, hors connexion, récupération et blocage
W21-01 : inchangés et toujours couverts par les 149 tests réexécutés.
Garde anti-W30-01 : aucune définition de fonction ou de variable en double
dans `app.js` ni `sw.js`, aucun script inline dans `index.html`.
`manifest.webmanifest` et `icons/` strictement inchangés (diff vérifié).
Version affichée V0.4.0, cache service worker `mes-recettes-air-fryer-v0.4.0`.
Fichiers modifiés pour le dépôt : `app.js`, `index.html`, `sw.js`,
`README.md`, ajout de ce bilan, suppression de `BILAN-V0.3.1.md` sur la
branche ; tests et preuves hors dépôt comme aux missions précédentes.

## Tests
168 tests automatiques réussis (`node tests/tests-v0.4.0.js`, archive
autonome, chemins relatifs, données fictives uniquement) : les 149 tests de
la V0.3.1 réexécutés — assertions de version/cache adaptées à la V0.4.0,
aucune assertion de sécurité affaiblie, test rendu W30-01 toujours vert —
plus 19 nouveaux contrôles lot 2C sur l’interface **rendue** et les
gestionnaires réels (mini-DOM de test sans dépendance : HTML produit parsé,
clics et changements dispatchés, collecte, enregistrement via `saveDraft`,
relecture du stockage) : P01 liste/Autre/préservation/parcours/mode vide,
P02 libellés, P03 commandes et protections, P06 présentation/renommer/
retirer, P09 deux lignes, P10 position et création, P11 espacement et
commandes, P12 pavé et données absentes, garde anti-doublon, format 4 relu
par la V0.3.1. Suite réexécutée depuis une copie propre extraite du ZIP
livré (voir rapport de livraison).

Largeurs iPhone 375, 390 et 430 px : aucun navigateur/Chromium n’est
disponible dans cet environnement (vérifié, aucun binaire présent), les
captures restent donc impossibles sans chantier disproportionné. Contrôle
réellement effectué à la place : CSS fluide vérifié par test (contenu
`max-width:640px`, marges 18 px, `box-sizing:border-box`,
`overflow-x:hidden`, grille prix 2 colonnes puis 1 sous 360 px, aucune
largeur fixe débordante). Simulation Node des parcours et du rendu, pas un
navigateur réel ; aucune validation iPhone n’est prétendue.

## Retour arrière
Format 4 inchangé et même clé de stockage : revenir à la V0.3.1 (branche
conservée) relit le carnet tel quel, sans perte ni migration inverse —
vérifié par test. Les recettes personnelles et la sauvegarde de sécurité ne
sont pas touchées par cette candidate, qui ne modifie que la présentation.

## Reste à valider par Michel sur iPhone
Après publication autorisée : liste des modes et champ « Autre » au doigt,
libellés de couleurs non tronqués, commandes ↑ ↓ × des étapes, icônes des
catégories dans les Réglages, pavés de rubriques sur deux lignes, bouton
« Nouvelle recette » en haut de l’accueil, bas d’écran jamais masqué par la
barre de navigation, pavé prix de revient, présence de ses deux recettes,
hors connexion.
