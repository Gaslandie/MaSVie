import { Heading } from './ui'
import { Pending } from './Pending'
import { rubriqueHref } from '../routes'
import collecte from '../assets/collecte.webp'
import carnet from '../assets/carnet.webp'
import terrain from '../assets/terrain.webp'
import '../styles/home-editions.css'

const editions = [
  { id: 'continuite', name: 'Dans la continuité', photo: collecte },
  { id: 'une', name: 'À la une', photo: carnet },
  { id: 'journal', name: 'Le journal local', photo: collecte },
  { id: 'territoires', name: 'Les localités d’abord', photo: terrain },
  { id: 'carnet', name: 'Le carnet des actions', photo: carnet },
] as const
export type HomeEdition = typeof editions[number]
export const homeOptions = editions.map(edition => edition.name)
export function homeEdition(selection: number) { return editions[selection - 1] }

export function TeamVoice({ href }: {href: string}) {
  return <aside className="ed-voice suite-interieur">
    <Heading level={3} role="subsection">Une parole de l’équipe</Heading>
    <Pending subject="Citation, nom et fonction du membre de l’équipe" />
    <a className="lien-rubrique" href={href}>Découvrir notre histoire</a>
  </aside>
}

export function News({ edition }: {edition: HomeEdition}) {
  return <section data-apparition="" id="actualites-accueil" className="ed-news"><div className="suite-interieur">
    <Heading level={2} role="section">Actualités</Heading>
    <div className="ed-feature"><figure><img src={edition.photo} alt="" loading="lazy"/><figcaption>Photo d’illustration</figcaption></figure>
      <div className="ed-story"><Heading level={3} role="subsection">Action à la une</Heading>
        <Pending subject="Titre de l’action, localité, date et récit de terrain" />
        <a className="lien-rubrique" href={rubriqueHref('actualites')}>Toutes les actualités</a>
      </div></div>
  </div></section>
}

export function Locations() {
  return <section data-apparition="" id="lieux-accueil" className="ed-places"><div className="suite-interieur">
    <Heading level={2} role="section">Où nous intervenons</Heading>
    <Pending subject="Localités confirmées et action menée dans chacune" />
    <a className="lien-rubrique" href={rubriqueHref('projets')}>Découvrir nos projets et actions</a>
  </div></section>
}
