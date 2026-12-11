import { photosDomaines } from '../content/photos-domaines'

export function EtiquetteImageTemporaire() {
  return <span className="interventions-etiquette">Image temporaire</span>
}

export function InterventionPhoto({ id }: {id: keyof typeof photosDomaines}) {
  const photo = photosDomaines[id]
  return <figure className="interventions-photo">
    <div className="interventions-image">
      <img src={photo.src} width={photo.width} height={photo.height} loading="lazy" alt={photo.alt} />
    </div>
    <figcaption>{photo.legende}</figcaption>
  </figure>
}
