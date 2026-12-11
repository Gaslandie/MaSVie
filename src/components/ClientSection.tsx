import { rubriqueHref } from '../routes'
import { Heading, ActionLink } from './ui'
import { Pending } from './Pending'

import type { Activite } from '../content/activites-client'

type Section = {
  activites?: readonly Activite[]
  portraits?: readonly string[]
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
      {section.activites && <ol className="liste-activites">{section.activites.map(activite => <li key={activite.titre}>
        <Heading level={3} role="subsection">{activite.titre}</Heading>
        <p>{activite.texte}</p>
        {activite.recit && <details className="recit-activite">
          <summary>{activite.recit.titre}</summary>
          <p><em>{activite.recit.accroche}</em></p>
          <p>{activite.recit.paragraphe}</p>
        </details>}
        {activite.photos && <div className="photos-activite">{activite.photos.map(photo =>
          <img key={photo.src} {...photo} loading="lazy" />
        )}</div>}
      </li>)}</ol>}
      {section.portraits && <div className="portraits-equipe">{section.portraits.map(src =>
        <img key={src} src={src} alt="Portrait d’un membre de MaSVie" loading="lazy" />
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
