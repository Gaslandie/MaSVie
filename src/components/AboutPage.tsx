import { Pending } from './Pending'
import type { ReactNode } from 'react'
import { organisation as ong } from '../content/organisation'
import { photosTerrain } from '../content/photos-terrain'
import { rubriqueHref } from '../routes'
import { ActionLink, Heading } from './ui'
import { RubriqueHero } from './RubriqueHero'
import { EtiquetteImageTemporaire } from './InterventionPhoto'
import equipe from '../assets/equipe.webp'
import collecte from '../assets/collecte.webp'
import duo from '../assets/duo.webp'
import carnet from '../assets/carnet.webp'
import terrain from '../assets/terrain.webp'
import '../styles/about-page.css'

export const aboutPageOptions = ['Immersion', 'Album de terrain', 'Guide de lecture', 'Au fil du temps', 'Grand format'] as const
type AboutVariant = typeof aboutPageOptions[number]
const chapters = [
  ['histoire', 'Notre histoire'],
  ['mission-vision', 'Notre mission et notre vision'],
  ['methode', 'Comment nous travaillons'],
  ['valeurs', 'Notre devise et nos valeurs'],
  ['chiffres', 'Notre action en chiffres'],
  ['equipe', 'Notre équipe'],
] as const
const stories = [
  [equipe, 'Un groupe dans une rue, avec des seaux et des gilets de visibilité.'],
  [duo, 'Deux personnes sourient devant un véhicule.'],
  [carnet, 'Une personne consulte son carnet sur le terrain.'],
  [terrain, 'Des personnes cheminent dans une rue.'],
  [equipe, 'Un groupe dans une rue, avec du matériel de collecte.'],
]

function Chapter({ index, title, children }: {index: number, title?: string, children: ReactNode}) {
  const [id, defaultTitle] = chapters[index]
  return <section data-apparition="" id={id} className={'ap-chapter ap-' + id} aria-labelledby={'titre-' + id}>
    <Heading id={'titre-' + id} level={2} role="section">{title ?? defaultTitle}</Heading>{children}
  </section>
}

export function AboutPage({ variant }: {variant?: AboutVariant}) {
  const index = aboutPageOptions.indexOf(variant ?? 'Album de terrain')
  const [photo, description] = stories[index]
  return <article className={variant ? 'ap composition-' + (index + 1) : 'rubrique-organisation'}>
    {!variant && <RubriqueHero id="organisation" introduction={ong.accueil.identiteCourte} />}
    {variant === 'Guide de lecture' && <nav className="ap-index" aria-label="Sommaire de la page">
      <strong>Dans cette page</strong>
      {chapters.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
    </nav>}
    <div className="ap-body">
      {variant ? <section id="histoire" className="ap-story" aria-labelledby="titre-histoire">
        <div className="ap-story-intro">
          <p className="ap-kicker">À propos de MaSVie</p>
          <Heading level={1} role="page" id="titre-histoire">{chapters[0][1]}</Heading>
          <p className="ap-lead">{ong.accueil.identiteCourte} {ong.accueil.aPropos.implantation}</p>
        </div>
        <div className="ap-story-images"><img src={photo} alt={description}/>
          {variant === 'Album de terrain' && <img src={terrain} alt="Vue d’une rue pendant une activité de terrain."/>}
        </div>
        <div className="ap-history-note"><div><strong>{ong.anneeCreation}</strong><span>Création de MaSVie en Guinée</span></div>
          <Pending subject="Origines, première action et dates marquantes"/>
        </div>
      </section> : <Chapter index={0}>
        <div className="histoire-reperes">
          <p className="histoire-date"><strong>{ong.anneeCreation}</strong><span>Création de MaSVie en Guinée</span></p>
          <div><p>{ong.accueil.aPropos.implantation}</p><Pending subject="Origines, première action et dates marquantes" /></div>
        </div>
      </Chapter>}
      <div className="ap-chapters">
        <Chapter index={1}><div className="ap-columns">
          <div id="mission"><Heading level={3} role="subsection">Notre mission</Heading><p>{ong.missionDetail}</p></div>
          <div id="vision"><Heading level={3} role="subsection">Notre vision</Heading><p>{ong.accueil.aPropos.vision}</p></div>
        </div></Chapter>
        {!variant && <section id="objectifs" className="ap-chapter ap-objectifs" aria-labelledby="titre-objectifs" data-apparition="">
          <header>
            <Heading level={2} role="section" id="titre-objectifs">Objectifs de l’organisation</Heading>
            <p>Pour réaliser sa mission, MaSVie poursuit les objectifs suivants&nbsp;:</p>
          </header>
          <ul role="list">{ong.objectifs.map(objectif => <li key={objectif}>{objectif}</li>)}</ul>
        </section>}
        {!variant && <section id="beneficiaires" className="ap-chapter ap-beneficiaires" aria-labelledby="titre-beneficiaires" data-apparition="">
          <header>
            <Heading level={2} role="section" id="titre-beneficiaires">Groupes cibles et bénéficiaires</Heading>
            <p>Les interventions de MaSVie s’adressent notamment&nbsp;:</p>
          </header>
          <ul role="list">{ong.beneficiaires.map(groupe => <li key={groupe}>{groupe}</li>)}</ul>
          <p>De manière générale, l’organisation œuvre au bénéfice de la population guinéenne, sans distinction d’origine, de religion, d’ethnie, de sexe ou de situation sociale.</p>
        </section>}
        <Chapter index={2} title={variant ? undefined : 'Approche d’intervention'}><div className="ap-method-grid">{variant
          ? <img src={collecte} loading="lazy" alt={photosTerrain.collecte.alt} />
          : <div className="interventions-image"><img {...photosTerrain.collecte} loading="lazy" sizes="(min-width: 62rem) 36vw, 90vw" /><EtiquetteImageTemporaire /></div>}
          {variant ? <div><h3>{ong.accueil.approche}</h3><p>{ong.accueil.approcheCourte}</p><p>{ong.accueil.approcheInclusive}</p></div> :
            <div>
              <p>MaSVie privilégie une approche&nbsp;:</p>
              <dl className="ap-approches">{ong.approches.map(({ nom, description }) =>
                <div key={nom}><dt>{nom}&nbsp;:</dt>{' '}<dd>{description}</dd></div>
              )}</dl>
            </div>}
        </div></Chapter>
        <Chapter index={3}><p className="ap-motto" id="devise">{ong.devise}</p><ul id="valeurs-fondamentales" className={variant ? undefined : 'liste-valeurs'}>{ong.valeurs.map(value => <li key={value}>{value}</li>)}</ul></Chapter>
        <Chapter index={4}><Pending subject="Nombre d’activités, localités concernées, personnes touchées et période du bilan"/></Chapter>
        <Chapter index={5}><Pending subject="Noms, fonctions et portraits des membres"/>
          <figure className="ap-team"><div>{(['portrait', 'duo', 'carnet'] as const).map(nom =>
            variant ? <img src={photosTerrain[nom].src} key={nom} alt="" loading="lazy" />
              : <div key={nom} className="interventions-image"><img {...photosTerrain[nom]} alt="" loading="lazy" sizes="(min-width: 48rem) 27vw, 90vw" /><EtiquetteImageTemporaire /></div>
          )}</div><figcaption>Photos provisoires en attendant les portraits des membres.</figcaption></figure>
          {!variant && <ActionLink href={rubriqueHref('contact')}>{ong.contact}</ActionLink>}</Chapter>
      </div>
    </div>
  </article>
}
