import { build } from 'vite'
import { readFile, writeFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import assert from 'node:assert/strict'

await build({
  configFile: false,
  mode: 'bluehost',
  build: {
    ssr: 'src/rendu.tsx',
    outDir: 'node_modules/.vite/masvie-ssr',
    rollupOptions: { output: { entryFileNames: 'rendu.mjs' } },
  },
})

const { pages } = await import('../node_modules/.vite/masvie-ssr/rendu.mjs')
const dossier = 'dist-bluehost/'
const modele = await readFile(dossier + 'index.html', 'utf8')
const css = modele.match(/<link rel="stylesheet"[^>]*href="\/([^"]+)"[^>]*>/)
assert(css, 'Feuille de style absente')
const styles = await readFile(dossier + css[1], 'utf8')
const rubriques = pages()
assert.equal(rubriques.length, 7)
assert.equal(new Set(rubriques.map(page => page.url)).size, rubriques.length)
for (const { id, html, entete } of rubriques) {
  // React 19 ajoute ses préchargements avant le premier élément de la page.
  const debut = html.indexOf('<div')
  const page = modele
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(/<title>.*?<\/title>/, () => entete + html.slice(0, debut))
    .replace(css[0], () => '<style>' + styles + '</style>')
    .replace('<script type="module"', '<script fetchpriority="low" type="module"')
    .replace('<div id="root"></div>', () => '<div id="root" data-page="' + id + '">' + html.slice(debut) + '</div>')
  assert.equal(page.match(/<h1\b/g)?.length, 1, id)
  assert(!page.includes('/MaSVie/') && !page.includes('href="undefined"'))
  assert.match(page, /<meta name="robots" content="noindex">/)
  assert.doesNotMatch(page, /maquette|welcome-notice/i, id)
  assert.match(page, /rel="canonical" href="https:\/\/masvie\.org\//)
  assert(gzipSync(page).length < 32_000, 'HTML trop volumineux pour ' + id)
  await writeFile(dossier + (id === 'accueil' ? 'index' : id) + '.html', page)
}

// Préparer le plan du site hors du dossier publié pendant la relecture.
const plan = rubriques.map(({ url }) => '  <url><loc>' + url + '</loc></url>').join('\n')
await writeFile('node_modules/.vite/masvie-ssr/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + plan + '\n</urlset>\n')
await writeFile(dossier + 'robots.txt', 'User-agent: *\nAllow: /\n')
console.log('Sept rubriques prérendues, indexation suspendue.')
