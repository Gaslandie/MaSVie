import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import { sitePages } from './src/routes'

export default defineConfig({
  plugins: [{
    name: 'avis-maquette',
    transformIndexHtml(html) {
      const avis = readFileSync('src/components/WelcomeNotice.html', 'utf8')
      return html.replace('<!-- avis-maquette -->', () => avis)
    },
  }, {
    name: 'pages-statiques',
    apply: (_, env) => env.command === 'build' && env.mode !== 'bluehost',
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset') this.error('Le fichier index.html compilé est introuvable.')
        for (const path of sitePages.keys()) {
          this.emitFile({ type: 'asset', fileName: path + '/index.html', source: index.source })
        }
      },
    },
  }],
})
