# TVC22 | Gouvernance Scrum du Lab vivant

Version de travail du 20 novembre 2026 • Projet universitaire • Responsable du suivi proposé : Nike

## Mandat et état de référence

Un visiteur doit pouvoir découvrir les projets en cours du Lab vivant et retrouver les projets terminés, dans une présentation cohérente avec celle de Kokorico. L’équipe universitaire remet le code via GitHub. TVC22 prend en charge l’intégration dans son site WordPress. Le résultat attendu à la remise est une application exécutable par l’équipe interne.

| Élément examiné | Usage dans le projet |
|---|---|
| Courriel de cadrage à Manel | Référence pour les deux catégories, le MVC, React, Node.js, MySQL, Scrum et le partage des responsabilités à la remise. |
| REUNION AVEC LA DG TVC22.txt | La DG est le premier point de contact. Manel porte la conception visuelle du site et travaille avec le webmaster. Les revues courtes permettent de leur présenter un parcours utilisable. |
| Formulaire Accord Lab Vivant.docx | Décrit la vocation communautaire du réseau et ses partenaires. Il sert de contexte éditorial. |
| app_project_state_lab_vivant/project_state_frontend et project_state_backend | Répertoires locaux présents et vides à l’inspection. Le cadrage et les livrables antérieurs sont signalés par Nike. Leurs versions, le code et les preuves de recette restent à rapprocher du présent suivi. |
| Modèles locaux de gouvernance de sprint, feuille de route, prototype interactif et rétrospective | Adaptés ci-dessous en fiches de planification, jalons démontrables, recette de parcours et bilan de sprint. |

**Références publiques.** La page du Lab et sa présentation vidéo donnent le contexte et le vocabulaire communautaires. ENoLL illustre l’organisation des connaissances. Open Point illustre l’engagement citoyen. Le portail documentaire, l’annuaire géolocalisé de type Waste Saver et la plateforme d’engagement sont des pistes futures à évaluer séparément.

- [Lab vivant TVC22](https://tvc22.ca/laboratoire-vivant/)
- [Présentation du Lab vivant par TVC22](https://www.youtube.com/watch?v=7IVZu3TeqVw)
- [ENoLL Knowledge Hub](https://knowledgehub.enoll.org/)
- [Présentation d’Open Point](https://www.openpoint.com/platform/what-is-open-point/)

**Pièces à rattacher.** La présentation Kokorico est la dépendance visuelle prioritaire. Le message mentionne aussi Regeneration, IM_IT Systems RFP, Apprentissage et développement intégré, Plan d’affaires 2025-2030, Plan d’action de développement durable, Plan de gestion de la communication du Lab vivant et la capture du menu Waste Saver. Leur contenu reste à vérifier dès réception des fichiers ou des liens.

## Responsabilités et décisions

| Intervenant | Contribution attendue | Trace à conserver |
|---|---|---|
| Nike et équipe universitaire | Rapprocher les livrables existants, ordonner le backlog avec TVC22, concevoir, développer, tester et remettre le dépôt. | Backlog daté, démonstration et version Git. |
| DG TVC22 | Premier point de contact pour arbitrer une question de mandat ou orienter vers le responsable du contenu. | Décision datée et effet sur le backlog. |
| Manel | Examiner les écrans avec Kokorico comme référence et faire confirmer le contenu public auprès de TVC22. | Référence visuelle, écarts acceptés ou à corriger. |
| Webmaster et équipe interne | Préciser les contraintes de reprise, essayer la procédure de lancement et intégrer la version remise. | Résultat de l’essai, questions de reprise. |

À la première planification, consigner la personne responsable du produit (Product Owner), la personne qui facilite Scrum et la capacité réelle de développement. Les responsabilités proposées ci-dessus servent à organiser cet échange. Chaque demande nouvelle est inscrite au backlog avec sa valeur, sa charge et son effet sur la date de remise.

## Product backlog ordonné

Ordre initial de lecture de haut en bas. Toutes les lignes sont à rapprocher des livrables existants avant affectation. Les tâches T1, T2 et T3 de chaque ligne se suivent sous l’identifiant de la story, par exemple US02-T2.

| Story / épique | Besoin utilisateur | Critère d’acceptation observable | Tâches proposées |
|---|---|---|---|
| US01 · E1 Présentation | Comme visiteur, je veux repérer les deux catégories dès l’arrivée. | Un lecteur peut désigner les entrées En cours et Terminés. Manel peut comparer titres, ordre, couleurs et disposition à la référence datée. | T1 Rattacher la version Kokorico. T2 Mapper les éléments aux composants React. T3 Présenter le parcours et consigner les écarts. |
| US02 · E2 Catalogue | Comme visiteur, je veux consulter les initiatives en cours pour comprendre les activités actuelles. | Sur un jeu contenant les deux statuts, la catégorie En cours affiche uniquement les projets actifs avec leur titre et leur résumé. | T1 Définir le modèle MySQL et initialiser deux exemples identifiés comme fictifs. T2 Exposer la lecture par un contrôleur Node. T3 Relier la liste React aux données et tester le classement. |
| US03 · E2 Catalogue | Comme visiteur, je veux retrouver les initiatives terminées pour connaître les réalisations du Lab. | Le projet terminé apparaît dans la bonne catégorie. Après changement de statut en base et actualisation, le projet change de catégorie sans doublon. | T1 Réutiliser le modèle et le contrôleur. T2 Relier la seconde liste. T3 Tester le passage d’un statut à l’autre sur des données de test. |
| US04 · E2 Catalogue | Comme visiteur, je veux comprendre pourquoi une liste est vide. | Une catégorie vide affiche un message explicite. Une erreur de lecture affiche un message distinct. Une nouvelle consultation après rétablissement affiche les données. | T1 Prévoir chargement, vide et erreur. T2 Simuler les trois états. T3 Vérifier la reprise. |
| US05 · E1 Présentation | Comme visiteur sur téléphone ou au clavier, je veux parcourir les projets et lire leur statut. | Les deux catégories restent accessibles au clavier, le focus est visible et les titres et statuts sont lisibles sur écran étroit. | T1 Adapter les composants. T2 Parcourir les deux catégories au clavier et sur mobile. T3 Corriger les écarts et joindre les captures. |
| US06 · E3 Reprise | Comme responsable éditorial, je veux vérifier les projets qui seront présentés. | Pour chaque fiche de remise, TVC22 peut vérifier le titre, le résumé et le statut. Les exemples de démonstration sont identifiés séparément. | T1 Recueillir les fiches. T2 Faire relire les contenus et statuts. T3 Consigner la version relue ou les éléments en attente. |
| US07 · E3 Reprise | Comme webmaster, je veux lancer la version remise depuis GitHub pour préparer son intégration. | Depuis une copie propre, le destinataire peut initialiser MySQL, démarrer Node et React et consulter les deux catégories en suivant le README. | T1 Documenter prérequis, variables, scripts et contrat de lecture. T2 Rejouer l’installation. T3 Identifier la version Git et transmettre les limites connues. |

## Feuille de route et Sprint Plannings

Trois sprints d’une semaine constituent une hypothèse de planification. Fixer les dates selon l’échéance universitaire, la capacité de l’équipe et la disponibilité de TVC22. Au planning, reprendre les éléments déjà réalisés après vérification, sélectionner les tâches restantes et inscrire leurs responsables.

| Sprint | Objectif et sélection proposée | Dépendances et décisions au planning | Démonstration de fin de sprint |
|---|---|---|---|
| S1 · Première consultation | US01 et US02. Livrer un premier parcours React → contrôleur Node → modèle MySQL avec un projet en cours. | Retrouver les livrables et la référence Kokorico. Confirmer les champs minimum et le responsable de revue. Si la référence tarde, avancer sur les données et identifier la vue comme provisoire. | Ouvrir la page, repérer les catégories et lire le projet actif. Joindre capture, résultat du test et remarques de Manel. |
| S2 · Catalogue complet | US03, US04 et US05. Livrer les deux catégories consultables sur téléphone et ordinateur. | Réutiliser la tranche fonctionnelle S1. Choisir les exemples de statut, d’absence de contenu et d’indisponibilité. | Montrer le reclassement d’un projet, une catégorie vide, une erreur de lecture et le parcours au clavier. Consigner les écarts visuels. |
| S3 · Recette et remise | US06 et US07. Remettre une version reproductible et documentée. | Confirmer la liste de projets publiables, le dépôt destinataire et la personne disponible pour la reprise. | Lancer depuis une copie propre, vérifier les deux catégories avec le destinataire, enregistrer la référence Git et les réserves de TVC22. |

**Architecture de référence.** La vue React affiche les catégories et leurs états. Le contrôleur Node.js reçoit la demande de consultation et renvoie les données ou une erreur. Le modèle lit MySQL et associe chaque projet à un statut défini. Au S1, documenter les valeurs de statut et un exemple de réponse utilisé par les deux listes. Le parcours prototype suit ce même contrat.

## Conduite et clôture d’un sprint

Au planning, inscrire l’objectif, les stories sélectionnées, la capacité, les responsables, les dépendances et le scénario de revue. Pendant le sprint, déplacer chaque tâche entre À faire, En cours, En revue et Terminé. Lors du point quotidien, identifier le prochain pas vers l’objectif et attribuer chaque blocage à une personne.

**Définition de terminé.** Pour chaque story, son critère est vérifié sur la version identifiée, le résultat est consigné et les anomalies restantes sont enregistrées. Pour une story visuelle, joindre la comparaison avec Kokorico ou signaler que la conformité reste à valider. Pour la remise, joindre le résultat de l’installation depuis une copie propre.

**Fiche de revue à copier à chaque sprint**

| Sprint / version | Story et scénario | Attendu / observé | Preuve | Retour de TVC22 et décision | Suite / responsable |
|---|---|---|---|---|---|
| À remplir à la revue | | | | | |

**Fiche de rétrospective à ouvrir dès le planning**

| Objectif et résultat réel | Fait marquant et cause | Leçon Lxx | Amélioration décidée | Responsable / échéance | Vérification au sprint suivant |
|---|---|---|---|---|---|
| À remplir avec l’équipe | | | | | |

À la clôture, reporter les stories inachevées au Product Backlog, dater les décisions et conserver une copie du bilan avec la version démontrée. Garder une numérotation continue des leçons. Une correction ultérieure prend la forme d’une note datée.

## Registre initial des décisions et dépendances

| Sujet | État au 20 novembre 2026 | Prochaine action et responsable proposé |
|---|---|---|
| Périmètre et remise | Établis par le courriel de Nike. | Nike reprend ces éléments dans la revue de remise. |
| Livrables déjà produits | Signalés par Nike, emplacement et version à identifier. | Nike rattache les références et marque les stories déjà couvertes avant S1. |
| Fidélité à Kokorico | Comparaison en attente du support de référence. | Manel identifie la version applicable et les écrans à comparer. |
| Projets réels et statuts | Liste publiable à confirmer. | TVC22 désigne la personne qui relit les fiches avant S3. |
| Intégration WordPress | Prise en charge par TVC22. Conditions techniques de reprise à préciser. | Webmaster indique le contexte d’hébergement et le point d’entrée attendu dans le README. |
| Calendrier et dépôt | Cadence proposée, dates et destination GitHub à confirmer. | Nike consigne les dates, la capacité et le dépôt lors de la planification. |

## Règles d’exécution pour le développement assisté

Nike garde la responsabilité du code remis, revoit le diff, décide des corrections, crée et signe lui-même ses commits selon sa configuration et effectue personnellement tout push GitHub. Codex travaille localement et peut écrire le code, installer les dépendances du projet et exécuter les tests. Aucun git add, commit, push, tag distant, PR, déploiement, changement d’identité Git ou signature au nom de Nike. Le journal distingue les modifications proposées par Codex, la revue de Nike et les résultats observés.

Chaque incrément Scrum comporte trois mandats autonomes DB, BE et FE avec un objectif de démonstration commun. Les fiches reprennent les rubriques du modèle partagé, y compris l’état initial, la restitution et les anticipations. Le responsable du contrat est le backend pour la réponse HTTP, la base garantit les statuts et React assure la présentation. Un changement de contrat est documenté et répercuté dans les trois mandats.

Ouvrir app_project_state_lab_vivant dans VS Code. Exécuter les fichiers S1-DB, S1-BE, S1-FE dans cet ordre, puis rejouer la démonstration. S2-DB, S2-BE et S2-FE suivent dans le même ordre. Les noms correspondent à des lots d’un même sprint Scrum. Dans chaque session, lire la fiche concernée et les rapports amont. Les dossiers du cours servent de références en lecture seule.

### Contrat proposé pour les deux sprints

GET /api/projects?status=en_cours ou status=termine. Réponse 200 sous la forme {"projects":[{"id":1,"title":"Projet de démonstration","summary":"Description fictive","status":"en_cours"}]}. Liste vide : {"projects":[]}. Statut absent ou inconnu : 400. Lecture MySQL indisponible : 503. Les erreurs renvoient {"error":{"message":"…"}} avec un message public en français. Ordre stable par id croissant. Les libellés affichés sont En cours et Terminés. La mise à jour de statut pour la démo utilise la base de test. Le site public reste en lecture seule.

### Environnement et observations du 20 novembre

Node v24.4.1, npm 11.5.1 et les commandes VS Code et Docker ont été repérés. Le démarrage de Docker et une connexion MySQL réussie restent à vérifier. Au premier lot, relever les versions réellement utilisées, contrôler la compatibilité des dépendances Vite, sauvegarder le lockfile et fournir les commandes Windows pour initialiser la base et lancer backend et frontend. Préférer l’installation locale au projet. Ne jamais écrire les secrets dans les rapports.

### Application des notions SED2515

Leçons 1–3 et Lab 4 : cadrage du besoin, audit d’utilisabilité, grille de Nielsen et scénario de test utilisateur. Distinguer inspection par l’équipe et observation d’un utilisateur. Tracer les résultats effectifs.

Leçons 4–7 : composants, props, hooks, état, navigation, cognitive walkthrough et CSS responsive. Décrire l’action du visiteur, ce qu’il voit et comment il sait qu’il a atteint son but.

Leçons 8–10 : communication asynchrone, architecture visuelle et tests HTTP. Examiner Network, comparer réponse et rendu, vérifier statuts et forme JSON. Préparer la configuration de reprise pour l’équipe TVC22.

Leçons 11–12 : store, actions, reducers, sélecteurs, transitions d’état et prototype basse fidélité. Redux porte l’état partagé du catalogue. Les interactions purement locales peuvent rester dans les composants.

Leçon 13 et Lab 9 : schéma relationnel, types, contraintes, requêtes paramétrées et persistance. Documenter la pertinence d’une jointure si une deuxième entité est introduite. Le modèle actuel à une table couvre le mandat.

Leçon 14 : Vitest, fonctions pures, React Testing Library render avec Provider, mocks isolés et Playwright pour le parcours complet. Les intégrations HTTP–MySQL tournent sur un vrai moteur de test.

Leçon 15 : tableau Scrum, stories, tâches, revue et rétrospective. Présentation-TVC22.pptx dans SED2515_Projet_Communautaire.zip sert de contexte universitaire. La comparaison visuelle finale dépend du support Kokorico identifié par TVC22.

Pour toute notion supplémentaire repérée dans les supports, consigner le support, le cas d’usage et la preuve attendue, ou le motif de report. Le mot render couvre ici le rendu React et le test de composant. Un hébergement distant chez Render demanderait une décision distincte.

Recette et présentation du samedi 21 novembre 2026

### Sprint 1 : démarrer la base de démo, puis Node et Vite. Montrer les deux entrées de catégorie, la fiche active, la requête HTTP et la ligne MySQL correspondante. Montrer un test de reducer, un test de rendu et un test d’intégration exécutés. Nike note la date, le résultat et les réserves.

Sprint 2 : si les trois lots et le test navigateur sont concluants, ouvrir Terminés, passer un projet fictif de En cours à Terminé dans la base de démonstration, actualiser et montrer qu’il a changé de liste. Restaurer la fixture ensuite. Présenter une observation Nielsen et sa correction. À défaut, présenter S1 et qualifier S2 par son état réel.

Grille Nielsen à remplir au S2 : pour chaque principe saisir écran, tâche, observation, gravité de 0 à 4, correction et preuve de retest. Examiner visibilité de l’état (chargement), langage du public (statuts), contrôle et liberté (retour), cohérence (libellés), prévention des erreurs (bascule rapide), reconnaissance (catégories visibles), flexibilité (clavier), sobriété (cartes lisibles), récupération (réessayer), aide (texte de l’état vide). Noter « non observé » si le scénario n’a pas été exécuté.
