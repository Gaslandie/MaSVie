import type { PreviewKind } from './pages/NavigationPreview'

export function rubriqueHref(id: string) {
  return import.meta.env.BASE_URL + '?rubrique=' + id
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
