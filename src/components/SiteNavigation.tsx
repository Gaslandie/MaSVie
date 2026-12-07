import { rubriqueHref, titreRubrique, type RubriqueId } from '../routes'

export function SiteNavigation({ current }: {current: RubriqueId}) {
  return <ul className="site-menu">
    {(['accueil', 'organisation', 'domaines', 'projets', 'actualites'] as const).map(id =>
      <li key={id}><a href={rubriqueHref(id)} aria-current={current === id ? 'page' : undefined}>
        {titreRubrique(id)}
      </a></li>
    )}
    <li><a className="action" href={rubriqueHref('contact') + '#titre-partenariats'} aria-current={current === 'contact' ? 'page' : undefined}>Nous supporter <span aria-hidden="true">↗</span></a></li>
  </ul>
}
