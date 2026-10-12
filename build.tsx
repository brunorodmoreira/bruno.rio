import { cp } from 'node:fs/promises'
import { basename, join } from 'node:path'
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { COPY, LANGS } from './src/content'
import { NotFound, Page } from './src/Page'
// The bundler reads these through the pages, not through this script. Importing
// them as text puts them in the module graph so `bun --watch` rebuilds on change.
import './src/styles.css' with { type: 'text' }
import './src/client.ts' with { type: 'text' }

const started = performance.now()
const src = join(import.meta.dir, 'src')
const dist = join(import.meta.dir, 'dist')

// Bun has no built-in static generation, so React renders each page to HTML here,
// at build time (https://bun.com/docs/guides/ecosystem/ssr-react). Bun's standalone
// HTML build then inlines that page's CSS, JS and images into one self-contained file
// (https://bun.com/docs/bundler/standalone-html). React never reaches the browser.
const html = (page: ReactElement) => `<!doctype html>${renderToStaticMarkup(page)}`

// The fonts in public/fonts/ are served from the page's own origin, so the first paint never
// waits on another server. Bun would try to inline them, so the CSS marks them external and
// the preload for the heading font goes in after the build. Inter isn't preloaded: it only
// renders the Ollie card, further down the page.
const PRELOAD = '<link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>'

// Each page is an in-memory file in src/, so its ./ paths resolve against src/.
const pages = new Map<string, { out: string; html: string }>()
for (const lang of LANGS) {
  pages.set(`${lang}.html`, { out: `${COPY[lang].path}index.html`, html: html(<Page lang={lang} />) })
}
pages.set('404.html', { out: '404.html', html: html(<NotFound />) })

const { outputs } = await Bun.build({
  entrypoints: [...pages.keys()].map((name) => join(src, name)),
  files: Object.fromEntries([...pages].map(([name, page]) => [join(src, name), page.html])),
  compile: true,
  target: 'browser',
  minify: true,
  external: ['/fonts/*'],
})

await cp(join(import.meta.dir, 'public'), dist, { recursive: true })
for (const output of outputs) {
  const page = (await output.text()).replace('</title>', `</title>${PRELOAD}`)
  await Bun.write(join(dist, pages.get(basename(output.path))!.out), page)
}

console.log(`Built dist/ in ${Math.round(performance.now() - started)}ms`)
