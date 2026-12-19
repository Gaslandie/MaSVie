import type { ReactNode } from 'react'
import './styles/welcome-notice.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/board.css'
import './styles/site.css'
import { NavigationPreview } from './pages/NavigationPreview'
import { pagePourRecherche, presentationRubriques, rubriqueHref, sitePages } from './routes'

const path = location.pathname.slice(import.meta.env.BASE_URL.length)
const page = import.meta.env.MODE === 'bluehost' ? undefined
  : sitePages.get(path.replace(/(^|\/)index\.html$/, '').replace(/\/$/, ''))
if (!page) {
  const rubrique = new URLSearchParams(location.search).get('rubrique')
  if (presentationRubriques.some(([id]) => id === rubrique)) {
    history.replaceState(history.state, '', rubriqueHref('organisation') + '#' + rubrique)
  }
}

function renderPage(content: ReactNode) {
  const root = document.getElementById('root')!
  const app = !page || page === 'styles' ? <div className="site-public">{content}</div> : content
  if (root.dataset.page === pagePourRecherche(location.search)[0]) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}

if (page === 'about') {
  import('./pages/AboutPreview').then(({ AboutPreview }) => renderPage(<AboutPreview />))
} else if (page === 'styles') {
  document.title = 'Planche de styles · MaSVie'
  import('./pages/StyleBoard').then(({ StyleBoard }) => renderPage(<StyleBoard />))
} else if (page) {
  import('./pages/Variantes').then(composants => renderPage(
    <NavigationPreview initialSearch={location.search} apercu={{ type: page, composants }} />
  ))
} else {
  renderPage(<NavigationPreview initialSearch={location.search} />)
}
