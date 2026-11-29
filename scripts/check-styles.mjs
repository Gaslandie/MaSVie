import { readdir, readFile } from 'node:fs/promises'
import postcss from 'postcss'

for (const path of await readdir('src', {recursive: true})) {
  if (!path.endsWith('.css') || path === 'styles/theme.css') continue
  const sheet = postcss.parse(await readFile('src/' + path, 'utf8'))
  sheet.walkDecls(declaration => {
    const {prop, value} = declaration
    const literalColor = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|color)\(/i.test(value)
    const fixedFamily = /^(font|font-family)$/.test(prop) && !/var\(--police\)|^inherit$/.test(value)
    const fixedColor = /(?:^color$|-color$|^background$|^fill$|^stroke$)/.test(prop) && !/var\(|^(transparent|none|inherit|currentColor)$/i.test(value)
    if (literalColor || fixedFamily || fixedColor) {
      console.error(path + ':' + declaration.source.start.line, 'Utiliser le thème pour', prop)
      process.exitCode = 1
    }
  })
}
