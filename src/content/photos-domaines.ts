// Photos des activités transmises par MaSVie, et illustration de l’assistance choisie par Gassama.
import { photosActivites } from './photos-activites'
import assistance from '../assets/assistance-enfants.webp'

export const photosDomaines = {
  sante: { ...photosActivites.marche, alt: 'Des commerçantes réunies devant les étals.', legende: 'Sensibilisation à l’hygiène au marché de Kagbelen Plateau' },
  education: { ...photosActivites.salle, alt: 'Des participants suivent une présentation en salle.', legende: 'Formation des jeunes à la gestion des déchets' },
  environnement: { ...photosActivites.nettoyage, alt: 'Des habitants nettoient la rue avec des balais et une brouette.', legende: 'Nettoyage collectif à Kagbelen Plateau' },
  assistance: { src: assistance, srcSet: undefined, width: 566, height: 354, alt: 'Un groupe d’enfants sourit face à l’objectif.', legende: '' },
  participation: { ...photosActivites.atelier, alt: 'Des participants échangent autour des tables.', legende: 'Échanges en atelier sur l’assainissement' },
}
