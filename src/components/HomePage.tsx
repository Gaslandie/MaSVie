import { domainesIntervention, organisation, questionsFrequentes } from '../content/organisation'
import { rubriqueHref } from '../routes'
import { ActionLink, Heading } from './ui'
import { FaqQuestion } from './FaqQuestion'
import { EtiquetteImageTemporaire, InterventionPhoto } from './InterventionPhoto'
import { Pending } from './Pending'
import { photosTerrain } from '../content/photos-terrain'
import '../styles/accueil.css'

const { accueil, siege } = organisation
const about = rubriqueHref('organisation')
const fields = rubriqueHref('domaines')
const shortcuts = [
  { label: 'L’organisation', title: 'Qui est MaSVie ?', link: 'Découvrir l’organisation', href: about },
  { label: 'Nos domaines', title: 'Éducation, santé et environnement', link: 'Explorer tous les domaines', href: fields },
  { label: 'Nos bénéficiaires', title: 'À qui s’adressent nos actions ?', link: 'Découvrir les publics concernés', href: about + '#beneficiaires' },
]

export function HomePage() {
  return <>
    <section className="accueil-hero" aria-labelledby="titre-accueil">
      <div className="accueil-hero-image">
        <img {...photosTerrain.carnet} alt="" sizes="(max-width: 36rem) 50rem, 100vw" fetchPriority="high" />
      </div>
      <div className="site-largeur accueil-hero-contenu">
        <div className="accueil-hero-carte">
          <Heading level={1} role="page" id="titre-accueil">{organisation.nom}</Heading>
          <p>{organisation.presentation}</p>
          <ActionLink href={about} showArrow={false}>En savoir plus</ActionLink>
        </div>
      </div>
      <EtiquetteImageTemporaire />
    </section>
    <section id="sections" className="accueil-bandeau" aria-label="L’organisation, ses domaines et ses bénéficiaires">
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
          <Heading level={2} role="section" id="titre-apropos">{accueil.aPropos.titre}</Heading>
          <p>Une ONG guinéenne, créée en {organisation.anneeCreation}.</p>
          <p>{accueil.missionCourte}</p>
          <p>{accueil.aPropos.conviction}</p>
          <ActionLink href={about} showArrow={false}>En savoir plus</ActionLink>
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
          <Heading level={2} role="section" id="titre-vie">Mission, vision et devise</Heading>
        </header>
        <div className="accueil-trois">
          <article>
            <Heading level={3} role="subsection">Notre mission</Heading>
            <p>{organisation.missionDetail}</p>
            <ActionLink href={about + '#mission'}>En savoir plus<span className="lecteur-seul"> sur notre mission</span></ActionLink>
          </article>
          <article className="accueil-vision" aria-labelledby="titre-vision">
            <Heading level={3} role="subsection" id="titre-vision">Vision</Heading>
            <p>{organisation.vision.introduction}</p>
            <ul role="list">{organisation.vision.objectifs.map(objectif => <li key={objectif}>{objectif}</li>)}</ul>
            <ActionLink href={about + '#vision'}>En savoir plus<span className="lecteur-seul"> sur notre vision</span></ActionLink>
          </article>
          <article className="accueil-devise" aria-labelledby="titre-devise">
            <Heading level={3} role="subsection" id="titre-devise">Devise</Heading>
            <p>{organisation.devise}</p>
            <dl>{organisation.deviseDetails.map(({ mot, extrait }) =>
              <div key={mot}><dt>{mot}</dt><dd>{extrait}</dd></div>
            )}</dl>
            <ActionLink href={about + '#devise'}>En savoir plus<span className="lecteur-seul"> sur notre devise et nos valeurs</span></ActionLink>
          </article>
        </div>
      </div>
    </section>
    <section className="accueil-section" aria-labelledby="titre-valeurs" data-apparition="">
      <div className="site-largeur">
        <header className="accueil-tete">
          <Heading level={2} role="section" id="titre-valeurs">Valeurs fondamentales</Heading>
          <p>Les actions de MaSVie sont fondées sur les valeurs suivantes&nbsp;:</p>
        </header>
        <ul className="liste-valeurs" role="list">
          {organisation.valeurs.map(valeur => <li key={valeur}>{valeur}</li>)}
        </ul>
      </div>
    </section>
    <section className="accueil-section accueil-domaines" aria-labelledby="titre-domaines" data-apparition="">
      <div className="site-largeur">
        <header className="accueil-tete">
          <Heading level={2} role="section" id="titre-domaines">{accueil.titreDomaines}</Heading>
          <p>De la santé à la participation citoyenne.</p>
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
          <Heading level={2} role="section" id="titre-contact">Contact et partenariats</Heading>
          <p>Échanger avec MaSVie</p>
          <ActionLink href={rubriqueHref('contact')}>{organisation.contact}</ActionLink>
        </div>
        <div id="questions-frequentes">
          <Heading level={2} role="section" id="titre-faq">Questions fréquentes</Heading>
          {questionsFrequentes.map(item => <FaqQuestion key={item.question} {...item} />)}
        </div>
      </div>
    </section>
  </>
}
