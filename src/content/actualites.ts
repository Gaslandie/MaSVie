import type { PhotoLegendee } from './photos-terrain'

export type Actualite = {
  id: string
  titre: string
  type: 'Nouvelle de l’ONG' | 'Annonce' | 'Compte rendu'
  date: string // Date de publication au format AAAA-MM-JJ.
  localite?: string
  resume: string
  paragraphes: readonly string[]
  photo?: PhotoLegendee
  aLaUne?: boolean
}

// Articles validés pour diffusion par MaSVie. L’identifiant conserve le lien partagé.
const publications: readonly Actualite[] = []

export const actualites = [...publications].sort((a, b) => b.date.localeCompare(a.date))
export const actualiteALaUne = actualites.find(article => article.aLaUne) ?? actualites[0]
export const uneAFournir = 'Le titre, la date et le texte de l’actualité à mettre en avant, avec le lieu si elle concerne une localité précise.'

export type LectureActualite =
  | { vue: 'article'; titre: string; article: Actualite }
  | { vue: 'modele' | 'introuvable'; titre: string }

export function lectureActualite(params: URLSearchParams): LectureActualite | undefined {
  if (params.has('article')) {
    const article = actualites.find(item => item.id === params.get('article'))
    return article
      ? { vue: 'article', titre: article.titre, article }
      : { vue: 'introuvable', titre: 'Actualité introuvable' }
  }
  if (params.get('apercu') === 'article') return { vue: 'modele', titre: 'Modèle d’article' }
}
