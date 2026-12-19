import { PhotoDifferee } from './PhotoDifferee'
import { photosDomaines } from '../content/photos-domaines'
import '../styles/domaines.css'

export function InterventionPhoto({ id }: {id: keyof typeof photosDomaines}) {
  const photo = photosDomaines[id]
  return <figure className="interventions-photo">
    <div className="interventions-image">
      <PhotoDifferee src={photo.src} srcSet={photo.srcSet} sizes="auto, (max-width: 62rem) 90vw, 40vw"
        width={photo.width} height={photo.height} alt={photo.alt} />
    </div>
    {photo.legende && <figcaption>{photo.legende}</figcaption>}
  </figure>
}
