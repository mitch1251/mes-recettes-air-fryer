# MES RECETTES AIR FRYER — Candidate V1.1.7
**20 décembre 2026 — Corrective non publiée — contre-recette indépendante à effectuer.**

## Origine et périmètre
Base exclusive : `MES_RECETTES_AIR_FRYER_V1.1.6_PWA.zip` (Bibliothèque ChatGPT), SHA-256 `c226d72aff96b6c56ecea17f53b1171b96cc02ac72a63d7951a99d0828aaae17`.
Analyse du rapport et de l'archive de preuves de WORK V1.1.6. Conservation du verrou natif unique sans attente ni repli et de l'enveloppe atomique existante. Aucune nouvelle fonction, dépendance, serveur, migration du format public JSON 6 ou refonte. Pas de modification GitHub ni de publication.

## Corrections apportées
- **C01 — Brouillon** : référence immuable de la recette au début de la saisie ; une modification intermédiaire du carnet (favori, note, corbeille, autre vue) ne réautorise jamais l'écriture d'un brouillon obsolète. La saisie conservée ne peut être écrasée par une autre ouverture sans décision explicite ; aucun geste rejoué ni fusion automatique.
- **M04 — État incertain** : les opérations courantes travaillent sur une copie de travail et n'adoptent le résultat en mémoire qu'après validation de l'écriture et relecture. Le brouillon reste présent si son enregistrement échoue ; si une écriture avait réellement abouti mais était devenue incertaine, le prochain geste exige la relecture. Pas d'export du carnet courant depuis un état non vérifié, ni d'effet différé d'une opération de corbeille refusée. Avertissement persistant jusqu'à clarification.
- **C02 — Sauvegardes** : une action de restauration ou d'export liée à une copie affiche puis contrôle l'identité exacte de celle-ci ; si elle a changé, aucun fichier ni restauration et la vue est rafraîchie. Les anciennes sauvegardes format 5 et leurs équivalents migrés format 6 ne comptent pas deux fois dans l'historique ; les octets originaux des copies conservées restent intacts. Conservation de l'écriture groupée du carnet et des historiques, sans nouvelle stratégie de repli.
- **Session cuisine** : réessai d'enregistrement impossible avant relecture du vrai carnet et si la session n'est plus compatible avec la recette. Reprise avec remise à zéro des coches ou fin de session en cas d'incompatibilité, conformément à la logique existante.
- **Cache** : ressource JavaScript versionnée, service worker V1.1.7, chargement de la génération courante sans réutiliser un ancien cache HTTP lors de l'installation ; état hors connexion associé au bon cache. Le nouveau service worker doit être activé et la page rechargée ; une ancienne page déjà ouverte n'est pas magiquement mise à jour.

## Résultats et preuves
- Les **446 tests historiques** sont rejoués sur la seule V1.1.5 de référence ; ils ne constituent pas une recette de V1.1.7. Journal : `preuves/tests-v1.1.7-historiques-v1.1.5.txt`.
- **48 contrôles ciblés** (stockage et verrous simulés, mini-DOM) de V1.1.6 rejoués sur la V1.1.7 : journal `preuves/tests-v1.1.7-regression-48.txt` ; couverture des principes C01/C02 et des corrections M01–M04.
- **19/19 contrôles réels sur la V1.1.7 contre 5/19 sur la V1.1.6** avec les mêmes scénarios (14 écarts avant, 0 après) : voir les journaux avant et après `preuves/chromium-v1.1.7-avant.txt` et `preuves/chromium-v1.1.7-apres.txt` ; navigateur Chromium 153.0.8010.0, serveur local, données fictives. Les refus ciblés de lecture sont injectés dans ce vrai navigateur ; le quota de stockage est effectivement atteint, sans simuler l'exception pour ce scénario. Vérifications sur brouillons, favoris, notes, corbeille, quotas, sauvegardes, migration historique, session cuisine et fonctionnement hors connexion.
- **Cache : 3/3 vérifications réelles.** `preuves/chromium-v1.1.7-cache.txt` — serveur volontairement configuré avec un cache HTTP long ; l'ancienne génération est chargée, le service worker mis à jour puis attendu jusqu'à activation, et la V1.1.7 est vérifiée après rechargement hors connexion, y compris les réglages. Les en-têtes de GitHub Pages et le comportement de la PWA réelle iOS restent non testés.

Rejouer depuis une extraction isolée :

```sh
node tests/replay-v1.1.5.js
node tests/tests-v1.1.6.js
export CHROMIUM=/chemin/vers/chromium
python tests/contre-recette-v1.1.7.py
python tests/cache-v1.1.7.py
```

Les scripts Python nécessitent Playwright pour les tests uniquement, pas pour l'application. L'archive d'origine V1.1.6 peut être passée comme argument au premier script Python afin de comparer le comportement avant/après. Aucun profil ni carnet personnel utilisé.

## Intégrité de la livraison
Les fichiers de fonctionnement modifiés sont `app.js`, `index.html` et `sw.js` ; les modèles JSON, icônes et manifeste sont identiques à la base. Les changements restants sont documentaires ou dans les tests et preuves. L’archive est livrée sans dépôt Git.

## Limites et protection de la production
Le prototype de verrou testé par Michel sur iPhone ne valide pas toute cette application. Aucune recette intégrale indépendante n'a encore été effectuée sur V1.1.7, ni sur Safari/iPhone physique ; la compatibilité des fonctions courantes reste à confirmer par WORK, notamment les scénarios concurrents en vrai navigateur, les redémarrages et restaurations successives. Les questions déjà mises au parking (dont impression/PDF), et le comportement du sélecteur de catégorie relevé par WORK hors périmètre, n'ont pas été modifiés. Le filtre de sauvegardes conserve deux historiques distincts conformément à la conception V1.1.6.

La disparition extérieure de l'enveloppe interne, notamment après effacement du stockage et redémarrage, peut laisser réapparaître un ancien carnet historique ; pas de garantie contre l'éviction du stockage. Les anciennes vues d'une version antérieure qui n'utilise pas le verrou ne sont pas protégées par ce verrou. Fermer les anciennes vues avant transition ; exporter une sauvegarde JSON complète datée hors application avant tout essai. Les versions antérieures ne lisent pas le nouvel emplacement interne : un retour arrière exige un export du carnet actuel vérifié puis sa restauration explicite dans l'ancienne version, pas seulement la réinstallation. Ne rien effacer en cas d'incertitude. La V1.0.1 demeure la dernière production communiquée ; aucune publication ni changement du dépôt n'a été effectué par cette livraison.

## Contre-recette WORK demandée
Sur une extraction indépendante, rejouer les cas exacts du rapport V1.1.6 et les scénarios nouveaux, y compris les deux appuis et les conflits avec changements intermédiaires dans la même vue, les refus ponctuels de lecture et les écritures à relecture incertaine, la conservation de la saisie et des données, les exports réellement téléchargés, l'identité des copies, les restaurations et répétitions après fermeture complète, le changement de version en cache. Confirmer les acquis C01/C02 et M01–M04, les fonctions validées et T01–T08 pour le mode cuisine. Distinguer preuves sous Chromium réel, simulations et limites non testées. Ne pas modifier la candidate, ne rien publier. En cas d'avis favorable, essai iPhone sur une origine de test distincte avant décision de publication.
