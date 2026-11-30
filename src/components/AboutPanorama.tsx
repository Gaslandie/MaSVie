import { organisation, presentationRubriques } from '../content/organisation'
import { Heading } from './ui'
import { rubriqueHref } from '../routes'
import equipe from '../assets/equipe.webp'

export function AboutPanorama() {
  const { aPropos } = organisation.accueil

  return <section id="a-propos" className="rubrique-apropos apropos-panorama" aria-labelledby="titre-apropos">
    <header className="panorama-introduction">
      <div className="suite-interieur">
        <Heading level={2} role="section" id="titre-apropos">{aPropos.titre}</Heading>
        <p>{aPropos.introduction}</p>
      </div>
    </header>
    <img className="panorama-photo" src={equipe} width="1280" height="853" loading="lazy"
      alt="Cinq personnes posent dans une rue. Quatre portent des gilets de visibilité et tiennent des seaux ou un sac." />
    <nav className="panorama-liens" aria-label="Présentation de MaSVie">
      {presentationRubriques.map(([id, titre]) =>
        <a key={id} href={rubriqueHref(id)}>{titre}</a>
      )}
    </nav>
  </section>
}
