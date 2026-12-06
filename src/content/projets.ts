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
