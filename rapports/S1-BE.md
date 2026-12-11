# Rapport S1-BE — 21 novembre 2026

## Résultat et état initial

API Node.js/Express en lecture seule livrée après S1-FE. Le frontend utilise exactement id numérique, title, summary et status. Contrat conservé : en_cours / termine, succès { projects: [...] }, erreur { error: { message } }. Aucun nom de base choisi, aucune base, table, migration, insertion ou modification SQL exécutée. Aucun travail après le périmètre S1-BE.

Au début du lot, project_state_backend était vide. Racine sans dépôt Git : branche non applicable, aucun changement préexistant dans ce dossier. S1-FE attesté dans son rapport : lint/build réussis, 9 tests Vitest réussis et 2 tests navigateur réussis. Service frontend relu avant l’implémentation backend.

Node v24.4.1, npm 11.5.1. Dépendances installées : Express 5.3.0, mysql2 3.24.6 ; développement : Supertest 7.3.2, Oxlint 1.94.0. Versions verrouillées dans package-lock.json. Les deux installations npm backend ont signalé zéro vulnérabilité lors de leur audit automatique.

## Fichiers et choix

- package.json et package-lock.json : start, dev, lint, test, test:integration ; dépendances locales.
- .env.example : DB_HOST, DB_PORT, DB_NAME vide, DB_USER, DB_PASSWORD, HOST et PORT ; .gitignore protège .env.
- src/app.js : fabrique Express injectable, sans écoute ; src/server.js : écoute et arrêt du pool.
- src/routes/projectsRoutes.js : route GET ; src/controllers/projectsController.js : validation préalable et messages 400/503 français.
- src/models/Project.js : projection des quatre champs, requête paramétrée, ORDER BY id ASC, vérification des types compatibles frontend.
- src/db/pool.js : mysql2/promise paresseux, pas de connexion au démarrage HTTP et pas de nom de base par défaut.
- test/projects.test.js : 16 tests sans base réelle.
- test/integration/mysql.integration.js : opt-in, SELECT uniquement, comparaison du HTTP aux lignes MySQL réelles, fermeture garantie du pool.
- README.md : lancement, contrat de table à préparer manuellement, variables et procédures de test.
- Complément de vérification frontend : scripts/verify-api-unconfigured.mjs démarre Vite et Express réels sans nom de base et vérifie le rendu 503 ; capture dans rapports/preuves/S1-BE-api-503.png.

## Commandes exécutées et preuves

Installation : `npm.cmd install express mysql2`, puis `npm.cmd install -D supertest oxlint`. Scripts et tests exécutés depuis le dossier backend.

| Vérification | Attendu | Observé / dépendance |
|---|---|---|
| npm.cmd run lint | Aucun diagnostic bloquant | Réussi, sortie 0 |
| npm.cmd test | Toutes les assertions réussissent | 16/16, aucun échec ; aucune connexion MySQL |
| GET en_cours et termine | 200, statuts et tri corrects | Réussi avec modèle simulé et fixtures mixtes |
| GET liste vide | 200, projects: [] | Réussi avec modèle simulé |
| Statut absent/vide/inconnu/répété/tableau/majuscule/injection | 400 avant modèle | Huit cas réussis ; zéro appel au modèle |
| Erreur du modèle | 503 français sans détails techniques | Réussi, panne simulée |
| DB_NAME absent | 503 sans connexion | Réussi avec vrai modèle et configuration vide |
| Modèle SQL | Projection, paramètres, ORDER BY id, types | Réussi avec exécuteur mysql2 simulé ; ce n’est pas une exécution SQL |
| POST /api/projects | Pas de route d’écriture | 404 observé |
| npm.cmd run test:integration | Ignorer sans activation explicite | 1 ignoré, 0 réussi, 0 échoué ; aucun accès MySQL |
| node scripts/verify-api-unconfigured.mjs (depuis FE) | Vite → Express → erreur visible | Réussi : HTTP réel 503 sans DB_NAME, HTTP réel 400 pour filtre invalide, message rendu à 375 px, aucune carte fictive |

[Capture du mode API en erreur](preuves/S1-BE-api-503.png), inspectée visuellement : message français lisible et Réessayer au focus visible. Les processus de cette vérification ont été arrêtés automatiquement. Aucun serveur laissé volontairement en arrière-plan.

CA1 : réponse 200 et tableau vide vérifiés au niveau HTTP sur modèle simulé. Filtre et tri SQL vérifiés structurellement dans le test du modèle. **CA1 sur moteur MySQL réel reste à vérifier après préparation par Nike.**

CA2 : statuts invalides/répétés vérifiés en 400 ; panne simulée et absence de configuration vérifiées en 503, sans fuite. La panne d’un vrai moteur MySQL n’a pas été provoquée. Le parcours réel navigateur–Vite–Express a été exécuté sans connecter de base.

## Lancement PowerShell

Terminal backend :

```powershell
Set-Location 'C:\Users\Admin\Desktop\PROJET_UNIVERSITAIRE_TVC22_LAB_VIVANT\app_project_state_lab_vivant\project_state_backend'
npm.cmd ci
npm.cmd start
```

URL API : http://127.0.0.1:3001/api/projects?status=en_cours. Sans DB_NAME configuré, 503 est attendu. Le serveur accepte néanmoins les demandes HTTP.

Terminal frontend, démo indépendante :

```powershell
Set-Location 'C:\Users\Admin\Desktop\PROJET_UNIVERSITAIRE_TVC22_LAB_VIVANT\app_project_state_lab_vivant\project_state_frontend'
npm.cmd ci
$env:VITE_DATA_MODE = 'demo'
npm.cmd run dev
```

URL visiteur : http://127.0.0.1:5173. Pour tester l’API, arrêter Vite, définir `$env:VITE_DATA_MODE = 'api'`, puis relancer `npm.cmd run dev`.

## Prochain geste de Nike et lecture MySQL réelle

1. Choisir le nom de la base, démarrer XAMPP et créer personnellement la table projects dans phpMyAdmin. Contrat des colonnes décrit dans README.md : id entier unique, title texte, summary texte, status en_cours ou termine, champs non NULL.
2. Pour la recette, saisir personnellement des exemples identifiés fictifs : au moins un projet par statut, idéalement deux actifs pour exercer le tri. Aucun script de peuplement n’est exécuté par les tests.
3. Depuis le backend, créer .env sans écraser un fichier existant et renseigner ses paramètres :

```powershell
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
$env:RUN_MYSQL_INTEGRATION = '1'
npm.cmd run test:integration
Remove-Item Env:RUN_MYSQL_INTEGRATION
```

4. Le résultat attendu est 1 test réussi sur MySQL réel. Si le schéma, les droits ou les exemples manquent, corriger dans phpMyAdmin puis rejouer. Le test ne modifie rien et exige les deux statuts pour éviter un succès trompeur sur une base vide.
5. Redémarrer le backend et Vite en mode api. Comparer GET /api/projects?status=en_cours dans Network aux lignes de phpMyAdmin. Vérifier les titres, résumés, statuts et ordre ; les terminés ne doivent pas apparaître dans cette vue.
6. Relire les fichiers et choisir personnellement les opérations git add, commit et push.

## Réserves et clôture

Implémentation prête pour revue de Nike. Persistance MySQL non validée : dépendance attendue, non confondue avec les succès simulés. Validation visuelle Kokorico par Manel et contenu officiel toujours en attente côté frontend. Aucun déploiement, authentification, administration ni intégration WordPress.

Proposition de commit : `feat(backend): ajouter la lecture des projets avec Express mysql2 et tests S1`.

Codex n’a exécuté aucune opération Git d’écriture. Arrêt du développement après S1-BE ; décision de clôture conservée par Nike.
