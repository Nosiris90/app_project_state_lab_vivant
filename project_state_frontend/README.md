# Frontend — Lab vivant TVC22

Application active : `src/ManagementApp.tsx`. Contrats et appels HTTP : `src/managementApi.ts`. Styles : `src/Management.css`. Les images originales fournies sont conservées dans `public/brand`.

Installation complète : [guide principal](../README.md).

- `npm.cmd run dev` : http://127.0.0.1:5173
- `npm.cmd run build` : compilation TypeScript et bundle de production.
- `npm.cmd run lint` : analyse statique.
- `npm.cmd run test:run -- --pool=threads` : tests unitaires.

Le mode API est le mode par défaut. `VITE_DATA_MODE=demo` affiche uniquement un catalogue public fictif. `TVC22_API_TARGET` configure la cible du proxy Vite (par défaut http://127.0.0.1:3001).

Navigation par fragments : `#/`, `#/projets/1`, `#/admin`, `#/admin/nouveau`, `#/admin/1`. Aucun réglage de réécriture des pages n’est nécessaire sur un hébergement statique. `/api` doit être servi sur la même origine que le frontend.

Les anciens modules App, Redux et leurs tests sont conservés pour retracer les premiers sprints. `main.tsx` charge désormais ManagementApp. Les anciens tests navigateur des sprints ne sont plus la recette de l’application active ; le parcours de gestion est vérifié par `scripts/verify-management.mjs` sur l’environnement isolé décrit dans le guide.
