import { PhotoDifferee } from './PhotoDifferee'
import type { ReactNode } from 'react'
import { rubriqueHref } from '../routes'
import { Heading, ActionLink } from './ui'
import { Pending } from './Pending'
import { ListeActivites } from './ListeActivites'
import type { Activite } from '../content/activites-client'
import type { Membre } from '../content/equipe'

type Section = {
  activites?: readonly Activite[]
  membres?: readonly Membre[]
  title: string
  paragraphs: readonly string[]
  id?: string
  items?: readonly string[]
  headers?: readonly string[]
  rows?: readonly (readonly string[])[]
  pending?: string
  action?: string
  objet?: string
}

type Props = { section: Section; children?: ReactNode; illustration?: ReactNode }

export function ClientSection({ section, children, illustration }: Props) {
  const texte = <>
    <Heading level={2} role={section.action ? 'subsection' : 'section'}>{section.title}</Heading>
    {section.paragraphs.map(text => <p key={text}>{text}</p>)}
    {children}
    {section.activites && <ListeActivites activites={section.activites} />}
    {section.membres && <div className="portraits-equipe">{section.membres.map(membre =>
      <figure className="membre-equipe" id={membre.id} key={membre.id}>
        <div className="portrait-equipe">
          <PhotoDifferee src={membre.portrait} alt={membre.nom ? `Portrait de ${membre.nom}` : 'Portrait d’un membre de MaSVie'}
            width={220} height={220} style={{ objectPosition: membre.position, transform: membre.cadrage }} />
        </div>
        {(membre.nom || membre.fonction) && <figcaption>
          {membre.nom && <Heading level={3} role="subsection">{membre.nom}</Heading>}
          {membre.fonction && <p>{membre.fonction}</p>}
        </figcaption>}
      </figure>
    )}</div>}
    {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
    {section.rows && <table role="table">
      <thead role="rowgroup"><tr role="row">{section.headers?.map(h => <th key={h} role="columnheader" scope="col">{h}</th>)}</tr></thead>
      <tbody role="rowgroup">{section.rows.map(([label, value]) => <tr key={label} role="row">
        <th role="rowheader" scope="row">{label}</th><td role="cell">{value}</td>
      </tr>)}</tbody>
    </table>}
    {section.pending && <Pending subject={section.pending} />}
    {section.action && section.objet && <ActionLink href={rubriqueHref('contact') + '&objet=' + encodeURIComponent(section.objet) + '#titre-formulaire'}>{section.action}</ActionLink>}
  </>
  return <section className="client-section" id={section.id} data-apparition={section.activites ? undefined : ''}>
    {illustration
      ? <div className="site-largeur client-illustree"><div>{texte}</div>{illustration}</div>
      : <div className="site-largeur">{texte}</div>}
  </section>
}
