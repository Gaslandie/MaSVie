import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { organisation as ong } from '../content/organisation'
import { Heading } from '../components/ui'
import { SiteFooter } from '../components/SiteFooter'
import { AboutPage, aboutPageOptions } from '../components/AboutPage'
import { DomainPage } from '../components/DomainPage'
import { HomeHero, heroOptions } from '../components/HomeHero'
import { PagePublique } from '../components/RubriquePages'
import { SiteNavigation } from '../components/SiteNavigation'
import { HomeSections, sectionOptions } from '../components/HomeSections'
import { PreviewChooser, previewNumber } from '../components/PreviewChooser'
import { menuClient, rubriques, rubriqueHref, scrollToPageAnchor } from '../routes'
import { useSectionReveal } from '../hooks/useSectionReveal'
import '../styles/navigation.css'

import equipe from '../assets/equipe.webp'
import carnet from '../assets/carnet.webp'
import terrain from '../assets/terrain.webp'

import { homeEdition, homeOptions } from '../components/HomeEditions'

const titreSite = document.title
const options = ['Terrain', 'Carnet', 'Signature']
const comparatifs = {
  accueil: { titre: 'Comparer les cinq accueils', choix: homeOptions, ancre: '' },
  presentation: { titre: 'Comparer les pages À propos', choix: aboutPageOptions, ancre: '' },
  navigation: { titre: 'Maquettes MaSVie', choix: options, ancre: '' },
  hero: { titre: 'Comparer les trois accueils', choix: heroOptions, ancre: '' },
  sections: { titre: 'Comparer les deux sections', choix: sectionOptions, ancre: '#sections' },
}
export type PreviewKind = keyof typeof comparatifs
const photos = [equipe, carnet, terrain]
const siege = [ong.siege.quartier, ong.siege.ville, ong.siege.pays].join(', ')
export function NavigationPreview({ preview }: { preview?: PreviewKind }) {
  const [search, setSearch] = useState(location.search)
  const params = new URLSearchParams(search)
  const comparatif = preview && comparatifs[preview]
  const selection = comparatif ? previewNumber(params, comparatif.choix) : 1
  const version = preview === 'navigation' ? selection : 1
  const rubrique = preview === 'presentation' ? 'organisation' : params.get('rubrique')
  const destination = rubrique === 'projets' || rubrique === 'actualites' ? 'domaines' : rubrique
  const pageClient = menuClient.find(([id]) => id === destination) ?? menuClient[0]
  const current = !preview ? pageClient : rubriques.find(([id]) => id === rubrique) ?? rubriques[0]
  const isHome = current[0] === 'accueil'
  const publicSite = !preview
  const isDomain = current[0] === 'domaines'
  const isAbout = current[0] === 'organisation'
  const aboutVariant = preview === 'presentation' ? aboutPageOptions[selection - 1] : 'Album de terrain'
  const accueilHero = preview === 'hero' ? heroOptions[selection-1] : 'Reportage'
  const hero = isHome && preview !== 'navigation' ? accueilHero : null
  const withHomeSections = !preview || preview === 'sections' || preview === 'accueil'
  const pageTitle = comparatif
    ? `${current[1]} · Maquette ${comparatif.choix[selection-1]} · ${ong.nom}`
    : isHome ? titreSite : `${current[1]} · ${ong.nom}`
  const [open, setOpen] = useState(false)
  const main = useSectionReveal(pageTitle, preview !== 'sections')
  const trigger = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])
  useEffect(scrollToPageAnchor, [])

  const previousSearch = useRef(search)
  useLayoutEffect(() => {
    if (previousSearch.current === search) return
    previousSearch.current = search
    if (!publicSite || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const animation = main.current?.animate?.([{ opacity: .35 }, { opacity: 1 }], {
      duration: 200, easing: 'ease-out',
    })
    return () => animation?.cancel()
  }, [main, publicSite, search])

  useEffect(() => {
    if (!open) return
    function closeOutside(event: MouseEvent) {
      const target = event.target
      if (target instanceof Node && !trigger.current?.contains(target) && !navigation.current?.contains(target)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', closeOutside, true)
    return () => document.removeEventListener('click', closeOutside, true)
  }, [open])
  useEffect(() => {
    function restoreLocation() {
      // Le contenu doit être en place quand le navigateur restaure le défilement.
      flushSync(() => {
        setSearch(location.search)
        setOpen(false)
      })
    }
    window.addEventListener('popstate', restoreLocation)
    return () => window.removeEventListener('popstate', restoreLocation)
  }, [])

  function selectLink(event: ReactMouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    if (!publicSite && (!open || version !== 1 || !trigger.current?.offsetWidth)) return
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null
    if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self') || link.origin !== location.origin) return
    if (link.pathname.replace(/\/index\.html$/, '/') !== location.pathname.replace(/\/index\.html$/, '/')) return
    if (!open && link.hash && link.search === location.search) return

    event.preventDefault()
    if (link.href !== location.href) history.pushState(null, '', link.href)
    flushSync(() => {
      setSearch(location.search)
      setOpen(false)
    })
    const target = link.hash ? document.getElementById(link.hash.slice(1)) : null
    if (target && target.tabIndex < 0 && !target.hasAttribute('tabindex')) target.tabIndex = -1
    const destination = target ?? main.current
    destination?.focus({ preventScroll: true })
    if (target) {
      target.scrollIntoView()
      scrollToPageAnchor()
    } else window.scrollTo(0, 0)
  }
  const url = (id: string) => preview && preview !== 'presentation' && preview !== 'accueil' ? '?v=' + selection + '&rubrique=' + id : rubriqueHref(id)
  function links(placement: 'header' | 'footer') {
    return rubriques.map(([id, label]) => <a href={url(id)} key={id} aria-current={current[0] === id ? 'page' : undefined}>
      {placement === 'header' && id === 'contact' ? 'Nous supporter' : label}
    </a>)
  }
  return <div className={'preview v' + version + (comparatif?.ancre ? ' comparaison-sections' : '')}
    id={publicSite ? 'haut' : undefined} tabIndex={publicSite ? -1 : undefined}>
    <a className="skip" href="#contenu">Aller au contenu</a>
    {comparatif && <PreviewChooser title={comparatif.titre} options={comparatif.choix} selected={selection} anchor={comparatif.ancre} />}
    <div className="site-sample" onClick={publicSite ? selectLink : undefined}>
    <header id={publicSite ? undefined : 'haut'} tabIndex={-1} className="mock-head" onKeyDown={event=>{
      if(event.key === 'Escape' && open){setOpen(false);trigger.current?.focus()}
    }}>
      <a className="signature" href={url('accueil')} aria-label={ong.nom + ' — Accueil'} aria-current={isHome ? 'page' : undefined}>
        <span className="logo-window"><img src={ong.logo} alt=""/></span><strong>{publicSite ? 'MaSVie' : ong.nom}</strong>
        {publicSite && <span className="site-signature">{ong.nom}<br />ONG guinéenne</span>}
      </a>
      {version===2 && <span className="mast-location">{ong.siege.quartier} · Guinée</span>}
      <button type="button" className="toggle" ref={trigger} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>
        <span className="menu-icone" aria-hidden="true"><span /></span>
      </button>
      <nav ref={navigation} onClick={publicSite ? undefined : selectLink} id="navigation" aria-label="Rubriques" className={open?'opened':''}>
        {publicSite ? <SiteNavigation current={pageClient[0]} /> : links('header')}
      </nav>
    </header>
    <main ref={main} className={publicSite ? 'contenu-public ' + (isHome ? 'accueil-contenu' : 'rubrique-contenu') : isDomain ? 'interventions' : isAbout ? 'about-page' : hero ? 'hero-stage' : isHome ? 'mock-body' : 'page-en-construction'} id="contenu" tabIndex={-1}>
      {publicSite ? <PagePublique id={pageClient[0]} /> : isDomain ? <DomainPage /> : isAbout ? <AboutPage variant={aboutVariant} /> : hero ? <>
        <HomeHero variant={hero} actionsHref={url('projets')} contactHref={url('contact')} />
        {withHomeSections && <HomeSections
          previewVariant={preview === 'sections' ? sectionOptions[selection-1] : undefined}
          edition={preview === 'sections' ? undefined : homeEdition(selection)}
          domainsHref={url('domaines')} aboutHref={url('organisation')}
        />}
      </> : <Heading level={1} role="subsection">
        {isHome ? current[1] : 'Cette page est en cours de construction.'}
      </Heading>}
    </main>
    {preview === 'navigation' ? <footer className="mock-foot">
      <div className="feature">
        <img className="field-photo" src={photos[version-1]} alt="" />
        <div className="feature-copy">
          <p className="feature-name">{ong.nom}</p>
          <h2>{version===1?'Projets et actions':version===2?'Qui sommes-nous ?':'Contact et partenariats'}</h2>
          <a className="feature-link" href={url(['projets','organisation','contact'][version-1])}>{[ong.actions,'Découvrir MaSVie',ong.contact][version-1]} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="directory">
        <div className="foot-id">{version === 1 ? <a className="footer-logo" href={url('accueil')} aria-label={ong.nom + ' — Accueil'}><img src={ong.logo} alt={ong.nom} /></a> : <strong>MaSVie</strong>}<p>{ong.devise}</p></div>
        <nav aria-label="Pied de page">{links('footer')}</nav>
        <div className="address"><strong>Siège social</strong><p>{siege}</p></div>
      </div>
    </footer> : <SiteFooter showDomains={publicSite} />}
    </div>
  </div>
}
