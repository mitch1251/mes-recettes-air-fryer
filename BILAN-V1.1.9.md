# MES RECETTES AIR FRYER — V1.1.9 candidate (20/12/2026)

**Non publiée.** Base exclusive : archive MES_RECETTES_AIR_FRYER_V1.1.8_PWA.zip,
SHA-256 8c9464ea997ab374b3b55b0d5f78a9215699d8098230ab46f470f76ef60c5c21.
Analyse du rapport WORK V1.1.8, trois corrections autorisées par Michel.

## Corrections et preuves

| Périmètre | Avant (V1.1.8) | Après (V1.1.9) |
|---|---|---|
| Bandeau fixe de refus | Un appui au point x=108,42 / y=35,75 touche la suppression derrière le texte ; 3 tuiles deviennent 2 après Enregistrer. Un autre appui déclenche le mode cuisine. | Le bandeau intercepte le geste ; bouton Fermer le message, zone tactile 44 px, zone scrollable si nécessaire. Les 3 tuiles et leurs champs sont préservés après enregistrement et dans les deux exports. Aucun lancement involontaire du mode cuisine. |
| C02, copies restaurables | Carnet B2 et copie B1 structurellement valides mais réglage hérité 500 °C en corbeille ; copie A compatible. Restaurer D évince A. Les deux copies restantes sont exportables mais non restaurables telles quelles. | B2 et A conservés, A restaurable via le bouton après rechargement. C10 partagé avec la restauration, actif et corbeille. Les copies incompatibles sont signalées et exportables, sans bouton de restauration ni assouplissement de la validation. |
| Session, résultat incertain | Écriture de la progression faite, relecture en échec ; message d'échec et bouton Réessayer ; sur la fiche ingrédient, pas de relecture visible immédiatement. Lecture ponctuelle du carnet échouée avant geste annoncée comme changement dans une autre vue. | Carte immédiate indiquant que la modification a peut-être été enregistrée, Relire la session, aucun rejeu ; une seule écriture constatée. Six gestes contrôlés (suivant, précédent, terminer étape, chronomètre, chronologie, ingrédient). Lecture avant geste distinguée du conflit réel. |

Tests dans un Chromium réel 153.0.8010.0, fenêtre mobile 390 × 844,
appuis tactiles réels, carnet fictif. Pannes de lecture injectées
explicitement dans Storage et données héritées fictives injectées pour C02.
Le conflit de bandeau utilise le véritable verrou natif. Aucune recette
personnelle consultée. Les tuiles sont comparées champ par champ hors
identifiants internes régénérés par l'éditeur existant.

- 30/30 contrôles ciblés après correction ; 13/27 avant (14 écarts ; trois
  vérifications conditionnelles ne sont possibles qu'après correction).
- 19/19 scénarios Chromium V1.1.7, dont quota réel et session concurrente.
- 28/28 scénarios Chromium V1.1.8, dont C10 actif/corbeille et import incertain.
- 6/6 contrôles de mise à jour V1.1.8 → V1.1.9, cache, arrêt serveur,
  fermeture navigateur puis réouverture et écriture hors connexion.
- 48/48 contrôles ciblés de la logique V1.1.6 (Mini-DOM, pannes/verrous simulés).
- 446/446 tests historiques rejoués sur la base historique V1.1.5.
  Ils ne constituent pas 446 tests de la candidate actuelle.

Journaux complets sous preuves/, scripts reproductibles sous tests/.
Exécuter les scripts Python avec CHROMIUM pointant vers un exécutable
Chromium disponible ; aucun serveur externe nécessaire.

## Décisions et limites

Le carnet remplacé est toujours prioritaire. Parmi les deux copies
précédentes, la plus récente est conservée sauf si elle est incompatible
avec C10 et que l'autre est compatible. Si aucune copie compatible
n'existe, deux copies exportables sont conservées et qualifiées comme
telles. Cette politique n'ajoute pas de troisième sauvegarde. Aucun
effacement de copie en cas de refus d'écriture. En cas de succès,
l'historique reste limité à deux valeurs distinctes : exporter hors de
l'application les copies importantes avant restauration.

Verrou exclusif unique sans attente, sans repli, enveloppe atomique
interne et format public JSON 6 inchangés. Aucune migration nouvelle,
aucun serveur, aucune dépendance ajoutée. Aucune modification du
fonctionnement SYNC, des recettes personnelles, ni des aides de saisie
P15 inscrites au parking. Aucun changement sur GitHub ou en production.
V1.0.1 est la dernière production communiquée, non revérifiée ici.

Les réserves non retenues (catégories affichées périmées, suppression
d'une catégorie pendant édition, noms d'export identiques, impression,
cache incomplet, coexistence ancienne version non coopérante, éviction
du stockage) restent hors périmètre. Une sauvegarde JSON complète datée
dans Fichiers/iCloud reste indispensable. Les données et copies
internes ne sont pas une sauvegarde externe indépendante.

## Contre-recette indépendante avant toute publication

WORK doit repartir de l'archive V1.1.9, avec le rapport et les preuves
V1.1.8, vérifier les trois corrections ciblées, l'intégrité, le non-rejeu,
les régressions et les conflits natifs. Vérifier également C02 avec
pannes successives, fermeture complète et quota, puis restauration
réelle d'A. Ne pas modifier le produit. Confirmer les réserves restantes
sans étendre le périmètre. Les tests ici n'ont pas réexécuté l'intégralité
des conflits de l'audit indépendant ni testé Safari/iPhone physique.
Essai sur une PWA isolée puis autorisation explicite de Michel avant
toute publication. Retour vers V1.0.1 seulement via export vérifié,
fermeture de toutes les vues et restauration de ce fichier.
