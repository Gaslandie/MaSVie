import { useLayoutEffect, useRef } from 'react'
import '../styles/welcome-notice.css'

const storageKey = 'masvie:avis-maquette-v1'

export function WelcomeNotice() {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === 'lu') return
    } catch {
      // La lecture du site reste possible lorsque le stockage est bloqué.
    }
    dialog.current?.showModal()
  }, [])

  function finishReading() {
    try {
      sessionStorage.setItem(storageKey, 'lu')
    } catch {
      // La fermeture fonctionne aussi sans stockage.
    }
    document.getElementById('contenu')?.focus({preventScroll: true})
  }

  return <dialog className="welcome-notice" ref={dialog} aria-labelledby="avis-titre" onClose={finishReading}>
    <h2 className="heading heading-subsection" id="avis-titre" tabIndex={-1}>Vous consultez une maquette</h2>
    <p>Cette maquette vous présente le futur site de MaSVie. Certaines photos sont provisoires et peuvent apparaître plusieurs fois. Nous les remplacerons par les images que vous nous transmettrez.</p>
    <p>Chaque mention violette <strong>« informations à fournir par la cliente »</strong> indique un contenu que nous attendons de votre part pour finaliser la section concernée.</p>
    <form method="dialog"><button className="action">Voir la maquette</button></form>
  </dialog>
}
