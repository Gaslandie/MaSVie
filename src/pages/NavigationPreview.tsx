import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { organisation as ong } from '../content/organisation'
import { Heading } from '../components/ui'
import { HomeHero, heroOptions } from '../components/HomeHero'
import '../styles/navigation.css'

import equipe from '../assets/equipe.webp'
import carnet from '../assets/carnet.webp'
import terrain from '../assets/terrain.webp'

const options = ['Terrain', 'Carnet', 'Signature']
const photos = [equipe, carnet, terrain]
const rubriques = [
  ['accueil', 'Accueil'], ['organisation', 'Qui sommes-nous ?'], ['domaines', 'Domaines d’intervention'],
  ['projets', 'Projets et actions'], ['actualites', 'Actualités'], ['contact', 'Contact et partenariats'],
]
const siege = 'Kagbelen Plateau, Conakry, République de Guinée'
export function NavigationPreview({ preview }: { preview?: 'navigation' | 'hero' }) {
  const [search, setSearch] = useState(location.search)
  const params = new URLSearchParams(search)
  const selection = preview && ['1','2','3'].includes(params.get('v') ?? '') ? Number(params.get('v')) : 1
  const version = preview === 'navigation' ? selection : 1
  const choices = preview === 'hero' ? heroOptions : options
  const current = rubriques.find(([id]) => id === params.get('rubrique')) ?? rubriques[0]
  const accueilHero = preview === 'hero' ? heroOptions[selection-1] : 'Reportage'
  const hero = current[0] === 'accueil' && preview !== 'navigation' ? accueilHero : null
  const pageTitle = preview
    ? `${current[1]} · Maquette ${choices[selection-1]} · ${ong.nom}`
    : `${current[1]} · ${ong.nom}`
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const navigation = useRef<HTMLElement>(null)
  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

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
      setSearch(location.search)
      setOpen(false)
    }
    window.addEventListener('popstate', restoreLocation)
    return () => window.removeEventListener('popstate', restoreLocation)
  }, [])

  function selectMobileLink(event: ReactMouseEvent<HTMLElement>) {
    const link = event.target instanceof Element ? event.target.closest('a') : null
    if (!link || !open || version !== 1 || !trigger.current?.offsetWidth ||
        event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return

    event.preventDefault()
    if (link.href !== location.href) history.pushState(null, '', link.href)
    function showDestination() {
      flushSync(() => {
        setSearch(location.search)
        setOpen(false)
      })
      document.getElementById('contenu')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      showDestination()
    } else if (document.startViewTransition) {
      document.startViewTransition(showDestination)
    } else {
      showDestination()
      document.getElementById('contenu')?.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 380 })
    }
  }
  const url = (id: string) => (preview ? '?v=' + selection + '&' : '?') + 'rubrique=' + id
  function links(items = rubriques) {
    return items.map(([id, label]) => <a href={url(id)} key={id} aria-current={current[0] === id ? 'page' : undefined}>{label}</a>)
  }
  const content: Record<string,string> = {
    accueil: ong.devise, organisation: ong.presentation, domaines: ong.domaines.join(' · '),
    projets: 'Aperçu de la rubrique', actualites: 'Aperçu de la rubrique', contact: siege,
  }
  return <div className={'preview v' + version}>
    <a className="skip" href="#contenu">Aller au contenu</a>
    {preview && <div className="chooser">
      <strong>{preview === 'hero' ? 'Comparer les trois accueils' : 'Maquettes MaSVie'}</strong>
      <nav aria-label="Choisir la maquette">{choices.map((name,i)=><a key={name} aria-current={i+1 === selection ? 'page' : undefined} href={'?v='+(i+1)}>{i+1} · {name}</a>)}</nav>
    </div>}
    <div className="site-sample">
    <header className="mock-head" onKeyDown={event=>{
      if(event.key === 'Escape' && open){setOpen(false);trigger.current?.focus()}
    }}>
      <a className="signature" href={url('accueil')}><span className="logo-window"><img src="/logo-masvie.jpg" alt=""/></span><strong>{ong.nom}</strong></a>
      {version===2 && <span className="mast-location">Kagbelen Plateau · Guinée</span>}
      <button className="toggle" ref={trigger} aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)}><span aria-hidden="true">{open?'×':'☰'}</span></button>
      <nav ref={navigation} onClick={selectMobileLink} id="navigation" aria-label="Rubriques" className={open?'opened':''}>{links()}</nav>
    </header>
    <main className={hero ? 'hero-stage' : 'mock-body'} id="contenu" tabIndex={-1}>
      {hero ? <HomeHero variant={hero} actionsHref={url('projets')} contactHref={url('contact')} /> : <>
        <Heading level={1} role="subsection">{current[1]}</Heading>
        {current[0]!=='accueil' && <p>{content[current[0]]}</p>}
      </>}
    </main>
    <footer className="mock-foot">
      <div className="feature">
        <img className="field-photo" src={photos[version-1]} alt="" />
        <div className="feature-copy">
          <p className="feature-name">{ong.nom}</p>
          <h2>{version===1?'Projets et actions':version===2?'Qui sommes-nous ?':'Contact et partenariats'}</h2>
          <a className="feature-link" href={url(['projets','organisation','contact'][version-1])}>{[ong.actions,'Découvrir MaSVie',ong.contact][version-1]} <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="directory">
        <div className="foot-id">{version === 1 ? <a className="footer-logo" href={url('accueil')} aria-label={ong.nom + ' — Accueil'}><img src="/logo-masvie.jpg" alt={ong.nom} /></a> : <strong>MaSVie</strong>}<p>{ong.devise}</p></div>
        <nav aria-label="Pied de page">{links()}</nav>
        <div className="address"><strong>Siège social</strong><p>{siege}</p></div>
      </div>
    </footer>
    </div>
  </div>
}
