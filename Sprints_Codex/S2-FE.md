# S2-FE · Livrer le catalogue complet sur ordinateur, mobile et clavier.

## A. En-tête
S2-FE | E1/E2 · US03, US04, US05 | Lot local project_state_frontend | Dépendance : S1-FE et S2-BE. Relever branche, versions, migrations et tests présents avant intervention. Exécution : Codex dans VS Code. Revue : Nike.

## B. Contexte
Ouvre app_project_state_lab_vivant. Lis Gouvernance_Scrum_TVC22.md et les rapports amont disponibles. Vérifie l’état réel. Le public consulte les projets actifs et terminés du Lab vivant. Présentation prévue le 21 novembre 2026.

## C. Gouvernance
Travaille localement. Nike relit le code et effectue personnellement staging, commits et push. Aucun commit, push, PR, changement d’identité Git ou déploiement par Codex. Préserve le travail existant. Décris honnêtement l’assistance dans le rapport.

## D. Objectif
Livrer le catalogue complet sur ordinateur, mobile et clavier.

## E. Valeur pour TVC22
Le visiteur doit pouvoir distinguer l’activité actuelle des réalisations passées. Le webmaster doit pouvoir reproduire le comportement lors de la reprise.

## F. Périmètre
Modifie uniquement project_state_frontend/, ses tests et son guide, ainsi que le rapport de ce lot dans rapports/. Crée le répertoire si nécessaire. Contrat partagé : GET /api/projects?status=en_cours ou status=termine. Réponse 200 sous la forme {"projects":[{"id":1,"title":"Projet de démonstration","summary":"Description fictive","status":"en_cours"}]}. Liste vide : {"projects":[]}. Statut absent ou inconnu : 400. Lecture MySQL indisponible : 503. Les erreurs renvoient {"error":{"message":"…"}} avec un message public en français. Ordre stable par id croissant. Les libellés affichés sont En cours et Terminés. La mise à jour de statut pour la démo utilise la base de test. Le site public reste en lecture seule.

## G. Hors périmètre
Publication GitHub, intégration WordPress, interface d’administration, authentification et modification du travail des autres lots.

## I. Livrables
1. État initial : inspecte fichiers, scripts, outils, branche et résultats des tests disponibles. Note toute absence.
2. Implémentation : Activer les deux catégories. Conserver la sélection dans Redux, isoler les résultats par statut et ignorer une réponse obsolète après navigation rapide. Distinguer chargement, succès vide, succès rempli et erreur. Ajouter Réessayer, focus visible et annonces d’état. Effectuer une revue Nielsen et un cognitive walkthrough du parcours trouver un projet terminé.
3. Vérifications : Avec RTL, render et user-event, tester changement de catégorie, vide, erreur puis reprise et réponse tardive. Avec Playwright sur la pile réelle, couvrir la navigation au clavier et le reclassement après actualisation. Vérifier à 375 px et sur ordinateur. Joindre les observations réelles de la revue UX, les corrections et les limites.
4. Restitution : documente les commandes exactes et propose un libellé de commit que Nike pourra utiliser.

## J. Définition de terminé
- [ ] Objectif observé et critères ci-dessus vérifiés.
- [ ] Tests du lot et tests existants rejoués. Échecs antérieurs et nouveaux distingués.
- [ ] Guide reproductible, fichiers modifiés et preuves consignés.
- [ ] État du lot transmis à Nike pour revue et démonstration intégrée.

## K. Risque et contrôle
Une fiche de test confondue avec un projet réel ou une liste périmée. Étiqueter la démo et tester deux bascules rapides.

## N. Restitution
Écris rapports/S2-FE.md. Indique chemin du lot, diff résumé, versions, commandes exécutées, résultats attendus et observés, tests réussis/échoués/non exécutés, limites et décision attendue de Nike. Si une dépendance manque, termine le travail indépendant et identifie la preuve manquante. N’annonce aucun résultat de test sans exécution.

## O. Cap et suite
Amont : S1-FE et S2-BE, à vérifier à l’ouverture. Présent : Livrer le catalogue complet sur ordinateur, mobile et clavier. Suite : Nike rejoue S1 et S2 ensemble et prépare la recette S3.

## Anticipations
Transmets le contrat et les limites au lot suivant. Garde toute extension produit dans le backlog.
