import { PhotoDifferee } from './PhotoDifferee'
import type { Activite } from '../content/activites-client'
import { Heading } from './ui'
import '../styles/activites.css'

export function ListeActivites({ activites }: { activites: readonly Activite[] }) {
  return <ol className="liste-activites" role="list">
    {activites.map(({ id, titre, texte, recit, photos = [] }, index) => {
      const avecPhotos = photos.length > 0
      return <li id={id} key={titre} data-apparition="" className={avecPhotos ? 'site-partage' : undefined}>
        <div className={avecPhotos ? 'activite-intro' : 'site-partage activite-sans-photo'}>
          <Heading level={3} role="subsection">{index + 1}. {titre}</Heading>
          <div className="activite-description">
            <p>{texte}</p>
            {recit && <details className="recit-activite">
              <summary className="site-lien">Le récit de l’activité<span className="lecteur-seul"> : {titre}</span></summary>
              <div className="recit-texte">
                <Heading level={4} role="subsection">{recit.titre}</Heading>
                <p><em>{recit.accroche}</em></p>
                <p>{recit.paragraphe}</p>
              </div>
            </details>}
          </div>
        </div>
        {avecPhotos && <div className="photos-activite">
          {photos.map(photo => <PhotoDifferee key={photo.src} {...photo} sizes="auto, (max-width: 62rem) 90vw, 48vw"
            className={photo.height > photo.width ? 'photo-verticale' : undefined} />)}
        </div>}
      </li>
    })}
  </ol>
}
