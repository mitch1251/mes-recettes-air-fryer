# MES RECETTES AIR FRYER — Candidate V1.1.6
**20 décembre 2026 — Livraison technique, NON publiée, à contre-recetter.**

## 1. Origine et périmètre
Base exclusive : archive MES_RECETTES_AIR_FRYER_V1.1.5_PWA.zip,
Bibliothèque ChatGPT, SHA-256 a5681d122bc241e81afa881c3833aa63f5552c99d7903b2d69cbb73a31b075ba.
Le commit communiqué par MUSE/HERMÈS est 9c699bf65709357f22940b5354a78fc3b9bbffc0 ; l'identité distante n'a pas été authentifiée par cette livraison.
C01, C02 et protection des commandes obsolètes uniquement ; préserver M01–M04, format JSON 6, toutes les fonctionnalités validées et le mode cuisine T01–T08. Pas de nouvelle fonctionnalité métier, pas de serveur, pas de dépendance. Pas de changement de l'application officielle, ni nouvelle branche GitHub créée.

## 2. C01 — stratégie unique
- Toutes écritures persistantes du carnet et de la session sous le même verrou natif exclusif « mes-recettes-air-fryer-ecriture » (ifAvailable: true).
- Aucune file d'attente et aucun mécanisme de repli d'écriture. En cas d'absence, refus, occupation : message explicite, aucun geste rejoué. Les lectures et exports fiables restent accessibles.
- Contrôle de fraîcheur du carnet et de la session, vérification de l'écriture par relecture sous le verrou. Les opérations synchrones sont courtes ; pas de verrou pendant les confirmations ni la cuisine.
- Une seule demande en cours par vue. Avant exécution : vérifier l'identité du DOM, du brouillon, de la session, de l'import, du carnet et la révision du geste ; annuler si écran, saisie ou visibilité ont changé. Conserver le brouillon lors d'un conflit ; aucune fusion automatique.
- Suppression du mécanisme d'intention et du repli sans verrou de la V1.1.5.

## 3. C02 — un enregistrement cohérent
- Enveloppe locale interne version 1 : carnet actif, jusqu'à deux historiques valides distincts, données brutes invalides séparées. Clé mes-recettes-air-fryer-carnet-atomique-v1. Tous les éléments du carnet sont mis à jour en un seul setItem sous verrou, avec relecture exacte. Les anciennes clés sont uniquement lues lors de la transition, jamais réécrites ni effacées.
- Pendant les échecs répétés d'écriture, l'ancienne enveloppe n'est pas touchée ; si setItem a réussi mais la relecture échoue, l'état est incertain, bloquer jusqu'à adoption du réel. Pas de rotation pendant un échec certain, une édition ordinaire ou une restauration au contenu identique. Lors d'un remplacement réussi : historique du carnet précédent, conservation des copies distinctes les plus récentes. Limite de deux copies valides annoncée avant confirmation ; une ancienne enveloppe invalide reste exportable comme brut, sans écrasement.
- Scénario de référence : carnet B / sauvegarde A. Trois tentatives échouées laissent B/A ; réussite vers C produit C/B/A. Trois nouveaux échecs après transition ne changent aucun octet.
- Le stockage interne est réorganisé, mais les fichiers exportés ET importés restent au format JSON 6. Les sauvegardes anciennes restent acceptées. Session hors sauvegardes. Aucun serveur/synchronisation.
- La première écriture réussie d'un ancien carnet format 6 crée l'enveloppe (transition paresseuse). Les versions anciennes ne la lisent pas. Une ancienne vue est donc à fermer avant transition. Une disparition de l'enveloppe est bloquée si la vue l'a déjà observée ; après une suppression externe suivie d'un redémarrage, une ancienne clé restante peut réapparaître. Les sauvegardes externes datées restent indispensables ; aucune garantie contre l'effacement/éviction du stockage de l'appareil.

## 4. Tests et limites
- 446/446 tests historiques reproduits sur leur base V1.1.5, via tests/replay-v1.1.5.js. Ce nombre ne représente pas des tests passés sur V1.1.6 : la suite historique invoque directement les fonctions d'écriture et suppose les anciennes clés / mécanismes, qui sont volontairement retirés.
- 48 contrôles ciblés de la candidate, incluant 40 conflits de création, 40 conflits de modification de fiches distinctes, configurations verrou absent/refusé/occupé, abandon du brouillon et mise en corbeille concurrente, session, restaurations successives, lecture et exports, import incertain et scénarios M01–M04. Mini-DOM, stockage et verrous simulés ; journaux dans preuves/.
- Aucune prétention à une recette intégrale de non-régression sur navigateur réel. Le Chromium référencé dans l'environnement de développement n'a pas son binaire ; WORK doit refaire les essais sous un vrai navigateur, y compris les gestes simultanés et les dépassements réels du quota. Le prototype V1.1 sur l'iPhone de Michel a déjà affiché le verrou disponible et réussi des écritures/refus hors connexion ; cela ne valide pas cette candidate.
- La candidate ne doit pas être installée sur le carnet officiel sans autorisation. Tester avec données fictives et origine isolée. Aucun déploiement effectué.

## 5. Consignes pour WORK
Contre-recette indépendante de la V1.1.6. Réutiliser les preuves V1.1.5 et le rapport d'expertise stratégique, sans modifier la candidate. Distinguer preuves réelles, simulées et non testées. Rejouer C01 (concurrence deux onglets : créations et modifications, verrou absent/refusé/occupé, commandes périmées, annulation/navigation/fermeture, corbeille, sessions concurrentes), C02 (pannes successives, fermeture complète/réouverture, quota réel, conservation des deux historiques, restauration des fichiers, données brutes invalides), M01–M04, ainsi que l'ensemble des usages courants, imports et exports, compatibilité JSON, mode cuisine et hors connexion. Vérifier absence de voie d'écriture hors verrou, absence de rejeu, absence de succès non vérifié, réversibilité et intégrité des fichiers. Fournir avis, scénarios, résultats et preuves. Si défaut, distinguer sa gravité et les limites de l'essai. Ne rien publier.

## 6. Retour arrière
Avant toute évolution : exporter le carnet JSON complet vérifié dans Fichiers/iCloud et fermer les anciennes vues. Si besoin de revenir à V1.0.1 : exporter le carnet actuel de la candidate, vérifier le fichier, fermer les vues, restaurer le fichier dans l'ancienne version. Les clés historiques laissées en place ne sont pas un retour arrière à jour. Pas de retour arrière automatique si le carnet courant ne peut pas être exporté de manière fiable. Ne rien effacer en cas d'incertitude. 
