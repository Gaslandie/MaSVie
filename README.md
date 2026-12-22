# Ma Santé Ma Vie

Site institutionnel de l’ONG guinéenne Ma Santé Ma Vie, réalisée avec React, TypeScript et Vite.

L’accueil reprend la composition de CC2II observée le 4 décembre 2026 sur ordinateur et mobile. La photographie pleine largeur, le panneau translucide, la typographie Plus Jakarta Sans et les découpes obliques sont adaptés au bleu et au vert de MaSVie. L’accueil actif utilise une photographie fixe. Les variantes du diaporama restent dans les maquettes. [Accueil de référence](https://gaslandie.github.io/cc2ii/index.html) · [Diaporamas accessibles, W3C](https://www.w3.org/WAI/tutorials/carousels/)

L’accueil est la référence visuelle de toutes les rubriques du site. Elles partagent son en-tête, ses menus, sa typographie, ses boutons et son pied de page. Les pages intérieures ont un fil d’Ariane et une entrée plus courte. Les mentions violettes identifient les informations à fournir par la cliente.

Le 4 décembre 2026, la navigation de CC2II et la présentation des domaines d’Action contre la Faim ont servi à vérifier deux choix pour MaSVie. Le menu conserve le même ordre sur toutes les pages et chaque domaine possède un lien direct. [Navigation cohérente, W3C](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html) · [Domaines d’expertise, Action contre la Faim](https://www.actioncontrelafaim.org/notre-expertise/)

Le 6 décembre 2026, la liste de projets d’Action contre la Faim et la fiche IMPULSE de Solthis en Guinée ont servi de références pour « Projets et actions ». Chaque action documentée de MaSVie présente son lieu et sa période avant l’ouverture de la fiche qui détaille les publics et les activités. [Projets, Action contre la Faim](https://www.actioncontrelafaim.org/projet/) · [IMPULSE, Solthis](https://solthis.org/fr/projets-afrique/impulse/)

Pour « Actualités », les articles mis en avant par Action contre la Faim et le compte rendu de Solthis à Conakry ont été consultés le 6 décembre 2026. MaSVie reprend la mise en avant d’une nouvelle et les repères de date et de lieu qui permettent de situer un récit. [À la une, Action contre la Faim](https://www.actioncontrelafaim.org/actualites/a-la-une/) · [Compte rendu de Solthis](https://solthis.org/fr/sante-afrique-actu/cloture-projet-ruche/)

Le 6 décembre 2026, la page de contact de Solthis et les conseils de validation du W3C ont servi à situer le siège et à relier chaque erreur au champ concerné. [Contact de Solthis](https://solthis.org/fr/lecontact/) · [Validation des formulaires, W3C](https://www.w3.org/WAI/tutorials/forms/validation/)

Les adresses e-mail et les numéros de téléphone proviennent de la section 17 de la présentation de MaSVie. Les liens ouvrent la messagerie ou l’application d’appel du visiteur, avec l’indicatif international pour les numéros. Ces formats ont été vérifiés le 6 décembre 2026. [Liens de contact, MDN](https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/a) · [Format des liens téléphoniques, RFC 3966](https://www.rfc-editor.org/rfc/rfc3966)

## Choix du 14 décembre 2026

Sur ordinateur et téléphone simulé, [ALIMA](https://alima.ngo/fr/decouvrir/qui-sommes-nous/) montre son équipe dès le titre et [Action contre la Faim](https://www.actioncontrelafaim.org/nous-decouvrir/) donne un accès direct aux parties de la page. Sur MaSVie, la première phrase fournie par la cliente accompagne la photo du groupe. La découpe oblique permet de lire le texte sans masquer les visages. Un lien mène aux portraits de l’équipe. Le huitième portrait, celui de Modi Macka Barry, reprend la photo et la fonction fournies par Gassama. Le cadrage circulaire se fait à l’affichage.

Comme [Agir avec ALIMA](https://alima.ngo/fr/agir/), « Nous soutenir » distingue les façons de s’engager. Le raccourci « Faire un don » mène au numéro Orange Money, aux contacts pour une remise en espèces ou en nature et à la demande de coordonnées bancaires. Le [lien WhatsApp](https://faq.whatsapp.com/5913398998672934) prépare le message. Le donateur choisit de l’envoyer et l’ONG lui répond directement. Le site ne collecte aucun paiement. Avant publication, Gassama pourra confirmer avec l’ONG que le numéro Orange Money reçoit aussi les demandes WhatsApp.

La [page de contact de Solthis](https://solthis.org/fr/lecontact/) associe adresse, formulaire et carte. À la demande de Gassama, le pied de page reprend les deux numéros de Contact. Depuis le 19 décembre, « Afficher la carte » déclenche le chargement de Google Maps et « Masquer la carte » retire la carte. La [vue du quartier](https://mapcarta.com/fr/N8887918108) situe Kagbelen Plateau. Gassama pourra préciser le point avec la cliente lorsqu’elle aura confirmé l’entrée du siège. Le [lien Google Maps](https://developers.google.com/maps/documentation/urls/get-started#map-action) ouvre la même zone sans indiquer de bâtiment. Le formulaire reste une démonstration locale.

Pour les contrôles, vérifier les [niveaux des titres](https://design-system.service.gov.uk/styles/headings/), le [contraste](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), la [lecture à 320 px](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) et la [réduction des animations](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html). Le clavier doit permettre d’atteindre chaque raccourci, de lire un récit et de corriger les champs obligatoires.

[Voir le site sur GitHub Pages](https://gaslandie.github.io/MaSVie/)

## Lancer le site

Avec Node.js 24 et npm, exécuter ces commandes depuis la racine du projet.

```sh
npm ci
npm run dev
```

Ouvrir l’adresse locale affichée dans le terminal. Le site fonctionne sans base de données.

## Vues disponibles

| Chemin | Contenu |
| --- | --- |
| `/` | Accueil retenu et accès aux rubriques |
| `/?rubrique=organisation` | Qui sommes-nous, histoire, vision, mission, devise, valeurs et accès direct à l’équipe |
| `/?rubrique=domaines` | Nos actions, avec les cinq domaines, les activités et le bilan |
| `/?rubrique=approche` | Méthode, bénéficiaires et zone d’intervention |
| `/?rubrique=perspectives` | Objectifs et perspectives |
| `/?rubrique=soutien` | Partenariat, bénévolat, modalités de don (`#faire-un-don`) et partenaires |
| `/?rubrique=contact` | Coordonnées, carte du quartier et formulaire de démonstration |
| `/?rubrique=vision`, `mission`, `devise`, `valeurs-fondamentales` | Accès aux sections correspondantes de « Qui sommes-nous » |
| `/?rubrique=projets`, `actualites` | Anciennes adresses affichant désormais « Nos actions » |
| `/styles` | Couleurs, typographie et composants |
| `/maquettes` | Comparatif des navigations et pieds de page |
| `/maquettes/accueil` | Cinq compositions antérieures de l’accueil |
| `/maquettes/hero` | Comparatif des trois ouvertures de l’accueil |
| `/maquettes/sections` | Trois propositions pour les domaines d’intervention et l’approche communautaire, après le hero Reportage |
| `/maquettes/a-propos` | Huit maquettes de la section « À propos de MaSVie » présentée seule |
| `/maquettes/page-a-propos` | Comparatif des cinq compositions de la page « Qui sommes-nous ? » |

## Vérifier et compiler

`npm run build` contrôle les styles et les types, puis génère les fichiers du site dans `dist/`. Le contenu actif se trouve dans `src/content/site-client.ts`. Les coordonnées sont centralisées dans `src/content/organisation.ts`. Le thème visuel est défini dans `src/styles/theme.css`, les éléments partagés dans `src/styles/site.css` et l’ouverture des rubriques dans `RubriqueHero`.

Pour les prochaines rubriques, placer `data-apparition=""` sur chaque grande section qui suit l’ouverture. Le bloc entier s’anime une fois pendant la lecture. Le visiteur qui active « Réduire les animations » voit directement son état final.

Les titres utilisent le composant `Heading`. Le niveau HTML suit la structure du document. Les styles de référence pour les titres et les alignements ont été consultés le 30 novembre 2026. [GOV.UK, Headings](https://design-system.service.gov.uk/styles/headings/) · [USWDS, Typography](https://designsystem.digital.gov/components/typography/)

Chaque push sur `main` lance la compilation et la publication de `dist/` sur GitHub Pages. Pour reproduire localement le build du dépôt, utiliser `npm run build -- --base /MaSVie/`.

### Portraits de l’équipe — 11 décembre 2026

Les portraits et informations transmis par Gassama sont associés explicitement dans `src/content/equipe.ts`. Les identités manquantes ne sont pas déduites des photos. Les fichiers sources restent préservés ; les trois nouvelles photos sont intégrées en WebP, sans envoi externe.

Référence vérifiée dans le navigateur : [équipe de Global EcoAction](https://globalecoaction.org/fr/equipe/), portraits circulaires de 220 px, grille espacée, nom et fonction sous la photo. Ce principe est repris avec les couleurs et titres existants de MaSVie. La description des images suit les recommandations du [W3C pour les images informatives](https://www.w3.org/WAI/tutorials/images/informative/).

Les portraits retirés de la galerie (`portrait-3.webp` et `portrait-6.webp`) restent conservés dans les fichiers sources.

Contrôles locaux : images chargées, bonne association des informations fournies, absence de débordement horizontal à 320, 390 et 1440 px ; légendes sans débordement avec texte à 200 % sur ordinateur. Contrastes du nom et du poste sur le fond de section : 6,21:1 et 12,87:1. Compilation avec la base `/MaSVie/` réussie. Le défaut de l’en-tête observé à 320 px avec texte à 200 % a été corrigé le 14 décembre. La signature se réduit au logo et au nom MaSVie sur une ligne lorsque l’espace manque.

## Livraison continue sur masvie.org · 19 décembre 2026

Après validation de Gassama, chaque push sur `main` lance deux publications indépendantes. [GitHub Pages](.github/workflows/pages.yml) garde les comparatifs. [Bluehost](.github/workflows/bluehost.yml) reçoit uniquement les sept rubriques publiques et leurs ressources. Le dépôt et son historique sont publics. Conserver les données privées, mots de passe et sauvegardes hors Git.

- Avant le push, utiliser Node 24 et `npm ci`, puis `npm run build:bluehost` et `python3 -B -m unittest discover -s deploy/bluehost` avec Python 3.11 ou ultérieur. Le premier contrôle vérifie les styles, les types et le HTML prérendu. Le second contrôle le budget de chargement et simule les erreurs de publication.
- L’environnement GitHub `bluehost` accepte la branche `main`. Les secrets `FTP_SERVER`, `FTP_USERNAME` et `FTP_PASSWORD` correspondent au serveur certifié et au compte FTPS dont la racine est limitée à MaSVie. Ne jamais employer le compte principal cPanel. Pour renouveler un accès, utiliser les [secrets d’environnement GitHub](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).
- [Le script de publication](deploy/bluehost/publier.py) contrôle la racine, relit les fichiers transférés puis bascule les règles Apache vers la version du commit. Les anciennes ressources restent disponibles pour les onglets ouverts. Ne pas copier le modèle `deploy/bluehost/.htaccess` tel quel sur le serveur.
- Dans Actions, vérifier la réussite de « Publier MaSVie sur Bluehost ». En cas d’échec des tests HTTPS après activation, le script tente de restaurer les règles précédentes. Vérifier le résultat dans le journal. Pour arrêter les nouvelles publications, désactiver ce workflow. Après correction du service, relancer sur la tête de `main`. Pour annuler un changement fonctionnel, publier le retour au code validé par un nouveau commit autorisé.
- Les versions sont conservées pour le retour arrière. Gassama réexaminera l’espace utilisé au prochain lancement. Aucun nettoyage automatique du dossier partagé.

Le [guide de chargement de la photo principale](https://web.dev/articles/optimize-lcp?hl=fr) recommande de la rendre visible dans le HTML initial. La page est livrée avec son texte, ses styles et sa photo prioritaire. La galerie attend que le lecteur approche. Pour refaire les variantes WebP après changement des originaux, utiliser `node scripts/photos.mjs` avec FFmpeg et libwebp, puis vérifier les cadrages. La [carte sur demande](https://web.dev/articles/embed-best-practices) évite les transferts Google à l’ouverture et suit le [modèle de bouton dépliable du W3C](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/). Un clic est nécessaire pour la voir.

Les [descriptions propres à chaque page](https://developers.google.com/search/docs/appearance/snippet?hl=fr) et leurs adresses de référence se trouvent dans `src/content/referencement.ts`. La version de relecture reste publique par lien, avec `noindex` et le formulaire de démonstration. Depuis le 22 décembre 2026, les pages s’ouvrent directement. L’export Bluehost vérifie l’absence de l’ancien avis. Le plan XML est généré dans `node_modules/.vite/masvie-ssr/sitemap.xml` hors publication. Au lancement validé par Gassama, réexaminer ces deux éléments, les assertions de contrôle, le plan du site et sa déclaration dans robots.txt. Garder la copie GitHub Pages hors index.
