import { rubriqueHref, titreRubrique, type RubriqueId } from '../routes'
import { Heading } from './ui'

type Props = {
  id: RubriqueId
  parent?: RubriqueId
  titre?: string
  detail?: string
  introduction?: string
}

export function RubriqueHero({ id, parent, titre, detail, introduction }: Props) {
  return <>
    <nav className="site-largeur fil-ariane" aria-label="Fil d’Ariane">
      <ol>
        <li><a href={rubriqueHref('accueil')}>Accueil</a></li>
        {parent && <li><a href={rubriqueHref(parent)}>{titreRubrique(parent)}</a></li>}
        {detail && <li><a href={rubriqueHref(id)}>{titreRubrique(id)}</a></li>}
        <li><span aria-current="page">{detail ?? titreRubrique(id)}</span></li>
      </ol>
    </nav>
    <header className="rubrique-ouverture">
      <div className="site-largeur">
        <Heading level={1} role="page">{titre ?? detail ?? titreRubrique(id)}</Heading>
        {introduction && <p>{introduction}</p>}
      </div>
    </header>
  </>
}
