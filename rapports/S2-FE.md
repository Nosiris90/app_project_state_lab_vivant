# S2-FE — Navigation et récupération — 24 novembre 2026

## Résultat

Les deux catégories sont consultables au clavier et à 375/1440 px. Actualiser relit les données. Réessayer récupère après une panne simulée, sans fixtures de secours. Les réponses anciennes ne remplacent pas le résultat récent.

## Modifications

src/App.tsx, App.css, projects.ts, projectsSlice.ts, projectsService.ts ; tests App.test.tsx et projectsSlice.test.ts ; browser-tests/layout.spec.ts et api.spec.ts ; playwright.config.ts ; package.json/package-lock.json pour user-event. Redux conserve un état par catégorie et le dernier requestId ; le composant annule la lecture abandonnée. Référence : état local du 24 novembre, aucun commit.

## Preuves

15 tests Vitest/RTL réussis ; lint et build réussis ; quatre tests Edge réussis (demo et réseau simulé, 375 et 1440 px). CA1 accepté techniquement : bascule et réponses hors ordre testées avec Provider et store réels. CA2 accepté techniquement : erreur/reprise, vide, focus, Tab et Entrée testés. Captures preuves/S2-FE-actifs-*.png, termines-*.png, erreur-*.png et vide-*.png. Les captures actifs 1440 et terminés 375 ont été inspectées visuellement.

## Cognitive walkthrough et inspection Nielsen

Parcours examiné par l’équipe technique : arrivée → lecture du titre → sélection Terminés → lecture du statut et de la fiche → retour En cours → actualisation. Scénario simulé complémentaire : liste vide → panne → Réessayer → succès. Aucune séance avec un véritable visiteur réalisée.

| Principe | Écran / observation | Gravité résiduelle 0–4 | Correction / retest |
|---|---|---|---|
| Visibilité de l’état | Catalogue : chargement et compteur annoncés | 0 | Zone dynamique et états testés |
| Langage du public | Catégories et badges en français | 0 | Terminé remplace la valeur technique ; tests de rendu |
| Contrôle et liberté | Retour possible entre les catégories | 0 | Boutons et Actualiser ; navigateur réussi |
| Cohérence | Même carte et mêmes états pour les deux statuts | 0 | Composants partagés ; deux catégories testées |
| Prévention des erreurs | Risque de réponse tardive à la bascule | 0 | Annulation et requestId ; test hors ordre réussi |
| Reconnaissance | Les deux catégories restent visibles | 0 | Sélection soulignée et aria-pressed ; capture mobile |
| Flexibilité | Navigation Tab, Entrée, lien d’évitement | 0 | Boutons natifs, focus visible ; Edge réussi |
| Sobriété | Titre, résumé, statut sans détails de configuration | 0 | Texte public en mode API ; inspection des captures |
| Récupération | Erreur distincte et commande Réessayer | 0 | Test 503 puis succès, alerte disparue |
| Aide | Message explicite lorsque la liste est vide | 0 | Tests des deux catégories ; aide plus avancée non observée |

Ces notes décrivent uniquement les scénarios inspectés ; elles ne certifient ni une conformité WCAG complète ni une approbation de Manel.

## Rejouer et suite

Depuis project_state_frontend : npm.cmd run test:run, npm.cmd run lint, npm.cmd run build, npm.cmd run test:browser. Pour démontrer : VITE_DATA_MODE=demo puis npm.cmd run dev, ouvrir 5173 et activer chaque catégorie. Référence Kokorico toujours à fournir. Proposition de commit : `feat(frontend): naviguer entre catégories et fiabiliser les lectures`.
