import type { PageClient } from '../routes'

export const domaine = 'https://masvie.org/'

const rubriques = {
  accueil: {
    titre: 'MaSVie – Ma Santé Ma Vie | ONG de santé et d’éducation en Guinée',
    description: 'Ma Santé Ma Vie agit en Guinée pour la santé communautaire, l’éducation et l’environnement. Découvrez les actions de l’ONG à Kagbelen.',
  },
  organisation: {
    titre: 'L’équipe et la mission de MaSVie, ONG guinéenne à Conakry',
    description: 'Créée en 2020, l’ONG Ma Santé Ma Vie accompagne les communautés en Guinée. Découvrez son histoire, son équipe et ses engagements pour l’inclusion.',
  },
  domaines: {
    titre: 'Santé, éducation et assainissement à Kagbelen | MaSVie',
    description: 'Hygiène au marché de Kagbelen Plateau, nettoyage des quartiers et formation des jeunes à la gestion des déchets. Consultez les actions et résultats de MaSVie.',
  },
  approche: {
    titre: 'Notre travail avec les communautés en Guinée | MaSVie',
    description: 'Comment MaSVie associe les habitants et les collectivités aux projets en faveur des enfants, des femmes et des personnes en situation de handicap.',
  },
  perspectives: {
    titre: 'Projets et objectifs de MaSVie en Guinée',
    description: 'Découvrez les priorités de MaSVie pour renforcer la prévention des maladies, l’accès à l’éducation, le reboisement et la participation des jeunes en Guinée.',
  },
  soutien: {
    titre: 'Faire un don, devenir bénévole ou partenaire en Guinée | MaSVie',
    description: 'Particuliers, entreprises et bailleurs de fonds, découvrez comment soutenir les projets communautaires de MaSVie en Guinée par un don ou un partenariat.',
  },
  contact: {
    titre: 'Contacter MaSVie à Kagbelen Plateau, Conakry',
    description: 'Retrouvez les coordonnées de l’ONG Ma Santé Ma Vie à Kagbelen Plateau, en Guinée, pour une demande de partenariat, de bénévolat ou de don.',
  },
} satisfies Record<PageClient, { titre: string; description: string }>

export function referencement(id: PageClient) {
  const url = id === 'accueil' ? domaine : domaine + '?rubrique=' + id
  return { ...rubriques[id], url }
}
