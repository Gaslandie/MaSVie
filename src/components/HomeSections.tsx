import { organisation } from '../content/organisation'
import { Heading } from './ui'
import { HomeAbout } from './HomeAbout'
import collecte from '../assets/collecte.webp'
import duo from '../assets/duo.webp'
import '../styles/sections.css'

export const sectionOptions = ['Sommaire', 'Mosaïque', 'Grand angle'] as const
type SectionOption = typeof sectionOptions[number]

const compositions: Record<SectionOption, string> = {
  Sommaire: 'sommaire',
  Mosaïque: 'mosaique',
  'Grand angle': 'grand-angle',
}

interface HomeSectionsProps {
  previewVariant?: SectionOption
  domainsHref: string
  aboutHref: string
}

export function HomeSections({ previewVariant, domainsHref, aboutHref }: HomeSectionsProps) {
  const { accueil } = organisation
  const styleDomaines = previewVariant ?? 'Grand angle'
  const styleApproche = previewVariant ?? 'Sommaire'
  const domaines = styleDomaines === 'Grand angle'
    ? [...accueil.domaines.filter(d => d.id === 'environnement'), ...accueil.domaines.filter(d => d.id !== 'environnement')]
    : accueil.domaines

  return <div id="sections" className="suite-accueil" tabIndex={-1}>
    {!previewVariant && <HomeAbout variant="Repères" href={aboutHref} />}
    <section className={'rubrique-domaines ' + compositions[styleDomaines]} aria-labelledby="titre-domaines">
      <div className="suite-interieur">
        <Heading level={2} role="section" id="titre-domaines">{accueil.titreDomaines}</Heading>
        <ul className="liste-domaines" role="list">
          {domaines.map(domaine => <li key={domaine.id} className={'domaine domaine-' + domaine.id}>
            {styleDomaines !== 'Sommaire' && domaine.id === 'environnement' &&
              <img className="photo-domaine" src={collecte} width="630" height="840" loading="lazy"
                alt="Des personnes en gilet de visibilité ramassent des déchets près d’un camion." />}
            <div className="description-domaine">
              <Heading level={3} role="subsection">{domaine.titre}</Heading>
              <p>{domaine.objectif}</p>
            </div>
          </li>)}
        </ul>
        <a className="lien-rubrique" href={domainsHref}>Tous les domaines d’intervention</a>
      </div>
    </section>
    <section className={'rubrique-approche ' + compositions[styleApproche]} aria-labelledby="titre-approche">
      <div className="suite-interieur approche-interieur">
        <Heading level={2} role="section" id="titre-approche">{accueil.approche}</Heading>
        <div className="approche-texte">
          <p>{accueil.approcheDepuisCreation}</p>
          <p>{accueil.approcheInclusive}</p>
          <a className="lien-rubrique" href={aboutHref}>Qui sommes-nous ?</a>
        </div>
        {styleApproche === 'Sommaire' &&
          <img className="photo-approche" src={duo} width="930" height="620" loading="lazy"
            alt="Deux personnes souriantes devant un véhicule." />}
      </div>
    </section>
  </div>
}
