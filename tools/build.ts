import { build } from 'esbuild'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

// The same client can run from a file, Pages or a mobile WebView.
const bundle = await build({
  entryPoints: ['src/web/main.ts', 'src/web/styles/main.css'],
  bundle: true, minify: true, write: false, outdir: 'dist', target: ['safari16', 'chrome113'],
  loader: { '.woff2': 'dataurl', '.webp': 'dataurl' },
  legalComments: 'none',
})
function output(ext: string) {
  const part = bundle.outputFiles.find(file => file.path.endsWith(ext))
  if (!part) throw new Error('Missing ' + ext)
  return part.text
}
const licenses = ['@fontsource/russo-one', '@fontsource-variable/exo-2']
  .map(folder => readFileSync('node_modules/' + folder + '/LICENSE', 'utf8')).join('\n')
const template = readFileSync('src/web/index.html', 'utf8')
  .replace('/* STYLE */', () => output('.css'))
  .replace('/* SCRIPT */', () => output('.js'))
  .replace('FONT-LICENSES', () => licenses.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;'))
// Keep the playable page small. Fetch the chosen trailer only when requested.
// The downloadable build includes both recordings and works offline.
mkdirSync('dist/site', { recursive: true })
let site = template
let offline = template
for (const language of ['en', 'ru']) {
  const name = language === 'en' ? 'first-strike.gif' : 'first-strike.ru.gif'
  const source = 'docs/art/' + name
  const key = 'TRAILER-' + language.toUpperCase()
  copyFileSync(source, 'dist/site/' + name)
  site = site.replace(key, name)
  offline = offline.replace(key, () => 'data:image/gif;base64,' + readFileSync(source).toString('base64'))
}
writeFileSync('dist/site/index.html', site)
writeFileSync('dist/site/.nojekyll', '')
writeFileSync('dist/index.html', offline)
