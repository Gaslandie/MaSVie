import type { ReactNode } from 'react'
import { WelcomeNotice } from './components/WelcomeNotice'
import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/board.css'
import './styles/site.css'
import { StyleBoard } from './pages/StyleBoard'
import { NavigationPreview } from './pages/NavigationPreview'
import { presentationRubriques, rubriqueHref, sitePages } from './routes'

const path = location.pathname.slice(import.meta.env.BASE_URL.length)
const page = sitePages.get(path.replace(/(^|\/)index\.html$/, '').replace(/\/$/, ''))
if (!page) {
  const rubrique = new URLSearchParams(location.search).get('rubrique')
  if (presentationRubriques.some(([id]) => id === rubrique)) {
    history.replaceState(history.state, '', rubriqueHref('organisation') + '#' + rubrique)
  }
}
const root = createRoot(document.getElementById('root')!)
function renderPage(content: ReactNode) {
  const screen = <>{content}<WelcomeNotice /></>
  root.render(!page || page === 'styles' ? <div className="site-public">{screen}</div> : screen)
}

if (page === 'about') {
  import('./pages/AboutPreview').then(({ AboutPreview }) => renderPage(<AboutPreview />))
} else if (page === 'styles') {
  document.title = 'Planche de styles · MaSVie'
  renderPage(<StyleBoard />)
} else {
  renderPage(<NavigationPreview preview={page} />)
}
