// Writes the rendered page into dist/index.html, so crawlers that do not run JavaScript can read it.
// Runs after the client and server builds; see "build:standalone" in package.json.
import { readFile, writeFile } from 'node:fs/promises'

const PAGE = new URL('../dist/index.html', import.meta.url)
const SERVER_BUNDLE = new URL('../.cache/ssr/entry-server.js', import.meta.url)
const EMPTY_ROOT = '<div id="root"></div>'

const { render } = await import(SERVER_BUNDLE.href)
const template = await readFile(PAGE, 'utf8')
if (!template.includes(EMPTY_ROOT)) throw new Error(`Prerender: ${EMPTY_ROOT} not found in dist/index.html`)

const html = render()
await writeFile(PAGE, template.replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`))
console.log(`Prerendered dist/index.html (${Math.round(html.length / 1024)} kB of markup)`)
