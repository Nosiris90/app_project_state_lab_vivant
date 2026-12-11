# Journal de travail — 24 novembre 2026

## Mandat et état initial

Compléter les volets frontend et backend des sprints 1 à 3 du catalogue TVC22, sans toucher aux sprints de base de données. Références lues : gouvernance locale et six fiches Frontend/Backend du dossier SPRINTS_PROJETS. Les sources de sprint sont restées intactes. Le frontend S1, l’API de lecture et leurs rapports existaient déjà. Aucun dépôt Git n’était présent à la racine de l’application ; référence de livraison : état local daté, sans commit créé.

Codex a proposé et écrit le code local et exécuté les contrôles. La revue de Nike, les commits et le push restent à Nike. Aucune approbation de TVC22 n’est supposée.

## Travail effectué

- Activation des catégories En cours et Terminés, badges adaptés et compteur de résultats.
- Ajout d’Actualiser ; conservation des états chargement, vide, erreur et Réessayer.
- Redux : données et état réseau par catégorie, annulation des lectures abandonnées et identifiant de dernière requête pour ignorer les réponses anciennes.
- Service API : filtre dynamique, contrôle du contrat, détection des doublons et refus d’une réponse du mauvais statut ; aucun remplacement silencieux par des fixtures.
- Backend : réponses non mises en cache, conservation du MVC et des lectures paramétrées existantes.
- Tests de navigation clavier, concurrence, reprise, simulation de reclassement et lecture réelle.
- Guides de lancement et de reprise, procédure de mesure avant/après, grille de recette et rapports S2/S3.

## Problèmes, erreurs et difficultés rencontrés

| Fait observé | Cause ou diagnostic | Solution / résultat |
|---|---|---|
| Lors de l’intervention précédente : `.env not found. Continuing without it.` et HTTP 503 | Fichier absent puis DB_NAME vide ; l’écoute HTTP ne vérifie pas MySQL | Création de .env à partir du modèle. Au contrôle du 24 novembre, DB_NAME est renseigné et le test MySQL réussit. Le fichier personnel n’a pas été modifié pendant ce lot. |
| Terminés n’était pas consultable | Fonctionnalité volontairement différée au S1 | Boutons de catégorie, lecture filtrée et statut français ; navigation vérifiée. |
| Ancien store limité à une liste et un état réseau | Structure S1 insuffisante pour les bascules concurrentes | État par catégorie et identifiant de requête. Tests de réponses hors ordre réussis ; il s’agit d’un risque prévenu, pas d’une panne constatée en production. |
| `spawn EPERM` au premier npm test backend | Restriction de création de processus dans l’environnement d’exécution | Relance autorisée avec permissions adaptées ; 17 tests réussis. Aucun changement du code métier pour contourner le problème. |
| Première tentative de patch refusée | Suppression et ajout du même chemin dans un seul patch | Réécriture ciblée puis reprise des autres changements ; aucune modification partielle de ce patch. |
| Première commande Playwright réelle lancée à la racine : ENOTCACHED | Mauvais répertoire : npm cherchait un paquet au lieu du binaire installé dans le frontend | Relance depuis project_state_frontend ; deux tests réels réussis. |
| Messages NO_COLOR/FORCE_COLOR dans Playwright | Variables de couleur concurrentes dans l’environnement | Avertissements sans effet sur les assertions ; les six tests navigateur ont réussi. |
| Référence Kokorico et décision de Manel indisponibles dans les fichiers inspectés | Dépendance visuelle et éditoriale externe | Conservation du style existant ; conformité et approbation laissées en attente dans la grille de recette. |
| Reclassement réel impossible à prouver sans mutation manuelle | Les sprints DB sont exclus et les mutations appartiennent à Nike | Simulation testée, script de lecture avant/après fourni ; aucune modification SQL effectuée. |

## Vérifications réellement obtenues

Environnement : Windows, PowerShell, Node v24.4.1, npm 11.5.1 ; tests navigateur avec Microsoft Edge (Chromium), largeurs 375 et 1440 px.

| Contrôle | Résultat | Dépendance |
|---|---|---|
| Backend : npm.cmd test | 17 réussis | Modèles/SQL simulés, HTTP Express réel en test |
| Backend : npm.cmd run lint | Réussi | Analyse statique |
| Frontend : npm.cmd run test:run | 15 réussis | Redux et React réels, frontière réseau simulée |
| Frontend : npm.cmd run lint et npm.cmd run build | Réussis | TypeScript et Vite |
| Frontend : npm.cmd run test:browser | 4 réussis | 2 demo + 2 API simulée, mobile et ordinateur |
| Backend : RUN_MYSQL_INTEGRATION=1, npm.cmd run test:integration | 1 réussi | MySQL réel, SELECT uniquement, comparaison aux réponses HTTP |
| Frontend : npm.cmd exec -- playwright test --config playwright.live.config.ts | 2 réussis | React → Vite → Express → MySQL réels, sans mutation |
| Copie propre : npm ci dans chaque application, tests, lint, build, quatre tests navigateur | Réussis | Sans node_modules ni .env personnels copiés |

Les installations npm ont signalé zéro vulnérabilité au moment de leur audit automatique ; cela ne constitue pas un audit de sécurité complet. Les captures S2-FE sont conservées dans preuves/. Les captures mobile Terminés et ordinateur En cours ont été inspectées visuellement : pas de débordement constaté, hiérarchie lisible et focus visible.

## Leçons apprises et améliorations proposées

| Leçon | Application concrète pour le prochain travail |
|---|---|
| L01 — Démarrer HTTP ne suffit pas à valider une application connectée | Vérifier séparément le serveur, le contrat HTTP, MySQL et le rendu navigateur. |
| L02 — Le répertoire du terminal fait partie de la procédure | Indiquer le dossier avant chaque commande npm ; éviter les lancements depuis la racine sans package.json. |
| L03 — Une interface asynchrone doit gérer les réponses tardives | Associer requêtes et catégories, tester deux bascules rapides et vérifier le résultat récent. |
| L04 — Une liste vide n’est pas une erreur | Conserver des messages distincts et un bouton Réessayer uniquement pour l’échec. |
| L05 — Les tests simulés et réels répondent à des questions différentes | Étiqueter chaque preuve ; ne pas présenter une simulation de reclassement comme une modification MySQL vérifiée. |
| L06 — Une reprise fiable se teste hors du dossier de développement | Rejouer npm ci, tests et build dans une copie sans dépendances ni secrets personnels. |
| L07 — L’accessibilité se vérifie pendant l’implémentation | Employer des boutons natifs, tester Tab/Entrée, conserver le focus et examiner 375 px. |
| L08 — Une validation technique ne remplace pas l’accord éditorial | Laisser les décisions de Manel et TVC22 en attente jusqu’à réception d’un retour. |

## Prochaines actions humaines

Nike : relire les changements, vérifier la procédure de lancement, puis mesurer un changement manuel de statut sur une base de démonstration avec verify-catalogue.mjs. Manel/TVC22 : confirmer la référence Kokorico et le contenu publiable. Webmaster : préciser l’acheminement /api et l’intégration WordPress. Aucun de ces accords n’a été donné par Codex.

Libellé de commit proposé, sans exécution : `feat: compléter le catalogue TVC22 et sa recette frontend/backend`.

## Incident signalé le 7 décembre 2026 — Import SQL dans phpMyAdmin

| Élément | Description |
|---|---|
| Contexte | Import de la base de données de l’application Lab vivant dans phpMyAdmin, sous XAMPP. |
| Erreur rapportée | `#1064 - Erreur de syntaxe près de 'Rar!…' à la ligne 1`. Le message communiqué contient également des caractères de contrôle après `Rar!`. |
| Conséquence | L’import échoue : le fichier présenté à MySQL ne peut pas être interprété comme un script SQL. |
| Diagnostic probable | La signature `Rar!` indique le contenu d’une archive RAR : une archive a vraisemblablement été sélectionnée, ou renommée en `.sql`, au lieu du script SQL extrait. Le fichier effectivement importé n’a pas été inspecté. |
| Correction à effectuer | Extraire l’archive avec un logiciel compatible, puis sélectionner le véritable fichier `database/01-schema.sql` dans l’onglet Importer de phpMyAdmin, au format SQL. Renommer une archive en `.sql` ne la décompresse pas. |
| Vérification attendue | Ouvrir le fichier dans un éditeur de texte : il doit contenir du SQL lisible, notamment `CREATE DATABASE IF NOT EXISTS lab_vivant`, puis `USE lab_vivant`. Après import réussi, vérifier la présence des tables `users`, `sessions`, `projects` et `milestones`. |
| Statut | Erreur consignée ; correction proposée, réussite de la nouvelle importation non encore confirmée par l’utilisateur. |
| Leçon apprise | Distinguer l’archive de livraison, le script d’import `01-schema.sql` et le nom de base `lab_vivant` utilisé dans `DB_NAME`. |

## Incident signalé le 7 décembre 2026 — Création du compte administrateur

| Élément | Description |
|---|---|
| Contexte | Après une installation npm réussie, exécution de `scripts/create-admin.js` depuis `project_state_backend` avec le nom « Manel ». |
| Erreur rapportée | `Usage : ADMIN_PASSWORD (12 caractères minimum) puis node --env-file-if-exists=.env scripts/create-admin.js adresse@email.fr "Nom"`. |
| Diagnostic | Le script refuse un courriel invalide, un mot de passe absent ou un mot de passe de moins de 12 caractères. Le courriel fourni respecte le format attendu ; les six astérisques rapportés suggèrent un mot de passe trop court. Le secret lui-même n’a pas été consulté. |
| Conséquence | Arrêt avant toute connexion à MySQL ; aucun compte créé par cette tentative. Ce message n’indique pas une panne de la base. |
| Solution | Saisir un nouveau mot de passe d’au moins 12 caractères avec `Read-Host -AsSecureString`, réaffecter `ADMIN_PASSWORD`, puis relancer la commande avec l’adresse courriel choisie pour le compte et le nom « Manel ». |
| Vérification attendue | Le terminal affiche `Compte administrateur créé.` ; supprimer ensuite la variable d’environnement contenant le mot de passe. |
| Statut | Correction expliquée ; création réussie encore à confirmer par l’utilisateur. |
| Leçon apprise | Respecter la longueur minimale du mot de passe et remplacer les valeurs d’exemple du guide par les identifiants souhaités ; ne jamais consigner le mot de passe dans le journal. |

Commandes de correction, à exécuter dans `project_state_backend` (remplacer l’adresse d’exemple) :

```powershell
$adminSecret = Read-Host 'Mot de passe administrateur (12 caractères minimum)' -AsSecureString
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $adminSecret).Password
node --env-file-if-exists=.env scripts/create-admin.js votre.adresse@exemple.ca "Manel"
Remove-Item Env:ADMIN_PASSWORD
Remove-Variable adminSecret
```

## Incidents signalés le 7 décembre 2026 — Dossier frontend et installation npm

### 1. `Set-Location` : chemin introuvable

- **Fait observé :** le terminal se trouvait déjà dans `project_state_frontend` au moment d’exécuter `Set-Location project_state_frontend`.
- **Cause :** ce chemin relatif désigne un sous-dossier du dossier courant ; PowerShell cherche donc `project_state_frontend\project_state_frontend`, qui n’existe pas.
- **Solution :** rester dans le dossier actuel et passer directement à `npm.cmd ci`. La commande `Set-Location project_state_frontend` du guide s’exécute seulement depuis la racine du projet. `Get-Location` permet de vérifier le dossier courant.
- **Statut :** cause identifiée à partir du chemin fourni ; aucun dossier à créer ni à renommer.

### 2. `npm ci` : `EPERM`, opération `unlink`, code `-4048`

- **Fait observé :** Windows refuse la suppression de `node_modules\@rolldown\binding-win32-x64-msvc\rolldown-binding.win32-x64-msvc.node` pendant la réinstallation des dépendances.
- **Diagnostic probable :** `npm ci` nettoie les dépendances avant de les réinstaller. Le module natif Rolldown peut être verrouillé par un processus Vite/Node actif. Un serveur d’aperçu lancé par Codex était encore actif dans ce projet, ce qui constitue une cause probable ; le verrou exact n’a pas été identifié. Des permissions ou un antivirus restent d’autres causes possibles si le problème persiste.
- **Action effectuée :** arrêt du serveur d’aperçu détenu par Codex au moyen de sa session de terminal. Aucun arrêt global des processus Node ni arrêt du backend de l’utilisateur.
- **Solution :** arrêter aussi tout autre serveur frontend du projet avec `Ctrl+C` dans son terminal, puis relancer `npm.cmd ci` depuis `project_state_frontend`. Après réussite seulement, définir `VITE_DATA_MODE=api` et démarrer Vite. Une réinstallation est nécessaire pour réparer une éventuelle installation partielle.
- **Si le refus persiste :** vérifier les processus qui utilisent ce projet et les permissions ; un redémarrage de Windows peut libérer un verrou résiduel. Ne pas commencer par supprimer le fichier de verrouillage npm ou par arrêter tous les processus Node.
- **Statut :** serveur d’aperçu arrêté ; réussite de la nouvelle installation non encore confirmée.
- **Journal npm signalé :** `C:\Users\Admin\AppData\Local\npm-cache\_logs\2026-12-07T22_12_16_100Z-debug-0.log` (chemin fourni par l’utilisateur, contenu non inspecté).

Commandes de reprise dans le terminal déjà situé dans `project_state_frontend`, une par une :

```powershell
npm.cmd ci
$env:VITE_DATA_MODE = 'api'
npm.cmd run dev
```

**Leçon apprise :** vérifier le dossier courant avant une commande relative et arrêter le serveur frontend avant de réinstaller les dépendances qu’il utilise.

## Ajout — Images et gestion des comptes

Ajout du choix d’image locale, de son aperçu et retrait, et de l’espace « Gestion des comptes ». Les administrateurs connectés peuvent créer un autre administrateur ; chacun peut modifier son propre mot de passe en fournissant le mot de passe actuel et une confirmation du nouveau. Les sessions du compte sont invalidées après changement.

Images PNG/JPEG/WebP limitées à 5 Mo, stockées dans `project_state_backend/uploads`, avec chemin dans la colonne `image_url` existante. La lecture publique nécessite une association à un projet publié. Aucun changement SQL, aucune réimportation ni nouvelle dépendance. Redémarrer le backend après cette mise à jour.

Vérifications backend : 27 tests réussis, dont accès anonymes, mots de passe, courriels en double, hachage, invalidation des sessions, téléversement, taille et lecture privée. Compilation TypeScript/Vite et lint réussis. Les nouveaux tests API utilisent des réponses SQL simulées ; aucun compte personnel ni mot de passe existant n’a été modifié pendant les tests.

## Incident — « Failed to fetch » au chargement d’une image ; favicon

- **Erreur rapportée :** `Failed to fetch` lors du choix d’une image représentative du projet.
- **Diagnostic :** ce message correspond à un échec de la requête réseau du navigateur, pas à une réponse SQL. Lors du contrôle, le backend (`127.0.0.1:3001/api/auth/me`) et le proxy frontend (`127.0.0.1:5173/api/auth/me`) répondent tous deux HTTP 200. La cause exacte de l’échec initial n’a pas pu être reproduite : une interruption temporaire ou un problème de lecture du fichier reste possible, sans preuve permettant de les départager.
- **Corrections :** lecture du fichier dans un ArrayBuffer avant son envoi afin de transmettre une copie stable ; délai réseau de 60 secondes ; messages français distincts pour lecture locale impossible, connexion interrompue, session expirée (401), route absente (404), taille excessive (413) et réponse serveur illisible. L’utilisateur peut sélectionner à nouveau le fichier après un échec. Vérification du chemin d’image renvoyé avant affichage.
- **Favicon :** ajout dans `index.html` du logo officiel existant comme icône PNG de l’onglet.
- **Validation réelle :** Edge a sélectionné le logo PNG sur disque, envoyé le fichier via un proxy Vite à Express, puis chargé l’aperçu depuis le fichier sauvegardé. Favicon HTTP 200. Serveurs de test isolés, authentification/SQL simulés : aucun compte personnel ni projet existant modifié. Script reproductible : `project_state_frontend/scripts/verify-image-upload.mjs`.
- **Tests complémentaires :** scénarios frontend ajoutés pour `Failed to fetch` et session expirée ; ils vérifient les messages et la possibilité de réessayer.
- **Statut :** parcours corrigé vérifié sur l’environnement isolé ; réussite avec le fichier et la session initialement utilisés encore à confirmer. Actualiser le navigateur avec Ctrl+F5, vérifier les deux terminaux et se reconnecter si nécessaire ; ne pas réimporter la base.

## Évolution — Gestion des catégories et du profil administrateur

- **Demande :** rendre les catégories administrables et permettre les modifications pertinentes depuis l’interface.
- **Livraison :** création, renommage et suppression des catégories inutilisées, compteurs de projets, liste déroulante alimentée par la base, actualisation des choix ; rubrique Mon profil pour modifier son nom et son courriel avec confirmation du mot de passe actuel. Navigation regroupant projets, catégories, comptes et profil.
- **Données :** migration additive `categories_v1` appliquée à la base locale configurée. Conservation des catégories existantes ; ajout de `categories` et `app_migrations`, puis d’une clé étrangère sur `projects.category`. Les renommages se propagent via ON UPDATE CASCADE ; les suppressions utilisées sont refusées via ON DELETE RESTRICT. La catégorie vide interne représente « Sans catégorie » et ne peut pas être gérée ou supprimée par l’API.
- **Contrôles :** 31 tests backend réussis, dont accès anonyme refusé, validation, doublons, catégorie utilisée et modification du seul profil connecté. Vérification MySQL réelle du renommage en cascade, du refus de suppression et de la suppression après réaffectation, dans une transaction annulée : aucune donnée de test conservée. Les numéros auto-incrémentés peuvent présenter des trous après ces tests.
- **Mise en service :** redémarrer le backend, puis actualiser le navigateur. Aucun besoin de réimporter le schéma complet ni de réinstaller npm. Les mots de passe et profils personnels n’ont pas été changés durant les tests.
- **Limite volontaire :** les statuts À venir / En cours / Terminé restent définis par le fonctionnement métier ; pas d’édition des mots de passe d’autres administrateurs ni de suppression de comptes dans cette évolution.

## Incident — Trois projets saisis, un seul retrouvé

- **Signalement :** l’utilisateur indique avoir saisi « Accompagnement Media Student » et « Test Application de projets du lab vivant » en plus de « Accompagnement CMHA OTTAWA », avec le message « modifications enregistrées ».
- **Constat en lecture seule :** la table projects contient une seule ligne, id 2, titre « Accompagnement CMHA OTTAWA », publiée. Les deux titres signalés ne sont pas présents, même en brouillon. La même ligne possède une date de création et une date de modification différentes.
- **Diagnostic probable :** après une création, l’application ouvre la fiche en mode modification. Réutiliser cette fiche pour un autre titre modifie la même ligne (PUT) ; seule l’action « Nouveau projet » ouvre une création (POST). Le message rapporté correspond effectivement à la branche de modification. Faute d’historique des versions, la succession exacte des titres ne peut pas être prouvée.
- **Correction ergonomique :** ajout dans la fiche d’un avertissement explicite sur le mode modification, avec le numéro du projet et un bouton « Nouveau projet ». Une confirmation protège les modifications non enregistrées avant de quitter cette fiche.
- **Reprise :** créer chaque projet manquant depuis « Nouveau projet », remplir ses informations puis cliquer « Créer le projet ». Ne pas présenter cela comme une restauration : les anciennes informations ne sont pas disponibles dans la table actuelle. Aucun projet n’a été créé, supprimé ou renommé pendant ce diagnostic.

## Documentation — Rétro-ingénierie Scrum

À la demande de l’utilisateur, création de `RETRO_INGENIERIE_SCRUM_USER_STORIES.md` : 31 user stories, conservation des identifiants initiaux US01–US07, trois sprints historiques et quatre regroupements rétrospectifs R4–R7. Chaque story précise besoin, critères, tâches, dépendances et niveau de preuve. Ajout de la vision produit, des règles métier, des responsabilités à confirmer, de la Definition of Done proposée, de scénarios de revue, des leçons et du backlog restant. Aucune estimation, cérémonie ou validation institutionnelle n’a été inventée. Les tests cités sont les résultats précédemment observés, pas une nouvelle campagne exécutée pour cette rédaction. Aucun code applicatif ni donnée métier modifié par cette tâche documentaire.
