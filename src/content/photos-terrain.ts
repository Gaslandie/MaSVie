import carnet from '../assets/carnet.webp'
import carnet480 from '../assets/carnet-480.webp'
import carnet800 from '../assets/carnet-800.webp'
import equipe from '../assets/equipe.webp'
import equipe480 from '../assets/equipe-480.webp'
import equipe800 from '../assets/equipe-800.webp'
import duo from '../assets/duo.webp'
import duo480 from '../assets/duo-480.webp'
import collecte from '../assets/collecte.webp'
import collecte400 from '../assets/collecte-400.webp'
import terrain from '../assets/terrain.webp'
import portrait from '../assets/portrait-carnet.webp'

export const photosTerrain = {
  carnet: { src: carnet, srcSet: `${carnet480} 480w, ${carnet800} 800w, ${carnet} 1280w`,
    width: 1280, height: 853, alt: 'Une personne consulte son carnet sur le terrain.' },
  equipe: { src: equipe, srcSet: `${equipe480} 480w, ${equipe800} 800w, ${equipe} 1280w`,
    width: 1280, height: 853, alt: 'Cinq personnes dans une rue, avec des gants et des seaux.' },
  duo: { src: duo, srcSet: `${duo480} 480w, ${duo} 930w`, width: 930, height: 620,
    alt: 'Deux personnes sourient devant un véhicule.' },
  collecte: { src: collecte, srcSet: `${collecte400} 400w, ${collecte} 630w`, width: 630, height: 840,
    alt: 'Des personnes ramassent des déchets près d’un camion.' },
  terrain: { src: terrain, width: 810, height: 1080, alt: 'Des personnes marchent le long d’une rue.' },
  portrait: { src: portrait, width: 667, height: 1000, alt: 'Une personne tient un carnet.' },
} as const

export type PhotoTerrain = keyof typeof photosTerrain

export type PhotoLegendee = { image: PhotoTerrain; legende: string }
