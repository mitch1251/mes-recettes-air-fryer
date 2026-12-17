# MES RECETTES AIR FRYER — V0.6.2 PWA (candidate, correctif W60-02 résiduel)

Mon carnet personnel de recettes.

Application personnelle installable (PWA), pensée d’abord pour l’iPhone :
consultation, création et modification de recettes par rubriques, grandes tuiles
de cuisson pastel, chronologie verticale, enregistrement local, sauvegarde et
restauration JSON contrôlée avec sauvegarde de sécurité.

Correctif V0.6.2, uniquement la réserve résiduelle W60-02 : lorsqu’un
import présente un état d’écriture incertain (écriture faite, relecture de
vérification échouée), la navigation inférieure Recettes/Réglages et toute
écriture concurrente sont bloquées sur la prévisualisation tant que la
relecture n’a pas constaté l’état réel du carnet, pour ne pas écraser la
recette importée. Correctifs V0.6.1 conservés : catégories associées par
intitulé exact seul, identifiants externes ignorés et signalés (W60-01) ;
échec d’écriture distingué d’un échec de relecture, état incertain annoncé
honnêtement, réessai et annulation sécurisés par relecture sans doublon
(W60-02) ; import bloqué tant que le carnet original n’a pas été relu avec
succès (W60-03). Aucune nouvelle fonctionnalité.

Import individuel JSON (V0.6.0) : **importer une recette individuelle au
format JSON** (bouton « Importer une recette » sous « Nouvelle recette »,
sélection depuis Fichiers ou iCloud, prévisualisation simple, confirmation,
puis ouverture de la recette importée avec le statut « À tester »). Toutes les
informations gérées sont prises en charge ; catégories associées par intitulé
exact sans création automatique, doublons potentiels signalés sans écrasement,
nouvel identifiant unique, fichiers invalides refusés sans modifier le carnet.
L’import individuel est strictement distinct de la restauration complète du
carnet, et chaque fonction refuse le fichier de l’autre en orientant vers la
bonne. Format de données 5 inchangé, fonctionnement hors connexion.

Modèle JSON officiel, pour générer des recettes compatibles (par exemple avec
ChatGPT) sans intervention de MUSE :

- `modele-recette-complete.json` — recette fictive complète, prête à importer ;
- `modele-recette-minimale.json` — modèle minimal valide (titre seul) ;
- `MODELE-RECETTE-JSON.md` — documentation concise des champs obligatoires,
  facultatifs et valeurs autorisées, avec consigne type pour ChatGPT.

Assistance à la cuisson du lot 3 conservée : programmation facultative des
cuissons (information seulement), température cible à cœur facultative par
tuile, contrôles élémentaires C10/W50-01 sur les champs structurés, durées
libres toujours préservées. Aucune refonte, aucun serveur, aucune dépendance,
aucune intelligence artificielle embarquée, aucun import multiple.
Préparée sur une branche distincte ; publication uniquement après
contre-recette indépendante et autorisation de Michel.

Aucun serveur de données, aucun compte utilisateur : les recettes vivent dans
le stockage local de l’appareil.
