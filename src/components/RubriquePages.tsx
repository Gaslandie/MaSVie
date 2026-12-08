import type { PageClient } from '../routes'
import { siteClient } from '../content/site-client'
import { HomePage } from './HomePage'
import { ContactPage } from './ContactPage'
import { RubriqueHero } from './RubriqueHero'
import { InterventionPhoto } from './InterventionPhoto'
import { ClientSection } from './ClientSection'
import { Heading } from './ui'
import '../styles/rubriques.css'
import '../styles/contenu-client.css'

export function PagePublique({ id }: {id: PageClient}) {
  if (id === 'accueil') return <HomePage />
  if (id === 'contact') return <ContactPage />
  const page = id === 'domaines' ? siteClient.actions : siteClient[id]
  return <article>
    <RubriqueHero id={id} titre={page.title} introduction={page.intro} />
    {id === 'domaines' && siteClient.domaines.map(d => <section className="client-section" id={d.id} key={d.id}>
      <div className="site-largeur site-partage">
        <div><Heading level={2} role="section">{d.titre}</Heading><p>{d.description}</p></div>
        <InterventionPhoto id={d.id} />
      </div>
    </section>)}
    {page.sections.map(section => <ClientSection key={section.title} section={section} />)}
  </article>
}
