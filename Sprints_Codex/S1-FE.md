# S1-FE · Montrer les deux catégories et les projets en cours issus de l’API.

## A. En-tête
S1-FE | E1/E2 · US01, US02 | Lot local project_state_frontend | Dépendance : S1-DB et S1-BE. Relever branche, versions, migrations et tests présents avant intervention. Exécution : Codex dans VS Code. Revue : Nike.

## B. Contexte
Ouvre app_project_state_lab_vivant. Lis Gouvernance_Scrum_TVC22.md et les rapports amont disponibles. Vérifie l’état réel. Le public consulte les projets actifs et terminés du Lab vivant. Présentation prévue le 21 novembre 2026.

## C. Gouvernance
Travaille localement. Nike relit le code et effectue personnellement staging, commits et push. Aucun commit, push, PR, changement d’identité Git ou déploiement par Codex. Préserve le travail existant. Décris honnêtement l’assistance dans le rapport.

## D. Objectif
Montrer les deux catégories et les projets en cours issus de l’API.

## E. Valeur pour TVC22
Le visiteur doit pouvoir distinguer l’activité actuelle des réalisations passées. Le webmaster doit pouvoir reproduire le comportement lors de la reprise.

## F. Périmètre
Modifie uniquement project_state_frontend/, ses tests et son guide, ainsi que le rapport de ce lot dans rapports/. Crée le répertoire si nécessaire. Contrat partagé : GET /api/projects?status=en_cours ou status=termine. Réponse 200 sous la forme {"projects":[{"id":1,"title":"Projet de démonstration","summary":"Description fictive","status":"en_cours"}]}. Liste vide : {"projects":[]}. Statut absent ou inconnu : 400. Lecture MySQL indisponible : 503. Les erreurs renvoient {"error":{"message":"…"}} avec un message public en français. Ordre stable par id croissant. Les libellés affichés sont En cours et Terminés. La mise à jour de statut pour la démo utilise la base de test. Le site public reste en lecture seule.

## G. Hors périmètre
Publication GitHub, intégration WordPress, interface d’administration, authentification et modification du travail des autres lots.

## I. Livrables
1. État initial : inspecte fichiers, scripts, outils, branche et résultats des tests disponibles. Note toute absence.
2. Implémentation : Initialiser React + Vite + TypeScript. Installer Redux Toolkit, React Redux, Vitest, jsdom et React Testing Library. Configurer le proxy /api vers Node. Construire une esquisse basse fidélité puis les composants Catalogue, NavigationStatut et CarteProjet. Monter le store via Provider, stocker statut sélectionné et cycle idle/loading/succeeded/failed. Montrer En cours actif et Terminés comme aperçu identifié si S2 reste à faire. Rendu conditionnel et clés stables. Ajouter scripts dev, lint, build, test:run.
3. Vérifications : Tester reducer et sélecteur, puis render avec un store neuf et Provider. Simuler la réponse réseau dans ce test de composant. Vérifier l’apparition du titre par rôle, la disparition de l’indication de chargement et l’exclusion du projet terminé. Lancer aussi React, Node et MySQL ensemble et ouvrir la page. Montrer la requête et une capture du projet actif.
4. Restitution : documente les commandes exactes et propose un libellé de commit que Nike pourra utiliser.

## J. Définition de terminé
- [ ] Objectif observé et critères ci-dessus vérifiés.
- [ ] Tests du lot et tests existants rejoués. Échecs antérieurs et nouveaux distingués.
- [ ] Guide reproductible, fichiers modifiés et preuves consignés.
- [ ] État du lot transmis à Nike pour revue et démonstration intégrée.

## K. Risque et contrôle
Présentation Kokorico indisponible. Garder l’esquisse provisoire et consigner les écarts à examiner avec Manel.

## N. Restitution
Écris rapports/S1-FE.md. Indique chemin du lot, diff résumé, versions, commandes exécutées, résultats attendus et observés, tests réussis/échoués/non exécutés, limites et décision attendue de Nike. Si une dépendance manque, termine le travail indépendant et identifie la preuve manquante. N’annonce aucun résultat de test sans exécution.

## O. Cap et suite
Amont : S1-DB et S1-BE, à vérifier à l’ouverture. Présent : Montrer les deux catégories et les projets en cours issus de l’API. Suite : Nike rejoue la démo S1. S2-FE complète le parcours.

## Anticipations
Transmets le contrat et les limites au lot suivant. Garde toute extension produit dans le backlog.
