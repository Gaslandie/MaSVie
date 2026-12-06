import { useEffect, useRef, useState } from 'react'
import { organisation } from '../content/organisation'
import { rubriqueHref } from '../routes'
import { ActionLink, Heading } from './ui'
import { EtiquetteImageTemporaire } from './InterventionPhoto'
import { photosTerrain } from '../content/photos-terrain'

const slides = [
  { photo: photosTerrain.carnet,
    titre: 'Améliorer les conditions\nde vie.', accent: organisation.accueil.approche + '.',
    lien: 'Découvrir MaSVie', href: rubriqueHref('organisation') },
  { photo: photosTerrain.equipe,
    titre: 'Identifier les besoins.', accent: 'Avec les habitants.',
    lien: 'Découvrir notre approche', href: rubriqueHref('organisation') + '#methode' },
  { photo: photosTerrain.duo,
    titre: 'Solidarité et entraide.', accent: 'Soutenir les personnes vulnérables.',
    lien: 'Découvrir l’assistance sociale', href: rubriqueHref('domaines') + '#assistance' },
  { photo: photosTerrain.collecte,
    titre: 'Protéger l’environnement.', accent: 'Agir pour un cadre de vie sain.',
    lien: 'Découvrir ce domaine', href: rubriqueHref('domaines') + '#environnement' },
]

function FlecheDiaporama({ precedente = false }: { precedente?: boolean }) {
  return <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="1em" height="1em"
    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16 M14 6l6 6-6 6" transform={precedente ? 'rotate(180 12 12)' : undefined} />
  </svg>
}

export function HomeCarousel() {
  const [slide, setSlide] = useState({ index: 0, previous: -1 })
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const region = useRef<HTMLElement>(null)
  const startTouch = useRef<{x: number, y: number} | null>(null)
  const current = slides[slide.index]
  const rotating = !paused && !hovered && !focused && !reduced

  function advance(direction: number) {
    setSlide(({ index }) => ({
      previous: index,
      index: (index + direction + slides.length) % slides.length,
    }))
  }
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    function update() { setReduced(media.matches) }
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!rotating) return
    let timer: number
    function restart() {
      window.clearInterval(timer)
      if (document.hidden || document.querySelector('dialog[open]')) return
      timer = window.setInterval(() => {
        const bounds = region.current?.getBoundingClientRect()
        if (bounds && bounds.bottom > 0 && bounds.top < innerHeight) advance(1)
      }, 7000)
    }
    restart()
    document.addEventListener('visibilitychange', restart)
    document.addEventListener('close', restart, true)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', restart)
      document.removeEventListener('close', restart, true)
    }
  }, [rotating])

  function togglePlayback() {
    if (paused) {
      // La reprise explicite fonctionne même si le bouton a encore le focus.
      setFocused(false)
      setHovered(false)
    }
    setPaused(!paused)
  }

  return <section className="accueil-diaporama" ref={region} aria-label="Découvrir MaSVie" aria-roledescription="diaporama"
    onPointerEnter={e => { if (e.pointerType === 'mouse') setHovered(true) }} onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={e => {
      if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
    }}
    onKeyDown={e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        advance(e.key === 'ArrowLeft' ? -1 : 1)
      }
    }}
    onTouchStart={e => {
      const touch = e.touches[0]
      startTouch.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    }}
    onTouchCancel={() => { startTouch.current = null }}
    onTouchEnd={e => {
      const start = startTouch.current
      startTouch.current = null
      if (!start || e.touches.length) return
      const dx = e.changedTouches[0].clientX - start.x
      const dy = e.changedTouches[0].clientY - start.y
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) advance(dx < 0 ? 1 : -1)
    }}>
    <div className="accueil-diapos-images" aria-hidden="true">
      {[slide.previous, slide.index].filter(index => index >= 0).map(index =>
        <img key={index} src={slides[index].photo.src} srcSet={slides[index].photo.srcSet} sizes="(max-width: 36rem) 50rem, 100vw" alt=""
          data-photo={index} className={index === slide.index && slide.previous !== -1 ? 'diapo-entrante' : undefined}
          fetchPriority={index === 0 ? 'high' : 'auto'} />
      )}
    </div>
    <div className="site-largeur accueil-diapo-contenu" role="group" aria-roledescription="diapositive"
      aria-label={`${slide.index + 1} sur ${slides.length}`} aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
      <div className="accueil-diapo-carte">
        <Heading level={1} role="page">{current.titre}<strong>{current.accent}</strong></Heading>
        <ActionLink href={current.href} showArrow={false}>{current.lien}<span aria-hidden="true">→</span></ActionLink>
      </div>
    </div>
    <div className="accueil-diapo-commandes site-largeur">
      {!reduced && <button type="button" className="diapo-lecture" onClick={togglePlayback}
        aria-label={paused ? 'Reprendre le diaporama' : 'Mettre le diaporama en pause'}>
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      </button>}
      <div className="diapo-fleches">
        <button type="button" aria-label="Image précédente" onClick={() => advance(-1)}>
          <FlecheDiaporama precedente />
        </button>
        <button type="button" aria-label="Image suivante" onClick={() => advance(1)}>
          <FlecheDiaporama />
        </button>
      </div>
    </div>
    <EtiquetteImageTemporaire />
  </section>
}
