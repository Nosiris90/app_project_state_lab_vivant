# Rapport S1-FE — 21 novembre 2026

## 1. Démonstration disponible

Première consultation des projets du Lab vivant : deux cartes actives fictives, titre, résumés et statut français. En cours et Terminés sont visibles ; Terminés annonce le Sprint 2 sans faux bouton. Démo autonome : aucun appel /api observé par Playwright et aucun fetch dans TR01. Aucun backend lancé pendant cette validation. La disponibilité de XAMPP ne conditionne pas ce mode.

Implémentation locale par Codex ; revue et clôture par Nike encore à faire. Aucun dépôt Git dans la racine ou les dossiers initialement vides : branche non applicable, aucune commande Git d’écriture exécutée.

## 2. Lancement PowerShell

```powershell
Set-Location 'C:\Users\Admin\Desktop\PROJET_UNIVERSITAIRE_TVC22_LAB_VIVANT\app_project_state_lab_vivant\project_state_frontend'
npm.cmd ci
$env:VITE_DATA_MODE = 'demo'
npm.cmd run dev
```

URL : http://127.0.0.1:5173. Ctrl+C pour arrêter. Pour l’API, redémarrer avec `$env:VITE_DATA_MODE = 'api'` ; le proxy Vite vise 127.0.0.1:3001. La lecture MySQL reste une dépendance du backend et de la préparation manuelle de Nike.

## 3. État initial, fichiers et architecture

Dossiers FE et BE vides, aucun package, script ou test existant. Inspection : Get-ChildItem -Force, rg --files, git status --short (pas de dépôt). Node v24.4.1, npm 11.5.1. Lecture de la gouvernance racine et locale ainsi que des deux prompts Word dans SPRINTS_PROJETS. Leur ordre FE puis BE remplace l’ancien ordre DB-BE-FE.

Initialisation : npm.cmd create vite@latest project_state_frontend -- --template react-ts. Installation locale de Redux Toolkit, React Redux, Vitest, React Testing Library, jest-dom, jsdom et Playwright. Premier téléchargement refusé en mode cache seulement ; réexécution autorisée réussie. Lockfile conservé. Vite 8.3.8 exige Node ^20.19.0 ou >=22.12.0 : Node présent compatible.

Fichiers : package.json/package-lock.json et configuration Vite/TypeScript/lint ; index.html en français ; src/main.tsx et Provider ; src/App.tsx (ProjectsPage, ProjectList, ProjectCard) ; App.css ; projects.ts (contrat/fixtures) ; projectsService.ts (demo/API) ; projectsSlice.ts (thunk/reducer/sélecteur) ; store.ts (store neuf et injection du service) ; tests .test.ts/.test.tsx, testSetup.ts ; playwright.config.ts et browser-tests/layout.spec.ts ; .env.example, .gitignore et README.md.

Chaîne exercée : page → dispatch → service → store → liste. Identifiants stables, clés project.id. Le mode API valide le JSON, impose un délai de huit secondes, montre l’erreur et permet un réessai sans remplacement par une démo. Aucun accès MySQL depuis le navigateur.

[Esquisse mobile préalable](S1-FE-esquisse.md). Aucun fichier Kokorico ou présentation visuelle identifiable trouvé par la recherche des fichiers accessibles. La référence universitaire mentionnée dans la gouvernance n’a pas été retrouvée. Manel devra comparer palette, police, titres, ordre des catégories, espaces et disposition des cartes avec la référence officielle.

## 4. Vérifications exécutées

| Commande / preuve | Résultat | Dépendance |
|---|---|---|
| npm.cmd run lint | Réussi, sortie 0 | Oxlint local |
| npm.cmd run build | Réussi, TypeScript puis bundle Vite | Production locale |
| npm.cmd run test:run | 9/9 tests réussis | Vitest/jsdom |
| TU01, TU02 et échec/reprise | 3 tests unitaires réussis | Reducer et sélecteur, fixtures mixtes |
| TR01 | 1 rendu réussi avec render(), Provider et store neuf | Service démo réel, réseau non utilisé |
| TI01, TI02, TI03 et deux erreurs supplémentaires | 5 tests réussis | Fetch seul simulé : 200, vide, 503/reprise, réseau coupé, JSON invalide |
| npm.cmd run test:browser | 2/2 réussis | Edge réel, Vite demo, 375 et 1440 px |

Premier lancement des processus Vitest/Playwright bloqué par EPERM du bac à sable, rejoué avec autorisation d’exécution. Premier TR01 en échec : nom accessible « Projets duLab vivant ». Ajout d’un espace réel avant le saut de ligne, puis lint/build/9 tests et navigateur rejoués avec succès. Aucun test en échec restant.

[Capture mobile 375 px](preuves/S1-FE-375.png) et [capture ordinateur 1440 px](preuves/S1-FE-1440.png), inspectées visuellement : textes non tronqués, cartes en une puis deux colonnes, aucun débordement horizontal. Le test vérifie aussi les positions, le focus clavier et l’absence d’appel API. Ces contrôles ne constituent pas une recette avec un véritable visiteur.

## 5. Acceptation et inspection Nielsen

| Critère | Preuve / état |
|---|---|
| CA01 titre | TR01 par rôle heading ; espace accessible corrigé |
| CA02 deux catégories | TR01 et captures |
| CA03 En cours ; Terminés au S2 | TR01 et texte non interactif |
| CA04 titre, résumé, statut | TR01, fixtures et captures |
| CA05 terminé exclu | TU02, TR01 et Playwright |
| CA06 vide distinct de l’erreur | TI02 et TI03 |
| CA07 démo identifiée | TR01 et captures |

Inspection par Codex, pas test utilisateur. Gravité 0 = aucun problème observé ; 1 = mineur.

| Principe / écran et tâche | Observation, correction | Nouvel essai / gravité |
|---|---|---|
| Visibilité / chargement du catalogue | Message Chargement et aria-busy ; vérifié avec réponse réseau différée | TI01 réussi ; 0 |
| Langage du public / lire le statut | En cours visible, valeurs techniques cachées | TR01 et captures ; 0 |
| Reconnaissance / repérer les catégories | Deux libellés visibles ; Terminés annonce sa disponibilité future | TR01 et captures ; 0 |
| Aide et récupération / panne HTTP | Message français et Réessayer, aucun faux succès démo | TI03 : 503 puis reprise simulée réussie ; 0 |
| Accessibilité / identifier la page | Espace manquant dans le titre accessible corrigé | TR01 rejoué réussi ; 1 initial, 0 après correction |
| Clavier / accès au contenu | Lien d’évitement avec focus visible | Playwright Tab puis Entrée aux deux largeurs ; 0 |

Ouvert : validation Kokorico par Manel, retour d’un visiteur réel, contenu officiel TVC22. Consultation des terminés reportée au Sprint 2. Aucun essai HTTP–MySQL réel dans S1-FE.

## 6. Scénario manuel à rejouer par Nike

1. Lancer Vite en mode demo, sans backend ni XAMPP.
2. Ouvrir l’URL, lire le titre et le bandeau Données fictives.
3. Repérer En cours et Terminés / Consultation au Sprint 2.
4. Lire les deux cartes, vérifier l’absence de l’exposition terminée.
5. Passer à 375 px, parcourir toute la page et utiliser Tab pour le lien d’évitement.
6. Rejouer lint, build, test:run ; arrêter Vite puis lancer test:browser.
7. Après préparation BE/DB, redémarrer Vite en mode api. Vérifier dans Network GET /api/projects?status=en_cours et comparer la réponse au rendu. Si la base est indisponible, vérifier le message puis Réessayer après rétablissement.

## 7. Proposition de commit

`feat(frontend): livrer la consultation S1 du Lab vivant avec demo autonome et tests`

Aucun add, commit ou push effectué. S1-FE prêt pour revue ; le présent mandat se poursuit avec S1-BE conformément à la demande de Nike.

Note de fin de S1-BE : le script frontend `scripts/verify-api-unconfigured.mjs` a aussi vérifié le branchement réel Vite–Express et le rendu d’une réponse 503 sans base configurée. Voir S1-BE.md. Les ressources inutilisées du modèle Vite ont été retirées ; elles ne participaient pas au rendu.
Dernier contrôle après retrait des ressources inutilisées : lint et build réussis depuis project_state_frontend. Une tentative depuis la racine (sans package.json) a donné ENOENT ; le répertoire de travail a été corrigé.
