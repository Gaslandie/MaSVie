# Ma Santé Ma Vie

Maquette du site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite. Le hero « Reportage » est suivi du panorama « À propos de MaSVie », des domaines d’intervention de « Grand angle » et de l’approche communautaire de « Sommaire ». La navigation reprend la version « Terrain ». Le pied de page rassemble le logo de MaSVie, les trois réseaux sociaux prévus et les liens du site.

Le 30 novembre 2026, l’ouverture reprend le panneau clair posé sur la photo de la référence World Vision fournie. La photo et le texte viennent de MaSVie. L’entrée « Ce que nous faisons » d’UNICEF Guinée sert de référence pour l’appel à l’action. Le bouton de MaSVie ouvre la rubrique « Projets et actions » de la maquette. [World Vision](https://www.worldvision.org/sponsor-a-child) · [UNICEF Guinée](https://www.unicef.org/guinea/ce-que-nous-faisons)

Dans le panorama, chaque lien ouvre une page distincte de la maquette (Vision, Mission, Devise ou Valeurs fondamentales). La rubrique « Qui sommes-nous ? » utilise la composition « Album de terrain ». Les mentions violettes indiquent à la cliente où compléter l’histoire, les chiffres et l’équipe. La FAQ de l’accueil suit « Agir avec les communautés ». La photo panoramique, les accès thématiques au bas de l’image et la liste de questions s’inspirent des références du CICR fournies le 30 novembre 2026. [Présentation du CICR](https://www.icrc.org/en/about-international-committee-red-cross-icrc)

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
| `/styles` | Couleurs, typographie et composants |
| `/maquettes` | Comparatif des navigations et pieds de page |
| `/maquettes/hero` | Comparatif des trois ouvertures de l’accueil |
| `/maquettes/sections` | Trois propositions pour les domaines d’intervention et l’approche communautaire, après le hero Reportage |
| `/maquettes/a-propos` | Huit maquettes de la section « À propos de MaSVie » présentée seule |
| `/maquettes/page-a-propos` | Comparatif des cinq compositions de la page « Qui sommes-nous ? » |

## Vérifier et compiler

`npm run build` contrôle les styles et les types, puis génère les fichiers du site dans `dist/`. Les textes de l’ONG sont regroupés dans `src/content/organisation.ts` et le thème visuel dans `src/styles/theme.css`.

Les titres de section de l’accueil utilisent `Heading` avec `level={2}` et `role="section"`. Ils suivent la même marge gauche que le contenu. Les références consultées le 30 novembre 2026 sont GOV.UK pour le style commun à un niveau de titre et USWDS pour l’alignement à gauche des textes. [GOV.UK, Headings](https://design-system.service.gov.uk/styles/headings/) · [USWDS, Typography](https://designsystem.digital.gov/components/typography/)

Chaque push sur `main` lance la compilation et la publication de `dist/` sur GitHub Pages. Pour reproduire localement le build du dépôt, utiliser `npm run build -- --base /MaSVie/`.
