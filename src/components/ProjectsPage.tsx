import { photosTerrain, type PhotoLegendee } from '../content/photos-terrain'
import { actionsTerrain, perspectives, type ActionTerrain } from '../content/projets'
import { rubriqueHref } from '../routes'
import { EtiquetteImageTemporaire } from './InterventionPhoto'
import { Pending } from './Pending'
import { RubriqueHero } from './RubriqueHero'
import { ActionLink, DateEnFrancais, Heading } from './ui'
import '../styles/projets.css'

function PhotoDeTerrain({ photo }: { photo: PhotoLegendee }) {
  return <figure className="projet-photo">
    <img {...photosTerrain[photo.image]} sizes="(min-width: 52rem) 42vw, 90vw" loading="lazy" />
    <figcaption>{photo.legende}</figcaption>
  </figure>
}

function FicheAction({ action, photos }: { action?: ActionTerrain, photos?: readonly PhotoLegendee[] }) {
  const champs = [
    ['Action, lieu et période', action ? undefined : 'Quel est le nom de l’action ? Où et quand a-t-elle eu lieu ?'],
    ['Besoin de départ', action ? undefined : 'À quel besoin des habitants voulait-on répondre ?'],
    ['Personnes concernées', action?.publicConcerne ?? 'À qui s’adresse l’action ?'],
    ['Objectif', action?.objectif ?? 'Que voulait-on améliorer ?'],
    ['Activités menées', action
      ? <ul>{action.activites.map(activite => <li key={activite}>{activite}</li>)}</ul>
      : 'Qu’ont fait l’équipe de MaSVie et les habitants ?'],
    ['Résultats', action ? action.resultats : 'Quels résultats peut-on confirmer, si un bilan est disponible ?'],
    ['Photos de terrain', action ? undefined : 'Quelles photos de cette action peut-on publier et avec quelle légende ?'],
  ] as const

  return <details className="projet-fiche">
    <summary>{action
      ? <>Lire la fiche<span className="lecteur-seul"> de l’action « {action.titre} »</span></>
      : 'Voir le modèle de fiche'}</summary>
    <dl>{champs.map(([titre, contenu]) => contenu && <div key={titre}>
      <dt>{titre}</dt><dd>{contenu}</dd>
    </div>)}</dl>
    {photos?.map(photo => <PhotoDeTerrain key={photo.image} photo={photo} />)}
  </details>
}

function ActionDocumentee({ action, aLaUne = false }: { action: ActionTerrain, aLaUne?: boolean }) {
  const photos = action.photos ?? []
  const illustration = aLaUne ? photos[0] : undefined
  return <article className={'projet-action' + (illustration ? ' projet-illustre' : '')}>
    <div>
      <Heading level={3} role="subsection">{action.titre}</Heading>
      <p className="projet-reperes">{action.localite} · <DateEnFrancais date={action.debut} />
        {action.fin && action.fin !== action.debut && <> – <DateEnFrancais date={action.fin} /></>}
      </p>
      <p>{action.besoin}</p>
      <FicheAction action={action} photos={illustration ? photos.slice(1) : photos} />
    </div>
    {illustration && <PhotoDeTerrain photo={illustration} />}
  </article>
}

export function ProjectsPage() {
  const parDate = [...actionsTerrain].sort((a, b) => b.debut.localeCompare(a.debut))
  const actionVedette = parDate.find(action => action.aLaUne) ?? parDate[0]
  const autresActions = parDate.filter(action => action !== actionVedette)

  return <article className="rubrique-projets">
    <RubriqueHero id="projets" introduction="Découvrez où intervient MaSVie en Guinée, avec qui et pour répondre à quels besoins." />
    <section className="projets-vedette" aria-labelledby="action-a-decouvrir" data-apparition="">
      <div className={'site-largeur' + (actionVedette ? '' : ' projet-illustre')}>
        <div>
          <Heading level={2} role="section" id="action-a-decouvrir">Une action à découvrir</Heading>
          {actionVedette
            ? <ActionDocumentee action={actionVedette} aLaUne />
            : <Pending subject="Le nom de l’action à mettre en avant, le lieu, la période et le récit de ce que MaSVie a réalisé avec les habitants." />}
        </div>
        {!actionVedette && <figure className="projet-photo">
          <img {...photosTerrain.carnet} sizes="(min-width: 52rem) 42vw, 90vw" />
          <figcaption><EtiquetteImageTemporaire /></figcaption>
        </figure>}
      </div>
    </section>
    {(!actionVedette || autresActions.length > 0) && <section className="projets-terrain" aria-labelledby="actions-terrain" data-apparition="">
      <div className="site-largeur projets-repertoire">
        <Heading level={2} role="section" id="actions-terrain">Nos actions sur le terrain</Heading>
        <div className="projets-fiches">
          {actionVedette ? <ul className="projets-liste">{autresActions.map(action =>
            <li key={action.id}><ActionDocumentee action={action} /></li>
          )}</ul> : <>
            <Pending subject="La liste des projets et actions à présenter, avec le nom, la localité et la période de chacun." />
            <FicheAction />
          </>}
        </div>
        <a className="site-lien" href={rubriqueHref('domaines')}>Explorer les cinq domaines <span aria-hidden="true">→</span></a>
      </div>
    </section>}
    <section id="perspectives" className="projets-perspectives" aria-labelledby="titre-perspectives" data-apparition="">
      <div className="site-largeur">
        <Heading level={2} role="section" id="titre-perspectives">Perspectives de développement</Heading>
        <p>Dans les prochaines années, MaSVie ambitionne de&nbsp;:</p>
        <ul role="list">{perspectives.map(ambition => <li key={ambition}>{ambition}</li>)}</ul>
      </div>
    </section>
    <section className="projets-contact" aria-labelledby="echanger-projet" data-apparition="">
      <div className="site-largeur">
        <div>
          <Heading level={2} role="section" id="echanger-projet">Échanger autour d’un projet</Heading>
          <p>Vous avez une question sur une action ou souhaitez proposer un partenariat à MaSVie&nbsp;?</p>
        </div>
        <ActionLink href={rubriqueHref('contact')}>Contacter MaSVie</ActionLink>
      </div>
    </section>
  </article>
}
