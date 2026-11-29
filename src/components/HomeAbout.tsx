import { organisation } from '../content/organisation'
import { Heading } from './ui'
import terrain from '../assets/terrain.webp'
import '../styles/about.css'

export const aboutOptions = ['Repères', 'Terrain', 'Devise'] as const
type AboutOption = typeof aboutOptions[number]

const compositions: Record<AboutOption, string> = {
  Repères: 'apropos-reperes',
  Terrain: 'apropos-terrain',
  Devise: 'apropos-devise',
}

export function HomeAbout({ variant, href }: { variant: AboutOption, href: string }) {
  const { aPropos } = organisation.accueil
  return <section id="a-propos" className={'rubrique-apropos ' + compositions[variant]} aria-labelledby="titre-apropos" tabIndex={-1}>
    <div className="suite-interieur apropos-interieur">
      <Heading level={2} role="section" id="titre-apropos">{aPropos.titre}</Heading>
      {variant === 'Terrain' &&
        <img className="apropos-photo" src={terrain} width="810" height="1080" loading="lazy"
          alt="Plusieurs personnes se tiennent dans une rue à côté d’un camion à benne rouge." />}
      <div className="apropos-texte">
        <p>{aPropos.identite}{variant !== 'Repères' && ' ' + aPropos.implantation}</p>
        {variant === 'Repères' && <p>{aPropos.conviction}</p>}
        {variant === 'Terrain' && <p>{aPropos.vision}</p>}
      </div>
      {variant === 'Repères' && <dl className="apropos-fiche">
        <div><dt>Année de création</dt><dd className="apropos-annee">{organisation.anneeCreation}</dd></div>
        <div><dt>Siège social</dt><dd>{organisation.siege.quartier}, {organisation.siege.ville}</dd></div>
      </dl>}
      {variant === 'Devise' && <figure className="apropos-citation">
        <figcaption>Notre devise</figcaption>
        <blockquote>{organisation.devise}</blockquote>
      </figure>}
      <a className="lien-rubrique apropos-lien" href={href}>Lire la présentation de l’ONG</a>
    </div>
  </section>
}
