import { rubriqueHref, titreRubrique, type RubriqueId } from '../routes'
import { ActionLink, Heading } from './ui'

type Props = {
  id: RubriqueId
  parent?: RubriqueId
  titre?: string
  detail?: string
  introduction?: string
  photo?: { src: string; srcSet?: string; width: number; height: number; alt: string }
  raccourci?: { cible: string; libelle: string }
}

export function RubriqueHero({ id, parent, titre, detail, introduction, photo, raccourci }: Props) {
  return <>
    <nav className="site-largeur fil-ariane" aria-label="Fil d’Ariane">
      <ol>
        <li><a href={rubriqueHref('accueil')}>Accueil</a></li>
        {parent && <li><a href={rubriqueHref(parent)}>{titreRubrique(parent)}</a></li>}
        {detail && <li><a href={rubriqueHref(id)}>{titreRubrique(id)}</a></li>}
        <li><span aria-current="page">{detail ?? titreRubrique(id)}</span></li>
      </ol>
    </nav>
    <header className={photo ? 'rubrique-ouverture rubrique-illustree' : 'rubrique-ouverture'}>
      {photo && <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height}
        srcSet={photo.srcSet} sizes={photo.srcSet ? '(max-width: 56rem) 100vw, 53vw' : undefined} fetchPriority="high" />}
      <div className="site-largeur">
        <Heading level={1} role="page">{titre ?? detail ?? titreRubrique(id)}</Heading>
        {introduction && <p>{introduction}</p>}
        {raccourci && <ActionLink href={'#' + raccourci.cible} showArrow={false}>
          {raccourci.libelle} <span aria-hidden="true">↓</span>
        </ActionLink>}
      </div>
    </header>
  </>
}
