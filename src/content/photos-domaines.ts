// Photographies d’illustration. Les fiches d’origine précisent le contexte et les droits.
import sante from '../assets/domaine-sante.webp'
import education from '../assets/domaine-education.webp'
import assistance from '../assets/domaine-assistance.webp'
import environnement from '../assets/domaine-environnement.webp'
import participation from '../assets/domaine-participation.webp'

export const photosDomaines = {
  sante: {
    src: sante, width: 960, height: 720,
    alt: "Des bénévoles de la Croix-Rouge échangent avec des habitants en Guinée.",
    legende: "Sensibilisation communautaire en Guinée",
    auteur: "CDC Global",
    source: "https://commons.wikimedia.org/wiki/File:Guinea_Red_Cross_volunteers_(3).jpg",
    licence: "CC BY 2.0",
    droits: "https://creativecommons.org/licenses/by/2.0",
  },
  education: {
    src: education, width: 500, height: 489,
    alt: "Deux écolières tiennent des livres devant leurs camarades.",
    legende: "Écolières à Conakry, Guinée",
    auteur: "Laura Lartigue (USAID)",
    source: "https://commons.wikimedia.org/wiki/File:Guinea_schoolgirls.jpg",
    licence: "Domaine public",
    droits: "",
  },
  assistance: {
    src: assistance, width: 960, height: 540,
    alt: "Des colis sont déposés près d’un véhicule pendant une distribution.",
    legende: "Distribution de vivres à John Obey, Sierra Leone",
    auteur: "JuliaBroska",
    source: "https://commons.wikimedia.org/wiki/File:Food_Distribution_for_an_ebola_affected_family_John_Obey_Sierra_Leone.jpg",
    licence: "CC BY-SA 4.0",
    droits: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  environnement: {
    src: environnement, width: 297, height: 450,
    alt: "Des enfants se tiennent derrière des rangs de jeunes plants.",
    legende: "Pépinière de reboisement à Guéckédou, Guinée",
    auteur: "Archives USAID",
    source: "https://commons.wikimedia.org/wiki/File:Guinea_tree_nursery.jpg",
    licence: "Domaine public",
    droits: "",
  },
  participation: {
    src: participation, width: 960, height: 540,
    alt: "Un homme prend la parole au milieu d’une assemblée.",
    legende: "Réunion sur la gestion d’une forêt en Sierra Leone",
    auteur: "E. Benya / USAID",
    source: "https://commons.wikimedia.org/wiki/File:Community_meeting_(8330375152).jpg",
    licence: "Domaine public",
    droits: "",
  },
}
