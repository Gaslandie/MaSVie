import { News, Locations, TeamVoice, type HomeEdition } from './HomeEditions'
import { useEffect, useId, useRef, useState } from 'react'
import { organisation, questionsFrequentes } from '../content/organisation'
import { Heading } from './ui'
import { AboutPanorama } from './AboutPanorama'
import collecte from '../assets/collecte.webp'
import collecte400 from '../assets/collecte-400.webp'
import duo from '../assets/duo.webp'
import duo480 from '../assets/duo-480.webp'
import '../styles/sections.css'

export const sectionOptions = ['Sommaire', 'Mosaïque', 'Grand angle'] as const
type SectionOption = typeof sectionOptions[number]

const compositions: Record<SectionOption, string> = {
  Sommaire: 'sommaire',
  Mosaïque: 'mosaique',
  'Grand angle': 'grand-angle',
}

interface HomeSectionsProps {
  edition?: HomeEdition
  previewVariant?: SectionOption
  domainsHref: string
  aboutHref: string
}

function FaqQuestion({ question, reponse }: { question: string, reponse: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return <div className="faq-question">
    <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>{question}</button>
    <div className="faq-reponse" id={id} aria-hidden={!open}>
      <div><p>{reponse}</p></div>
    </div>
  </div>
}

export function HomeSections({ edition, previewVariant, domainsHref, aboutHref }: HomeSectionsProps) {
  const sections = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (previewVariant || !sections.current || !('IntersectionObserver' in window) ||
        matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-apparue')
          observer.unobserve(entry.target)
        }
      }
    })
    for (const section of Array.from(sections.current.children)) observer.observe(section)
    return () => observer.disconnect()
  }, [previewVariant])
  const { accueil } = organisation
  const styleDomaines = previewVariant ?? 'Grand angle'
  const styleApproche = previewVariant ?? 'Sommaire'
  const domaines = styleDomaines === 'Grand angle'
    ? [...accueil.domaines.filter(d => d.id === 'environnement'), ...accueil.domaines.filter(d => d.id !== 'environnement')]
    : accueil.domaines

  const news = edition && <News edition={edition} />
  const locations = edition && <Locations />
  return <div ref={sections} id="sections" className={'suite-accueil' + (edition ? ' edition-' + edition.id : '')} tabIndex={-1}>
    {edition?.id === 'une' && news}
    {!previewVariant && <AboutPanorama>{edition && <TeamVoice href={aboutHref} />}</AboutPanorama>}
    {edition?.id === 'continuite' && news}
    {edition?.id === 'territoires' && locations}
    {edition?.id === 'journal' && <div className="ed-duet suite-interieur">{news}{locations}</div>}
    <section className={'rubrique-domaines ' + compositions[styleDomaines]} aria-labelledby="titre-domaines">
      <div className="suite-interieur">
        <Heading level={2} role="section" id="titre-domaines">{accueil.titreDomaines}</Heading>
        <ul className="liste-domaines" role="list">
          {domaines.map(domaine => <li key={domaine.id} className={'domaine domaine-' + domaine.id}>
            {styleDomaines !== 'Sommaire' && domaine.id === 'environnement' &&
              <img className="photo-domaine" src={collecte}
                srcSet={`${collecte400} 400w, ${collecte} 630w`}
                sizes="auto, (min-width: 61rem) 24rem, 100vw" width="630" height="840" loading="lazy"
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
          {edition ? <><Heading level={3} role="subsection">Identifier les besoins avec les habitants</Heading>
            <p>{accueil.approcheCourte}</p>
            <Heading level={3} role="subsection">Réaliser les projets ensemble</Heading></> : <p>{accueil.approcheDepuisCreation}</p>}
          <p>{accueil.approcheInclusive}</p>
          <a className="lien-rubrique" href={aboutHref}>Qui sommes-nous ?</a>
        </div>
        {styleApproche === 'Sommaire' &&
          <img className="photo-approche" src={duo}
            srcSet={`${duo480} 480w, ${duo} 930w`}
            sizes="auto, (min-width: 44rem) 26rem, 100vw" width="930" height="620" loading="lazy"
            alt="Deux personnes souriantes devant un véhicule." />}
      </div>
    </section>
    {(edition?.id === 'territoires' || edition?.id === 'carnet') && news}
    {edition && edition.id !== 'territoires' && edition.id !== 'journal' && locations}
    {!previewVariant && <section id="questions-frequentes" className="rubrique-faq" aria-labelledby="titre-faq">
      <div className="suite-interieur">
        <Heading level={2} role="section" id="titre-faq">Questions fréquentes</Heading>
        <div className="faq-liste">
          {questionsFrequentes.map(({ question, reponse }) =>
            <FaqQuestion key={question} question={question} reponse={reponse} />
          )}
        </div>
        <div className="faq-suite"><a href={aboutHref}>En savoir plus sur MaSVie</a></div>
      </div>
    </section>}
  </div>
}
