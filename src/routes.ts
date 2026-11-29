import type { PreviewKind } from './pages/NavigationPreview'

// Ces adresses disposent aussi d’un index.html pour les ouvertures directes sur un hébergement statique.
export const sitePages = new Map<string, PreviewKind | 'styles' | 'about'>([
  ['styles', 'styles'],
  ['maquettes', 'navigation'],
  ['maquettes/hero', 'hero'],
  ['maquettes/sections', 'sections'],
  ['maquettes/a-propos', 'about'],
])
