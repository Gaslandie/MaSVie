import { Heading } from '../components/ui'
import { AboutPage, aboutPageOptions } from '../components/AboutPage'
import { DomainPage } from '../components/DomainPage'
import { HomeHero, heroOptions } from '../components/HomeHero'
import { HomeSections, sectionOptions } from '../components/HomeSections'
import equipe from '../assets/equipe.webp'
import carnet from '../assets/carnet.webp'
import terrain from '../assets/terrain.webp'
import { homeEdition, homeOptions } from '../components/HomeEditions'
import type { pagesPubliques } from '../routes'

const options = ['Terrain', 'Carnet', 'Signature']
export const comparatifs = {
  accueil: { titre: 'Comparer les cinq accueils', choix: homeOptions, ancre: '' },
  presentation: { titre: 'Comparer les pages À propos', choix: aboutPageOptions, ancre: '' },
  navigation: { titre: 'Maquettes MaSVie', choix: options, ancre: '' },
  hero: { titre: 'Comparer les trois accueils', choix: heroOptions, ancre: '' },
  sections: { titre: 'Comparer les deux sections', choix: sectionOptions, ancre: '#sections' },
}
export type PreviewKind = keyof typeof comparatifs
export const photos = [equipe, carnet, terrain]

type Props = {
  preview: PreviewKind
  selection: number
  current: typeof pagesPubliques[number]
  url: (id: string) => string
}

export function Contenu({ preview, selection, current, url }: Props) {
  const isHome = current[0] === 'accueil'
  const isDomain = current[0] === 'domaines'
  const isAbout = current[0] === 'organisation'
  const aboutVariant = preview === 'presentation' ? aboutPageOptions[selection - 1] : 'Album de terrain'
  const accueilHero = preview === 'hero' ? heroOptions[selection-1] : 'Reportage'
  const hero = isHome && preview !== 'navigation' ? accueilHero : null
  const withHomeSections = preview === 'sections' || preview === 'accueil'
  return isDomain ? <DomainPage /> : isAbout ? <AboutPage variant={aboutVariant} /> : hero ? <>
        <HomeHero variant={hero} actionsHref={url('projets')} contactHref={url('contact')} />
        {withHomeSections && <HomeSections
          previewVariant={preview === 'sections' ? sectionOptions[selection-1] : undefined}
          edition={preview === 'sections' ? undefined : homeEdition(selection)}
          domainsHref={url('domaines')} aboutHref={url('organisation')}
        />}
      </> : <Heading level={1} role="subsection">
        {isHome ? current[1] : 'Cette page est en cours de construction.'}
      </Heading>
}
