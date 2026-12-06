import { organisation } from '../content/organisation'
import type { LectureActualite } from '../content/actualites'
import { presentationRubriques, rubriqueHref, titreRubrique, type RepereId, type RubriqueId } from '../routes'
import { AboutPage } from './AboutPage'
import { ContactPage } from './ContactPage'
import { DomainPage } from './DomainPage'
import { HomePage } from './HomePage'
import { NewsPage } from './NewsPage'
import { ProjectsPage } from './ProjectsPage'
import { RubriqueHero } from './RubriqueHero'
import { Heading } from './ui'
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

export function PagePublique({ id, lecture }: { id: RubriqueId, lecture?: LectureActualite }) {
  switch (id) {
    case 'accueil': return <HomePage />
    case 'organisation': return <AboutPage />
    case 'domaines': return <DomainPage publicSite />
    case 'projets': return <ProjectsPage />
    case 'actualites': return <NewsPage lecture={lecture} />
    case 'contact': return <ContactPage />
    default: return <PresentationPage id={id} />
  }
}
