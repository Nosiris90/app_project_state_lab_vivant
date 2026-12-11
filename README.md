# Lab vivant TVC22 — Gestion des projets

Application React + Vite / Node.js + Express / MySQL ou MariaDB (XAMPP). Interface française adaptée aux écrans mobiles, inspirée des maquettes fournies avec le logo officiel.

## Fonctionnalités livrées

- Catalogue public, recherche et filtres À venir / En cours / Terminés.
- Fiche détaillée : présentation, objectifs, équipe, client, lieu, dates, durée calendaire, résultats, avancement et étapes.
- Connexion administrateur, création, modification et suppression des projets.
- Brouillons privés et publication explicite dans le catalogue.
- Budget en CAD, privé par défaut, publiable au choix de l’équipe.
- Ajout, validation et suppression des étapes d’un projet.
- Images depuis l’ordinateur (PNG, JPEG, WebP, 5 Mo maximum) ou par URL HTTPS, avec aperçu et retrait.
- Sessions de huit heures dans des cookies HttpOnly ; mots de passe hachés avec scrypt ; requêtes SQL paramétrées.

## Installation sur Windows / XAMPP

Prérequis : Node.js 22.12 ou supérieur, npm, XAMPP avec MariaDB/MySQL. Apache est utile pour phpMyAdmin ; l’application elle-même tourne sur Node et Vite.

### 1. Importer la base

Démarrer MySQL et Apache dans XAMPP, ouvrir phpMyAdmin, puis importer **database/01-schema.sql**. Le fichier crée la base `lab_vivant` et les tables `users`, `sessions`, `projects`, `milestones`, avec leurs index, contraintes et clés étrangères.

Utiliser une nouvelle base : ce script est une installation complète, pas une migration de l’ancien catalogue à quatre champs. Il ne supprime aucune base existante. Si `lab_vivant` existe déjà avec un autre schéma, remplacer son nom dans les deux fichiers SQL et dans `.env` avant l’importation.

Optionnel : importer **database/02-demo.sql** une seule fois pour créer trois exemples explicitement fictifs (manioc, patate, banane). Aucun compte administrateur et aucun mot de passe prédéfini ne sont inclus dans le SQL.

### 2. Configurer et lancer le backend

Dans un terminal PowerShell à la racine :

```powershell
Set-Location project_state_backend
npm.cmd ci
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Renseigner `DB_NAME=lab_vivant`, le port MySQL et les identifiants locaux. Ne pas écraser un fichier `.env` personnel sans vérifier sa configuration. Exemple local :

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=lab_vivant
DB_USER=root
DB_PASSWORD=
HOST=127.0.0.1
PORT=3001
```

Créer votre compte, depuis ce même dossier (mot de passe de 12 caractères minimum) :

```powershell
$adminSecret = Read-Host 'Mot de passe administrateur' -AsSecureString
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $adminSecret).Password
node --env-file-if-exists=.env scripts/create-admin.js votre.adresse@exemple.ca "Votre nom"
Remove-Item Env:ADMIN_PASSWORD
Remove-Variable adminSecret
npm.cmd start
```

Après le premier compte, utilisez **Espace équipe → Gestion des comptes** pour créer les autres administrateurs sans terminal et modifier votre propre mot de passe. Le mot de passe actuel est requis ; le changement ferme vos sessions et demande une reconnexion. Tous les administrateurs ont les mêmes droits. Les mots de passe oubliés nécessitent une intervention technique ; aucun courriel de récupération n’est envoyé.

### 3. Lancer le frontend

Dans un second terminal, à la racine :

```powershell
Set-Location project_state_frontend
npm.cmd ci
$env:VITE_DATA_MODE = 'api'
npm.cmd run dev
```

Ouvrir **http://127.0.0.1:5173**. Le lien **Espace équipe** ouvre la connexion. Pour créer une fiche publique, remplir au minimum titre et résumé, puis cocher « Publier dans le catalogue » et enregistrer. Les étapes se gèrent après le premier enregistrement.

Le mode `demo` à la place de `api` permet une présentation publique sans MySQL. Il utilise des données fictives en mémoire ; la gestion reste liée à l’API et à un véritable compte.

## Vérifications

Backend :

```powershell
Set-Location project_state_backend
node --test --test-isolation=none test/*.test.js
npm.cmd run lint
```

Frontend :

```powershell
Set-Location project_state_frontend
npm.cmd run build
npm.cmd run lint
npm.cmd run test:run -- --pool=threads
```

Les anciens tests et modules du catalogue initial sont conservés pour l’historique. L’application active utilise `src/ManagementApp.tsx` et `src/managementApi.ts` côté frontend, et `src/management.js` côté backend. Les anciens rapports S1–S3 décrivent l’ancien périmètre en lecture seule ; ils ne définissent plus le périmètre actuel.

Voir **rapports/IMPLEMENTATION_2026-12-07.md** pour les contrôles réels et les captures. Les scripts `verify-isolated.mjs` et `verify-management.mjs` sont réservés à la base de vérification isolée sur le port 33316 ; ne pas les pointer sur une base de travail.

## Mise en production

`npm.cmd run build` produit le dossier frontend `dist`. Héberger ses fichiers et relayer `/api` vers Express sur la même origine. Utiliser HTTPS et `NODE_ENV=production` pour les cookies Secure. Configurer un utilisateur SQL dédié et les sauvegardes de la base. L’accès admin utilise des cookies, pas de jetons conservés dans le navigateur.

La première version couvre la gestion et la présentation des projets décrites dans la demande. La facturation, un espace client privé et l’attribution de tâches individuelles ne font pas partie de cette livraison.

## Images et mise à jour des comptes

Les images sont stockées dans `project_state_backend/uploads` : sauvegarder ce dossier avec la base. Le retrait d’une image ou la suppression d’un projet ne supprime pas le fichier physique pour préserver d’éventuelles références partagées. Les fichiers abandonnés restent sur disque et peuvent nécessiter un nettoyage manuel. Une image non associée à un projet publié est accessible seulement aux administrateurs connectés.

Ces ajouts réutilisent les tables existantes : **ne pas réimporter le SQL**. Redémarrer le backend avec Ctrl+C puis `npm.cmd start`, et actualiser le navigateur. Aucune nouvelle dépendance à installer.

## Gestion des catégories et du profil

Dans **Espace équipe**, la navigation donne accès à **Projets**, **Gestion des catégories**, **Gestion des comptes** et **Mon profil**.

| Fonction | Droits des administrateurs |
|---|---|
| Projets | Créer, modifier, publier, retirer du catalogue, supprimer ; gérer images, étapes, dates, avancement, budgets et autres informations de la fiche. |
| Catégories | Créer, renommer, consulter le nombre de projets associés ; supprimer uniquement une catégorie inutilisée. |
| Comptes | Créer d’autres administrateurs, consulter la liste de l’équipe et changer son propre mot de passe. |
| Mon profil | Modifier son nom et son adresse courriel en confirmant son mot de passe actuel. |

Les catégories sont désormais stockées en base et chargées automatiquement dans les formulaires. Un renommage met à jour les projets associés grâce à une clé étrangère `ON UPDATE CASCADE`. Une catégorie utilisée est protégée contre la suppression par `ON DELETE RESTRICT`, y compris si plusieurs administrateurs travaillent en même temps. « Sans catégorie » reste possible. Les trois statuts décrivent le fonctionnement de l’application et restent prédéfinis.

**Base existante : ne pas réimporter 01-schema.sql.** Au démarrage, le backend applique une migration additive une seule fois : table `categories`, reprise des catégories existantes, clé étrangère et suivi dans `app_migrations`. La migration a été appliquée sur la base locale pendant cette intervention. Aucune catégorie ou projet existant n’a été supprimé. Il suffit de redémarrer le backend (`Ctrl+C`, puis `npm.cmd start`) et d’actualiser le navigateur.

Si le compte SQL ne dispose pas des droits CREATE/ALTER, exécuter `node --env-file-if-exists=.env scripts/migrate-categories.js` depuis le backend avec une configuration SQL autorisée avant de lancer le serveur. La migration est réexécutable. Le script `scripts/verify-categories.mjs` vérifie les contraintes dans une transaction annulée : il ne conserve aucun projet ou catégorie de test, mais peut consommer des numéros auto-incrémentés.

## Documentation Scrum

La [rétro-ingénierie Scrum et ses 31 user stories](rapports/RETRO_INGENIERIE_SCRUM_USER_STORIES.md) relie les sprints initiaux et les évolutions ultérieures aux besoins, critères d’acceptation, tâches, preuves techniques et réserves. Les lots reconstitués sont explicitement distingués des sprints historiques.
