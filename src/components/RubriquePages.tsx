import { organisation } from '../content/organisation'
import { presentationRubriques, rubriqueHref, titreRubrique, type RepereId, type RubriqueId } from '../routes'
import { AboutPage } from './AboutPage'
import { DomainPage } from './DomainPage'
import { HomePage } from './HomePage'
import { Pending } from './Pending'
import { RubriqueHero } from './RubriqueHero'
import { ActionLink, Heading } from './ui'
import '../styles/rubriques.css'

const textesReperes = {
  vision: organisation.accueil.aPropos.vision,
  mission: organisation.missionDetail,
  devise: organisation.devise,
}

function PresentationPage({ id }: { id: RepereId }) {
  return <>
    <RubriqueHero id={id} parent="organisation" />
    <div className="site-largeur rubrique-lecture" data-apparition="">
      {id === 'valeurs-fondamentales'
        ? <ul className="liste-valeurs">{organisation.valeurs.map(valeur => <li key={valeur}>{valeur}</li>)}</ul>
        : <p className="rubrique-enonce">{textesReperes[id]}</p>}
      <nav className="rubrique-reperes" aria-label="Présentation de MaSVie">
        <a className="rubrique-parent" href={rubriqueHref('organisation')}>{titreRubrique('organisation')}</a>
        {presentationRubriques.map(([key, titre]) => <a key={key} href={rubriqueHref(key)}
          aria-current={key === id ? 'page' : undefined}>{titre}</a>)}
      </nav>
    </div>
  </>
}

const publications = {
  projets: {
    titre: 'Fiches de terrain',
    demande: 'Intitulé de chaque action, localité, période, personnes concernées, résultats documentés et photos autorisées.',
    suite: 'Nos domaines d’intervention',
    texte: organisation.accueil.approcheCourte,
    href: rubriqueHref('domaines'), lien: 'Explorer les cinq domaines',
  },
  actualites: {
    titre: 'À la une',
    demande: 'Titre de l’actualité, date, localité, récit de terrain et photographie autorisée.',
    suite: 'Projets et actions',
    texte: organisation.accueil.missionCourte,
    href: rubriqueHref('projets'), lien: 'Découvrir nos projets et actions',
  },
}

function PublicationsPage({ id }: { id: keyof typeof publications }) {
  const page = publications[id]
  return <>
    <RubriqueHero id={id} />
    <div className="site-largeur rubrique-lecture" data-apparition="">
      <section className="rubrique-texte" aria-labelledby="titre-publications">
        <Heading level={2} role="section" id="titre-publications">{page.titre}</Heading>
        <Pending subject={page.demande} />
      </section>
      <aside className="rubrique-renvoi" aria-labelledby="titre-suite">
        <Heading level={2} role="subsection" id="titre-suite">{page.suite}</Heading>
        <p>{page.texte}</p>
        <ActionLink href={page.href}>{page.lien}</ActionLink>
      </aside>
    </div>
  </>
}

function ContactPage() {
  const { siege } = organisation
  return <>
    <RubriqueHero id="contact" />
    <div className="site-largeur rubrique-lecture" data-apparition="">
      <section className="rubrique-texte" aria-labelledby="titre-coordonnees">
        <Heading level={2} role="section" id="titre-coordonnees">Contacter MaSVie</Heading>
        <Pending subject="Adresse e-mail et numéro de téléphone à publier." />
        <Heading level={2} role="subsection" id="titre-partenariats">Partenariats</Heading>
        <Pending subject="Personne à contacter et modalités pour proposer un partenariat." />
      </section>
      <aside className="rubrique-renvoi" aria-labelledby="titre-siege">
        <Heading level={2} role="subsection" id="titre-siege">Siège de l’ONG</Heading>
        <address>{siege.quartier}, {siege.ville}<br />{siege.pays}</address>
        <a className="site-lien" href={import.meta.env.BASE_URL + '#questions-frequentes'}>Questions fréquentes <span aria-hidden="true">→</span></a>
      </aside>
    </div>
  </>
}

export function PagePublique({ id }: { id: RubriqueId }) {
  switch (id) {
    case 'accueil': return <HomePage />
    case 'organisation': return <AboutPage />
    case 'domaines': return <DomainPage publicSite />
    case 'projets':
    case 'actualites': return <PublicationsPage id={id} />
    case 'contact': return <ContactPage />
    default: return <PresentationPage id={id} />
  }
}
