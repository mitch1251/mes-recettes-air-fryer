# MES RECETTES AIR FRYER — V0.6.2 PWA (candidate)
## Bilan — Correctif W60-02 résiduel

Base exclusive : V0.6.1 candidate (correctifs W60-01 à W60-03, branche
`v0.6.1`, commits `178ef5a` et `017b9a9`) ; `main` reste la V0.5.1
publiée (`8a5bbd6`) et GitHub Pages est inchangé. Candidate sur branche
distincte `v0.6.2`, créée depuis `v0.6.1` ; publication uniquement après
autorisation explicite de Michel. Uniquement la réserve résiduelle
W60-02 : aucune autre évolution, aucune refonte, aucun nouveau
mécanisme. Format de données 5, ergonomie de l’import, modèles JSON
officiels, identité graphique, clé de stockage et hors connexion
conservés.

## Réserve résiduelle W60-02

Lorsqu’un import présente un état d’écriture incertain — écriture faite
mais relecture de vérification échouée, recette peut-être déjà
enregistrée dans le stockage alors que le carnet en mémoire est encore
l’ancien — les boutons de navigation inférieure Recettes et Réglages
permettaient de quitter la prévisualisation, puis d’écraser la recette
importée par une écriture concurrente partant de l’ancien carnet en
mémoire, par exemple un deuxième import.

## Reproduction avant (V0.6.1)

Scénario exercé sur la référence V0.6.1 incluse dans l’archive, sur un
carnet fictif de deux recettes, trois catégories et une recette en
corbeille : import d’une première recette, échec de relecture après
écriture (état incertain, recette présente dans le stockage, absente en
mémoire), navigation inférieure vers Réglages puis Recettes — les deux
écrans s’ouvrent — deuxième import confirmé depuis l’ancien carnet en
mémoire. Résultat : le stockage contient les deux recettes du carnet et
la deuxième recette importée, mais la première recette importée a
disparu, écrasée silencieusement.

Cause : l’état d’incertitude existant (`pendingImport.writeUncertain`)
ne gardait que la confirmation et l’annulation de l’import ; la
navigation inférieure, les autres écrans et les autres chemins
d’écriture l’ignoraient.

## Correction

Réutilisation de l’état d’incertitude existant, sans mécanisme nouveau :
tant que `pendingImport.writeUncertain` est présent, c’est-à-dire tant
que la relecture n’a pas constaté l’état réel du carnet,

- la navigation inférieure Recettes/Réglages est bloquée, avec un
  message clair ramenant à la prévisualisation et à la relecture ;
- les autres écrans (accueil, fiche, Réglages, modification,
  récupération) renvoient de même à la prévisualisation ;
- toute écriture concurrente est empêchée : deuxième import,
  restauration complète, nouvelle recette ou modification
  (`saveDraft`), corbeille, catégories, favori, relance de migration,
  boutons de réessai d’enregistrement — et, en filet de sécurité,
  `saveData`, par lequel passent toutes les écritures du carnet, refuse
  toute écriture pendant l’incertitude. La confirmation d’import
  elle-même n’est pas concernée : elle ne réécrit qu’après constat par
  relecture, état incertain alors levé, avec le même identifiant et
  sans doublon, comme en V0.6.1 ;
- le chemin de résolution reste visible et utilisable sur la
  prévisualisation : « Relire le carnet et vérifier » et « Annuler
  après relecture », réessayables si la relecture échoue encore —
  l’utilisateur n’est pas piégé, il reste simplement sur la
  prévisualisation jusqu’au constat.

Une fois l’état réel constaté par relecture (recette présente, ou
absente prouvée), l’incertitude est levée et la navigation comme les
écritures redeviennent normales.

## Preuve après (V0.6.2)

Même scénario, même carnet fictif : import, échec de relecture après
écriture, navigation Recettes puis Réglages bloquée avec message, la
prévisualisation incertaine reste affichée ; deuxième import tenté
pendant l’incertitude, refusé sans remplacer la prévisualisation ni
toucher au stockage ; relecture encore impossible, on reste sur la
prévisualisation et on peut réessayer ; stockage redevenu lisible,
relecture constatant la première recette déjà enregistrée, navigation
de nouveau libre, deuxième import mené à bien. Résultat : les deux
recettes importées sont conservées, chacune en un seul exemplaire,
ainsi que les deux recettes, les catégories et la corbeille du carnet
fictif, intégralement préservées.

Écritures concurrentes vérifiées pendant l’incertitude : favori,
placement en corbeille, création de catégorie, restauration complète
et enregistrement direct sont empêchés, stockage et mémoire inchangés ;
après constat, navigation Réglages/Recettes et écriture (favori)
fonctionnent de nouveau. Annulation après constat également vérifiée :
navigation bloquée avant, annulation par relecture montrant la recette
déjà enregistrée, puis navigation libre, recette conservée sans
doublon.

## Tests

240 tests automatiques réussis (`node tests/tests-v0.6.2.js`, archive
autonome, chemins relatifs) : les 236 tests de la V0.6.1 réexécutés —
seules les assertions de version/cache adaptées à la V0.6.2, aucune
assertion de sécurité affaiblie, garde anti-doublon et tests rendus
W30-01/W50-01 verts — plus 4 tests W60-02 résiduel sur interface rendue
et gestionnaires réels, boutons de navigation inférieure compris :
1 preuve « avant » sur la référence V0.6.1 incluse dans l’archive (elle
démontre l’écrasement sur la base) et 3 preuves « après » sur la
candidate. Suite réexécutée depuis une extraction propre du ZIP livré
(voir rapport de livraison).

Limite signalée simplement : essai dans un navigateur réel tenté, mais
aucun navigateur n’est disponible dans cet environnement ; les preuves
reposent donc sur la simulation fidèle — interface rendue, événements
réels dispatchés, parcours complet. Aucune validation iPhone n’est
prétendue.

## Reste à valider par Michel sur iPhone

Après publication autorisée : import normal des deux modèles, inchangé ;
ses deux recettes, ses catégories et sa corbeille inchangées après
import ; hors connexion. L’état d’écriture incertain est un scénario de
simulation, difficilement provoquable à la main sur iPhone ; si la
prévisualisation annonce un jour un enregistrement incertain, la
navigation restera bloquée jusqu’à la relecture, comme prévu.

## Retour arrière

Format 5 et clé de stockage inchangés : revenir à la V0.5.1 publiée
(branches conservées) relit le carnet, recettes importées comprises,
sans perte ni migration ; seul l’import individuel disparaît. Fichiers
pour la future branche `v0.6.2` (créée depuis `v0.6.1`) : `app.js`,
`sw.js`, `README.md` modifiés, ajout de `BILAN-V0.6.2.md`, suppression
de `BILAN-V0.6.1.md` ; `index.html`, `manifest.webmanifest`, `icons/`
et les modèles JSON officiels (`modele-recette-complete.json`,
`modele-recette-minimale.json`, `MODELE-RECETTE-JSON.md`) strictement
inchangés ; tests et preuves hors dépôt comme aux missions précédentes.
