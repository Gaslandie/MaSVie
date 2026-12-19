import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import { NavigationPreview } from './pages/NavigationPreview'
import { referencement } from './content/referencement'
import { menuClient } from './routes'

// Les mêmes composants produisent le HTML servi par Apache et la navigation React.
export function pages() {
  return menuClient.map(([id]) => {
    const { titre, description, url } = referencement(id)
    const entete = renderToStaticMarkup(<>
      <title>{titre}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
    </>)
    const html = renderToString(<div className="site-public">
      <NavigationPreview initialSearch={new URL(url).search} />
    </div>)
    return { id, url, entete, html }
  })
}
