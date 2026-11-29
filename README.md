# Ma Santé Ma Vie

Maquette du site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite. Le hero « Reportage » est suivi de la présentation « Repères », des domaines d’intervention de « Grand angle » et de l’approche communautaire de « Sommaire ». La navigation et le pied de page reprennent la version « Terrain ».

[Voir le site sur GitHub Pages](https://gaslandie.github.io/MaSVie/)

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
| `/maquettes/sections` | Trois propositions pour les domaines d’intervention et l’approche communautaire, après le hero Reportage |
| `/maquettes/a-propos` | Trois maquettes de la section « À propos de MaSVie » présentée seule |

## Vérifier et compiler

`npm run build` contrôle les styles et les types, puis génère les fichiers du site dans `dist/`. Les textes de l’ONG sont regroupés dans `src/content/organisation.ts` et le thème visuel dans `src/styles/theme.css`.

Chaque push sur `main` lance la compilation et la publication de `dist/` sur GitHub Pages. Pour reproduire localement le build du dépôt, utiliser `npm run build -- --base /MaSVie/`.
