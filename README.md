# Ma Santé Ma Vie

Maquette du site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite.

L’accueil reprend la composition de CC2II observée le 4 décembre 2026 sur ordinateur et mobile. La photographie pleine largeur, le panneau translucide, la typographie Plus Jakarta Sans et les découpes obliques sont adaptés au bleu et au vert de MaSVie. Les commandes du diaporama permettent de changer d’image et de suspendre la lecture. Le réglage de mouvement réduit donne la main au visiteur. [Accueil de référence](https://gaslandie.github.io/cc2ii/index.html) · [Diaporamas accessibles, W3C](https://www.w3.org/WAI/tutorials/carousels/)

L’accueil est la référence visuelle de toutes les rubriques du site. Elles partagent son en-tête, ses menus, sa typographie, ses boutons et son pied de page. Les pages intérieures ont un fil d’Ariane et une entrée plus courte. « Qui sommes-nous ? » et « Domaines d’intervention » s’ouvrent sur une photo. Les mentions violettes identifient les images temporaires et les informations à fournir par la cliente.

Le 4 décembre 2026, la navigation de CC2II et la présentation des domaines d’Action contre la Faim ont servi à vérifier deux choix pour MaSVie. Le menu conserve le même ordre sur toutes les pages et chaque domaine possède un lien direct. [Navigation cohérente, W3C](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) · [Domaines d’expertise, Action contre la Faim](https://www.actioncontrelafaim.org/notre-expertise/)

Le 6 décembre 2026, la liste de projets d’Action contre la Faim et la fiche IMPULSE de Solthis en Guinée ont servi de références pour « Projets et actions ». Chaque action documentée de MaSVie présente son lieu et sa période avant l’ouverture de la fiche qui détaille les publics et les activités. [Projets, Action contre la Faim](https://www.actioncontrelafaim.org/projet/) · [IMPULSE, Solthis](https://solthis.org/fr/projets-afrique/impulse/)

Pour « Actualités », les articles mis en avant par Action contre la Faim et le compte rendu de Solthis à Conakry ont été consultés le 6 décembre 2026. MaSVie reprend la mise en avant d’une nouvelle et les repères de date et de lieu qui permettent de situer un récit. [À la une, Action contre la Faim](https://www.actioncontrelafaim.org/actualites/a-la-une/) · [Compte rendu de Solthis](https://solthis.org/fr/sante-afrique-actu/cloture-projet-ruche/)

Le 6 décembre 2026, la page de contact de Solthis et les conseils de validation du W3C ont servi à situer le siège et à relier chaque erreur au champ concerné. Google Maps se charge à la demande, au niveau du quartier. [Contact de Solthis](https://solthis.org/fr/lecontact/) · [Validation des formulaires, W3C](https://www.w3.org/WAI/tutorials/forms/validation/)

Les adresses e-mail et les numéros de téléphone proviennent de la section 17 de la présentation de MaSVie. Les liens ouvrent la messagerie ou l’application d’appel du visiteur, avec l’indicatif international pour les numéros. Ces formats ont été vérifiés le 6 décembre 2026. [Liens de contact, MDN](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/a) · [Format des liens téléphoniques, RFC 3966](https://www.rfc-editor.org/rfc/rfc3966)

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
| `/?rubrique=projets` | Une action à découvrir, les fiches de terrain et le contact pour les projets. Les actions documentées sont regroupées dans `src/content/projets.ts`. |
| `/?rubrique=actualites` | À la une, dernières actualités et modèle d’article. Les publications validées dans `src/content/actualites.ts` alimentent aussi l’accueil. Chaque article s’ouvre et se partage avec `?rubrique=actualites&article=identifiant`. |
| `/?rubrique=contact` | E-mails et téléphones de MaSVie, formulaire de démonstration, adresse du siège et accès à Google Maps. Les saisies du formulaire sont vérifiées dans le navigateur. |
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

### Portraits de l’équipe — 11 décembre 2026

Les portraits et informations transmis par Gassama sont associés explicitement dans `src/content/equipe.ts`. Les identités manquantes ne sont pas déduites des photos. Les fichiers sources restent préservés ; les trois nouvelles photos sont intégrées en WebP, sans envoi externe.

Référence vérifiée dans le navigateur : [équipe de Global EcoAction](https://globalecoaction.org/fr/equipe/), portraits circulaires de 220 px, grille espacée, nom et fonction sous la photo. Ce principe est repris avec les couleurs et titres existants de MaSVie. La description des images suit les recommandations du [W3C pour les images informatives](https://www.w3.org/WAI/tutorials/images/informative/).

Les portraits retirés de la galerie (`portrait-3.webp` et `portrait-6.webp`) restent conservés dans les fichiers sources.

Contrôles locaux : images chargées, bonne association des informations fournies, absence de débordement horizontal à 320, 390 et 1440 px ; légendes sans débordement avec texte à 200 % sur ordinateur. Contrastes du nom et du poste sur le fond de section : 6,21:1 et 12,87:1. Compilation avec la base `/MaSVie/` réussie. Limite hors de cette retouche : à 320 px et texte à 200 %, l’en-tête existant devient trop haut et coupe le nom du site sur plusieurs lignes.
