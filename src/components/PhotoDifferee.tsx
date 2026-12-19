import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react'

type Props = ImgHTMLAttributes<HTMLImageElement> & { src: string; width: number; height: number; alt: string }

// Sur un réseau lent, le chargement natif peut anticiper de plusieurs écrans.
// Réserver le cadre dès le premier rendu et charger la photo 360 px avant son entrée.
export function PhotoDifferee({ src, srcSet, width, height, ...props }: Props) {
  const cadre = useRef<HTMLImageElement>(null)
  const [proche, setProche] = useState(false)
  useEffect(() => {
    const image = cadre.current
    if (!image || !('IntersectionObserver' in window)) {
      setProche(true)
      return
    }
    const observateur = new IntersectionObserver(([entree]) => {
      if (!entree.isIntersecting) return
      setProche(true)
      observateur.disconnect()
    }, { rootMargin: '360px 0px' })
    observateur.observe(image)
    return () => observateur.disconnect()
  }, [])

  const attente = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${width}' height='${height}'/%3E`
  return <img ref={cadre} {...props} width={width} height={height} loading="lazy" decoding="async"
    srcSet={proche ? srcSet : undefined} src={proche ? src : attente} />
}
