// Les originaux validés restent dans selection-photos. Les dérivés sont livrés
// avec le projet pour que la compilation et GitHub Pages ne dépendent pas de FFmpeg.
import { execFileSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'

const dossier = 'src/assets/optimisees'
mkdirSync(dossier, { recursive: true })

function photo(source, nom, largeur) {
  execFileSync('ffmpeg', [
    '-v', 'error', '-y', '-threads', '1', '-filter_threads', '1',
    '-i', 'selection-photos/' + source + '.webp',
    '-vf', 'scale=' + largeur + ':-1:flags=lanczos', '-frames:v', '1',
    '-c:v', 'libwebp', '-quality', '82', '-compression_level', '5',
    dossier + '/' + nom + '.webp',
  ])
}

const activites = {
  marche: 'activite-01-kagbelen-plateau/01-femmes-au-marche',
  nettoyage: 'activite-01-kagbelen-plateau/02-nettoyage-collectif',
  atelier: 'activite-03-formation-enabel/01-echanges-en-atelier',
  prix: 'activite-04-distinction-presidente/01-presidente-prix-special-du-jury',
  salle: 'activite-05-formation-jeunes/atelier-en-salle',
  jeunes: 'activite-05-formation-jeunes/prise-de-vue',
  vivres: 'activite-06-ramadan-labe/vivres',
  colis: 'activite-06-ramadan-labe/colis',
}
for (const [nom, source] of Object.entries(activites)) {
  photo(source, nom + '-480', 480)
  if (nom !== 'prix') photo(source, nom + '-800', 800)
}

// Les portraits mesurent 220 px. Le dernier est agrandi de 1,56 dans son cercle.
for (const nom of ['portrait-1', 'portrait-2', 'portrait-4', 'portrait-5',
  'barry-alhassane', 'action-sociale', 'affaires-exterieures-hygiene', 'modi-macka-barry']) {
  photo('equipe/' + nom, nom, nom === 'modi-macka-barry' ? 690 : 440)
}
