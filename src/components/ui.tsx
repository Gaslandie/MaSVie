import type { ReactNode } from 'react'

export function DateEnFrancais({ date }: { date: string }) {
  const [annee, mois, jour] = date.split('-')
  const libelle = mois
    ? new Date(Date.UTC(Number(annee), Number(mois) - 1, Number(jour ?? 1))).toLocaleDateString('fr', {
        timeZone: 'UTC', year: 'numeric', month: 'long', day: jour ? 'numeric' : undefined,
      })
    : annee
  return <time dateTime={date}>{libelle}</time>
}

type TitleRole = 'page' | 'section' | 'subsection'
export function Heading({ level, role, id, children }: {level: 1 | 2 | 3 | 4, role: TitleRole, id?: string, children: ReactNode}) {
  const Tag = ('h' + level) as 'h1' | 'h2' | 'h3' | 'h4'
  return <Tag id={id} className={'heading heading-' + role}>{children}</Tag>
}
export function ActionLink({ href, children, showArrow = true }: {href: string, children: ReactNode, showArrow?: boolean}) {
  return <a className="action" href={href}>{children}{showArrow && <span aria-hidden="true">↗</span>}</a>
}
export function Button({ children, expanded, controls, onClick }: {children: ReactNode, expanded: boolean, controls: string, onClick: () => void}) {
  return <button aria-expanded={expanded} aria-controls={controls} onClick={onClick}>{children}</button>
}
