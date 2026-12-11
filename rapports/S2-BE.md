# S2-BE — Lecture après changement et reprise — 24 novembre 2026

## État et réalisation

Le modèle et le contrôleur S1 couvrent déjà les deux statuts. src/app.js désactive ETag et ajoute Cache-Control: no-store au catalogue. test/projects.test.js ajoute un scénario de reclassement, vide, panne et reprise sur modèle mutable simulé. verify-catalogue.mjs fournit une mesure HTTP en lecture seule avant/après la manipulation manuelle de Nike.

## Résultats

17 tests backend réussis, lint réussi. Le test d’intégration MySQL existant a été exécuté avec RUN_MYSQL_INTEGRATION=1 : un test réussi comparant les deux réponses HTTP à un SELECT réel, y compris ordre et quatre champs. Aucun SQL de modification, arrêt MySQL ou changement de configuration personnelle.

CA1 : démontré en simulation seulement pour le changement de statut. La présence réelle des deux catégories est vérifiée, mais le déplacement réel du même id reste à mesurer après l’action manuelle de Nike. CA2 : vide/400/503/reprise prouvés en tests simulés ; lectures réelles normales réussies. Panne/rétablissement sur moteur partagé non provoqués.

## Procédure de mesure

Depuis project_state_backend, serveur actif : `node verify-catalogue.mjs ID` avant et après la manipulation manuelle. Le même API_URL doit être utilisé ; le script affiche l’heure et les catégories contenant l’id. Conserver les deux sorties, vérifier disparition de l’ancienne catégorie et présence dans la nouvelle. Les instructions SQL restent du ressort du sprint DB et n’ont pas été modifiées.

Version : état local du 24 novembre 2026, Node v24.4.1, npm 11.5.1, aucun commit. Proposition : `fix(api): relire le catalogue sans cache et vérifier la reprise`. Revue Nike en attente.
