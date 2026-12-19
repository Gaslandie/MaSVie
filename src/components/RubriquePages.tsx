import { useEffect, useState } from 'react'
import { rubriqueHref, type PageClient } from '../routes'
import { siteClient } from '../content/site-client'
import { photosDomaines } from '../content/photos-domaines'
import { photosTerrain } from '../content/photos-terrain'
import { HomePage } from './HomePage'
import { ContactPage } from './ContactPage'
import { OrganisationPage } from './OrganisationPage'
import { RubriqueHero } from './RubriqueHero'
import { InterventionPhoto } from './InterventionPhoto'
import { ClientSection } from './ClientSection'
import { Heading } from './ui'
import '../styles/rubriques.css'
import '../styles/contenu-client.css'

function ActionsPage() {
  const { actions, domaines } = siteClient
  return <article className="page-actions">
    <RubriqueHero id="domaines" titre={actions.title} introduction={actions.intro}
      raccourci={{ cible: 'activites', libelle: 'Voir les activités' }} />
    {domaines.map(d => <section className="client-section domaine" id={d.id} key={d.id} data-apparition="">
      <div className="site-largeur site-partage">
        <div><Heading level={2} role="section">{d.titre}</Heading><p>{d.description}</p></div>
        <InterventionPhoto id={d.id} />
      </div>
    </section>)}
    {actions.sections.map(section => <ClientSection key={section.title} section={section} />)}
  </article>
}

function ApprochePage() {
  const { title, intro, sections } = siteClient.approche
  return <article className="page-approche">
    <RubriqueHero id="approche" titre={title} introduction={intro} photo={photosDomaines.participation} />
    <ClientSection section={sections.approche} />
    <ClientSection section={sections.beneficiaires} illustration={<InterventionPhoto id="sante" />} />
    <ClientSection section={sections.zone}>
      <a className="site-lien" href={rubriqueHref('contact') + '#carte-quartier'}>Situer le siège <span aria-hidden="true">→</span></a>
    </ClientSection>
  </article>
}

function PerspectivesPage() {
  const { title, sections } = siteClient.perspectives
  return <article className="page-perspectives">
    <RubriqueHero id="perspectives" titre={title} photo={photosDomaines.environnement} />
    {sections.map(section => <ClientSection key={section.title} section={section} />)}
  </article>
}

function NumeroDon({ numero }: { numero: string }) {
  const [retour, setRetour] = useState('')
  const [copieDisponible, setCopieDisponible] = useState(false)
  useEffect(() => setCopieDisponible(Boolean(navigator.clipboard)), [])
  async function copier() {
    try {
      await navigator.clipboard.writeText(numero.replaceAll(' ', ''))
      setRetour('Numéro copié')
    } catch {
      setRetour('Sélectionnez le numéro pour le copier manuellement.')
    }
  }

  return <div className="copie-don">
    <span className="numero-don">{numero}</span>
    {copieDisponible && <button type="button" onClick={copier} onBlur={() => setRetour('')}>
      Copier<span className="lecteur-seul"> le numéro Orange Money</span>
    </button>}
    <span role="status">{retour}</span>
  </div>
}

function SoutienPage() {
  const { title, intro, engagements, don, partenaires } = siteClient.soutien
  const { orangeMoney, remise, banque } = don
  const whatsapp = 'https://wa.me/' + banque.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(banque.message)
  return <article className="page-soutien">
    <RubriqueHero id="soutien" titre={title} introduction={intro} photo={photosTerrain.duo}
      raccourci={{ cible: don.id, libelle: don.title }} />
    <div className="site-largeur soutien-choix">
      {engagements.map(section => <ClientSection section={section} key={section.title} />)}
    </div>
    <ClientSection section={don}>
      <ul className="moyens-don">
        <li>
          <strong>{orangeMoney.titre}</strong>
          <NumeroDon numero={orangeMoney.numero} />
        </li>
        <li>
          <a href={rubriqueHref('contact') + '&objet=Don#titre-coordonnees'}>
            <strong>{remise.titre} <span aria-hidden="true">→</span></strong>
            {remise.detail}
          </a>
        </li>
        <li>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            <strong>{banque.titre} <span aria-hidden="true">↗</span></strong>
            {banque.detail} <span className="lecteur-seul">(nouvel onglet)</span>
          </a>
        </li>
      </ul>
    </ClientSection>
    <ClientSection section={partenaires} />
  </article>
}

const pages = {
  accueil: HomePage, organisation: OrganisationPage, domaines: ActionsPage, approche: ApprochePage,
  perspectives: PerspectivesPage, soutien: SoutienPage, contact: ContactPage,
}

export function PagePublique({ id }: {id: PageClient}) {
  const Page = pages[id]
  return <Page />
}
