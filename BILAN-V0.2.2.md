# MES RECETTES AIR FRYER — V0.2.2 PWA (candidate)
## Bilan succinct — Mission 6 : correctif W21-01

Base exclusive : V0.2.1 (branche `v0.2.1`, commits `394a46e`/`c3f9952`).
Candidate sur la branche `v0.2.2` ; V0.1.3 officielle et GitHub Pages inchangés.
Aucune autre modification fonctionnelle, technique ou ergonomique.

## W21-01 — Migration interrompue mais écriture toujours autorisée
Constat confirmé et reproduit sur la V0.2.1 (`preuves/avant-v0.2.1.txt`) :
après échec de la sauvegarde préalable, l'original restait intact, mais une
activation de favori le remplaçait sans sauvegarde préalable.

Correction minimale : un état « migration bloquée » interdit toute écriture du
carnet tant que la sécurisation n'a pas réussi. L'échec est affiché en bandeau
avec un bouton « Relancer la migration sécurisée » ; la relance refait la
sauvegarde préalable, puis écrit le carnet migré avec vérification. Aucune
réinitialisation automatique, données originales intégralement préservées.

Preuve après (`preuves/tests-v0.2.2.txt`) : reproduction des 8 étapes du test
indépendant — carnet V0.1.3 valide, échec volontaire de la sauvegarde
préalable, original intact, favori et enregistrement tentés et bloqués sans
aucune écriture, stockage rétabli, migration relancée et réussie avec
sauvegarde préalable présente, écritures de nouveau autorisées.

## Tests
106 tests automatiques réussis : les 101 précédents réexécutés + 5 scénarios
W21-01. Archive autonome, chemins relatifs, références V0.1.1 à V0.2.1
incluses, commande unique `node tests/tests-v0.2.2.js`, portabilité vérifiée
en copie vierge. Simulation des parcours, pas un navigateur réel.
