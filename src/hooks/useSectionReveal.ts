import { useEffect, useRef } from 'react'

export function useSectionReveal(pageKey: string, enabled: boolean) {
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    const page = main.current
    if (!page || !enabled || typeof IntersectionObserver !== 'function') return

    const sections = page.querySelectorAll('[data-apparition]')
    if (!sections.length) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!reducedMotion.matches) target.classList.add('section-apparue')
      }
    })
    function finish(event: AnimationEvent) {
      if (event.animationName === 'apparition-section' && event.target instanceof Element) {
        event.target.classList.remove('section-apparue')
      }
    }
    page.addEventListener('animationend', finish)
    page.addEventListener('animationcancel', finish)
    sections.forEach(section => observer.observe(section))
    return () => {
      observer.disconnect()
      page.removeEventListener('animationend', finish)
      page.removeEventListener('animationcancel', finish)
      sections.forEach(section => section.classList.remove('section-apparue'))
    }
  }, [pageKey, enabled])

  return main
}
