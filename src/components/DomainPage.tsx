import { domainesIntervention, organisation } from '../content/organisation'
import { photosTerrain } from '../content/photos-terrain'
import { rubriqueHref } from '../routes'
import { ActionLink, Heading } from './ui'
import { Pending } from './Pending'
import { EtiquetteImageTemporaire, InterventionPhoto } from './InterventionPhoto'
import { RubriqueHero } from './RubriqueHero'
import '../styles/domaines.css'

export function DomainPage({ publicSite = false }: {publicSite?: boolean}) {
  const { accueil } = organisation
  return <article className={publicSite ? 'rubrique-domaines' : undefined}>
    {publicSite ? <RubriqueHero id="domaines" titre={accueil.titreDomaines} introduction={accueil.approcheCourte} />
    : <header className="interventions-intro">
      <div className="interventions-cadre">
        <Heading level={1} role="page">{accueil.titreDomaines}</Heading>
        <p>{accueil.approcheCourte}</p>
      </div>
      <figure className="interventions-photo-hero">
        <img {...photosTerrain.equipe} sizes="(min-width: 48rem) 52vw, 100vw" />
        <figcaption><EtiquetteImageTemporaire /></figcaption>
      </figure>
    </header>}
    <div className="interventions-cadre interventions-textes">
      {domainesIntervention.map(domaine => (
        <section data-apparition="" key={domaine.id} id={domaine.id} tabIndex={publicSite ? -1 : undefined} aria-labelledby={'titre-' + domaine.id}>
          <div className="interventions-recit">
            <Heading level={2} role="section" id={'titre-' + domaine.id}>{domaine.titre}</Heading>
            <p>{domaine.description}</p>
          </div>
          <InterventionPhoto id={domaine.id} />
        </section>
      ))}
    </div>
    <aside className="interventions-terrain" aria-labelledby="exemples-terrain">
      <div className="interventions-cadre">
        <Heading level={2} role={publicSite ? "section" : "subsection"} id="exemples-terrain">Exemples d’actions sur le terrain</Heading>
        <Pending subject="Pour chaque action à présenter, préciser le domaine, le lieu, la période et les personnes concernées. Joindre les résultats disponibles et les photos autorisées." />
        {publicSite && <ActionLink href={rubriqueHref('projets')}>Projets et actions</ActionLink>}
      </div>
    </aside>
  </article>
}
