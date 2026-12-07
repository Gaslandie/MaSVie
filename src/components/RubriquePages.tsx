import type { LectureActualite } from '../content/actualites'
import type { RubriqueId } from '../routes'
import { AboutPage } from './AboutPage'
import { ContactPage } from './ContactPage'
import { DomainPage } from './DomainPage'
import { HomePage } from './HomePage'
import { NewsPage } from './NewsPage'
import { ProjectsPage } from './ProjectsPage'
import '../styles/rubriques.css'

export function PagePublique({ id, lecture }: { id: RubriqueId, lecture?: LectureActualite }) {
  switch (id) {
    case 'accueil': return <HomePage />
    case 'organisation': return <AboutPage />
    case 'domaines': return <DomainPage publicSite />
    case 'projets': return <ProjectsPage />
    case 'actualites': return <NewsPage lecture={lecture} />
    case 'contact': return <ContactPage />
  }
}
