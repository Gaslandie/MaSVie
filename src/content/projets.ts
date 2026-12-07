import type { PhotoLegendee } from './photos-terrain'

export type ActionTerrain = {
  id: string
  titre: string
  localite: string
  // Dates ISO à la précision fournie par MaSVie (année, mois ou jour).
  debut: string
  fin?: string
  besoin: string
  publicConcerne: string
  objectif: string
  activites: readonly string[]
  resultats?: string
  photos?: readonly PhotoLegendee[]
  aLaUne?: boolean
}

// Fiches validées par MaSVie et photographies autorisées pour l’action concernée.
export const actionsTerrain: readonly ActionTerrain[] = []

export const perspectives = [
  'Renforcer sa présence dans les régions et préfectures de la Guinée ;',
  'Développer des programmes intégrés d’éducation, de santé et d’environnement ;',
  'Accroître l’accès des communautés à l’information et aux services sociaux de base ;',
  'Renforcer les capacités de son personnel et de ses bénévoles ;',
  'Développer des partenariats techniques et financiers durables ;',
  'Mettre en place des antennes locales opérationnelles ;',
  'Améliorer ses mécanismes de suivi, d’évaluation et de redevabilité ;',
  'Promouvoir davantage la participation des femmes et des jeunes ;',
  'Contribuer à la réalisation des Objectifs de développement durable.',
]
