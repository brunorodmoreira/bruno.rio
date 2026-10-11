import type { ReactNode } from 'react'
import {
  COORDINATES,
  COPY,
  EMAIL,
  GITHUB,
  LINKEDIN,
  OLLIE,
  OPEN_PRS,
  PULL_REQUESTS,
  SITE,
  formatMonth,
  type Lang,
} from './content'

const ARCHIVO = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap'

// Inter only renders the Ollie card, so ask Google Fonts for just the characters it shows.
function interFor(lang: Lang) {
  const { eyebrow, description, stats } = COPY[lang].ollie
  const text = [eyebrow, eyebrow.toUpperCase(), description, 'ollie.shop', ...stats.flatMap((s) => [s.value, s.label])]
  const glyphs = [...new Set(text.join(''))].sort().join('')
  return `https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,500..700&text=${encodeURIComponent(glyphs)}&display=swap`
}

// Paths starting with ./ are relative to src/. Bun's standalone HTML build inlines
// those files into the page (see build.tsx). Files in public/ are linked by full URL.
function Head(props: { title: string; description: string; fonts: string[]; children?: ReactNode }) {
  return (
    <head>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{props.title}</title>
      <meta name="description" content={props.description} />
      <meta name="theme-color" content="#fafaf8" />
      <link rel="icon" href={`${SITE}/favicon.svg`} type="image/svg+xml" />
      {/* iOS fetches /apple-touch-icon.png (in public/) from the site root on its own. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {props.fonts.map((href) => (
        <link rel="stylesheet" href={href} key={href} />
      ))}
      {props.children}
      <link rel="stylesheet" href="./styles.css" />
    </head>
  )
}

/** The ↗ glyph isn't in Archivo or Inter, so it's drawn instead, and hidden from screen readers. */
function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  )
}

function WaveBand(props: { id: string; short?: boolean }) {
  const height = props.short ? 120 : 180
  return (
    <div className={props.short ? 'band band--short' : 'band'} aria-hidden="true">
      <div className="band__track">
        <svg width="100%" height={height} focusable="false">
          <defs>
            <pattern id={props.id} width="200" height="60" patternUnits="userSpaceOnUse">
              <path d="M0 15 Q50 -15 100 15 T200 15 L200 45 Q150 75 100 45 T0 45 Z" fill="#0e0e0e" />
            </pattern>
          </defs>
          <rect width="100%" height={height} fill={`url(#${props.id})`} />
        </svg>
      </div>
    </div>
  )
}

function Label(props: { pt: string; en: string }) {
  return (
    <h2 className="label">
      <span lang="pt-BR">{props.pt}</span> <span lang="en">{props.en}</span>
    </h2>
  )
}

export function Page({ lang }: { lang: Lang }) {
  const c = COPY[lang]
  const other: Lang = lang === 'en' ? 'pt' : 'en'

  return (
    <html lang={c.htmlLang}>
      <Head title={c.title} description={c.description} fonts={[ARCHIVO, interFor(lang)]}>
        <link rel="canonical" href={SITE + c.path} />
        <link rel="alternate" hrefLang="en" href={SITE + COPY.en.path} />
        <link rel="alternate" hrefLang="pt-BR" href={SITE + COPY.pt.path} />
        <link rel="alternate" hrefLang="x-default" href={SITE + COPY.en.path} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="bruno.rio" />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.description} />
        <meta property="og:url" content={SITE + c.path} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={c.ogImageAlt} />
        <meta property="og:locale" content={c.ogLocale} />
        <meta property="og:locale:alternate" content={COPY[other].ogLocale} />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body>
        <header className="wrap site-header">
          <a className="wordmark" href={c.path}>
            bruno.rio
          </a>
          <div className="header-end">
            <nav className="nav" aria-label={c.sectionsLabel}>
              <a href="#about">
                <span className="fx">{c.nav.about}</span>
              </a>
              <a href="#building">
                <span className="fx">{c.nav.building}</span>
              </a>
              <a href="#open-source">
                <span className="fx">{c.nav.openSource}</span>
              </a>
              <a href="#contact">
                <span className="fx">{c.nav.contact}</span>
              </a>
            </nav>
            {/* worker.ts remembers the choice in a cookie and redirects to the page. */}
            <nav className="lang-switch" aria-label={c.languageLabel}>
              <a
                className="lang"
                href="/?lang=en"
                hrefLang="en"
                lang="en"
                aria-current={lang === 'en' ? 'page' : undefined}
              >
                EN
              </a>
              <a
                className="lang"
                href="/?lang=pt"
                hrefLang="pt-BR"
                lang="pt-BR"
                aria-current={lang === 'pt' ? 'page' : undefined}
              >
                PT
              </a>
            </nav>
          </div>
        </header>

        <main>
          <section className="wrap hero">
            <h1>
              <span>{c.hero[0]}</span> <span>{c.hero[1]}</span>
            </h1>
            <div className="hero-meta">
              <p className="tagline">{c.tagline}</p>
              <p className="coords">
                <span>{COORDINATES}</span>
                <span data-rio-time="" data-label={c.clockLabel} hidden />
              </p>
            </div>
          </section>

          <WaveBand id="calcadao-top" />

          <section id="about" className="wrap section">
            <div className="about-aside">
              <Label pt="Sobre" en="About" />
              <img
                className="portrait"
                src="./images/bruno.jpg"
                alt="Bruno Moreira"
                width="460"
                height="460"
                // Without lazy, React adds a <link rel="preload"> for the image, and Bun
                // inlines that too, embedding the photo twice.
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="content prose">
              <p className="lead">{c.lead}</p>
              {c.about.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="building" className="wrap section section--ruled">
            <Label pt="Construindo" en="Building" />
            <div className="content">
              <a className="card" href={OLLIE}>
                <div className="card__main">
                  <div className="card__head">
                    <img
                      className="card__logo"
                      src="./images/ollie-logo.svg"
                      alt="Ollie Shop"
                      width="120"
                      height="57"
                      loading="lazy"
                    />
                    <span className="card__eyebrow">{c.ollie.eyebrow}</span>
                  </div>
                  <div className="card__body">
                    <p className="card__description">{c.ollie.description}</p>
                    <span className="card__link">
                      ollie.shop{' '}
                      <span className="nudge">
                        <Arrow />
                      </span>
                    </span>
                  </div>
                </div>
                <div className="stats">
                  {c.ollie.stats.map((stat) => (
                    <div className="stat" key={stat.label}>
                      <span className="stat__value">{stat.value}</span>
                      <span className="stat__label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </a>
            </div>
          </section>

          <section id="open-source" className="wrap section section--ruled">
            <Label pt="Contribuições" en="Open source" />
            <div className="content stack">
              <p className="intro">{c.upstreamIntro}</p>
              <ul className="prs">
                {PULL_REQUESTS.map((pr) => (
                  <li key={pr.url}>
                    <a className="row" href={pr.url}>
                      <span className="row__name">
                        <span className="fx fx--quiet">{pr.project}</span>
                      </span>
                      <span className="row__summary">{pr.summary[lang]}</span>
                      <span className="row__date">
                        {formatMonth(pr.month, lang)}{' '}
                        <span className="nudge">
                          <Arrow />
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="more">
                {c.upstreamMore[0]}
                <a href={OPEN_PRS}>
                  <span className="fx">
                    {c.upstreamMore[1]} <Arrow />
                  </span>
                </a>
              </p>
            </div>
          </section>

          <section id="contact" className="wrap section section--ruled">
            <Label pt="Contato" en="Contact" />
            <div className="content contact">
              <a className="email" href={`mailto:${EMAIL}`}>
                <span className="fx">{EMAIL}</span>
              </a>
              <div className="social">
                <a href={GITHUB}>
                  <span className="fx">
                    GitHub <Arrow />
                  </span>
                </a>
                <a href={LINKEDIN}>
                  <span className="fx">
                    LinkedIn <Arrow />
                  </span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="wrap site-footer">
          <span>bruno.rio</span>
          <span>{c.madeIn}</span>
        </footer>
        <WaveBand id="calcadao-bottom" short />

        <script type="module" src="./client.ts" />
      </body>
    </html>
  )
}

export function NotFound() {
  return (
    <html lang="en">
      <Head title="Not found · bruno.rio" description="This page doesn't exist." fonts={[ARCHIVO]}>
        <meta name="robots" content="noindex" />
      </Head>
      <body className="not-found-page">
        <header className="wrap site-header">
          <a className="wordmark" href="/">
            bruno.rio
          </a>
        </header>
        <main className="wrap not-found">
          <h1>404</h1>
          <p>This page doesn't exist.</p>
          <p lang="pt-BR">Essa página não existe.</p>
          <p>
            <a href="/">
              <span className="fx">bruno.rio</span>
            </a>
          </p>
        </main>
        <WaveBand id="calcadao-404" short />
      </body>
    </html>
  )
}
