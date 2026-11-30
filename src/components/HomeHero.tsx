import { organisation } from '../content/organisation'
import { ActionLink, Heading } from './ui'
import carnet from '../assets/carnet.webp'
import carnet480 from '../assets/carnet-480.webp'
import carnet800 from '../assets/carnet-800.webp'
import portrait from '../assets/portrait-carnet.webp'
import collecte from '../assets/collecte.webp'
import duo from '../assets/duo.webp'
import '../styles/hero.css'

export const heroOptions = ['Reportage', 'Diptyque', 'Devise'] as const

interface HeroProps {
  variant: typeof heroOptions[number]
  actionsHref: string
  contactHref: string
}

export function HomeHero({ variant, actionsHref, contactHref }: HeroProps) {
  const { accueil } = organisation
  if (variant === 'Reportage') {
    return <div className="home-hero hero-reportage">
      <img className="reportage-photo" src={carnet}
        srcSet={`${carnet480} 480w, ${carnet800} 800w, ${carnet} 1280w`}
        sizes="(max-width: 60rem) 100vw, (min-width: 120rem) 129.6rem, 108vw"
        width="1280" height="853" fetchPriority="high"
        alt="Devant un camion, une femme en veste rouge écrit dans un carnet pendant qu’une personne en gilet charge un sac." />
      <div className="hero-texte">
        <Heading level={1} role="page">{accueil.mission}</Heading>
        <p className="hero-resume">{accueil.missionCourte}</p>
        <ActionLink href={actionsHref} showArrow={false}>{organisation.actions}</ActionLink>
      </div>
    </div>
  }

  const actions = <div className="hero-actions">
    <ActionLink href={actionsHref}>{organisation.actions}</ActionLink>
    <a className="hero-contact" href={contactHref}>{organisation.contact}</a>
  </div>

  if (variant === 'Devise') {
    const valeurs = organisation.devise.split(' – ')
    return <div className="home-hero hero-devise">
      <p className="devise-label">La devise de MaSVie</p>
      <div className="devise-affiche">
        <img className="devise-duo" src={duo} width="930" height="620" fetchPriority="high"
          alt="Deux personnes souriantes devant un véhicule." />
        <Heading level={1} role="page">
          <span className="devise-ligne">{valeurs.slice(0, 2).join(' – ')}</span>
          <span className="devise-jointure"> – </span>
          <span className="devise-ligne">{valeurs.slice(2).join(' – ')}</span>
        </Heading>
      </div>
      <div className="devise-bas">
        <p className="hero-resume">{accueil.identiteCourte}</p>
        {actions}
      </div>
    </div>
  }

  return <div className="home-hero hero-diptyque">
    <div className="hero-texte">
      <Heading level={1} role="page">{accueil.approche}</Heading>
      <p className="hero-resume">{accueil.approcheCourte}</p>
      {actions}
    </div>
    <div className="diptyque-photos">
      <img className="diptyque-portrait" src={portrait} width="667" height="1000" fetchPriority="high"
        alt="Une femme souriante tient un carnet contre elle." />
      <img className="diptyque-collecte" src={collecte} width="630" height="840"
        alt="Des personnes en gilet de visibilité ramassent des déchets près d’un camion." />
    </div>
  </div>
}
