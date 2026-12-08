import { menuClient, rubriqueHref, type PageClient } from '../routes'

export function SiteNavigation({ current }: {current: PageClient}) {
  return <ul className="site-menu">
    {menuClient.map(([id, label]) => <li key={id}><a href={rubriqueHref(id)}
      className={id === 'soutien' ? 'action' : undefined}
      aria-current={current === id ? 'page' : undefined}>{label}</a></li>)}
  </ul>
}
