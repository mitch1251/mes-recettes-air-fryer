# MES RECETTES AIR FRYER — V0.1.2 PWA (candidate)
## Bilan des corrections W01 à W12 — Mission 2

Base de travail : V0.1.1 publiée, commit de référence `1641b41ecf3ea9e3e8d54631cd8d5898221f229e`
(branche `main`). La candidate est préparée sur une branche distincte ; la V0.1.1
publique n'est pas remplacée. Aucune nouvelle fonctionnalité, lot 2 toujours suspendu.

Preuves : `preuves/avant-v0.1.1.txt` (constats reproduits sur la V0.1.1),
`preuves/tests-v0.1.2.txt` (46 tests logiques), `preuves/tests-navigateur.txt`
(tests dynamiques Chromium, largeurs 375/390/430 px), `captures/` (captures réelles
de la candidate exécutée). Scripts : `tests/tests-v0.1.2.js`.

| # | Constat vérifié sur V0.1.1 | Correction V0.1.2 | Preuve après |
|---|---|---|---|
| W01 | Confirmé : JSON lisible mais invalide → écrasé par la recette initiale au démarrage (avant-v0.1.1.txt). JSON illisible : non écrasé mais aucune récupération proposée. | Données invalides jamais écrasées ; première utilisation distinguée ; écran de récupération : export brut, restauration d'une sauvegarde, réinitialisation uniquement explicite. | Tests W01 : état corrompu détecté, données préservées à l'identique. |
| W02 | Confirmé : deux recettes même identifiant acceptées. | Unicité vérifiée à l'import (recettes et tuiles), fichier refusé sans correction silencieuse ; génération d'identifiants vérifiée contre l'existant. | Tests W02, dont 1 000 identifiants uniques. |
| W03 | Confirmé par lecture : remplacement sans sauvegarde préalable. | Validation complète, confirmation avec les nombres, sauvegarde de sécurité du carnet actuel avant remplacement, abandon si elle échoue, récupération/export depuis les Réglages. | Tests W03 : restauration, récupération, annulation, échec de la sauvegarde préalable. |
| W04 | Confirmé : version 99, types incorrects acceptés puis champs supprimés en silence à la normalisation. | Validation stricte : version 1 ou 2, types, champs obligatoires et inconnus, tuiles, lignes, étapes ; quantités libres (« au feeling ») préservées ; sauvegardes V0.1.1 valides acceptées et migrées sans perte. | Tests W04 : 5 familles de fichiers invalides refusées, carnet inchangé ; compatibilité V0.1.1 démontrée. |
| W05 | Confirmé par lecture : erreurs d'écriture non interceptées. | Écritures interceptées et vérifiées par relecture ; échec annoncé, modifications conservées à l'écran, export JSON proposé. | Tests W05 : écriture en échec, stockage inaccessible. |
| W06 | Suppression définitive présente dans le lot 1. | Commande retirée de l'interface et du code ; aucune corbeille développée. | Test W06 + captures. |
| W07 | Échec d'installation du service worker invisible. | Erreurs détectées ; état hors connexion affiché dans les Réglages (disponible / en préparation / indisponible), jamais annoncé avant mise en cache effective. | Test navigateur : hors connexion rouvert depuis le cache. |
| W08 | Nettoyage de tous les caches de l'origine. | Préfixe `mes-recettes-air-fryer-` ; seules les anciennes versions de ses propres caches sont supprimées ; recettes jamais dans le cache. | Test navigateur : cache fictif d'une autre application intact après mise à jour. |
| W09 | Éditeur en formulaire vertical unique. | Écran de rubriques indépendantes (7 rubriques), brouillon unique en mémoire, navigation sans perte, Enregistrer/Annuler explicites. | Capture 05 + test navigateur. |
| W10 | Chronologie horizontale compacte. | Cartes verticales : minutes en très gros caractères (44 px), titre, instructions espacées, grandes marges, aucun défilement horizontal. | Capture 04 + tests 375/390/430 px. |
| W11 | Syntaxe « moment \| description » imposée. | Champs distincts moment / titre / instructions ; ajouter, retirer, monter, descendre ; moments libres (durée, intervalle, condition). | Capture 06 + test navigateur. |
| W12 | Pas de navigation Recettes/Réglages. | Navigation inférieure iPhone, deux espaces ; Réglages : sauvegarde, restauration, stockage, hors connexion, version. Identité pastel conservée, bleu iOS pour les commandes principales. | Captures 01 et 07. |

## Recette validée
Comparaison automatique avant/après : mêmes lignes ingrédients+préparation
(réparties entre les deux rubriques, aucune modifiée), tuiles identiques,
moments et instructions de chronologie identiques, vigilance identique.
Les titres d'étapes ajoutés sont des étiquettes nouvelles, sans toucher aux instructions.
Note : deux formulations de la partie D diffèrent légèrement de la V0.1.1 déclarée
conforme (« tiroir éteint », « Terminer en AIR FRY à 180 °C ») ; les textes V0.1.1
ont été conservés tels quels, à trancher lors de la contre-recette.

## Limites restantes
- Tests navigateur = Chromium en simulation mobile (375/390/430 px), pas un iPhone réel :
  installation sur l'écran d'accueil, mode autonome et hors connexion sur iOS restent à valider sur l'appareil.
- La sauvegarde de sécurité est unique (la plus récente), conformément au principe anti-usine-à-gaz.
- W07 : l'état « disponible » repose sur le service worker actif et la présence du cache de l'application.

## Retour arrière
La V0.1.1 reste publiée sur `main` (commit `1641b41`). Tant que la candidate n'est pas
fusionnée, rien ne change sur l'iPhone. Après une éventuelle fusion, revenir au commit
`1641b41` restaure exactement la V0.1.1 ; les données locales ne sont pas touchées
(même clé de stockage, format 1 et 2 acceptés).
