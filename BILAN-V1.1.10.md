# MES RECETTES AIR FRYER — Candidate V1.1.10
21 décembre 2026 — candidat ergonomique, non publié.

## Périmètre
Base exclusive : archive V1.1.9 validée, SHA-256
`d25c677de76901c592817f609519eaebd18c6bfacb695e674ce22233475bec5a`.
Référence de production : fusion PR 14, commit 675cab2f8ef12ff5be551908e2f18262957816de.
P16 est le repère de suivi choisi pour ce changement unique.

- Une pression sur « Confirmer : action réalisée » confirme l'étape affichée et passe à la suivante si elle existe.
- « Suivant » avance toujours librement sans confirmer.
- « Précédent » et la chronologie restent libres ; retoucher « ✓ Étape terminée » annule cette confirmation sans avancer.
- La confirmation de la dernière étape ne termine jamais la session. La fin demeure une décision explicite.
- Aucun changement du chronomètre, des durées prévues, de la recette, du carnet, des préférences ou des fonctionnalités au parking.

## Technique et intégrité
Une modification fonctionnelle unique du gestionnaire du bouton dans app.js ;
confirmation et position sont enregistrées ensemble via le mécanisme de
session existant, sous verrou. Les autres modifications du code concernent
uniquement la version et le cache (app.js, index.html, sw.js).
Pas de nouveau mécanisme de stockage, de repli, d'attente ou de rejeu.
Les alertes et protections V1.1.9 restent en place, y compris si
l'écriture échoue ou que son résultat est incertain. Une progression
temporaire en mémoire n'est pas une confirmation d'enregistrement durable.
Même format JSON 6, même enveloppe interne, mêmes clés de stockage ;
aucune migration supplémentaire, aucune dépendance nouvelle.
README et guide actualisés. Aucune donnée personnelle de Michel utilisée.
Les modèles JSON, icônes et manifeste restent identiques.

## Contrôles effectués
- Chromium 153 réel, émulation tactile 390 × 844, données de démonstration.
- 18 contrôles ciblés : 14/18 sur V1.1.9 (quatre écarts attendus avec la
  nouvelle logique) et 18/18 sur V1.1.10.
- 30/30 scénarios V1.1.9, 28/28 V1.1.8 et 19/19 V1.1.7 rejoués sur
  V1.1.10 : conflits, restaurations, sauvegardes, imports/exports,
  sessions, notation, hors connexion.
- 6/6 contrôles de mise à jour du cache, arrêt du serveur, redémarrage
  complet du navigateur et écriture hors connexion.
- 48/48 contrôles ciblés Mini-DOM de V1.1.6 rejoués sur V1.1.10.
- Total : 149/149 sur la candidate (101 Chromium réel, 48 Mini-DOM).
- 446/446 tests historiques rejoués sur leur référence V1.1.5, à part ;
  ils ne sont pas comptabilisés comme tests V1.1.10.
- Vérification syntaxique app.js et sw.js.
- Journaux d'exécution dans preuves/ ; scripts dans tests/.
- Limite : ce contrôle du développeur n'est pas une contre-recette
  indépendante. Les injections d'incidents sont provoquées, et le
  navigateur Chromium n'est pas équivalent à Safari/iOS sur iPhone.

## Contre-recette à demander
1. Rejouer les 18 contrôles ciblés sur Chromium réel, vérifier le code
   et les protections précédemment validées. Confirmer l'identité de
   l'archive et l'absence de changement hors périmètre.
2. Sur une PWA de test isolée, Michel vérifie uniquement :
   confirmation et avance ; retour et annulation ; Suivant sans
   confirmation ; dernière étape (pas de fin automatique) ; reprise
   après fermeture et chronomètre facultatif inchangé.
3. Ne rien publier sans autorisation explicite. La V1.1.9 demeure la
   production. Avant tout changement de production, prévoir un export
   JSON complet vérifié dans Fichiers/iCloud et fermer les autres vues.
   Retour vers V1.1.9 : mêmes données et même format (sans migration).
   Les autres évolutions restent au parking.
