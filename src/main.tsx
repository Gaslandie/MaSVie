import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/board.css'
import { StyleBoard } from './pages/StyleBoard'
import { NavigationPreview } from './pages/NavigationPreview'
import { sitePages } from './routes'

const path = location.pathname.slice(import.meta.env.BASE_URL.length)
const page = sitePages.get(path.replace(/(^|\/)index\.html$/, '').replace(/\/$/, ''))
const root = createRoot(document.getElementById('root')!)
if (page === 'about') {
  import('./pages/AboutPreview').then(({ AboutPreview }) => root.render(<AboutPreview />))
} else if (page === 'styles') {
  document.title = 'Planche de styles · MaSVie'
  root.render(<StyleBoard />)
} else {
  root.render(<NavigationPreview preview={page} />)
}
