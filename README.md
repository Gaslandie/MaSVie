# Ma Santé Ma Vie

Maquette du site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite.

L’accueil reprend la composition de CC2II observée le 4 décembre 2026 sur ordinateur et mobile. La photographie pleine largeur, le panneau translucide, la typographie Plus Jakarta Sans et les découpes obliques sont adaptés au bleu et au vert de MaSVie. Les commandes du diaporama permettent de changer d’image et de suspendre la lecture. Le réglage de mouvement réduit donne la main au visiteur. [Accueil de référence](https://gaslandie.github.io/cc2ii/index.html) · [Diaporamas accessibles, W3C](https://www.w3.org/WAI/tutorials/carousels/)

L’accueil est la référence visuelle de toutes les rubriques du site. Elles partagent son en-tête, ses menus, sa typographie, ses boutons et son pied de page. Les pages intérieures ont un fil d’Ariane et une entrée plus courte. « Qui sommes-nous ? » et « Domaines d’intervention » s’ouvrent sur une photo. Les mentions violettes identifient les images temporaires et les informations à fournir par la cliente.

Le 4 décembre 2026, la navigation de CC2II et la présentation des domaines d’Action contre la Faim ont servi à vérifier deux choix pour MaSVie. Le menu conserve le même ordre sur toutes les pages et chaque domaine possède un lien direct. [Navigation cohérente, W3C](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) · [Domaines d’expertise, Action contre la Faim](https://www.actioncontrelafaim.org/notre-expertise/)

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
| `/?rubrique=organisation` | Page « Qui sommes-nous ? » accessible depuis le menu et le pied de page |
| `/?rubrique=domaines` | Les cinq domaines d’intervention, leurs objectifs et les informations de terrain à fournir par la cliente |
| `/?rubrique=vision`, `mission`, `devise`, `valeurs-fondamentales` | Les quatre rubriques de présentation accessibles depuis « Qui sommes-nous ? » |
| `/?rubrique=projets`, `actualites` | Les éléments attendus pour documenter les actions et publier les actualités |
| `/?rubrique=contact` | Le siège de l’ONG, les coordonnées et les modalités de partenariat à fournir |
| `/styles` | Couleurs, typographie et composants |
| `/maquettes` | Comparatif des navigations et pieds de page |
| `/maquettes/accueil` | Cinq compositions antérieures de l’accueil |
| `/maquettes/hero` | Comparatif des trois ouvertures de l’accueil |
| `/maquettes/sections` | Trois propositions pour les domaines d’intervention et l’approche communautaire, après le hero Reportage |
| `/maquettes/a-propos` | Huit maquettes de la section « À propos de MaSVie » présentée seule |
| `/maquettes/page-a-propos` | Comparatif des cinq compositions de la page « Qui sommes-nous ? » |

## Vérifier et compiler

`npm run build` contrôle les styles et les types, puis génère les fichiers du site dans `dist/`. Les textes de l’ONG sont regroupés dans `src/content/organisation.ts`. Le thème visuel est défini dans `src/styles/theme.css`, les éléments partagés dans `src/styles/site.css` et l’ouverture des rubriques dans `RubriqueHero`.

Pour les prochaines rubriques, placer `data-apparition=""` sur chaque grande section qui suit l’ouverture. Le bloc entier s’anime une fois pendant la lecture. Le visiteur qui active « Réduire les animations » voit directement son état final.

Les titres utilisent le composant `Heading`. Le niveau HTML suit la structure du document. Les styles de référence pour les titres et les alignements ont été consultés le 30 novembre 2026. [GOV.UK, Headings](https://design-system.service.gov.uk/styles/headings/) · [USWDS, Typography](https://designsystem.digital.gov/components/typography/)

Chaque push sur `main` lance la compilation et la publication de `dist/` sur GitHub Pages. Pour reproduire localement le build du dépôt, utiliser `npm run build -- --base /MaSVie/`.
