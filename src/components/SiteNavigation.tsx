import { useEffect, useRef, useState } from 'react'
import { domainesIntervention } from '../content/organisation'
import { presentationRubriques, rubriqueHref, titreRubrique, type RubriqueId } from '../routes'

const groups = [
  {
    id: 'organisation', label: titreRubrique('organisation'),
    links: [
      { label: 'Découvrir MaSVie', href: rubriqueHref('organisation') },
      ...presentationRubriques.map(([id, label]) => ({ label, href: rubriqueHref(id) })),
    ],
  },
  {
    id: 'domaines', label: 'Nos domaines',
    links: [
      { label: 'Tous les domaines d’intervention', href: rubriqueHref('domaines') },
      ...domainesIntervention.map(d => ({ label: d.titre, href: rubriqueHref('domaines') + '#' + d.id })),
    ],
  },
]
const mouseMenu = '(min-width: 87.5rem) and (hover: hover) and (pointer: fine)'

export function SiteNavigation({ current }: {current: RubriqueId}) {
  const [active, setActive] = useState<string | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const openedOnHover = useRef<string | null>(null)
  useEffect(() => {
    if (!active) return
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !list.current?.contains(event.target)) setActive(null)
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      event.stopPropagation()
      if (list.current?.contains(document.activeElement)) {
        list.current.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
      }
      setActive(null)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape, true)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape, true)
    }
  }, [active])

  return <ul className="site-menu" ref={list}>
    {groups.map(group => <li key={group.id} className="site-menu-groupe"
      data-courant={group.links.some(link => link.href === rubriqueHref(current)) || undefined}
      onPointerEnter={e => {
        if (e.pointerType === 'mouse' && matchMedia(mouseMenu).matches) {
          openedOnHover.current = group.id
          setActive(group.id)
        }
      }}
      onPointerLeave={e => {
        if (e.pointerType === 'mouse' && matchMedia(mouseMenu).matches && !e.currentTarget.contains(document.activeElement)) setActive(null)
      }}
      onBlur={e => {
        if (active === group.id && !e.currentTarget.contains(e.relatedTarget)) setActive(null)
      }}>
      <button type="button" aria-expanded={active === group.id} aria-controls={'menu-' + group.id}
        onClick={e => {
          const pin = e.detail > 0 && openedOnHover.current === group.id
          openedOnHover.current = null
          setActive(pin || active !== group.id ? group.id : null)
        }}>{group.label}</button>
      <ul id={'menu-' + group.id} hidden={active !== group.id}>
        {group.links.map(link => <li key={link.href}><a href={link.href}
          aria-current={link.href === rubriqueHref(current) ? 'page' : undefined}>{link.label}</a></li>)}
      </ul>
    </li>)}
    {(['projets', 'actualites'] as const).map(id => <li key={id}><a href={rubriqueHref(id)}
      aria-current={current === id ? 'page' : undefined}>{titreRubrique(id)}</a></li>)}
    <li><a className="action" href={rubriqueHref('contact')} aria-current={current === 'contact' ? 'page' : undefined}>Nous supporter <span aria-hidden="true">↗</span></a></li>
  </ul>
}
