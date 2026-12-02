import type { ReactNode } from 'react'
import { organisation as ong } from '../content/organisation'
import { Heading } from './ui'
import equipe from '../assets/equipe.webp'
import collecte from '../assets/collecte.webp'
import duo from '../assets/duo.webp'
import carnet from '../assets/carnet.webp'
import portrait from '../assets/portrait-carnet.webp'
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

function Pending({ subject }: {subject: string}) {
  return <p className="ap-pending">
    <strong>{subject}</strong>
    <span>informations à fournir par la cliente</span>
  </p>
}

function Chapter({ index, children }: {index: number, children: ReactNode}) {
  const [id, title] = chapters[index]
  return <section id={id} className={'ap-chapter ap-' + id} aria-labelledby={'titre-' + id}>
    <Heading id={'titre-' + id} level={2} role="section">{title}</Heading>{children}
  </section>
}

export function AboutPage({ variant }: {variant: AboutVariant}) {
  const index = aboutPageOptions.indexOf(variant)
  const [photo, description] = stories[index]
  return <article className={'ap composition-' + (index + 1)}>
    {variant === 'Guide de lecture' && <nav className="ap-index" aria-label="Sommaire de la page">
      <strong>Dans cette page</strong>
      {chapters.map(([id, title]) => <a key={id} href={'#' + id}>{title}</a>)}
    </nav>}
    <div className="ap-body">
      <section id="histoire" className="ap-story" aria-labelledby="titre-histoire">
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
      </section>
      <div className="ap-chapters">
        <Chapter index={1}><div className="ap-columns"><div><h3>Notre mission</h3><p>{ong.missionDetail}</p></div>
          <div><h3>Notre vision</h3><p>{ong.accueil.aPropos.vision}</p></div></div></Chapter>
        <Chapter index={2}><div className="ap-method-grid"><img src={collecte} loading="lazy" alt="Des personnes ramassent des déchets près d’un camion."/>
          <div><h3>{ong.accueil.approche}</h3><p>{ong.accueil.approcheCourte}</p><p>{ong.accueil.approcheInclusive}</p></div></div></Chapter>
        <Chapter index={3}><p className="ap-motto">{ong.devise}</p><ul>{ong.valeurs.map(value => <li key={value}>{value}</li>)}</ul></Chapter>
        <Chapter index={4}><Pending subject="Nombre d’activités, localités concernées, personnes touchées et période du bilan"/></Chapter>
        <Chapter index={5}><Pending subject="Noms, fonctions et portraits des membres"/>
          <figure className="ap-team"><div><img src={portrait} alt="" loading="lazy"/><img src={duo} alt="" loading="lazy"/><img src={carnet} alt="" loading="lazy"/></div>
            <figcaption>Photos provisoires en attendant les portraits des membres.</figcaption></figure></Chapter>
      </div>
    </div>
  </article>
}
