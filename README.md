# bruno.rio

Personal site of Bruno Moreira. A single page in English (`/`) and Portuguese (`/pt/`).

## Stack

- **JSX + TypeScript** for the pages, rendered to static HTML at build time with React's `renderToStaticMarkup`. React only runs during the build; visitors get plain HTML and under 1KB of JavaScript.
- **Bun** runs the build and the type check (`bun check`, Bun 1.4.3 or newer). Bun has no built-in static generation yet, so `build.tsx` renders the pages ([Bun's SSR guide](https://bun.com/docs/guides/ecosystem/ssr-react)) and hands them to Bun's [standalone HTML build](https://bun.com/docs/bundler/standalone-html), which inlines each page's CSS, JS and images into one file.
- **Cloudflare Workers static assets** serves `dist/`. There is no Worker script.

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
| `src/client.ts` | Clock and language preference |
| `src/redirect.ts` | Sends Portuguese browsers from `/` to `/pt/`, inlined into `<head>` |
| `src/images/` | Photo, Ollie logo, favicon and the wave underline, inlined into the pages |
| `public/` | Copied to `dist/` as-is: share image, Apple touch icon, `robots.txt`, `sitemap.xml`, `_headers` |
| `build.tsx` | Writes `dist/index.html`, `dist/pt/index.html` and `dist/404.html` |

In `Page.tsx`, a path starting with `./` points at a file in `src/` that gets inlined. A path starting with `/` points at a file in `public/`.

`bun run dev` rebuilds when anything in `src/` changes. It doesn't watch `public/`, so restart it after changing a file there.

## Language

`/` is English and `/pt/` is Portuguese, linked with `hreflang`. On `/`, a small inline script sends visitors to `/pt/` when their browser language is Portuguese, unless they picked a language with the EN/PT switch. The server never redirects, so crawlers see both pages.

## Redirects and headers

Put path redirects in `public/_redirects` and response headers in `public/_headers`. Cloudflare reads both from `dist/` at deploy time and doesn't serve them as files ([redirects](https://developers.cloudflare.com/workers/static-assets/redirects/), [headers](https://developers.cloudflare.com/workers/static-assets/headers/)). Domain-level redirects, like `www.bruno.rio` to `bruno.rio`, go in Cloudflare's Redirect Rules.

## Deploy

Cloudflare Workers Builds deploys on every push to `main`. In the Worker's build settings, use `bun run build` as the build command and set the build variable `BUN_VERSION` to `1.4.3`, because the default Bun there is too old for `bun check`.

`wrangler.jsonc` attaches the site to `bruno.rio` as a custom domain, which needs the `bruno.rio` zone in the same Cloudflare account. To deploy from your machine instead, run `bunx wrangler login` once, then `bun run deploy`.
