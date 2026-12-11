import { useEffect, useRef, useState } from 'react'
import { formatNombre, type indicateurs } from '../content/activites-client'

export function Chiffres({ items }: { items: typeof indicateurs }) {
  const liste = useRef<HTMLUListElement>(null)
  const [progression, setProgression] = useState(1)

  useEffect(() => {
    const mouvement = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!liste.current || mouvement.matches || !('IntersectionObserver' in window)) return

    let frame = 0
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      const debut = performance.now()
      function avancer(instant: number) {
        const fraction = Math.min(1, Math.max(0, (instant - debut) / 850))
        setProgression(fraction)
        if (fraction < 1) frame = requestAnimationFrame(avancer)
      }
      frame = requestAnimationFrame(avancer)
    })
    function terminer() {
      if (!mouvement.matches) return
      observer.disconnect()
      cancelAnimationFrame(frame)
      setProgression(1)
    }
    setProgression(0)
    observer.observe(liste.current)
    mouvement.addEventListener('change', terminer)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      mouvement.removeEventListener('change', terminer)
    }
  }, [])

  return <ul className="client-chiffres" ref={liste}>
    {items.map(({ valeur, minimum, libelle }) => <li key={libelle}>
      <strong aria-hidden="true">{minimum && '+'}{formatNombre.format(Math.floor(valeur * progression))}</strong>
      <span className="lecteur-seul">{minimum && 'Plus de '}{formatNombre.format(valeur)} </span>
      <span>{libelle}</span>
    </li>)}
  </ul>
}
