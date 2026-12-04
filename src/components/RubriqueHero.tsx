import { photosTerrain, type PhotoTerrain } from '../content/photos-terrain'
import { rubriqueHref, titreRubrique, type RubriqueId } from '../routes'
import { EtiquetteImageTemporaire } from './InterventionPhoto'
import { Heading } from './ui'

type Props = {
  id: RubriqueId
  parent?: RubriqueId
  titre?: string
  introduction?: string
  photo?: PhotoTerrain
}

export function RubriqueHero({ id, parent, titre = titreRubrique(id), introduction, photo }: Props) {
  return <>
    <nav className="site-largeur fil-ariane" aria-label="Fil d’Ariane">
      <ol>
        <li><a href={rubriqueHref('accueil')}>Accueil</a></li>
        {parent && <li><a href={rubriqueHref(parent)}>{titreRubrique(parent)}</a></li>}
        <li><span aria-current="page">{titreRubrique(id)}</span></li>
      </ol>
    </nav>
    <header className={'rubrique-ouverture' + (photo ? ' rubrique-illustree' : '')}>
      {photo && <img className={'rubrique-fond photo-' + photo} {...photosTerrain[photo]} sizes="100vw" fetchPriority="high" />}
      <div className="site-largeur">
        <div className="rubrique-chapeau">
          <Heading level={1} role="page">{titre}</Heading>
          {introduction && <p>{introduction}</p>}
        </div>
      </div>
      {photo && <EtiquetteImageTemporaire />}
    </header>
  </>
}
