import { defineConfig } from 'vite'
import { sitePages } from './src/routes'

export default defineConfig({
  plugins: [{
    name: 'pages-statiques',
    apply: 'build',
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
