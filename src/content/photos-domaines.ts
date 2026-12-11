// Photos transmises par MaSVie pour présenter ses activités et son équipe.
import marche from '../../selection-photos/activite-01-kagbelen-plateau/01-femmes-au-marche.webp'
import nettoyage from '../../selection-photos/activite-01-kagbelen-plateau/02-nettoyage-collectif.webp'
import formation from '../../selection-photos/activite-05-formation-jeunes/atelier-en-salle.webp'
import echanges from '../../selection-photos/activite-03-formation-enabel/01-echanges-en-atelier.webp'
import actionSociale from '../../selection-photos/equipe/action-sociale.webp'

export const photosDomaines = {
  sante: { src: marche, width: 1280, height: 720, alt: 'Des commerçantes réunies devant les étals.', legende: 'Sensibilisation à l’hygiène au marché de Kagbelen Plateau' },
  education: { src: formation, width: 1080, height: 607, alt: 'Des participants suivent une présentation en salle.', legende: 'Formation des jeunes à la gestion des déchets' },
  environnement: { src: nettoyage, width: 1280, height: 720, alt: 'Des habitants nettoient la rue avec des balais et une brouette.', legende: 'Nettoyage collectif à Kagbelen Plateau' },
  assistance: { src: actionSociale, width: 800, height: 803, alt: 'Portrait de Saliou Barry.', legende: 'Saliou Barry, secrétaire Action sociale et mobilisation des ressources' },
  participation: { src: echanges, width: 1280, height: 963, alt: 'Des participants échangent autour des tables.', legende: 'Échanges en atelier sur l’assainissement' },
}
