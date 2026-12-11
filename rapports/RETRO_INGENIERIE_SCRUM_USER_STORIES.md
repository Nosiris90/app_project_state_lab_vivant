# Lab vivant TVC22 — Rétro-ingénierie Scrum et user stories

Version documentaire du 7 décembre 2026 — état local du projet.

## 1. Objet et méthode

Ce document traduit le travail réalisé en un Product Backlog de **31 user stories**, réparties entre les trois sprints historiques et quatre incréments reconstitués. Il sert à présenter le projet universitaire, préparer une revue et poursuivre le développement.

**Ce document ne reconstitue pas fictivement des cérémonies Scrum.** S1–S3 figurent dans la gouvernance et les rapports. R4–R7 regroupent rétrospectivement les évolutions demandées ensuite : ils n’ont pas été planifiés ni exécutés comme quatre sprints formellement timeboxés. Leurs objectifs et scénarios de revue sont reconstruits à partir du produit livré.

Les user stories ne sont pas imposées par Scrum ; elles sont ici le format des éléments du Product Backlog. Chaque story exprime une valeur utilisateur. Une table, une API et un composant sont des moyens de réalisation. Les lots FE, BE et DB contribuent à un même incrément, pas à trois sprints indépendants.

Méthode : besoin exprimé → comportement observable → critères d’acceptation → tâches → dépendances → preuves et réserves. Aucune durée, estimation en points, vélocité ou décision de Product Owner n’est inventée.

### Sources et hiérarchie de preuve

| Réf. | Source | Usage |
|---|---|---|
| G | [Gouvernance Scrum](../Gouvernance_Scrum_TVC22.md) | Stories initiales US01–US07, hypothèse des trois sprints, responsabilités proposées. |
| H1 | [S1-FE](S1-FE.md), [S1-BE](S1-BE.md) | Réalisation du 21 novembre ; démo, API et limites de preuve MySQL au S1. |
| H2 | [S2-FE](S2-FE.md), [S2-BE](S2-BE.md) | Navigation, erreurs, lecture réelle et réserves historiques. |
| H3 | [S3-FE](S3-FE.md), [S3-BE](S3-BE.md), [recette S3](RECETTE_S3.md) | Reproductibilité ; validations éditoriale et humaine en attente. |
| L | [Livraison initiale du 7 décembre](IMPLEMENTATION_2026-12-07.md) | Première extension à l’administration, antérieure au téléversement. |
| J | [Journal de bord](JOURNAL_TRAVAIL_2026-11-24.md) | Incidents et évolutions ultérieures ; le nom conserve sa date d’origine. |
| U | [Guide actuel](../README.md) | Installation, droits et parcours actuels. |
| FE | [ManagementApp](../project_state_frontend/src/ManagementApp.tsx), [Accounts](../project_state_frontend/src/Accounts.tsx), [Categories](../project_state_frontend/src/Categories.tsx) | Comportement réel de l’interface active. |
| BE | [Gestion](../project_state_backend/src/management.js), [comptes/images](../project_state_backend/src/accounts.js), [catégories](../project_state_backend/src/categories.js) | Règles, API, contrôles et migration. |
| DB | [Schéma](../database/01-schema.sql), [exemples](../database/02-demo.sql) | Stockage et données fictives. |

Les rapports décrivent leur version historique ; le code actif et les notes ultérieures décrivent l’état actuel. « Téléversement non implémenté » dans L a ainsi été remplacé par US21. Les anciennes suites Redux et API en lecture seule sont conservées : leur réussite ne valide pas à elle seule les nouveaux écrans.

Aucun lien externe cité dans G n’est présenté comme nouvellement consulté. Aucun test applicatif n’a été relancé pour rédiger ce document : les résultats cités proviennent des vérifications déjà observées dans la session et les rapports.

## 2. Vision, acteurs et règles métier

**Product Goal reconstitué :** permettre à TVC22 de démontrer sa capacité à conduire des projets en présentant ses initiatives et réalisations, et donner à l’équipe les moyens de maintenir ces informations sans intervention dans le code pour les opérations courantes.

| Acteur | Besoin | Droit ou limite actuelle |
|---|---|---|
| Visiteur / client potentiel | Découvrir les projets, leur déroulement et leurs résultats. | Consultation publique sans compte ; pas d’espace client privé. |
| Administrateur | Gérer les projets, étapes, images et catégories. | Tous les administrateurs peuvent gérer tous les projets. |
| Administrateur connecté | Créer des comptes et tenir ses informations à jour. | Modification de son propre profil et mot de passe ; pas de suppression de comptes. |
| Responsable éditorial TVC22 | Valider les informations et décider de la publication. | Responsabilité métier ; aucun rôle technique distinct. |
| Webmaster / responsable technique | Installer, configurer et reprendre l’application. | Premier compte créé par commande ; hébergement Internet et WordPress non réalisés. |

Règles communes :

- Le **statut** indique l’avancement : À venir, En cours ou Terminé. La **catégorie** décrit le type de projet et est administrable.
- La publication est indépendante du statut : un projet terminé peut rester en brouillon.
- Terminé impose 100 %. Pour les autres statuts, l’avancement est manuel, sans calcul automatique à partir des étapes.
- Le budget est facultatif, exprimé en CAD et privé sauf autorisation explicite. La durée affichée est calendaire, pas un nombre d’heures travaillées.
- La suppression d’un projet est définitive et supprime ses étapes ; les images physiques restent sur disque.
- Aucun historique de versions ne permet de restaurer une fiche remplacée ou supprimée.

### Responsabilités Scrum

G propose Nike pour le suivi universitaire, Manel pour la revue visuelle, TVC22 pour le contenu et le webmaster pour la reprise. Il ne prouve pas de nomination formelle d’un Product Owner ou Scrum Master : ces fonctions restent **à confirmer**.

Codex a assisté la production du code, des documents et des tests. La revue humaine, la décision de remise et l’acceptation institutionnelle restent distinctes. Le retour de l’utilisateur « l’application est à un niveau acceptable » constitue un retour favorable sur la version locale, pas une signature de recette par TVC22.

## 3. Cartographie des sprints et incréments

Priorités **proposées rétrospectivement**, non historiques : P1 = parcours central ou protection indispensable ; P2 = autonomie et qualité d’usage. Elles doivent être arbitrées par le responsable du produit pour un backlog futur.

| Lot | Nature / repère | Objectif reconstitué | Stories | Priorité | Incrément et réserve |
|---|---|---|---|---|---|
| S1 | Historique, rapports du 21 novembre | Offrir une première consultation des projets actifs. | US01–US02 | P1 | Démo et API ; preuve MySQL encore différée au stade S1. |
| S2 | Historique, rapports du 24 novembre | Consulter les réalisations, comprendre les états, naviguer sur mobile/clavier. | US03–US05 | P1 | Catalogue complet à deux statuts ; réserves de reclassement réel dans H2. |
| S3 | Historique, rapports du 24 novembre | Préparer la recette et une reprise reproductible. | US06–US07 | P1 | Guides et installation testée ; approbation humaine et remise non attestées. |
| R4 | Reconstitué, extension du 7 décembre | Passer de la vitrine à la gestion complète des projets. | US08–US20 | P1 | Fiches, administration, étapes, confidentialité et SQL. |
| R5 | Reconstitué, évolutions suivantes | Rendre l’équipe autonome pour les images et les comptes. | US21–US25 | P2, sécurité P1 | Téléversement, comptes, mot de passe, favicon et erreurs. |
| R6 | Reconstitué, évolutions suivantes | Administrer les catégories et son profil. | US26–US30 | P2, intégrité P1 | Référentiel dynamique, propagation et protection des associations. |
| R7 | Reconstitué, dernier retour d’usage | Éviter la confusion entre création et modification. | US31 | P1 | Avertissement et accès direct à une nouvelle fiche ; retest utilisateur attendu. |

R4 est un regroupement fonctionnel conséquent : une future équipe le découperait selon sa capacité. Cette table n’affirme pas qu’il a tenu dans une semaine. Les lots reconstitués ne sont pas des engagements Scrum historiques.

### États des stories

- **V : réalisée, preuves techniques disponibles**, aux niveaux précisés.
- **I : implémentée, validation spécifique incomplète** ; compilation ou inspection seules ne prouvent pas tous les scénarios.
- **P : partiellement réalisée**, avec résultat restant à obtenir.
- **A : acceptation métier en attente**, même si des supports existent.

Les critères qui suivent décrivent ce qui doit être vérifiable. Ils ne signifient pas que tous les cas ont été testés exhaustivement. Ils héritent des règles communes et de la Definition of Done proposée en section 6.

## 4. User stories détaillées

### S1 — Première consultation

#### US01 — Repérer les projets et leurs états

**En tant que visiteur, je veux identifier les projets en cours et les réalisations terminées dès mon arrivée, afin de comprendre l’activité du Lab.**

- **Valeur / origine :** orientation immédiate ; G, E1/US01.
- **Critères d’acceptation :** étant donné l’accueil, quand je le consulte, alors En cours et Terminés sont identifiables ; quand je choisis un filtre, alors la sélection est perceptible ; Tous les projets et À venir complètent ces entrées dans la version actuelle.
- **Tâches réalisées :** FE — en-tête, commandes et badges ; BE/DB — statut cohérent dans les données.
- **Dépendances :** représentation du projet ; présentation enrichie ensuite par US08.
- **État / preuves :** V, H1/H2 et FE. Au S1, Terminés était annoncé mais non activé ; l’activation appartient à S2. Accord visuel officiel : US06.

#### US02 — Consulter les projets en cours

**En tant que visiteur, je veux consulter les initiatives actives avec leur titre et résumé, afin de connaître les activités actuelles.**

- **Valeur / origine :** rendre l’activité visible ; G, E2/US02.
- **Critères :** étant donné plusieurs statuts, quand je sélectionne En cours, alors seuls les projets correspondants apparaissent ; chaque carte contient titre, résumé et statut ; dans la version actuelle, les brouillons ne sont pas exposés.
- **Tâches :** FE — cartes et chargement ; BE — lecture JSON ; DB — projects et requête paramétrée.
- **Dépendances :** US01 et données disponibles.
- **État / preuves :** V. H1 prouve démo et modèle simulé ; H2/H3 apportent les lectures MySQL réelles ; L prouve le catalogue publié de l’application étendue.

### S2 — Catalogue complet et lisible

#### US03 — Retrouver les réalisations terminées

**En tant que visiteur, je veux consulter les projets terminés, afin d’apprécier les réalisations du Lab.**

- **Valeur / origine :** montrer les résultats ; G, E2/US03.
- **Critères :** sélectionner Terminés affiche les projets terminés et publiés ; après changement de statut et actualisation, le même projet rejoint le nouvel état ; aucune occurrence en double n’est affichée dans la liste.
- **Tâches :** FE — filtre ; BE — lecture sans cache ; DB — statut persistant.
- **Dépendances :** US02 ; US15 ajoute ensuite la modification depuis l’interface.
- **État / preuves :** V à l’état actuel, L et parcours de gestion. H2 ne prouvait la transition qu’en simulation : ne pas antidater la preuve réelle obtenue ensuite.

#### US04 — Comprendre les états de consultation

**En tant que visiteur, je veux distinguer chargement, absence de résultat et panne, afin de savoir si je dois patienter, modifier ma recherche ou réessayer.**

- **Critères :** une lecture en cours annonce le chargement ; un succès vide affiche un message distinct d’une erreur ; une panne ne déclenche pas l’affichage de données fictives ; après rétablissement, une relance permet de consulter les données.
- **Tâches :** FE — états et relance ; BE — erreurs JSON ; DB — erreurs de lecture contrôlées.
- **Dépendances :** US02/US03.
- **État / preuves :** V, H2 et ManagementApp.test.tsx. « Réessayer » appartient à l’ancien catalogue ; le catalogue actif propose « Actualiser ». Les tests de concurrence Redux restent historiques.

#### US05 — Parcourir le catalogue sur mobile et au clavier

**En tant que visiteur sur téléphone ou utilisant le clavier, je veux atteindre les projets et lire leurs informations, afin d’accéder au contenu avec mon mode d’interaction.**

- **Critères :** sur petit écran, le catalogue reste lisible sans débordement horizontal ; les commandes sont des éléments interactifs natifs ; le focus est visible et un lien donne accès au contenu principal.
- **Tâches :** FE — responsive, focus, lien d’évitement et annonces ; tests et captures.
- **Dépendances :** US01–US04.
- **État / preuves :** V sur les scénarios documentés : H2/H3 à 375/1440 px avec clavier, L à 390/1440 px sur la nouvelle version. Pas de certification WCAG ni de recette clavier exhaustive des nouveaux dialogues admin.

### S3 — Recette et reprise

#### US06 — Faire valider les contenus et la présentation

**En tant que responsable éditorial, je veux relire les projets et la présentation avant remise, afin que les informations publiques représentent correctement TVC22.**

- **Critères :** chaque fiche à publier possède un titre, résumé et statut vérifiables ; les exemples fictifs sont identifiables ; une personne habilitée consigne son accord, ses réserves ou ses corrections.
- **Tâches réalisées :** grille RECETTE_S3, exemples, captures et décisions attendues.
- **Dépendances :** US01–US05 et disponibilité de TVC22.
- **État / preuves :** A, H3. Charte fournie et retour favorable de l’utilisateur ne remplacent pas une recette institutionnelle formalisée. Ne pas marquer cette story acceptée officiellement.

#### US07 — Reprendre une version installable et identifiée

**En tant que webmaster, je veux lancer une version documentée et identifiable, afin de préparer son intégration et son hébergement.**

- **Critères :** une copie propre permet d’installer et lancer les deux serveurs ; le guide explique modes, configuration et diagnostics ; le destinataire reçoit une référence de version et consigne son essai de reprise.
- **Tâches :** FE/BE — guides, scripts et build ; DB — configuration ; essais d’installation et préparation de remise.
- **Dépendances :** catalogue opérationnel ; US19 étend ensuite le SQL.
- **État / preuves :** P. H3 prouve une installation propre historique. Les guides actuels et builds existent, mais ni remise GitHub, ni essai du webmaster, ni déploiement WordPress ne sont attestés. Pas d’installation propre complète revendiquée après chaque évolution.

### R4 — Vitrine et gestion complète

#### US08 — Reconnaître l’identité du Lab

**En tant que visiteur, je veux découvrir une présentation cohérente avec l’identité fournie, afin d’identifier le Lab vivant et sa démarche.**

- **Critères :** le logo officiel est visible ; les accents bleu, vert et rose reprennent les références ; l’introduction présente la démarche et donne accès au catalogue ; le rendu s’adapte au mobile.
- **Tâches :** FE — logo, couleurs, accueil, cartes et pied de page ; lecture des deux maquettes.
- **Dépendances :** charte, US01/US05.
- **État / preuves :** V sur implémentation et captures L. Approbation graphique formelle non présumée ; US24 complète l’onglet du navigateur.

#### US09 — Rechercher et filtrer les projets publiés

**En tant que visiteur, je veux rechercher une initiative et filtrer son statut, afin de retrouver rapidement les projets qui m’intéressent.**

- **Critères :** la recherche porte sur titre, résumé et catégorie sans distinction de casse ; recherche et statut se combinent ; aucun résultat affiche une explication et une remise à zéro ; les brouillons sont exclus.
- **Tâches :** FE — recherche, filtres, compteurs ; BE — liste publiée ; tests de recherche et de vide.
- **Dépendances :** US02/US03, US14.
- **État / preuves :** V, ManagementApp.test.tsx et parcours Edge L. Pas de pagination ni filtre public distinct par catégorie.

#### US10 — Consulter une fiche détaillée

**En tant que client potentiel, je veux ouvrir une carte et comprendre le projet, afin d’évaluer l’expérience du Lab.**

- **Critères :** une carte ouvre la bonne fiche ; les informations renseignées — description, objectifs, équipe, client, lieu, dates, résultats — sont consultables ; étapes et budget suivent leurs règles ; une fiche non publiée ou inconnue n’est pas exposée ; un retour au catalogue existe.
- **Tâches :** FE — navigation et détail ; BE — lecture par id et étapes ; DB — champs enrichis.
- **Dépendances :** US09, US14, US16/US17.
- **État / preuves :** V, L et capture de fiche. La durée affichée est calendaire inclusive si les deux dates sont renseignées.

#### US11 — Se connecter à l’espace équipe

**En tant que membre autorisé, je veux me connecter et me déconnecter, afin de gérer les projets dans un espace réservé.**

- **Critères :** les identifiants valides ouvrent l’espace ; les invalides sont refusés ; les routes de gestion refusent l’anonyme ; la déconnexion invalide la session ; une expiration exige une reconnexion.
- **Tâches :** FE — connexion ; BE — scrypt, cookies HttpOnly, session de huit heures, limitation des tentatives ; DB — users/sessions et empreintes de jetons.
- **Dépendances :** US19 pour le premier compte.
- **État / preuves :** V, tests management/accounts et parcours L. Pas de multifacteur ; limitation des tentatives en mémoire du processus.

#### US12 — Créer un projet distinct

**En tant qu’administrateur, je veux créer une nouvelle fiche, afin d’enregistrer une initiative supplémentaire sans remplacer une fiche existante.**

- **Critères :** Nouveau projet ouvre la création ; titre et résumé sont obligatoires ; une création valide produit un nouvel identifiant ; sa fiche s’ouvre ensuite en gestion ; des données invalides sont refusées.
- **Tâches :** FE — formulaire ; BE — POST validé et INSERT paramétré ; DB — identifiant et auteur.
- **Dépendances :** US11/US19.
- **État / preuves :** V sur création technique, L et management.test.js. La confusion d’usage ultérieure avec l’édition est traitée par US31.

#### US13 — Modifier une fiche existante

**En tant qu’administrateur, je veux actualiser les informations d’un projet, afin de garder sa présentation exacte.**

- **Critères :** la fiche choisie est chargée ; enregistrer conserve son id ; un succès est annoncé après réponse du serveur ; une nouvelle lecture restitue les changements ; changer le titre ne crée pas un projet supplémentaire.
- **Tâches :** FE — chargement et confirmation ; BE — PUT ; DB — UPDATE et date de modification.
- **Dépendances :** US11/US12.
- **État / preuves :** V, L et parcours navigateur. Pas de versions, restauration ou contrôle des éditions simultanées.

#### US14 — Publier ou conserver en brouillon

**En tant qu’administrateur, je veux choisir la visibilité d’un projet, afin de maîtriser l’information publique.**

- **Critères :** une nouvelle fiche est privée par défaut ; cocher puis enregistrer la publie ; décocher puis enregistrer la retire du catalogue et du détail public ; l’administration conserve l’accès aux brouillons.
- **Tâches :** FE — publication et visibilité ; BE — filtres publics ; DB — published.
- **Dépendances :** US11–US13.
- **État / preuves :** V, API réelle L et filtrage testé. Tout administrateur peut publier ; aucun circuit d’approbation séparé.

#### US15 — Suivre statut, calendrier et avancement

**En tant qu’administrateur, je veux renseigner l’état et les dates du projet, afin de communiquer sa progression.**

- **Critères :** seuls les trois statuts sont acceptés ; l’avancement est entier entre 0 et 100 ; Terminé impose 100 % ; une date invalide ou une fin antérieure au début est refusée ; les valeurs enregistrées apparaissent dans la fiche publiée.
- **Tâches :** FE — champs ; BE — validations ; DB — contraintes et dates sans décalage de fuseau.
- **Dépendances :** US13/US14.
- **État / preuves :** V, management.test.js et L. Les étapes n’entraînent pas automatiquement un changement du statut ou du pourcentage.

#### US16 — Gérer les étapes

**En tant qu’administrateur, je veux ajouter, valider ou retirer des étapes, afin de rendre le déroulement du projet compréhensible.**

- **Critères :** un projet créé accepte une étape avec titre et échéance facultative ; son état réalisé peut changer ; la suppression demande confirmation dans l’interface ; une fiche publiée expose ses étapes ; un échec de modification affiche une erreur.
- **Tâches :** FE — liste et cases ; BE — POST/PATCH/DELETE ; DB — milestones lié à projects.
- **Dépendances :** US12/US14.
- **État / preuves :** V, L et parcours API/Edge. Pas de formulaire d’édition du titre ou de la date d’une étape existante : retirer/recréer. Pas d’affectation individuelle.

#### US17 — Maîtriser la visibilité du budget

**En tant qu’administrateur, je veux garder le budget privé ou le publier, afin de ne partager que les informations autorisées.**

- **Critères :** montant facultatif et non négatif ; privé par défaut ; sans autorisation, la réponse publique ne livre pas sa valeur (budget null) ; avec autorisation, la fiche l’affiche en CAD ; l’administration retrouve le montant enregistré.
- **Tâches :** FE — montant et visibilité ; BE — projection publique ; DB — budget/budget_public.
- **Dépendances :** US13/US14.
- **État / preuves :** V, tests management et intégration L. Pas de facturation ni de suivi des dépenses.

#### US18 — Supprimer un projet après confirmation

**En tant qu’administrateur, je veux supprimer une fiche devenue inutile après confirmation, afin de maintenir le catalogue.**

- **Critères :** la cible est identifiable ; annuler conserve la fiche ; confirmer supprime projet et étapes ; le projet n’est plus consultable ; un accès anonyme est refusé.
- **Tâches :** FE — dialogue ; BE — DELETE protégé ; DB — cascade sur les étapes.
- **Dépendances :** US11/US12/US16.
- **État / preuves :** V, L et tests d’intégration. Suppression définitive pour tous les administrateurs ; pas de corbeille ; images physiques conservées.

#### US19 — Installer la base et créer le premier compte

**En tant que responsable technique, je veux importer le schéma et amorcer le premier compte, afin d’exécuter l’application avec XAMPP.**

- **Critères :** le SQL crée tables et relations dans une nouvelle base ; les exemples fictifs sont séparés ; la configuration relie l’API à la base ; le premier compte exige courriel valide et mot de passe d’au moins 12 caractères ; aucun mot de passe universel n’est fourni dans le SQL.
- **Tâches :** DB — schéma et exemples ; BE — pool et create-admin ; documentation Windows.
- **Dépendances :** moteur MySQL/MariaDB disponible ; complète US07.
- **État / preuves :** V pour moteur XAMPP isolé et API, L. L’import par clics phpMyAdmin n’a pas été exécuté par l’agent. Erreur d’archive RAR documentée dans J.

#### US20 — Utiliser une image distante

**En tant qu’administrateur, je veux associer une image HTTPS à une fiche, afin de personnaliser sa carte et son détail.**

- **Critères :** une URL HTTPS valide est enregistrable ; une URL non autorisée est refusée ; carte et fiche utilisent l’image ; sans image, une illustration graphique est affichée.
- **Tâches :** FE — champ et rendu ; BE — validation ; DB — image_url.
- **Dépendances :** US13.
- **État / preuves :** I : code et validation d’URL vérifiés, disponibilité des hébergeurs non garantie. Pas de copie locale des images distantes ; un lien inaccessible peut laisser une zone sans image. US21 ajoute l’envoi local.

### R5 — Images et comptes autonomes

#### US21 — Choisir une image sur son ordinateur

**En tant qu’administrateur, je veux téléverser une image locale avec un aperçu, afin d’illustrer le projet sans héberger moi-même le fichier ailleurs.**

- **Critères :** PNG, JPEG et WebP jusqu’à 5 Mo sont acceptés ; format non accepté et dépassement sont refusés ; l’envoi réussi affiche un aperçu ; enregistrer le projet conserve l’association ; retirer puis enregistrer retire cette association ; un fichier non associé à un projet publié n’est pas lisible anonymement.
- **Tâches :** FE — sélecteur, aperçu, retrait et attente ; BE — contrôle de signature, taille, nom aléatoire et accès ; stockage dans uploads.
- **Dépendances :** US11/US13/US14 ; complète US20.
- **État / preuves :** V, tests accounts/Accounts et verify-image-upload.mjs, J. Le test Edge utilise disque, navigateur, proxy et Express réels avec SQL/session simulés. Les fichiers abandonnés ne sont pas purgés automatiquement.

#### US22 — Créer un autre administrateur sans terminal

**En tant qu’administrateur connecté, je veux créer un compte d’équipe dans l’interface, afin de partager la gestion des projets.**

- **Critères :** la création est réservée aux administrateurs ; nom, courriel et mot de passe sont validés ; la confirmation concorde ; un courriel déjà utilisé est refusé ; le compte créé apparaît dans la liste, sans exposition du secret.
- **Tâches :** FE — Gestion des comptes ; BE — validation et hachage ; DB — unicité du courriel.
- **Dépendances :** US11/US19.
- **État / preuves :** V sur formulaire et API avec SQL simulé, tests accounts/Accounts. Aucun courriel d’invitation envoyé ; tous les comptes créés disposent des mêmes droits administrateur.

#### US23 — Modifier son propre mot de passe

**En tant qu’administrateur, je veux changer mon mot de passe après vérification de mon identité, afin de garder la maîtrise de mon accès.**

- **Critères :** le mot de passe actuel est vérifié ; le nouveau contient 12 à 256 caractères et diffère du précédent ; les deux saisies concordent ; le succès remplace le hash et invalide les sessions du compte ; une reconnexion est demandée.
- **Tâches :** FE — formulaire et reconnexion ; BE — vérification, mise à jour conditionnelle et invalidation ; DB — users/sessions.
- **Dépendances :** US11.
- **État / preuves :** V, tests accounts/Accounts. Pas de récupération par courriel, changement du secret d’autrui ou changement forcé au premier accès.

#### US24 — Reconnaître l’application dans l’onglet

**En tant qu’utilisateur, je veux voir le logo du Lab dans l’onglet du navigateur, afin de retrouver l’application parmi mes pages ouvertes.**

- **Critères :** la page déclare une icône ; son URL répond correctement ; le visuel est le logo fourni, servi localement.
- **Tâches :** FE — balise favicon et ressource PNG.
- **Dépendances :** logo, US08.
- **État / preuves :** V : balise inspectée et ressource HTTP 200 dans le test Edge ; rendu à toutes tailles et dans tous les navigateurs non audité.

#### US25 — Comprendre un échec d’envoi d’image

**En tant qu’administrateur, je veux recevoir une explication exploitable quand un envoi échoue, afin de corriger le problème et réessayer.**

- **Critères :** un échec de lecture locale conseille une copie locale ; une coupure réseau affiche un message français ; l’expiration de session demande une reconnexion ; taille excessive et route absente ont un diagnostic distinct ; après échec, la sélection redevient utilisable.
- **Tâches :** FE — copie ArrayBuffer, délai de 60 secondes, traitement des erreurs et réactivation ; diagnostic des serveurs et test navigateur.
- **Dépendances :** US21.
- **État / preuves :** V pour corrections et scénarios réseau/session, J et Accounts.test.tsx. La cause exacte du « Failed to fetch » initial n’a pas été reproduite ; un test isolé réussi ne prouve pas la résolution de toute panne sur le poste.

### R6 — Catégories et profil

#### US26 — Sélectionner une catégorie sans saisie libre

**En tant qu’administrateur, je veux choisir une catégorie dans une liste, afin d’éviter les variantes de saisie et de classer les projets de façon cohérente.**

- **Critères :** les choix proviennent du référentiel enregistré ; Sans catégorie est possible ; Actualiser recharge les choix ; une erreur de lecture est visible ; une ancienne valeur devenue absente est signalée à vérifier.
- **Tâches :** FE — remplacement de la saisie puis de la liste fixe par CategorySelect ; BE — lecture du référentiel ; DB — relation.
- **Dépendances :** US27 et EN03.
- **État / preuves :** V, Categories.test.tsx. Une catégorie renommée pendant l’édition peut nécessiter actualisation et nouvelle sélection ; l’API refuse une référence invalide.

#### US27 — Créer et consulter les catégories

**En tant qu’administrateur, je veux ajouter un type de projet et connaître son utilisation, afin d’adapter le classement aux activités du Lab.**

- **Critères :** un libellé de 1 à 100 caractères est accepté après nettoyage des espaces de bord ; vide et doublon sont refusés ; la catégorie devient sélectionnable après rechargement ; le nombre de projets associés est affiché.
- **Tâches :** FE — formulaire et compteurs ; BE — GET/POST ; DB — categories et unicité.
- **Dépendances :** US11/EN03.
- **État / preuves :** V, tests categories/Categories. La comparaison des noms suit la collation SQL de la colonne existante.

#### US28 — Renommer une catégorie et ses associations

**En tant qu’administrateur, je veux renommer une catégorie une seule fois, afin de mettre à jour tous les projets concernés sans les reprendre individuellement.**

- **Critères :** un nom valide non déjà utilisé remplace l’ancien ; tous les projets liés portent ensuite ce nom ; leurs identifiants restent inchangés ; un échec n’affiche pas de faux succès.
- **Tâches :** FE — renommage ; BE — UPDATE paramétré ; DB — ON UPDATE CASCADE.
- **Dépendances :** US27/EN03.
- **État / preuves :** V, test API et MySQL réel dans une transaction annulée, verify-categories.mjs et J. Pas d’historique des noms.

#### US29 — Supprimer une catégorie inutilisée

**En tant qu’administrateur, je veux retirer un choix devenu inutile sans endommager les projets, afin de garder une liste pertinente.**

- **Critères :** une catégorie utilisée a une suppression désactivée dans l’interface ; serveur et base refusent également cette suppression ; une catégorie inutilisée est supprimable après confirmation ; la valeur interne Sans catégorie n’est pas supprimable par l’administration.
- **Tâches :** FE — compteur, désactivation et confirmation ; BE — DELETE et conflit explicite ; DB — ON DELETE RESTRICT.
- **Dépendances :** US27/EN03 ; réaffectation par US13/US26.
- **État / preuves :** V, API/FE et MySQL réel. Pas de réaffectation automatique des projets.

#### US30 — Modifier son profil

**En tant qu’administrateur connecté, je veux modifier mon nom et mon courriel en confirmant mon mot de passe, afin de garder mes informations de connexion à jour.**

- **Critères :** nom et courriel sont validés ; le mot de passe actuel est requis ; un courriel déjà pris est refusé ; seul le compte de la session est modifié, même si le client fournit un autre identifiant ; les nouvelles informations sont affichées après succès.
- **Tâches :** FE — Mon profil et mise à jour de l’utilisateur ; BE — contrôles et UPDATE ; DB — unicité du courriel.
- **Dépendances :** US11.
- **État / preuves :** V sur API/composant avec SQL simulé, tests categories/Categories. Pas de vérification du courriel par lien ni d’édition du profil d’un collègue.

### R7 — Prévention des erreurs de mode

#### US31 — Distinguer création et modification

**En tant qu’administrateur, je veux savoir si je crée ou modifie une fiche et accéder directement à une nouvelle fiche, afin de ne pas remplacer un projet involontairement.**

- **Critères :** l’édition indique le numéro du projet et explique l’effet d’un changement de titre ; Nouveau projet ouvre une création ; quitter par ce bouton avec des modifications non enregistrées demande confirmation ; les commandes de création et d’enregistrement restent distinctes.
- **Tâches :** FE — avertissement et lien ; diagnostic des données en lecture seule ; note d’incident.
- **Dépendances :** US12/US13.
- **État / preuves :** I : code, compilation et lint vérifiés ; retest utilisateur attendu. La succession supposée de remplacements de titre ne peut pas être prouvée sans historique. Les fiches absentes n’ont pas été restaurées.

## 5. Travaux techniques et traçabilité

Ces travaux servent les stories ; ils ne constituent pas artificiellement des besoins utilisateur supplémentaires.

| Élément | Travail réalisé | Stories servies | Preuves et limites |
|---|---|---|---|
| EN01 — Communication et stockage | React/Vite, Express, mysql2, requêtes paramétrées, contraintes et relations. | US02–US04, US10–US19 | Tests HTTP et MySQL ; pas de preuve de tenue en charge en production. |
| EN02 — Accès et confidentialité | Scrypt, sessions, cookies, filtrage des brouillons/budgets/images et en-tête d’écriture. | US11/14/17/21–23/30 | Tests ciblés ; pas un audit de sécurité complet. |
| EN03 — Migration des catégories | categories, app_migrations, reprise des noms, clé étrangère et migration réexécutable. | US26–US29 | Migration locale appliquée et test MySQL réel ; droits CREATE/ALTER requis. |
| EN04 — Qualité | Tests unitaires, HTTP, composants, scripts Edge, lint, build et captures. | Selon critères de chaque story | Séparer ancien code, code actif, SQL simulé et moteur réel. |
| EN05 — Reprise et journal de travail | Guides, scripts, exemples, diagnostics et consignation des incidents. | US07/19/25/31 | Journal documentaire, pas journal d’audit des modifications de fiches. |

### Matrice de vérification

| Lot | Code principal | Tests et traces |
|---|---|---|
| S1–S2 | Ancien App.tsx, projectsSlice, projectsService ; app.js, routes/controllers/models. | App.test.tsx, projectsSlice.test.ts, projects.test.js ; H1/H2. |
| S3 | Guides, scripts de lecture et grille de recette. | Installation propre historique, live.spec.ts ; H3 et réserves humaines. |
| R4 | ManagementApp.tsx, managementApi.ts, management.js, auth.js, SQL. | management.test.js, ManagementApp.test.tsx, verify-isolated.mjs, verify-management.mjs ; L. |
| R5 | Accounts.tsx, accounts.js, index.html. | accounts.test.js, Accounts.test.tsx, verify-image-upload.mjs ; J. |
| R6 | Categories.tsx, categories.js, profil dans accounts.js. | categories.test.js, Categories.test.tsx, verify-categories.mjs ; J. |
| R7 | En-tête et lien de création dans Editor. | Compilation/lint, diagnostic J ; retest d’usage à faire. |

**Dernier ensemble de tests observé avant R7 : 31 backend et 26 frontend, soit 57.** Parmi eux, 17 backend et 15 frontend couvrent les modules historiques ; 14 backend et 11 frontend couvrent les nouveaux modules. Ce total ne représente ni 57 stories ni une couverture exhaustive du produit actif. Après R7, compilation et lint ont été rejoués, pas toute la suite pour ce seul changement d’interface.

Les scripts visant le port 33316 nécessitent leur environnement isolé ; ne pas les exécuter aveuglément sur la base utilisateur. La vérification des catégories emploie une transaction annulée, mais peut consommer des identifiants auto-incrémentés.

## 6. Definition of Done et revues

### Définition de terminé proposée

Cette formalisation sert à poursuivre le projet ; elle n’est pas présentée comme adoptée avant le développement.

1. La story porte une valeur utilisateur et des critères vérifiables.
2. Les éléments FE/BE/DB nécessaires sont intégrés, avec validation, erreurs et contrôle des droits.
3. Les critères sont vérifiés à un niveau adapté, en citant preuves et limites.
4. Compilation et contrôles pertinents réussissent ; les régressions connues sont consignées.
5. Les changements de données disposent d’une migration préservant les données à conserver.
6. Guide et journal correspondent au comportement livré.
7. Les réserves sont visibles et les décisions de revue ou de publication identifiables.

Une Sprint Review sert à inspecter l’incrément avec les parties prenantes et adapter le backlog. Elle ne se réduit pas à une démonstration technique. Faute de procès-verbaux, les scénarios ci-dessous sont **à rejouer**, pas des réunions déclarées réalisées.

| Revue | Scénario proposé | Décision à consigner |
|---|---|---|
| S1 | Ouvrir le catalogue, lire un projet actif, distinguer API et démo. | Compréhension du premier parcours. |
| S2 | Ouvrir Terminés, observer vide/erreur/reprise, parcourir au clavier/mobile. | Lisibilité et écarts d’usage. |
| S3 | Installer avec le destinataire et relire les contenus. | Reprise, réserves éditoriales et référence de remise. |
| R4 | Créer deux fiches, publier une seule, consulter son détail, changer le statut et vérifier le budget privé. | Périmètre de gestion et confidentialité. |
| R5 | Envoyer une image, créer un compte de test, changer son mot de passe et se reconnecter. | Autonomie et compréhension des erreurs. |
| R6 | Créer, affecter et renommer une catégorie, constater le refus de suppression ; modifier son propre profil. | Vocabulaire, cohérence et droits. |
| R7 | Créer trois initiatives distinctes puis modifier une seule fiche. | Trois lignes subsistent et le mode création/édition est compris. |

**Éléments non reconstructibles honnêtement :** capacité passée, points initiaux, temps passé par story, vélocité, burndown, dates précises de timeboxes, présences aux Daily Scrums et acceptation formelle du Product Owner. Ils ne doivent pas être renseignés comme des faits. Les prochaines estimations et sélections de Sprint Backlog devront être établies avec l’équipe.

## 7. Rétrospective issue des incidents

Analyse des faits consignés, pas procès-verbal d’une Sprint Retrospective. Les responsables sont des rôles proposés ; leurs engagements et échéances restent à fixer.

| Fait | Diagnostic | Action réalisée | Amélioration suivante / rôle proposé |
|---|---|---|---|
| Import SQL rejeté près de Rar! | Archive probable au lieu du SQL extrait ; fichier importé non inspecté. | Explication et journal. | Vérifier extension et contenu avant import / technique. |
| Création du compte refusée | Mot de passe vraisemblablement trop court ; minimum confirmé dans le code. | Consignes corrigées puis formulaire ajouté. | Confirmer création et connexion du destinataire / équipe. |
| Chemin frontend répété | Commande relative depuis le dossier déjà ciblé. | Explication du dossier courant. | Donner un repère de répertoire dans chaque procédure / documentation. |
| npm ci : EPERM sur Rolldown | Fichier probablement utilisé par Vite ; aperçu actif constaté. | Arrêt de l’aperçu détenu par Codex. | Arrêter le frontend avant réinstallation / équipe. |
| Failed to fetch | Échec réseau rapporté ; origine exacte non reproduite. | Copie stable, erreurs précises et test Edge. | Rejouer avec le fichier initial si récidive / développement. |
| Une fiche après plusieurs saisies | Réutilisation probable du mode édition ; historique absent. | Avertissement et bouton Nouveau projet. | Recette de trois créations et étude du versionnement / produit et développement. |
| Catégories libres puis fixes | Autonomie insuffisante. | Référentiel administrable avec contraintes. | Valider le vocabulaire réel / responsable produit. |
| Validation technique et métier confondues | Preuves surtout techniques. | États et réserves séparés. | Revue avec décideur et destinataire / responsable produit à désigner. |

## 8. Backlog restant — non livré

Candidats à discuter, non implémentés par cette rétro-ingénierie. L’ordre est proposé et reste à arbitrer.

| ID | Besoin futur | Critère de réussite à préciser | Situation actuelle |
|---|---|---|---|
| NEXT01 | En tant qu’administrateur, retrouver l’historique d’une fiche pour comprendre ou annuler une erreur. | Versions datées et restauration contrôlée. | Aucun historique métier. |
| NEXT02 | En tant que responsable TVC22, accepter les contenus et la présentation. | Revue avec décisions consignées. | Complément d’US06/US07, sans créer une deuxième story concurrente. |
| NEXT03 | En tant que webmaster, reprendre une version identifiée et la publier. | Version Git, essai du destinataire, HTTPS, sauvegardes et éventuelle intégration WordPress. | Remise et production non attestées. |
| NEXT04 | En tant qu’administrateur, éviter d’écraser les changements simultanés d’un collègue. | Détection de version concurrente et résolution. | Pas de contrôle d’édition concurrente des projets. |
| NEXT05 | En tant qu’utilisateur, récupérer mon accès après oubli du mot de passe. | Procédure sûre et testée. | Changement uniquement avec mot de passe actuel. |
| NEXT06 | En tant que responsable du Lab, limiter ou retirer les droits d’un compte. | Rôles, désactivation, protection du dernier administrateur. | Même droit pour tous ; pas de suppression de comptes. |
| NEXT07 | En tant que webmaster, maîtriser les sauvegardes et les images inutilisées. | Restauration éprouvée et nettoyage préservant les références. | Guide disponible, pas d’exercice complet de restauration ni de purge automatique. |
| NEXT08 | En tant qu’utilisateur au clavier, parcourir les dialogues administrateur. | Recette complète du focus, des annonces et des sorties. | Preuves historiques surtout centrées sur le catalogue. |

## 9. Utilisation pour la présentation universitaire

Présenter le besoin initial, les trois sprints historiques, les extensions R4–R7, puis démontrer le parcours et exposer les réserves. Pour chaque story montrée, citer son identifiant, sa valeur, un critère observable et la preuve disponible.

Les 31 fiches constituent un inventaire traçable de la réalisation. Elles ne remplacent ni la confirmation des rôles Scrum, ni une future estimation par l’équipe, ni la décision de publication de TVC22.
