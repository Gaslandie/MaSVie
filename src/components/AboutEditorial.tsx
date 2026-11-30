import { organisation } from '../content/organisation'
import { Heading } from './ui'
import { AboutPanorama } from './AboutPanorama'
import duo from '../assets/duo.webp'
import collecte from '../assets/collecte.webp'
import '../styles/about-editorial.css'

export const editorialOptions = ['Album', 'Lettre ouverte', 'Origines', 'En trois questions', 'Panorama'] as const

export function AboutEditorial({ variant, href }: { variant: typeof editorialOptions[number], href: string }) {
  const { accueil } = organisation
  const { aPropos } = accueil
  const link = <a className="lien-rubrique" href={href}>Lire la présentation de l’ONG</a>
  const title = <p className="ed-label">{aPropos.titre}</p>
  const heading = (value: string) => <Heading level={2} role="section">{value}</Heading>
  const portrait = <img src={duo} alt="Deux personnes souriantes devant un véhicule." />
  const field = <img src={collecte} alt="Des personnes en gilet de visibilité ramassent des déchets près d’un camion." />
  let content
  switch (variant) {
    case 'Album':
      content = <div className="ed-album"><div className="ed-photos">{portrait}{field}</div><div>{title}{heading(accueil.approche)}<p>{accueil.identiteCourte} {aPropos.implantation}</p><p>{accueil.approcheCourte} {accueil.approcheInclusive}</p>{link}</div></div>
      break
    case 'Lettre ouverte':
      content = <article className="ed-lettre">{title}{heading(accueil.mission)}<p className="ed-intro">{aPropos.vision}</p><p>{organisation.presentation}</p><p>{aPropos.conviction} {accueil.approcheCourte}</p>{link}</article>
      break
    case 'Origines':
      content = <div className="ed-origines"><header>{title}{heading('Les origines de MaSVie')}<p>Année de création <strong>{organisation.anneeCreation}</strong></p></header><div><h3>Une ONG guinéenne</h3><p>{aPropos.identite} {aPropos.implantation}</p><h3>Une action communautaire</h3><p>{accueil.missionCourte} {accueil.approcheCourte}</p><p>{accueil.approcheInclusive}</p>{link}</div></div>
      break
    case 'En trois questions':
      content = <div className="ed-questions"><header>{title}{heading('MaSVie en trois questions')}<p>{aPropos.conviction}</p></header><div>{[
        ['Qui est MaSVie ?', organisation.presentation],
        ['Où se trouve son siège ?', aPropos.implantation],
        ['Comment agit-elle ?', accueil.approcheCourte + ' ' + accueil.approcheInclusive],
      ].map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}{link}</div></div>
      break
    case 'Panorama':
      return <AboutPanorama />
  }
  return <section className="ed-proposition" aria-label={aPropos.titre}>{content}</section>
}
