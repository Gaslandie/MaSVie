import { siteClient } from '../content/site-client'
import { photosTerrain } from '../content/photos-terrain'
import { ClientSection } from './ClientSection'
import { RubriqueHero } from './RubriqueHero'
import '../styles/organisation.css'

const { title, intro, sections } = siteClient.organisation

export function OrganisationPage() {
  return <article className="organisation">
    <RubriqueHero id="organisation" titre={title} introduction={intro} photo={photosTerrain.equipe}
      raccourci={{ cible: sections.equipe.id, libelle: 'Découvrir l’équipe' }} />
    <ClientSection section={sections.histoire}
      illustration={<img {...photosTerrain.duo} sizes="(max-width: 56rem) 90vw, 38vw" loading="lazy" />} />
    <div className="organisation-engagements">
      <div className="site-largeur">
        <ClientSection section={sections.vision} />
        <ClientSection section={sections.mission} />
      </div>
    </div>
    <ClientSection section={sections.devise} />
    <ClientSection section={sections.valeurs} />
    <ClientSection section={sections.equipe} />
  </article>
}
