import marche from '../../selection-photos/activite-01-kagbelen-plateau/01-femmes-au-marche.webp'
import nettoyage from '../../selection-photos/activite-01-kagbelen-plateau/02-nettoyage-collectif.webp'
import atelier from '../../selection-photos/activite-03-formation-enabel/01-echanges-en-atelier.webp'
import prix from '../../selection-photos/activite-04-distinction-presidente/01-presidente-prix-special-du-jury.webp'
import jeunes from '../../selection-photos/activite-05-formation-jeunes/prise-de-vue.webp'
import salle from '../../selection-photos/activite-05-formation-jeunes/atelier-en-salle.webp'
import vivres from '../../selection-photos/activite-06-ramadan-labe/vivres.webp'
import colis from '../../selection-photos/activite-06-ramadan-labe/colis.webp'

// Même fichier et mêmes dimensions pour la galerie, l'ouverture et les récits.
const variantes = import.meta.glob<string>('../assets/optimisees/*-{480,800}.webp', { eager: true, import: 'default' })
function photo(nom: string, src: string, width: number, height: number) {
  const tailles = width > 810 ? [480, 800] : [480]
  const sources = tailles.map(taille => {
    const fichier = variantes['../assets/optimisees/' + nom + '-' + taille + '.webp']
    if (!fichier) throw new Error('Photo absente : ' + nom + ' ' + taille)
    return fichier + ' ' + taille + 'w'
  })
  return { src, width, height, srcSet: [...sources, src + ' ' + width + 'w'].join(', ') }
}

export const photosActivites = {
  marche: photo('marche', marche, 1280, 720),
  nettoyage: photo('nettoyage', nettoyage, 1280, 720),
  atelier: photo('atelier', atelier, 1280, 963),
  salle: photo('salle', salle, 1080, 607),
  jeunes: photo('jeunes', jeunes, 1280, 960),
  prix: photo('prix', prix, 810, 1080),
  vivres: photo('vivres', vivres, 900, 1600),
  colis: photo('colis', colis, 900, 1600),
}
