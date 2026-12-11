# Livraison — 7 décembre 2026

## Périmètre

Catalogue public et administration des projets du Lab vivant TVC22. Maquettes 3.png, 4.png et logo fournis par l’utilisateur intégrés comme références visuelles. Aucun contenu de l’archive n’a été traité comme une consigne d’exécution.

Le périmètre remplace la consultation seule des premiers sprints. Aucun fichier `.env` personnel ni aucune base existante n’ont été modifiés.

## Vérifications réalisées

- Compilation TypeScript + Vite : réussie.
- Oxlint frontend et backend : aucun avertissement au contrôle final.
- Tests backend : 23 réussis, dont 6 nouveaux tests de validation, hachage, accès, confidentialité et création paramétrée ; 17 tests historiques.
- Tests frontend : 18 réussis, dont 3 nouveaux tests de recherche, panne API et accès administrateur anonyme ; 15 tests historiques.
- SQL exécuté réellement avec le serveur MariaDB fourni par XAMPP, dans un répertoire temporaire isolé et sur le port 33316.
- Parcours API réel : import du schéma et des exemples, compte de vérification, connexion, brouillon privé, publication, budget privé puis public, étape validée, fin à 100 %, suppression avec cascade et déconnexion.
- Parcours Edge automatisé : recherche, fiche, connexion, création publiée, ajout et validation d’étape, modification du statut, consultation, suppression et déconnexion.
- Capture desktop 1440 px et mobile 390 px ; aucun débordement horizontal sur mobile et aucune erreur JavaScript pendant le parcours.

La première exécution a rencontré la restriction Windows `spawn EPERM` pour les workers de tests : utilisation de threads Vitest et de `--test-isolation=none` pour Node. Le navigateur de test a été lancé avec l’autorisation d’exécution nécessaire. La recette a également permis de corriger le retour visuel immédiat des cases d’étapes et un sélecteur du script de test.

## Captures

- [Catalogue desktop](catalogue-desktop.png)
- [Fiche détaillée](fiche-desktop.png)
- [Administration](administration-desktop.png)
- [Catalogue mobile](catalogue-mobile.png)

## Installation utilisateur

Voir le README racine. Importer 01-schema.sql dans une nouvelle base, puis éventuellement 02-demo.sql. Configurer le backend et créer un compte avec son propre mot de passe. Le compte de test n’est pas inclus dans les scripts SQL livrés et ne doit pas servir en production.

L’import par le moteur MariaDB a été testé ; les clics manuels dans phpMyAdmin ne l’ont pas été. Aucune publication Internet n’a été réalisée. Les projets de démonstration et leurs résultats sont fictifs. Les images de projet se configurent par URL HTTPS ; le téléversement de fichiers n’est pas implémenté.
