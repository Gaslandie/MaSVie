import type { PreviewKind } from './pages/Variantes'

export const rubriques = [
  ['accueil', 'Accueil'], ['organisation', 'Qui sommes-nous ?'], ['domaines', 'Domaines d’intervention'],
  ['projets', 'Projets et actions'], ['actualites', 'Actualités'], ['contact', 'Contact et partenariats'],
] as const

export const presentationRubriques = [
  ['vision', 'Vision'],
  ['mission', 'Mission'],
  ['devise', 'Devise'],
  ['valeurs-fondamentales', 'Valeurs fondamentales'],
] as const

export const menuClient = [
  ['accueil', 'Accueil'], ['organisation', 'Qui sommes-nous'], ['domaines', 'Nos actions'],
  ['approche', 'Notre approche'], ['perspectives', 'Perspectives'], ['soutien', 'Nous soutenir'], ['contact', 'Contact'],
] as const

export type PageClient = typeof menuClient[number][0]

export const pagesPubliques = [...menuClient, ...rubriques, ...presentationRubriques] as const
export type RubriqueId = typeof pagesPubliques[number][0]
export type RepereId = typeof presentationRubriques[number][0]

export function titreRubrique(id: RubriqueId) {
  return pagesPubliques.find(([key]) => key === id)![1]
}

export function pagePourRecherche(search: string) {
  const rubrique = new URLSearchParams(search).get('rubrique')
  const destination = rubrique === 'projets' || rubrique === 'actualites' ? 'domaines' : rubrique
  return menuClient.find(([id]) => id === destination) ?? menuClient[0]
}

export function rubriqueHref(id: string) {
  return import.meta.env.BASE_URL + '?rubrique=' + id
}

export function actualiteHref(id: string) {
  return rubriqueHref('actualites') + '&article=' + encodeURIComponent(id)
}

// Le chargement de la police peut encore déplacer les titres après le premier rendu.
export function scrollToPageAnchor() {
  const hash = location.hash
  if (!hash) return
  const target = document.getElementById(hash.slice(1))
  if (!target) return
  requestAnimationFrame(() => {
    void document.fonts.ready.then(() => {
      if (target.isConnected && location.hash === hash) target.scrollIntoView()
    })
  })
}

// Ces adresses disposent aussi d’un index.html pour les ouvertures directes sur un hébergement statique.
export const sitePages = new Map<string, PreviewKind | 'styles' | 'about'>([
  ['maquettes/accueil', 'accueil'],
  ['maquettes/page-a-propos', 'presentation'],
  ['styles', 'styles'],
  ['maquettes', 'navigation'],
  ['maquettes/hero', 'hero'],
  ['maquettes/sections', 'sections'],
  ['maquettes/a-propos', 'about'],
])
