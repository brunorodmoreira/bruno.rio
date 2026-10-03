# bruno.rio

Personal site of Bruno Moreira. A single page in English (`/`) and Portuguese (`/pt/`).

## Stack

- **Bun** runs the build. JSX (via `hono/jsx`) renders the pages to static HTML at build time. No framework ships to the browser.
- **Plain CSS** in `src/styles.css`, inlined into each page.
- **Vanilla JS** in `src/client.ts` (Rio clock, remembered language choice), also inlined.
- **Cloudflare Workers static assets** serves `dist/`. There is no Worker script.

## Commands

```sh
bun install
bun run dev        # rebuilds on change, serves http://localhost:3000
bun run build      # writes dist/
bun run preview    # build + wrangler dev (closest to production)
bun run typecheck
bun run deploy     # build + wrangler deploy
```

## Where things live

| Path | What |
| --- | --- |
| `src/content.tsx` | All copy in both languages, links, and the open source list |
| `src/Page.tsx` | Page and 404 templates |
| `src/styles.css` | Styles, animations and the link hover effect |
| `src/client.ts` | Clock and language preference |
| `public/` | Copied to `dist/` as-is: images, favicon, share image, `robots.txt`, `_headers` |
| `scripts/build.tsx` | Renders `dist/index.html`, `dist/pt/index.html`, `dist/404.html` and `dist/sitemap.xml` |

## Language

`/` is English and `/pt/` is Portuguese, linked with `hreflang`. On `/`, a small inline script sends visitors to `/pt/` when their browser language is Portuguese, unless they picked a language with the EN/PT switch. The server never redirects, so crawlers see both pages.

## Deploy

`wrangler.jsonc` attaches the site to `bruno.rio` as a custom domain, which needs the `bruno.rio` zone in the same Cloudflare account. Run `bunx wrangler login` once, then `bun run deploy`.
