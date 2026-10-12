# bruno.rio

Personal site of Bruno Moreira. A single page in English (`/`) and Portuguese (`/pt/`).

## Stack

- **JSX + TypeScript** for the pages, rendered to static HTML at build time with React's `renderToStaticMarkup`. React only runs during the build; visitors get plain HTML and under 1KB of JavaScript.
- **Bun** runs the build and the type check (`bun check`, Bun 1.4.3 or newer). Bun has no built-in static generation yet, so `build.tsx` renders the pages ([Bun's SSR guide](https://bun.com/docs/guides/ecosystem/ssr-react)) and hands them to Bun's [standalone HTML build](https://bun.com/docs/bundler/standalone-html), which inlines each page's CSS, JS and images into one file.
- **Cloudflare Workers static assets** serves `dist/`. A small Worker (`worker.ts`) runs only for `/`, to pick the language.

## Commands

```sh
bun install
bun run dev        # builds, then rebuilds on change and serves http://localhost:8787 with wrangler dev
bun run check      # type check
bun run build      # type check, clean dist/, build
bun run deploy     # build + wrangler deploy
```

## Where things live

| Path | What |
| --- | --- |
| `src/content.tsx` | All copy in both languages, links, and the open source list |
| `src/Page.tsx` | Page and 404 templates |
| `src/styles.css` | Styles, animations and the link hover effect |
| `src/client.ts` | The Rio clock |
| `src/images/` | Photo, Ollie logo and the wave underline, inlined into the pages |
| `public/` | Copied to `dist/` as-is: favicon, share image, Apple touch icon, `robots.txt`, `sitemap.xml`, `_headers` |
| `public/fonts/` | Archivo and Inter, self-hosted (see below) |
| `worker.ts` | Language redirect for `/` |
| `build.tsx` | Writes `dist/index.html`, `dist/pt/index.html` and `dist/404.html` |

In `Page.tsx`, a path starting with `./` points at a file in `src/` that gets inlined. Files in `public/` are linked by full URL (`https://bruno.rio/...`), because Bun's build would otherwise try to inline them.

The fonts are the exception: they're linked as `/fonts/...` so they load from the page's own origin, and `build.tsx` marks them external so Bun leaves them alone. Both are the Google Fonts variable files (Latin), subset with [fonttools](https://github.com/fonttools/fonttools) to Latin-1 plus common punctuation, with the weight range trimmed to what the CSS uses (Archivo 400–900, Inter 500–700). If the copy needs a character outside Latin-1, re-subset them.

`bun run dev` rebuilds when anything in `src/` changes. It doesn't watch `public/`, so restart it after changing a file there.

## Language

`/` is English and `/pt/` is Portuguese, linked with `hreflang`. For requests to `/`, `worker.ts` reads the browser's `Accept-Language` and redirects Portuguese visitors to `/pt/` before any HTML is sent. The EN/PT switch links to `/?lang=en` and `/?lang=pt`; the Worker saves the choice in a `lang` cookie, which then wins over the browser language. Crawlers usually send English or no language, so they stay on `/` and find `/pt/` through `hreflang`.

## Redirects and headers

Put path redirects in `public/_redirects` and response headers in `public/_headers`. Cloudflare reads both from `dist/` at deploy time and doesn't serve them as files ([redirects](https://developers.cloudflare.com/workers/static-assets/redirects/), [headers](https://developers.cloudflare.com/workers/static-assets/headers/)). Domain-level redirects, like `www.bruno.rio` to `bruno.rio`, go in Cloudflare's Redirect Rules.

## Deploy

Cloudflare Workers Builds deploys on every push to `main`. In the Worker's build settings, use `bun run build` as the build command and set the build variable `BUN_VERSION` to `1.4.3`, because the default Bun there is too old for `bun check`.

The site is served at `bruno.rio`, a zone in the same Cloudflare account, through the custom-domain route in `wrangler.jsonc`. It also stays reachable at the workers.dev URL. `www.bruno.rio` redirects to `bruno.rio` with a Redirect Rule set in Cloudflare, outside this repo. To deploy from your machine instead, run `bunx wrangler login` once, then `bun run deploy`.
