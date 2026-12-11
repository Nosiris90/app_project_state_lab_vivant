# S3-BE — API reproductible — 24 novembre 2026

## Livrables et environnement

README backend complété pour installation, ports, .env, XAMPP/MySQL, diagnostics HTTP et mesures avant/après. verify-catalogue.mjs vérifie le contrat par lecture HTTP. Versions : Node v24.4.1, npm 11.5.1 ; versions des dépendances verrouillées dans package-lock.json. Architecture S1 conservée : route → contrôleur → modèle → pool. Aucun fichier DB ni contenu MySQL modifié.

## Résultats et critères

CA1 : test existant test:integration exécuté avec RUN_MYSQL_INTEGRATION=1, réussi sur la base locale configurée. Les deux GET correspondent aux SELECT (id, titre, résumé, statut et ordre). Les preuves SQL fournies manuellement par Nike et la revue humaine restent à rattacher ; aucune information d’accès n’est reproduite dans le rapport.

CA2 : README distingue 200 vide, 400 invalide et 503 indisponible ; état local du 24 novembre 2026 utilisé faute de commit. npm ci et les 17 tests backend ainsi que le lint ont été rejoués avec succès depuis une copie propre sans node_modules ni .env personnel. La configuration MySQL réelle n’a pas été copiée dans cette remise de test. Les tests réels ont tourné dans le dossier de travail configuré.

## Reprise

Depuis project_state_backend : npm.cmd ci ; copier le modèle si nécessaire et renseigner les paramètres existants ; npm.cmd start. Dans un autre terminal : les deux Invoke-RestMethod du README puis node verify-catalogue.mjs. Le contrôle de santé fonctionnel est une lecture réussie ; la ligne de démarrage HTTP seule est insuffisante.

Revue Nike et essai du webmaster en attente. Aucun commit/push/déploiement. Proposition de commit : `docs(backend): préparer le diagnostic et la reprise de l’API`.
