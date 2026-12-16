# MES RECETTES AIR FRYER — V0.5.0 PWA (candidate)
## Bilan synthétique — Mission 9 : lot 3 simplifié, assistance à la cuisson

Base exclusive : V0.4.0 PWA officiellement validée par Michel le 16/12/2026
(commit de fusion `cfddf9f236de58e04fb9c7b2fe1d9bd0197f7fa8`).
Candidate sur branche distincte `v0.5.0` ; `main` et GitHub Pages inchangés.
Publication uniquement après contre-recette indépendante et autorisation
explicite de Michel. Aucune refonte, aucun framework, aucune dépendance,
aucune évolution hors des trois ci-dessous. Import individuel JSON reporté à
la prochaine mission, après validation du lot 3.

## Les trois évolutions

- **C04 — Programmation des cuissons.** Information facultative par recette,
  saisie dans « Informations générales » (à côté du statut, même nature
  d’information générale) : Non précisée / Cuissons indépendantes /
  SYNC — Fin simultanée / MATCH — Réglages identiques. Affichage discret en
  pavé bleu dans la fiche, uniquement si renseignée
  (« Programmation : SYNC — Fin simultanée »). Aucune attribution automatique
  aux recettes existantes, aucun calcul de synchronisation, aucun pilotage
  des tiroirs, aucun réglage modifié par le choix (vérifié : modes et
  températures identiques avant/après). Preuve : parcours rendu complet —
  choix SYNC, enregistrement, relecture, affichage, puis effacement et
  disparition de l’affichage.
- **C06 — Température à cœur.** Deux champs facultatifs par tuile dans
  « Réglages de cuisson » : aliment concerné et température minimale à cœur
  en °C. Affichage dans la tuile, sous la température de cuisson et
  clairement distinct d’elle, en pastille lisible :
  « À cœur : Poulet ≥ 74 °C ». Aucune température imposée, aucune sonde.
  Tuiles existantes sans le champ inchangées ; duplication, corbeille et
  sauvegarde JSON conservent l’information. Preuve : saisie rendue sur la
  tuile Tiroir 1, enregistrement, relecture, affichage vérifié avec la
  cuisson à 200 °C toujours distincte.
- **C10 — Contrôles élémentaires.** Uniquement sur les champs structurés,
  à l’enregistrement, avec message court, saisie conservée et retour à la
  rubrique « Réglages de cuisson », jamais de correction automatique :
  température de cuisson manifestement invalide, température à cœur
  manifestement invalide, durée négative ou nulle lorsqu’elle est purement
  numérique. Bornes conservatrices, justifiées : cuisson nombre strictement
  positif au plus 400 °C (au-delà, faute de frappe, aucun appareil
  domestique) ; à cœur nombre strictement positif au plus 150 °C (un aliment
  cuit à cœur reste très en dessous, l’eau bout à 100 °C) ; durée contrôlée
  seulement si elle est purement numérique (« 12 », « 12 min », « -5 min »).
  Les durées libres (« environ 25 min », « 3 à 5 min », « selon la cuisson »,
  « facultatifs ») ne sont jamais refusées ni transformées ; les valeurs
  réelles de Michel (180/240 °C, 74 °C à cœur) sont acceptées. Les textes
  libres de la chronologie ne sont pas analysés. Structure constatée en
  V0.4.0 : température de tuile en champ texte structuré, durées de lignes
  en texte libre — d’où le contrôle limité aux durées purement numériques,
  sans transformer aucun champ libre en champ contraint. Preuve : sept
  refus vérifiés (négatif, absurde, non numérique, nul) sans écriture, un
  parcours d’alerte rendu, et acceptation/préservation des durées libres.

## Format de données : choix du format 5, migration sécurisée

Éviter une migration a été évalué honnêtement et écarté : le validateur
strict refuse les champs inconnus, donc un carnet enrichi déclaré au
format 4 serait de toute façon illisible par la V0.4.0 (écran de
récupération) dès le premier champ renseigné, tout en prétendant être du
format 4. Le format 5 rend la chose explicite et honnête : `cookingProgram`
par recette, `coreFood`/`coreTemp` par tuile, tous facultatifs, jamais
inventés à la migration. Migration depuis les formats 1 à 4 par le
mécanisme sécurisé existant : original préservé dans la sauvegarde de
sécurité avant écriture, écritures bloquées en cas d’échec de sécurisation
(W21-01), recettes, catégories, favoris, corbeille et réglages intégralement
préservés. Sauvegardes JSON des formats 1 à 5 acceptées ; structures
hybrides toujours refusées (format 4 déclaré avec un champ du format 5 :
refusé, testé). Même clé de stockage, hors connexion inchangé.

## Retour arrière
Exporter d’abord le carnet au format 5. Face à des données format 5, la
V0.4.0 affiche son écran de récupération sans rien écraser (données
préservées telles quelles, export brut possible ; vérifié par test avec la
référence V0.4.0 incluse). Revenir suppose donc de restaurer, dans la
V0.4.0, une sauvegarde JSON format 4 antérieure à la migration — les
informations du lot 3 saisies depuis seraient alors perdues — ou de
réinstaller la V0.5.0, qui relit le carnet format 5 intégralement (vérifié).

## Sécurité et non-régression
Recettes personnelles jamais incluses (données fictives uniquement), aucun
réglage de la recette initiale modifié, identité graphique conservée
(pastille à cœur dans l’esprit pastel existant), `manifest.webmanifest` et
`icons/` strictement inchangés (diff vérifié). Garde anti-W30-01 : aucune
définition en double dans `app.js`/`sw.js`, aucun script inline, tests sur
interface rendue et gestionnaires réels. Version affichée V0.5.0, cache
service worker `mes-recettes-air-fryer-v0.5.0`. Fichiers modifiés pour le
dépôt : `app.js`, `index.html` (CSS pastille à cœur), `sw.js`, `README.md`,
ajout de ce bilan, suppression de `BILAN-V0.4.0.md` sur la branche ; tests
et preuves hors dépôt comme aux missions précédentes.

Périmètre exclu respecté : ni chronologie automatique, ni calcul de durées,
ni analyse de contradictions, ni minuteries, ni connexion Ninja, ni IA
intégrée, ni import individuel JSON. Préchauffage, assemblage, repos et
chronologie manuelle inchangés.

## Tests
190 tests automatiques réussis (`node tests/tests-v0.5.0.js`, archive
autonome, chemins relatifs, données fictives uniquement) : les 168 tests de
la V0.4.0 réexécutés — assertions de version/cache adaptées à la V0.5.0 et
assertions de format adaptées là où la migration vers le format 5 les
rendait caduques (cible de migration, sauvegarde format 4 genuine construite
sans les champs v5, retour arrière), aucune assertion de sécurité affaiblie,
test rendu W30-01 et garde anti-doublon toujours verts — plus 22 nouveaux
contrôles lot 3 sur interface rendue et gestionnaires réels : migration
4→5 sans invention et original sécurisé, compatibilité format 4, hybride
refusé, C04 rendu/parcours/effacement, C06 rendu/parcours, duplication,
corbeille et JSON enrichis, retour arrière V0.4.0, C10 sept refus et
acceptation des valeurs réelles et durées libres, parcours d’alerte.
Suite réexécutée depuis une copie propre extraite du ZIP livré (voir rapport
de livraison). Simulation Node du rendu et des parcours, pas un navigateur
réel (Chromium indisponible dans cet environnement) ; aucune validation
iPhone n’est prétendue.

## Reste à valider par Michel sur iPhone
Après publication autorisée : présence de ses deux recettes après migration,
choix de la programmation et son affichage discret, saisie aliment et
température à cœur au doigt et lisibilité de la pastille dans la tuile,
messages de contrôle compréhensibles sur une valeur volontairement fausse,
durées libres toujours acceptées, hors connexion.
