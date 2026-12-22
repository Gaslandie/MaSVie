import { photosActivites } from './photos-activites'

export type PhotoActivite = { src: string; srcSet: string; alt: string; width: number; height: number }
export type Activite = { id?: string; titre: string; texte: string; recit?: { titre: string; accroche: string; paragraphe: string }; photos?: readonly PhotoActivite[] }

const resultats = { personnes: 5000, menages: 2500, quartiers: 13, communes: 8 } as const
export const formatNombre = new Intl.NumberFormat('fr-FR')
const personnes = formatNombre.format(resultats.personnes)
const menages = formatNombre.format(resultats.menages)

export const indicateurs = [
  { valeur: resultats.personnes, minimum: true, libelle: 'Personnes sensibilisées à Kagbelen' },
  { valeur: resultats.menages, minimum: true, libelle: 'Ménages touchés par l’assainissement' },
  { valeur: resultats.quartiers, minimum: false, libelle: 'Quartiers représentés à la formation des jeunes' },
  { valeur: resultats.communes, minimum: false, libelle: 'Communes représentées à cette formation' },
] as const

const activites: readonly Activite[] = [
  {
    titre: 'Sensibilisation des femmes du marché de Kagbelen Plateau',
    texte: `Une journée sur l’hygiène et la salubrité avec les commerçantes du marché, dans la commune de Kagbelen, suivie de l’assainissement des lieux publics. Plus de ${personnes} personnes ont été touchées.`,
    recit: {
      titre: "Les femmes du marché de Kagbelen Plateau, actrices de leur santé",
      accroche: "Quand la propreté du marché devient l'affaire de toutes.",
      paragraphe: "Le marché est le cœur de la vie de Kagbelen, et ce sont les femmes qui le font vivre. MaSVie y a organisé une journée de sensibilisation avec les commerçantes du marché de Kagbelen Plateau. Au programme : l'hygiène, la salubrité et le lien direct entre un cadre de vie propre et la santé des familles. La journée s'est terminée par une grande opération d'assainissement des lieux publics, menée main dans la main avec les participantes. Mieux informées, ces femmes peuvent désormais porter le changement dans leurs foyers et dans toute la communauté.",
    },
    photos: [
      { ...photosActivites.marche, alt: 'Des femmes réunies devant les étals du marché.' },
      { ...photosActivites.nettoyage, alt: 'Des participants nettoient la rue avec des balais et une brouette.' },
    ],
  },
  {
    titre: 'Assainissement des quartiers de Kagbelen Plateau et de Basfonds',
    texte: `Une opération de salubrité menée avec les habitants pour enlever les déchets et nettoyer les espaces communs. Elle a touché plus de ${menages} ménages.`,
    recit: {
      titre: "Kagbelen Plateau et Basfonds : un quartier propre, une population en meilleure santé",
      accroche: "Ensemble, nous redonnons à nos quartiers le visage qu'ils méritent.",
      paragraphe: "Nous sommes convaincus que la santé commence dans la rue où l'on vit. MaSVie a donc mobilisé les habitants de Kagbelen Plateau et de Bafond pour une opération d'assainissement de leur quartier. Les équipes ont enlevé les déchets, nettoyé les espaces communs et dégagé les zones qui favorisent les maladies. Les habitants se sont engagés à garder leur quartier propre. Cette action rappelle une conviction qui nous guide : un environnement sain est la première protection contre les maladies.",
    },
  },
  {
    titre: 'Formation des cadres du secteur de l’assainissement',
    texte: 'MaSVie a participé à l’atelier de formation organisé par Enabel, l’Agence belge de développement, pour les cadres qui travaillent dans l’assainissement.',
    recit: {
      titre: "MaSVie renforce son expertise aux côtés d'ENABEL",
      accroche: "Se former pour mieux agir.",
      paragraphe: "MaSVie a pris part à l'atelier de formation organisé par ENABEL, l'Agence belge de développement, pour les cadres du secteur de l'assainissement. Pendant cet atelier, notre équipe a échangé avec des professionnels et des partenaires techniques sur les bonnes pratiques, les approches innovantes et les défis du secteur en Guinée. Nous en revenons avec de nouveaux outils et des partenariats plus solides. Cette expérience rendra nos actions de terrain encore plus efficaces au service des communautés.",
    },
    photos: [{ ...photosActivites.atelier, alt: 'Des participants échangent autour des tables de l’atelier.' }],
  },
  {
    titre: 'Distinction de la présidente de l’ONG',
    texte: 'La présidente a reçu le Prix spécial du jury 2026 pour le meilleur leadership féminin de la commune de Kagbelen.',
    photos: [{ ...photosActivites.prix, alt: 'La présidente présente son diplôme du Prix spécial du jury 2026.' }],
  },
  {
    titre: 'Formation des jeunes à la collecte et à la transformation des déchets',
    texte: `Un atelier de renforcement des capacités pour des jeunes de ${resultats.quartiers} quartiers répartis dans ${resultats.communes} communes.`,
    recit: {
      titre: `Les jeunes de ${resultats.quartiers} quartiers formés à la collecte et à la valorisation des déchets`,
      accroche: "Transformer les déchets en opportunités, c'est possible !",
      paragraphe: `MaSVie a réuni des jeunes de ${resultats.quartiers} quartiers répartis dans ${resultats.communes} communes pour un atelier de formation pratique. Ils y ont appris les techniques de collecte, de tri et de transformation des déchets. Ces jeunes deviennent ainsi de véritables acteurs de la salubrité dans leurs quartiers. Ils repartent aussi avec des compétences qui peuvent devenir une source de revenus. Notre conviction : la jeunesse guinéenne est une force pour bâtir des villes plus propres et plus durables.`,
    },
    photos: [
      { ...photosActivites.salle, alt: 'Des participants assis dans une salle regardent une présentation projetée.' },
      { ...photosActivites.jeunes, alt: 'Une femme se tient à côté d’un homme qui utilise une caméra sur trépied dans une rue.' },
    ],
  },
  {
    id: 'ramadan-labe',
    titre: 'Ramadan solidaire à Labé (2022–2025)',
    texte: 'Quatre années de suite, MaSVie a distribué des vivres aux familles de Labé pendant le Ramadan.',
    recit: {
      titre: 'La préparation des colis',
      accroche: 'Dans la cour, les sacs verts, bleus et noirs s’alignent, prêts à être distribués.',
      paragraphe: 'À Labé, notre équipe a rassemblé des denrées de première nécessité, dont du riz et des oignons, pour aider les familles à préparer les repas du Ramadan. Nous avons mené cette action en 2022, 2023, 2024 et 2025.',
    },
    photos: [
      { ...photosActivites.vivres, alt: 'Des sacs de riz, des filets d’oignons et des bidons jaunes rassemblés avant la distribution.' },
      { ...photosActivites.colis, alt: 'Des colis verts, bleus et noirs disposés dans la cour à Labé.' },
    ],
  },
]

const synthese = `Les actions de MaSVie ont touché plus de ${personnes} personnes et plus de ${menages} ménages dans la commune de Kagbelen. Elles ont aussi permis de former des jeunes venus de ${resultats.quartiers} quartiers et de ${resultats.communes} communes. À Labé, MaSVie a distribué des vivres pendant le Ramadan de 2022 à 2025.`

export const bilanActivites = [
  { id: 'activites', title: 'Activités réalisées par l’ONG MaSVie', paragraphs: [], activites },
  { id: 'synthese', title: 'Synthèse des résultats obtenus et des personnes touchées', paragraphs: [synthese] },
  {
    title: 'Personnes touchées', paragraphs: [], headers: ['Activités', 'Personnes touchées'],
    rows: [
      [activites[0].titre, `Plus de ${personnes} personnes`],
      ['Assainissement de Kagbelen Plateau et de Basfonds', `Plus de ${menages} ménages`],
      ['Formation Enabel', 'Cadres du secteur de l’assainissement, dont l’équipe de MaSVie'],
      ['Formation des jeunes', `Jeunes de ${resultats.quartiers} quartiers et de ${resultats.communes} communes`],
    ],
  },
  {
    title: 'Principaux résultats', paragraphs: [],
    items: [
      `Changement des comportements : plus de ${personnes} personnes, surtout des femmes commerçantes du marché de Kagbelen Plateau, connaissent mieux les règles d’hygiène et le lien entre la salubrité et la santé des familles.`,
      `Cadre de vie plus sain : les lieux publics de Kagbelen Plateau et de Basfonds ont été assainis, au bénéfice de plus de ${menages} ménages. Les risques de maladies liées à l’insalubrité ont ainsi diminué.`,
      'Implication des communautés : les habitants ont participé directement aux opérations de nettoyage et se sont engagés à garder leur environnement propre.',
      'Capacités de l’ONG renforcées : la participation à l’atelier d’Enabel a apporté de nouvelles compétences à l’équipe de MaSVie et l’a rapprochée des acteurs du secteur de l’assainissement.',
      `Jeunes formés : les jeunes de ${resultats.quartiers} quartiers et de ${resultats.communes} communes maîtrisent désormais les techniques de collecte et de transformation des déchets. Ces compétences peuvent leur procurer des revenus.`,
      'Reconnaissance de l’ONG : la distinction de la présidente renforce la visibilité et la crédibilité de MaSVie.',
    ],
  },
] as const
