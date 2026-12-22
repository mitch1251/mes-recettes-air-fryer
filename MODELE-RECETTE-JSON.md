# Modèle JSON officiel — Import d’une recette individuelle

MES RECETTES AIR FRYER, version définitive V1.0.0 (format en vigueur depuis la V0.6.0 ; champ `rating` ajouté en V0.9.0, compatible avec les anciens fichiers sans note ; inchangé dans la V1.0.0). Ce document suffit pour
générer directement une recette importable, par exemple avec ChatGPT,
sans intervention de MUSE.

Deux fichiers d’exemple, prêts à importer tels quels :

- `modele-recette-complete.json` — recette fictive complète, tous les champs illustrés ;
- `modele-recette-minimale.json` — le strict nécessaire (le titre).

## Comment importer

1. Enregistre le fichier `.json` dans Fichiers ou iCloud sur l’iPhone.
2. Dans l’application, écran **Recettes**, touche **« Importer une recette »**
   (sous « Nouvelle recette ») et choisis le fichier.
3. Vérifie la **prévisualisation** (titre, catégories, tuiles, points
   signalés), puis **« Confirmer l’import »** — ou **« Annuler »**, rien ne
   change alors.
4. La recette importée s’ouvre, avec le statut **« À tester »**, prête à
   consulter ou modifier.

L’import individuel est strictement distinct de la restauration complète
du carnet (Réglages → « Restaurer une sauvegarde ») : chaque fonction refuse
le fichier de l’autre avec un message qui oriente vers la bonne.

## Structure du fichier

```json
{
  "format": "mes-recettes-air-fryer-recette",
  "version": 1,
  "recipe": { "title": "Nom de la recette" }
}
```

`format` et `version` sont obligatoires dans cette enveloppe officielle
(un objet recette nu, sans enveloppe, est aussi toléré à l’import, mais
l’enveloppe est la forme à générer). Un seul champ est obligatoire dans
`recipe` : **`title`**. Tous les autres sont facultatifs : un champ absent
reste absent ou vide, rien n’est inventé, et les quantités libres
(« au feeling », « selon l’appétit ») sont conservées telles quelles.

## Champs de la recette (`recipe`)

| Champ | Type | Obligatoire | Valeurs / remarques |
|---|---|---|---|
| `title` | texte | **oui** | Nom de la recette, non vide. |
| `subtitle` | texte | non | Sous-titre libre. |
| `categories` | liste de textes | non | Intitulés **exacts** de catégories existantes dans le carnet (par défaut : Viandes, Volailles, Poissons et fruits de mer, Légumes, Accompagnements, Plats complets, Desserts, Autres). Une catégorie inconnue est signalée dans la prévisualisation et ignorée, jamais créée automatiquement. |
| `servings` | nombre entier | non | Nombre de personnes, de 1 à 100. |
| `totalCost` | nombre | non | Coût total estimé en euros, positif (ex. `11.5`). Le prix par personne est calculé si `servings` est aussi renseigné. |
| `status` | texte | non | `a-tester`, `testee` ou `validee` (libellés « À tester », « Testée », « Validée » tolérés). À l’import, le statut est **toujours « À tester »**, quelle que soit la valeur du fichier. |
| `cookingProgram` | texte | non | `independantes`, `sync` ou `match` (libellés « Cuissons indépendantes », « SYNC — Fin simultanée », « MATCH — Réglages identiques » tolérés). Information seulement, aucun calcul. |
| `favorite` | vrai/faux | non | `true` ou `false` (défaut `false`). |
| `rating` | nombre entier ou `null` | non | Note personnelle de 1 à 5 étoiles, ou absent/`null` pour aucune note. Jamais attribuée automatiquement ; indépendante du statut. Une valeur hors 1–5 fait refuser le fichier. Les anciens fichiers sans `rating` restent importables. |
| `lastTried` | texte ou `null` | non | Date du dernier essai, format `AAAA-MM-JJ`. |
| `nextAdjustments` | texte | non | Ajustements pour la prochaine fois. |
| `ingredients` | liste de textes | non | Une ligne par ingrédient. Groupe facultatif : une ligne `## Marinade` (ou `[Marinade]`) avant les ingrédients concernés s’affiche en sous-titre. |
| `preparation` | liste de textes | non | Une ligne par étape de préparation. |
| `tiles` | liste de tuiles | non | Réglages de cuisson, voir ci-dessous. |
| `timeline` | liste d’étapes | non | Chronologie manuelle, voir ci-dessous. |
| `vigilance` | liste de textes | non | Points de vigilance. |
| `observations` | liste de textes | non | Observations libres. |

Ne mets pas de champ `id` : un nouvel identifiant unique est toujours
attribué à l’import (celui du fichier, s’il existe, est ignoré et signalé).
Tout champ inconnu est ignoré, signalé dans la prévisualisation et non
conservé : n’invente donc pas de champs supplémentaires.

## Tuiles de cuisson (`tiles`)

Chaque tuile est un objet :

| Champ | Type | Obligatoire | Valeurs / remarques |
|---|---|---|---|
| `title` | texte | **oui** | Ex. « Tiroir 1 », « Tiroir 2 », « Poêle ». |
| `kind` | texte | non | Couleur : `beige`, `bleu`, `vert` ou `rose` (défaut `beige`). |
| `mode` | texte | non | `AIR FRY`, `ROAST`, `MAX CRISP`, `BAKE`, `REHEAT`, `DEHYDRATE`, ou un mode personnalisé libre (ex. « Feu moyen »). |
| `temp` | texte ou nombre | non | Température de cuisson en °C (ex. `"200"` ou `200`). Contrôle : nombre strictement positif, au plus 400 ; vide accepté. |
| `coreFood` | texte | non | Aliment concerné par la température à cœur (ex. « Poulet »). |
| `coreTemp` | texte ou nombre | non | Température minimale à cœur en °C (ex. `"74"`). Contrôle : nombre strictement positif, au plus 150 ; vide accepté. Distincte de la température de cuisson. |
| `lines` | liste | non | Cuissons de la tuile : objets `{ "label": "Poulet", "value": "environ 25 min" }`. |

Durées (`value`) : texte libre conservé tel quel. Les formes libres sont
toujours acceptées (« environ 25 min », « 3 à 5 min », « selon la
cuisson »). Seule une durée purement numérique (« 12 min ») est contrôlée,
et elle doit être strictement positive : « -5 min » ou « 0 » font refuser
le fichier, avec un message explicite, sans modifier le carnet.

## Chronologie (`timeline`)

Chaque étape est un objet `{ "time": "09 min", "title": "Lancer le riz",
"text": "Verser l’eau bouillante sur le riz." }`. Les trois champs sont des
textes facultatifs ; `time` peut être une durée, un intervalle
(« 30 à 35 min ») ou une condition (« Lorsque le poulet est cuit »).
Aucune chronologie n’est générée ni calculée automatiquement.

## Sécurité de l’import

- Fichier invalide (JSON illisible, titre manquant, température ou durée
  invalide, valeur inconnue) : refusé avec un message court, carnet inchangé.
- Sauvegarde complète du carnet présentée par erreur : refusée, avec
  orientation vers Réglages → « Restaurer une sauvegarde ».
- Doublon potentiel (même titre qu’une recette existante ou de la
  corbeille) : signalé dans la prévisualisation ; l’import ajoute une
  recette distincte, sans écrasement automatique. À toi de confirmer ou
  d’annuler.
- Catégories inconnues : signalées et ignorées, jamais créées.
- Échec d’enregistrement : carnet inchangé, message clair, réessai ou
  annulation possibles depuis la prévisualisation.
- Fonctionne hors connexion, aucun envoi de données.

## Consigne type à donner à ChatGPT

> Génère un fichier JSON d’une seule recette pour l’application
> « MES RECETTES AIR FRYER », exactement dans cette enveloppe :
> `{ "format": "mes-recettes-air-fryer-recette", "version": 1, "recipe": { … } }`.
> Champs autorisés dans `recipe` : title (obligatoire), subtitle,
> categories (intitulés exacts parmi : Viandes, Volailles, Poissons et
> fruits de mer, Légumes, Accompagnements, Plats complets, Desserts,
> Autres), servings, totalCost, rating (entier de 1 à 5 ou absent),
> cookingProgram (`independantes`, `sync`
> ou `match`), ingredients (groupes en lignes `## Nom`), preparation,
> tiles (title obligatoire, kind beige/bleu/vert/rose, mode, temp,
> coreFood, coreTemp, lines label/value), timeline (time/title/text),
> vigilance, observations. Températures de cuisson entre 1 et 400 °C,
> températures à cœur entre 1 et 150 °C, durées libres acceptées
> (« environ 25 min »). N’ajoute aucun champ inconnu, aucun `id`.
> Réponds uniquement avec le JSON, sans commentaire.

En V1.2.5, estimatedTotalMinutes est un champ facultatif de la recette. Indiquer un entier strictement positif en minutes ou omettre la clé. Les anciens lecteurs stricts peuvent refuser le carnet enrichi.
