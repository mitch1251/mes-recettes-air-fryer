# MES RECETTES AIR FRYER — V0.9.2 PWA (corrective lot 6)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Candidate corrective V0.9.2, base exclusive candidate V0.9.1 (lot 6 :
A09 notation personnelle et G01 liste de courses, base V0.8.1 publiée et
officiellement validée par Michel). Un seul correctif et rien d’autre :
le résiduel W90-01 concernant les exports. Si le carnet original n’a pas
pu être lu au démarrage, les écritures depuis les données provisoires
étaient déjà bloquées (V0.9.1) ; désormais tout export du carnet courant
ou d’une recette — sauvegarde JSON complète, export individuel, fiche
imprimable partagée ou aperçu d’impression — exige aussi une relecture
réussie et l’adoption du véritable carnet, sans rejeu automatique de
l’export tenté : jamais de sauvegarde provisoire ou incomplète présentée
comme fiable. L’export brut de récupération et l’export des véritables
sauvegardes de sécurité, qui exportent des données réelles déjà
préservées, restent disponibles tels quels.
Impression et génération PDF maintenues au parking, sans retouche hors
non-régression. Aucune autre évolution fonctionnelle avant la V1.0.0.

- **A09 — Notation personnelle** : notation facultative de 1 à 5 étoiles
  sur chaque fiche, présentation tactile et discrète. Toucher une étoile
  attribue ou modifie la note ; réappuyer sur l’étoile courante la retire.
  La note s’affiche sur la fiche et sur la carte de la recette. Aucune note
  n’est attribuée automatiquement — recettes existantes, nouvelles,
  dupliquées et importées sans note restent sans note — et la notation est
  indépendante du statut À tester/Testée/Validée. Elle est conservée lors
  des modifications, de la mise en corbeille et de la restauration, et
  incluse dans la sauvegarde JSON complète comme dans l’export individuel.
- **G01 — Liste de courses** : bouton « Liste de courses » sur chaque
  fiche, liste générée à partir des ingrédients de cette recette
  uniquement. Quantités libres et groupes d’ingrédients conservés tels
  quels, grandes cases à cocher tactiles. « Copier les achats restants »
  copie uniquement les articles non cochés, en texte simple avec les
  groupes encore concernés ; si la copie automatique est indisponible,
  la liste est affichée sélectionnée pour copie manuelle. Cocher ne
  modifie jamais la recette originale ni le carnet : les coches vivent
  pendant la session seulement et repartent à zéro après avoir quitté
  la fiche. Recette sans ingrédients : message simple, aucun blocage.

Anti-usine-à-gaz : aucune gestion des stocks, aucun catalogue de produits,
aucun regroupement de plusieurs recettes, aucun recalcul des quantités ni
des prix, aucune nouvelle dépendance, fonctionnement hors connexion et
identité graphique existante conservés.

## Format de données 6 et retour arrière

La notation ajoute le champ `rating` (vide, ou entier de 1 à 5) à chaque
recette. Le validateur strict refusant les champs inconnus, le carnet passe
au **format 6** par le mécanisme de migration sécurisée existant :
préservation préalable du carnet original dans la sauvegarde de sécurité,
validation des données migrées, blocage des écritures en cas d’échec ou
d’incertitude, aucune perte silencieuse, aucune note inventée pendant la
migration. Les anciennes sauvegardes aux formats 1 à 5 restent acceptées
en restauration et migrées de la même façon. L’import individuel JSON
accepte le champ facultatif `rating` ; les anciens fichiers sans note
restent importables, avec le statut « À tester » forcé comme avant.

Retour arrière vers la V0.8.1 publiée : elle ne sait pas lire le format 6
et affichera l’écran de récupération sans écraser les données. Pour
revenir réellement en arrière, restaurer la sauvegarde pré-migration au
format 5 (sauvegarde de sécurité ou sauvegarde JSON exportée avant la
mise à jour) : les recettes sont préservées, mais les notes saisies
depuis la V0.9.0/V0.9.1/V0.9.2 — et toute modification postérieure à cette sauvegarde —
seront perdues. Penser donc à exporter une sauvegarde JSON avant la
première ouverture de la V0.9.0/V0.9.1/V0.9.2.

Mode cuisine du lot 5 intégralement préservé : ingrédients et étapes à
cocher en session, mode étape par étape, maintien facultatif de l’écran
allumé pendant le mode cuisine uniquement.

Import individuel JSON : bouton « Importer une recette » sous
« Nouvelle recette », sélection depuis Fichiers ou iCloud,
prévisualisation simple, confirmation, puis ouverture de la recette
importée avec le statut « À tester ». Catégories associées par intitulé
exact sans création automatique, identifiants externes ignorés et
signalés, doublons potentiels signalés sans écrasement, nouvel
identifiant unique, fichiers invalides refusés sans modifier le carnet,
état d’écriture incertain résolu par relecture avant toute navigation ou
écriture concurrente. L’import individuel est strictement distinct de la
restauration complète du carnet.

Modèle JSON officiel, pour générer des recettes compatibles (par exemple avec
ChatGPT) sans intervention de MUSE :

- `modele-recette-complete.json` — recette fictive complète, prête à importer ;
- `modele-recette-minimale.json` — modèle minimal valide (titre seul) ;
- `MODELE-RECETTE-JSON.md` — documentation concise des champs obligatoires,
  facultatifs et valeurs autorisées, avec consigne type pour ChatGPT.

Assistance à la cuisson du lot 3 conservée : programmation facultative des
cuissons (information seulement), température cible à cœur facultative par
tuile, contrôles élémentaires C10/W50-01 sur les champs structurés, durées
libres toujours préservées. Aucune refonte, aucun serveur, aucune
intelligence artificielle embarquée, aucun import multiple.
Fonctionnement hors connexion. Préparée sur une branche distincte ;
publication uniquement après contre-recette indépendante et autorisation
explicite de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
