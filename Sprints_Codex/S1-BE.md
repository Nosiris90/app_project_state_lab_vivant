# S1-BE · Servir les projets actifs depuis MySQL sur une route de lecture.

## A. En-tête
S1-BE | E2 · US02 | Lot local project_state_backend | Dépendance : S1-DB. Relever branche, versions, migrations et tests présents avant intervention. Exécution : Codex dans VS Code. Revue : Nike.

## B. Contexte
Ouvre app_project_state_lab_vivant. Lis Gouvernance_Scrum_TVC22.md et les rapports amont disponibles. Vérifie l’état réel. Le public consulte les projets actifs et terminés du Lab vivant. Présentation prévue le 21 novembre 2026.

## C. Gouvernance
Travaille localement. Nike relit le code et effectue personnellement staging, commits et push. Aucun commit, push, PR, changement d’identité Git ou déploiement par Codex. Préserve le travail existant. Décris honnêtement l’assistance dans le rapport.

## D. Objectif
Servir les projets actifs depuis MySQL sur une route de lecture.

## E. Valeur pour TVC22
Le visiteur doit pouvoir distinguer l’activité actuelle des réalisations passées. Le webmaster doit pouvoir reproduire le comportement lors de la reprise.

## F. Périmètre
Modifie uniquement project_state_backend/, ses tests et son guide, ainsi que le rapport de ce lot dans rapports/. Crée le répertoire si nécessaire. Contrat partagé : GET /api/projects?status=en_cours ou status=termine. Réponse 200 sous la forme {"projects":[{"id":1,"title":"Projet de démonstration","summary":"Description fictive","status":"en_cours"}]}. Liste vide : {"projects":[]}. Statut absent ou inconnu : 400. Lecture MySQL indisponible : 503. Les erreurs renvoient {"error":{"message":"…"}} avec un message public en français. Ordre stable par id croissant. Les libellés affichés sont En cours et Terminés. La mise à jour de statut pour la démo utilise la base de test. Le site public reste en lecture seule.

## G. Hors périmètre
Publication GitHub, intégration WordPress, interface d’administration, authentification et modification du travail des autres lots.

## I. Livrables
1. État initial : inspecte fichiers, scripts, outils, branche et résultats des tests disponibles. Note toute absence.
2. Implémentation : Vérifier Node/npm avant installation locale. Initialiser Express et mysql2 avec pool configurable, .env.example sans secret, modèle Project, route et contrôleur séparés. Exposer le contrat commun pour les deux statuts. Prévoir start, dev, test:unit et test:integration. Éviter toute connexion au chargement des modules de test.
3. Vérifications : Tester le contrôleur avec modèle simulé (actif, statut invalide, erreur). Tester la route HTTP avec Supertest et MySQL de test réel (deux statuts présents, seul le demandé revient, JSON conforme). Fournir requête de démonstration et réponse observée.
4. Restitution : documente les commandes exactes et propose un libellé de commit que Nike pourra utiliser.

## J. Définition de terminé
- [ ] Objectif observé et critères ci-dessus vérifiés.
- [ ] Tests du lot et tests existants rejoués. Échecs antérieurs et nouveaux distingués.
- [ ] Guide reproductible, fichiers modifiés et preuves consignés.
- [ ] État du lot transmis à Nike pour revue et démonstration intégrée.

## K. Risque et contrôle
Une simulation peut masquer une erreur SQL. Exécuter aussi le test HTTP contre le vrai schéma S1-DB.

## N. Restitution
Écris rapports/S1-BE.md. Indique chemin du lot, diff résumé, versions, commandes exécutées, résultats attendus et observés, tests réussis/échoués/non exécutés, limites et décision attendue de Nike. Si une dépendance manque, termine le travail indépendant et identifie la preuve manquante. N’annonce aucun résultat de test sans exécution.

## O. Cap et suite
Amont : S1-DB, à vérifier à l’ouverture. Présent : Servir les projets actifs depuis MySQL sur une route de lecture. Suite : S1-FE lit la route via le proxy Vite.

## Anticipations
Transmets le contrat et les limites au lot suivant. Garde toute extension produit dans le backlog.
