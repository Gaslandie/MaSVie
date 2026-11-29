import { useEffect } from 'react'
import { HomeAbout, aboutOptions } from '../components/HomeAbout'
import { PreviewChooser, previewNumber } from '../components/PreviewChooser'
import { organisation } from '../content/organisation'

export function AboutPreview() {
  const params = new URLSearchParams(location.search)
  const showChooser = params.get('vue') !== 'seule'
  const selection = previewNumber(params, aboutOptions)
  const variant = aboutOptions[selection - 1]
  useEffect(() => {
    document.title = organisation.accueil.aPropos.titre + ' · Maquette ' + variant
  }, [variant])

  return <div className={'preview apercu-apropos' + (showChooser ? ' comparaison-sections' : '')}>
    <a className="skip" href="#contenu">Aller au contenu</a>
    {showChooser && <PreviewChooser title="Maquettes de la section À propos" options={aboutOptions} selected={selection} />}
    <main id="contenu" className="suite-accueil" tabIndex={-1}>
      <HomeAbout variant={variant} href={import.meta.env.BASE_URL + '?rubrique=organisation'} />
    </main>
  </div>
}
