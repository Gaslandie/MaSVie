import { domainesIntervention, organisation, questionsFrequentes } from '../content/organisation'
import { actualiteALaUne, uneAFournir } from '../content/actualites'
import { actualiteHref, presentationRubriques, rubriqueHref } from '../routes'
import { ActionLink, DateEnFrancais, Heading } from './ui'
import { HomeCarousel } from './HomeCarousel'
import { FaqQuestion } from './FaqQuestion'
import { EtiquetteImageTemporaire, InterventionPhoto } from './InterventionPhoto'
import { Pending } from './Pending'
import { photosTerrain } from '../content/photos-terrain'
import '../styles/accueil.css'

const { accueil, siege } = organisation
const about = rubriqueHref('organisation')
const fields = rubriqueHref('domaines')
const shortcuts = [
  { label: 'L’organisation', title: 'Ma Santé Ma Vie, une ONG guinéenne', link: 'Qui sommes-nous ?', href: about },
  { label: 'Nos priorités', title: 'Cinq domaines d’intervention', link: 'Explorer les domaines', href: fields },
  { label: 'Sur le terrain', title: accueil.approche, link: 'Découvrir notre approche', href: '#titre-approche' },
]

export function HomePage() {
  return <>
    <HomeCarousel />
    <section id="sections" className="accueil-bandeau" aria-label="Découvrir l’organisation, ses domaines et son approche">
      <div className="site-largeur accueil-trois">
        {shortcuts.map(item => <div key={item.href}>
          <p className="site-surtitre">{item.label}</p>
          <Heading level={2} role="subsection">{item.title}</Heading>
          <a className="site-lien" href={item.href}>{item.link} <span aria-hidden="true">→</span></a>
        </div>)}
      </div>
    </section>
    <section id="a-propos" className="accueil-section accueil-presentation" aria-labelledby="titre-apropos" data-apparition="">
      <div className="site-largeur site-partage">
        <div>
          <p className="site-surtitre">{accueil.aPropos.titre}</p>
          <Heading level={2} role="section" id="titre-apropos">Une ONG guinéenne,<br />créée en {organisation.anneeCreation}.</Heading>
          <p className="accueil-introduction">{accueil.missionCourte}</p>
          <p>{accueil.aPropos.conviction}</p>
          <nav className="accueil-reperes" aria-label="Présentation de MaSVie">
            {presentationRubriques.map(([id, label]) => <a href={rubriqueHref(id)} key={id}>{label}</a>)}
          </nav>
        </div>
        <figure className="accueil-figure">
          <div className="interventions-image"><img {...photosTerrain.equipe}
            sizes="(min-width: 62rem) 35vw, 90vw" loading="lazy" /><EtiquetteImageTemporaire /></div>
        </figure>
      </div>
    </section>
    <section className="accueil-section accueil-vie" aria-labelledby="titre-vie" data-apparition="">
      <div className="site-largeur">
        <header className="accueil-tete">
          <p className="site-surtitre">La vie de l’ONG</p>
          <Heading level={2} role="section" id="titre-vie">L’action de MaSVie</Heading>
        </header>
        <div className="accueil-trois">
          <article>
            <Heading level={3} role="subsection">Notre mission</Heading>
            <p>{organisation.missionDetail}</p>
            <ActionLink href={about + '#mission-vision'}>Notre mission et notre vision</ActionLink>
          </article>
          <article id="actualites-accueil">
            <Heading level={3} role="subsection">Actualités</Heading>
            {actualiteALaUne ? <>
              <p><DateEnFrancais date={actualiteALaUne.date} /></p>
              <a href={actualiteHref(actualiteALaUne.id)}>{actualiteALaUne.titre}</a>
            </> : <Pending subject={uneAFournir} />}
            <ActionLink href={rubriqueHref('actualites')}>Toutes les actualités</ActionLink>
          </article>
          <article>
            <Heading level={3} role="subsection">Une parole de l’équipe</Heading>
            <Pending subject="Citation, nom et fonction du membre de l’équipe" />
            <ActionLink href={about + '#equipe'}>Découvrir notre équipe</ActionLink>
          </article>
        </div>
      </div>
    </section>
    <section className="accueil-section accueil-domaines" aria-labelledby="titre-domaines" data-apparition="">
      <div className="site-largeur">
        <header className="accueil-tete">
          <p className="site-surtitre">{accueil.titreDomaines}</p>
          <Heading level={2} role="section" id="titre-domaines">De la santé à la<br />participation citoyenne.</Heading>
          <a className="site-lien" href={fields}>Tous les domaines d’intervention <span aria-hidden="true">→</span></a>
        </header>
        <div className="accueil-galerie">
          {domainesIntervention.map(domaine => <article key={domaine.id}>
            <InterventionPhoto id={domaine.id} />
            <div className="accueil-domaine-texte">
              <Heading level={3} role="subsection">{domaine.titre}</Heading>
              <p>{domaine.objectif}</p>
              <ActionLink href={fields + '#' + domaine.id}>Découvrir ce domaine<span className="lecteur-seul"> · {domaine.titre}</span></ActionLink>
            </div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="accueil-section accueil-approche" aria-labelledby="titre-approche" data-apparition="">
      <div className="site-largeur">
        <header className="accueil-tete"><Heading level={2} role="section" id="titre-approche">{accueil.approche}</Heading></header>
        <div className="accueil-trois">
          {accueil.participation.map(item => <article key={item.titre}>
            <Heading level={3} role="subsection">{item.titre}</Heading><p>{item.texte}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="accueil-ancrage" id="lieux-accueil" aria-labelledby="titre-lieux" data-apparition="">
      <figure><img {...photosTerrain.terrain} loading="lazy" /><EtiquetteImageTemporaire /></figure>
      <div>
        <Heading level={2} role="section" id="titre-lieux">Où nous intervenons</Heading>
        <p className="site-surtitre">Siège de l’ONG</p>
        <p>{siege.quartier}, {siege.ville}<br />{siege.pays}</p>
        <hr />
        <p className="site-surtitre">Zones d’intervention</p>
        <Pending subject="Localités confirmées et action menée dans chacune" />
        <a className="site-lien" href={rubriqueHref('projets')}>Découvrir nos projets et actions <span aria-hidden="true">→</span></a>
      </div>
    </section>
    <section className="accueil-section accueil-contact" aria-labelledby="titre-contact" data-apparition="">
      <div className="site-largeur site-partage">
        <div>
          <p className="site-surtitre">Contact et partenariats</p>
          <Heading level={2} role="section" id="titre-contact">Échanger avec MaSVie</Heading>
          <ActionLink href={rubriqueHref('contact')}>{organisation.contact}</ActionLink>
        </div>
        <div id="questions-frequentes">
          <Heading level={2} role="subsection" id="titre-faq">Questions fréquentes</Heading>
          {questionsFrequentes.map(item => <FaqQuestion key={item.question} {...item} />)}
        </div>
      </div>
    </section>
  </>
}
