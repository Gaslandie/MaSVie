import { useEffect, useRef, useState } from 'react'
import { actualiteALaUne, actualites, uneAFournir, type Actualite, type LectureActualite } from '../content/actualites'
import { photosTerrain, type PhotoLegendee } from '../content/photos-terrain'
import { actualiteHref, rubriqueHref } from '../routes'
import { EtiquetteImageTemporaire } from './InterventionPhoto'
import { Pending } from './Pending'
import { RubriqueHero } from './RubriqueHero'
import { ActionLink, DateEnFrancais, Heading } from './ui'
import '../styles/actualites.css'

const listeHref = rubriqueHref('actualites')

function ReperesArticle({ article }: { article: Actualite }) {
  return <p className="actu-reperes">
    {article.type} · <DateEnFrancais date={article.date} />{article.localite && <> · {article.localite}</>}
  </p>
}

function PhotoArticle({ photo }: { photo?: PhotoLegendee }) {
  return <figure className="actu-photo">
    <img {...photosTerrain[photo?.image ?? 'equipe']} sizes="(min-width: 52rem) 48vw, 92vw" />
    <figcaption>{photo ? photo.legende : <EtiquetteImageTemporaire />}</figcaption>
  </figure>
}

function PartageArticle({ article }: { article: Actualite }) {
  const [etat, setEtat] = useState<'initial' | 'copie' | 'manuel'>('initial')
  const champ = useRef<HTMLInputElement>(null)
  const url = new URL(actualiteHref(article.id), window.location.origin).href
  const partageNatif = typeof navigator.share === 'function'

  useEffect(() => {
    if (etat === 'manuel') champ.current?.focus()
  }, [etat])

  async function partager() {
    if (partageNatif) {
      try {
        await navigator.share({ title: article.titre, url })
        return
      } catch (erreur) {
        if (erreur instanceof DOMException && erreur.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setEtat('copie')
    } catch {
      setEtat('manuel')
      champ.current?.focus()
    }
  }

  return <div className="actu-partage">
    <button type="button" onClick={partager}>{partageNatif ? 'Partager l’article' : 'Copier le lien de l’article'}</button>
    <span role="status">{etat === 'copie' && 'Lien copié.'}</span>
    {etat === 'manuel' && <label>Lien de l’article à copier
      <input ref={champ} type="url" readOnly value={url} onFocus={e => e.currentTarget.select()} />
    </label>}
  </div>
}

function Lecture({ lecture }: { lecture: LectureActualite }) {
  return <article className="rubrique-actualites">
    <RubriqueHero id="actualites" detail={lecture.titre} />
    <div className="site-largeur actu-lecture">
      {lecture.vue === 'article' && <>
        <ReperesArticle article={lecture.article} />
        <p className="actu-intro">{lecture.article.resume}</p>
        {lecture.article.photo && <PhotoArticle photo={lecture.article.photo} />}
        {lecture.article.paragraphes.map((texte, index) => <p key={index}>{texte}</p>)}
        <PartageArticle key={lecture.article.id} article={lecture.article} />
      </>}
      {lecture.vue === 'modele' && <>
        <Pending subject="Le titre de l’article, sa date de publication et la localité s’il s’agit d’un récit de terrain." />
        <dl className="actu-modele">
          <div><dt>En bref</dt><dd>En une ou deux phrases, quelle nouvelle MaSVie souhaite-t-elle annoncer&nbsp;?</dd></div>
          <div><dt>Le texte de l’article</dt><dd>Pour une annonce, préciser ce que les lecteurs doivent savoir. Pour un compte rendu, raconter ce qui s’est passé, où, quand et avec qui.</dd></div>
          <div><dt>La photo et sa légende</dt><dd>Si une photo accompagne l’article, fournir l’image autorisée et une légende qui explique ce qu’elle montre.</dd></div>
        </dl>
      </>}
      {lecture.vue === 'introuvable' && <p>Nous n’avons pas trouvé de publication à cette adresse. Vous pouvez consulter les actualités de MaSVie.</p>}
      <a className="site-lien actu-retour" href={listeHref}><span aria-hidden="true">←</span> Toutes les actualités</a>
    </div>
  </article>
}

export function NewsPage({ lecture }: { lecture?: LectureActualite }) {
  if (lecture) return <Lecture lecture={lecture} />

  const une = actualiteALaUne
  const suivantes = actualites.filter(article => article !== une)
  const avecImage = !une || Boolean(une.photo)
  return <article className="rubrique-actualites">
    <RubriqueHero id="actualites" introduction="Les nouvelles de MaSVie, les annonces de l’équipe et les récits du terrain en Guinée." />
    <section className="actu-une site-largeur" aria-labelledby="titre-publications" data-apparition="">
      <div className={avecImage ? 'actu-manchette avec-photo' : 'actu-manchette'}>
        {avecImage && <PhotoArticle photo={une?.photo} />}
        <div className="actu-manchette-texte">
          <Heading level={2} role="section" id="titre-publications">À la une</Heading>
          {une ? <>
            <ReperesArticle article={une} />
            <Heading level={3} role="subsection">{une.titre}</Heading>
            <p>{une.resume}</p>
            <ActionLink href={actualiteHref(une.id)}>Lire l’article</ActionLink>
          </> : <>
            <Pending subject={uneAFournir} />
            <ActionLink href={listeHref + '&apercu=article'}>Voir le modèle d’article</ActionLink>
          </>}
        </div>
      </div>
    </section>
    {(!une || suivantes.length > 0) && <section className="actu-archives site-largeur" aria-labelledby="titre-dernieres" data-apparition="">
      <Heading level={2} role="section" id="titre-dernieres">Les dernières actualités</Heading>
      {suivantes.length ? <ul>{suivantes.map(article => <li key={article.id}>
        <ReperesArticle article={article} />
        <div>
          <Heading level={3} role="subsection"><a href={actualiteHref(article.id)}>{article.titre}</a></Heading>
          <p>{article.resume}</p>
        </div>
      </li>)}</ul> : <Pending subject="Les annonces, les nouvelles et les comptes rendus à publier, avec leur titre et leur date." />}
    </section>}
    <aside className="actu-projets" aria-labelledby="titre-suite" data-apparition="">
      <div className="site-largeur">
        <Heading level={2} role="subsection" id="titre-suite">Projets et actions</Heading>
        <ActionLink href={rubriqueHref('projets')}>Découvrir nos projets et actions</ActionLink>
      </div>
    </aside>
  </article>
}
