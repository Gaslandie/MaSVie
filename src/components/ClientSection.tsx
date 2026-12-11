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

export function ClientSection({ section }: {section: Section}) {
  return <section className="client-section" id={section.id}>
    <div className="site-largeur">
      <Heading level={2} role="section">{section.title}</Heading>
      {section.paragraphs.map(text => <p key={text}>{text}</p>)}
      {section.activites && <ListeActivites activites={section.activites} />}
      {section.membres && <div className="portraits-equipe">{section.membres.map(membre =>
        <figure className="membre-equipe" key={membre.id}>
          <img src={membre.portrait} alt={membre.nom ? `Portrait de ${membre.nom}` : 'Portrait d’un membre de MaSVie'}
            width="220" height="220" loading="lazy" style={{ objectPosition: membre.position }} />
          {(membre.nom || membre.fonction) && <figcaption>
            {membre.nom && <Heading level={3} role="subsection">{membre.nom}</Heading>}
            {membre.fonction && <p>{membre.fonction}</p>}
          </figcaption>}
        </figure>
      )}</div>}
      {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
      {section.rows && <table><thead><tr>{section.headers?.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{section.rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody>
      </table>}
      {section.pending && <Pending subject={section.pending} />}
      {section.action && section.objet && <ActionLink href={rubriqueHref('contact') + '&objet=' + encodeURIComponent(section.objet) + '#titre-formulaire'}>{section.action}</ActionLink>}
    </div>
  </section>
}
