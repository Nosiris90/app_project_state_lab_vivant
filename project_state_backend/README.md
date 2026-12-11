# Backend — gestion du Lab vivant TVC22

L’application active est `src/management.js`, appelée par `src/server.js`. Installation, création de compte et import XAMPP : voir [le guide principal](../README.md).

## API

Toutes les réponses API sont JSON et `Cache-Control: no-store`. Les erreurs utilisent `{ "error": { "message": "…" } }`. Les écritures exigent `X-Lab-Request: 1` et, pour l’administration, un cookie de session valide. Aucun CORS multi-origine n’est activé.

| Méthode | Route | Fonction |
|---|---|---|
| GET | /api/projects | Projets publiés ; filtre facultatif `status` |
| GET | /api/projects/:id | Fiche publiée et étapes |
| GET | /api/auth/me | Utilisateur connecté ou null |
| POST | /api/auth/login | Connexion avec email et password |
| POST | /api/auth/logout | Invalidation de la session |
| GET, POST | /api/admin/projects | Liste privée / création |
| PUT, DELETE | /api/admin/projects/:id | Modification complète / suppression |
| GET, POST | /api/admin/projects/:id/milestones | Liste / création d’étape |
| PATCH, DELETE | /api/admin/milestones/:id | État completed / suppression |

Statuts : `a_venir`, `en_cours`, `termine`. Un projet terminé a un avancement de 100 %. La suppression d’un projet supprime ses étapes par clé étrangère. Le budget privé n’est jamais envoyé par les routes publiques. Les dates SQL restent des chaînes pour éviter les décalages de fuseau horaire.

Le mot de passe est haché avec scrypt et sel aléatoire. La base stocke seulement l’empreinte SHA-256 des jetons de session ; les sessions expirent après huit heures. La connexion est limitée à dix tentatives par adresse IP sur quinze minutes (mémoire du processus). En déploiement distribué, prévoir un limiteur partagé.

Tests : `node --test --test-isolation=none test/*.test.js`. `test/management.test.js` couvre l’API active. Les autres modules et tests du catalogue initial sont conservés comme historique.
