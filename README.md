# Ma Santé Ma Vie

Maquette du site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite. L’accueil associe la section « Reportage » à la navigation et au pied de page « Terrain ».

## Lancer la maquette

Avec Node.js 24 et npm, exécuter ces commandes depuis la racine du projet.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse locale affichée dans le terminal. La maquette fonctionne sans base de données.

## Vues disponibles

| Chemin | Contenu |
| --- | --- |
| `/` | Accueil retenu et accès aux rubriques |
| `/styles` | Couleurs, typographie et composants |
| `/maquettes` | Comparatif des navigations et pieds de page |
| `/maquettes/hero` | Comparatif des trois ouvertures de l’accueil |

## Vérifier et compiler

`npm run build` contrôle les styles et les types, puis génère les fichiers du site dans `dist/`. Les textes de l’ONG sont regroupés dans `src/content/organisation.ts` et le thème visuel dans `src/styles/theme.css`.
