import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/board.css'
import { StyleBoard } from './pages/StyleBoard'
import { NavigationPreview } from "./pages/NavigationPreview"
const route = location.pathname.replace(/\/$/, '')
const styleBoard = route === '/styles'
const preview = route === '/maquettes/hero' ? 'hero' : route === '/maquettes' ? 'navigation' : undefined
if (styleBoard) document.title = 'Planche de styles · MaSVie'
createRoot(document.getElementById('root')!).render(
  styleBoard ? <StyleBoard /> : <NavigationPreview preview={preview} />
)
