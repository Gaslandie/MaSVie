import { menuClient, rubriqueHref, type PageClient } from '../routes'

const actionsDuMenu: Partial<Record<PageClient, string>> = {
  soutien: 'action',
  contact: 'action menu-contact',
}

export function SiteNavigation({ current }: {current: PageClient}) {
  return <ul className="site-menu">
    {menuClient.map(([id, label]) => <li key={id}><a href={rubriqueHref(id)}
      className={actionsDuMenu[id]}
      aria-current={current === id ? 'page' : undefined}>{label}</a></li>)}
  </ul>
}
