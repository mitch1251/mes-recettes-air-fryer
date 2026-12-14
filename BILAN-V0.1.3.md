# MES RECETTES AIR FRYER — V0.1.3 PWA (candidate)
## Bilan de consolidation — Mission 3

Base exclusive : V0.1.2, branche `v0.1.2`, commit `0340cc8`. Candidate sur la branche
`v0.1.3`. `main` (V0.1.1 publiée, commit `1641b41`) et GitHub Pages inchangés.
Aucune refonte ergonomique, aucune nouvelle fonctionnalité, lot 2 suspendu.

Preuves : `preuves/avant-v0.1.2.txt` (constats reproduits sur la V0.1.2),
`preuves/tests-v0.1.3.txt` (62 tests automatiques : les 46 précédents + 16 nouveaux).
Tests portables : chemins relatifs, références incluses
(`tests/reference/app-v0.1.1.js`, `tests/reference/app-v0.1.2.js`), commande unique
`node tests/tests-v0.1.3.js` depuis la racine de l'archive, prérequis Node.js seul.
Portabilité vérifiée par réexécution depuis une copie vierge de l'archive : 62/62.

| # | Constat sur V0.1.2 | Correction V0.1.3 | Preuve après |
|---|---|---|---|
| W12-01 | Confirmé par inspection + reproduction du chemin de navigation : la navigation inférieure changeait d'écran sans collecter les champs de la rubrique affichée, saisie perdue. | Chaque rubrique enregistre sa fonction de collecte, appelée avant tout changement d'écran (navigation inférieure comprise) ; brouillon conservé en mémoire ; retour sur Recettes rouvre le brouillon ; abandon uniquement par Annuler avec confirmation si modifications. | Tests W12-01 (collecte dans la navigation, retour au brouillon). Scénario navigateur non exécuté (voir limites). |
| W12-02 | Confirmé dynamiquement : restauration depuis un carnet corrompu sans sauvegarde préalable, données brutes perdues. | Données brutes corrompues préservées dans la sauvegarde de sécurité avant restauration ou réinitialisation ; interruption si la préservation échoue ; échec d'écriture = retour à l'écran de récupération, jamais aux Réglages ; données brutes préservées exportables depuis les Réglages. | Tests W12-02 : restauration réussie + récupération des données brutes, annulation, échec de préservation. |
| W12-03 | Message ponctuel seulement ; aucun indicateur persistant distinguant mémoire et stockage. | Indicateur persistant « Modifications non enregistrées » tant que l'écriture n'a pas réussi, avec Réessayer l'enregistrement et Exporter JSON ; un export réussi ne l'efface pas. | Tests W12-03. |
| W12-04 | Confirmé : filtre silencieux des tuiles sans titre à l'enregistrement, même avec réglages. | Tuile sans titre contenant mode/température/cuissons : enregistrement bloqué avec signalement, retour à la rubrique pour compléter ou retirer explicitement ; seule une tuile entièrement vide est écartée. | Tests W12-04. |

## Recette initiale — trois précisions, rien d'autre
- R01 : « Laisser reposer le riz couvert pendant 5 minutes, tiroir éteint. »
- R02 : « …les réunir avec les courgettes dans le tiroir 1. Terminer en mode AIR FRY à 180 °C pendant 3 à 5 minutes. »
- R03 : « Courgettes. » ajoutée aux ingrédients, sans quantité imposée.
Comparaison automatique V0.1.2 → V0.1.3 : aucune autre différence.
Protection : la recette initiale ne sert qu'à la première utilisation ; un carnet
existant, y compris une version modifiée de cette recette, n'est jamais écrasé (testé).

## Limites restantes
- Tests navigateur/Chromium toujours impossibles dans l'environnement (téléchargement
  bloqué) ; aucun chantier disproportionné engagé, conformément à la mission.
  Les scénarios W12-01 (navigation réelle) et l'ergonomie restent à valider sur iPhone.
- La sauvegarde de sécurité reste unique (la plus récente).

## Retour arrière
V0.1.1 sur `main` (`1641b41`) et V0.1.2 sur `v0.1.2` (`0340cc8`) conservées.
La candidate ne remplace rien tant qu'elle n'est pas fusionnée après contre-recette
et accord explicite.
