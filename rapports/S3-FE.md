# S3-FE — Recette et reprise — 24 novembre 2026

## Livrables

README frontend révisé : npm ci, modes demo/API, variables, proxy, build et responsabilités d’hébergement. playwright.live.config.ts et browser-tests/live.spec.ts : lecture de l’API/MySQL réels sans mutation, comparaison de chaque titre/résumé/statut rendu aux réponses HTTP. vite.config.ts accepte une cible de proxy de test isolée. Grille de recette séparée dans RECETTE_S3.md ; synthèse dans JOURNAL_TRAVAIL_2026-11-24.md.

## Validation

15 tests Vitest, lint, build et quatre tests navigateur demo/API simulée réussis. Deux tests Edge supplémentaires sur API/MySQL réels réussis à 375 et 1440 px. L’installation npm ci, les tests, le lint, le build et les quatre tests navigateur ont aussi réussi dans une copie temporaire sans node_modules ni fichiers .env personnels. Les serveurs de test sont isolés et arrêtés à la fin des suites.

CA1 accepté techniquement pour la procédure et les deux catégories. La reprise par le webmaster lui-même n’est pas encore observée. CA2 : démo explicitement marquée, grille préparée, référence Kokorico et décision de Manel en attente. Aucun contenu réel ni accord éditorial modifié.

État local daté, sans référence Git disponible. Node v24.4.1, npm 11.5.1 ; Microsoft Edge via Playwright. Consulter le README pour les commandes exactes, depuis project_state_frontend. Proposition de commit : `docs(frontend): documenter la reprise et la recette du catalogue`.
