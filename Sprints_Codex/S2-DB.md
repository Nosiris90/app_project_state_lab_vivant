# S2-DB · Prouver le reclassement et préparer les états du catalogue sur données isolées.

## A. En-tête
S2-DB | E2 · US03, US04 | Lot local database | Dépendance : incrément S1. Relever branche, versions, migrations et tests présents avant intervention. Exécution : Codex dans VS Code. Revue : Nike.

## B. Contexte
Ouvre app_project_state_lab_vivant. Lis Gouvernance_Scrum_TVC22.md et les rapports amont disponibles. Vérifie l’état réel. Le public consulte les projets actifs et terminés du Lab vivant. Présentation prévue le 21 novembre 2026.

## C. Gouvernance
Travaille localement. Nike relit le code et effectue personnellement staging, commits et push. Aucun commit, push, PR, changement d’identité Git ou déploiement par Codex. Préserve le travail existant. Décris honnêtement l’assistance dans le rapport.

## D. Objectif
Prouver le reclassement et préparer les états du catalogue sur données isolées.

## E. Valeur pour TVC22
Le visiteur doit pouvoir distinguer l’activité actuelle des réalisations passées. Le webmaster doit pouvoir reproduire le comportement lors de la reprise.

## F. Périmètre
Modifie uniquement database/, ses tests et son guide, ainsi que le rapport de ce lot dans rapports/. Crée le répertoire si nécessaire. Contrat partagé : GET /api/projects?status=en_cours ou status=termine. Réponse 200 sous la forme {"projects":[{"id":1,"title":"Projet de démonstration","summary":"Description fictive","status":"en_cours"}]}. Liste vide : {"projects":[]}. Statut absent ou inconnu : 400. Lecture MySQL indisponible : 503. Les erreurs renvoient {"error":{"message":"…"}} avec un message public en français. Ordre stable par id croissant. Les libellés affichés sont En cours et Terminés. La mise à jour de statut pour la démo utilise la base de test. Le site public reste en lecture seule.

## G. Hors périmètre
Publication GitHub, intégration WordPress, interface d’administration, authentification et modification du travail des autres lots.

## I. Livrables
1. État initial : inspecte fichiers, scripts, outils, branche et résultats des tests disponibles. Note toute absence.
2. Implémentation : Réutiliser le schéma S1. Produire des fixtures de test déterministes pour liste mixte, catégorie vide et transition en_cours vers termine. Isoler les écritures de test, conserver les données de démonstration. Ajouter une migration uniquement si un besoin réel est documenté.
3. Vérifications : Mesurer les deux listes avant et après UPDATE sur une fiche de test. Même id, une seule occurrence, aucune présence dans l’ancien statut. Vérifier le cas vide et rejouer les fixtures. Enregistrer résultats SQL et état restauré.
4. Restitution : documente les commandes exactes et propose un libellé de commit que Nike pourra utiliser.

## J. Définition de terminé
- [ ] Objectif observé et critères ci-dessus vérifiés.
- [ ] Tests du lot et tests existants rejoués. Échecs antérieurs et nouveaux distingués.
- [ ] Guide reproductible, fichiers modifiés et preuves consignés.
- [ ] État du lot transmis à Nike pour revue et démonstration intégrée.

## K. Risque et contrôle
Tests concurrents sur les mêmes lignes. Utiliser des données isolées ou une exécution séquentielle par base.

## N. Restitution
Écris rapports/S2-DB.md. Indique chemin du lot, diff résumé, versions, commandes exécutées, résultats attendus et observés, tests réussis/échoués/non exécutés, limites et décision attendue de Nike. Si une dépendance manque, termine le travail indépendant et identifie la preuve manquante. N’annonce aucun résultat de test sans exécution.

## O. Cap et suite
Amont : incrément S1, à vérifier à l’ouverture. Présent : Prouver le reclassement et préparer les états du catalogue sur données isolées. Suite : S2-BE vérifie le même reclassement par HTTP.

## Anticipations
Transmets le contrat et les limites au lot suivant. Garde toute extension produit dans le backlog.
