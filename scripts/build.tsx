import { cp, mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { COPY, LANGS, SITE } from '../src/content'
import { NotFound, Page } from '../src/Page'

const root = join(import.meta.dir, '..')
const dist = join(root, 'dist')

async function bundle(entry: string) {
  const result = await Bun.build({
    entrypoints: [join(root, entry)],
    target: 'browser',
    minify: true,
    // Files in public/ are copied to dist/ as-is, so CSS can reference them by absolute URL.
    external: ['/images/*'],
  })
  if (!result.success) {
    throw new AggregateError(result.logs, `Failed to bundle ${entry}`)
  }
  return result.outputs[0]!.text()
}

async function render(element: { toString(): string | Promise<string> }) {
  return `<!doctype html>${await element.toString()}`
}

function sitemap() {
  const alternates = LANGS.map(
    (lang) => `<xhtml:link rel="alternate" hreflang="${COPY[lang].htmlLang}" href="${SITE}${COPY[lang].path}"/>`,
  ).join('')
  const urls = LANGS.map((lang) => `<url><loc>${SITE}${COPY[lang].path}</loc>${alternates}</url>`).join('')
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>\n`
}

export async function build() {
  const started = performance.now()
  await rm(dist, { recursive: true, force: true })
  await cp(join(root, 'public'), dist, { recursive: true })

  // CSS and JS are small enough to inline, which saves two render-blocking requests.
  const assets = { css: await bundle('src/styles.css'), js: await bundle('src/client.ts') }

  for (const lang of LANGS) {
    const dir = join(dist, COPY[lang].path)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, 'index.html'), await render(<Page lang={lang} assets={assets} />))
  }
  await writeFile(join(dist, '404.html'), await render(<NotFound assets={assets} />))
  await writeFile(join(dist, 'sitemap.xml'), sitemap())

  console.log(`Built dist/ in ${Math.round(performance.now() - started)}ms`)
}

if (import.meta.main) {
  await build()
}
