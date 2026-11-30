import { useEffect } from 'react'
import { HomeAbout, aboutOptions } from '../components/HomeAbout'
import { AboutEditorial, editorialOptions } from '../components/AboutEditorial'
import { PreviewChooser, previewNumber } from '../components/PreviewChooser'
import { organisation } from '../content/organisation'
import { rubriqueHref, scrollToPageAnchor } from '../routes'

const options = [...aboutOptions, ...editorialOptions]

export function AboutPreview() {
  const params = new URLSearchParams(location.search)
  const showChooser = params.get('vue') !== 'seule'
  const selection = previewNumber(params, options)
  const variant = options[selection - 1]
  const aboutHref = rubriqueHref('organisation')
  useEffect(() => {
    document.title = organisation.accueil.aPropos.titre + ' · Maquette ' + variant
    scrollToPageAnchor()
  }, [variant])

  return <div className={'preview apercu-apropos' + (showChooser ? ' comparaison-sections' : '')}>
    <a className="skip" href="#contenu">Aller au contenu</a>
    {showChooser && <PreviewChooser title="Maquettes de la section À propos" options={options} selected={selection} />}
    <main id="contenu" className="suite-accueil" tabIndex={-1}>
      {selection <= aboutOptions.length
        ? <HomeAbout variant={aboutOptions[selection - 1]} href={aboutHref} />
        : <AboutEditorial variant={editorialOptions[selection - aboutOptions.length - 1]} href={aboutHref} />}
    </main>
  </div>
}
