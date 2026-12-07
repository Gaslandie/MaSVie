import type { ReactNode } from 'react'
import { organisation } from '../content/organisation'
import { Heading } from './ui'
import { presentationRubriques, rubriqueHref } from '../routes'
import equipe from '../assets/equipe.webp'
import equipe480 from '../assets/equipe-480.webp'
import equipe800 from '../assets/equipe-800.webp'

export function AboutPanorama({ children }: {children?: ReactNode}) {
  const { aPropos } = organisation.accueil

  return <section data-apparition="" id="a-propos" className="rubrique-apropos apropos-panorama" aria-labelledby="titre-apropos">
    <header className="panorama-introduction">
      <div className="suite-interieur">
        <Heading level={2} role="section" id="titre-apropos">{aPropos.titre}</Heading>
        <p>{aPropos.introduction}</p>
      </div>
    </header>
    <img className="panorama-photo" src={equipe}
      srcSet={`${equipe480} 480w, ${equipe800} 800w, ${equipe} 1280w`}
      sizes="auto, (min-width: 92rem) 92rem, 100vw" width="1280" height="853" loading="lazy"
      alt="Cinq personnes posent dans une rue. Quatre portent des gilets de visibilité et tiennent des seaux ou un sac." />
    <nav className="panorama-liens" aria-label="Présentation de MaSVie">
      {presentationRubriques.map(([id, titre]) =>
        <a key={id} href={rubriqueHref('organisation') + '#' + id}>{titre}</a>
      )}
    </nav>
    {children}
  </section>
}
