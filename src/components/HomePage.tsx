import { siteClient } from '../content/site-client'
import { rubriqueHref } from '../routes'
import { ActionLink, Heading } from './ui'
import { photosTerrain } from '../content/photos-terrain'
import { InterventionPhoto } from './InterventionPhoto'
import { ClientSection } from './ClientSection'
import { Chiffres } from './Chiffres'
import '../styles/accueil.css'

const { accueil, domaines } = siteClient
export function HomePage() {
  return <>
    <section className="accueil-hero" aria-labelledby="titre-accueil">
      <div className="accueil-hero-image">
        <img {...photosTerrain.carnet} alt="" sizes="(max-width: 36rem) 50rem, 100vw" fetchPriority="high" />
      </div>
      <div className="site-largeur accueil-hero-contenu">
        <div className="accueil-hero-carte">
          <Heading level={1} role="page" id="titre-accueil">{accueil.titre}</Heading>
          <p>{accueil.sousTitre}</p>
          <p>{accueil.devise}</p>
          <div className="client-actions">
            <ActionLink href={rubriqueHref('domaines')}>Découvrir nos actions</ActionLink>
            <ActionLink href={rubriqueHref('soutien')}>Nous soutenir</ActionLink>
          </div>
        </div>
      </div>
    </section>
    <ClientSection section={accueil.bienvenue}>
      <a className="site-lien" href={rubriqueHref('organisation')}>Qui sommes-nous <span aria-hidden="true">→</span></a>
    </ClientSection>
    <section className="accueil-section accueil-domaines" data-apparition=""><div className="site-largeur">
      <Heading level={2} role="section">{accueil.domaines}</Heading>
      <div className="accueil-galerie">{domaines.map(d => <article key={d.id}>
        <InterventionPhoto id={d.id} />
        <div className="accueil-domaine-texte">
          <Heading level={3} role="subsection">
            <a href={rubriqueHref('domaines') + '#' + d.id}>{d.court} <span aria-hidden="true">↗</span></a>
          </Heading>
          <p>{d.resume}</p>
        </div>
      </article>)}</div>
    </div></section>
    <section className="client-section" data-apparition=""><div className="site-largeur">
      <Heading level={2} role="section">{accueil.chiffres.title}</Heading>
      <Chiffres items={accueil.chiffres.items} />
    </div></section>
    <section className="accueil-section accueil-contact" data-apparition=""><div className="site-largeur">
      <p>{accueil.appel[0]}</p><ActionLink href={rubriqueHref('soutien')}>{accueil.appel[1]}</ActionLink>
    </div></section>
  </>
}
