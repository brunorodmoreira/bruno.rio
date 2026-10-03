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

const FONTS =
  'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Inter:opsz,wght@14..32,400..700&display=swap'

// Runs before first paint on the English page: visitors whose browser (or saved
// choice) is Portuguese go straight to /pt/. Crawlers stay on /.
const LANGUAGE_REDIRECT = `try{var l=localStorage.getItem('bruno.rio:lang');if(l==='pt'||(!l&&(navigator.language||'').toLowerCase().indexOf('pt')===0))location.replace('/pt/'+location.hash)}catch(e){}`

type Assets = { css: string; js: string }

export function Head(props: { title: string; description: string; css: string; children?: unknown }) {
  return (
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{props.title}</title>
      <meta name="description" content={props.description} />
      <meta name="theme-color" content="#fafaf8" />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
      <link rel="stylesheet" href={FONTS} />
      {props.children}
      <style dangerouslySetInnerHTML={{ __html: props.css }} />
    </head>
  )
}

function WaveBand(props: { id: string; short?: boolean }) {
  const height = props.short ? 120 : 180
  return (
    <div class={props.short ? 'band band--short' : 'band'} aria-hidden="true">
      <div class="band__track">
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
    <h2 class="label">
      <span lang="pt-BR">{props.pt}</span>
      <span lang="en">{props.en}</span>
    </h2>
  )
}

export function Page({ lang, assets }: { lang: Lang; assets: Assets }) {
  const c = COPY[lang]
  const other: Lang = lang === 'en' ? 'pt' : 'en'

  return (
    <html lang={c.htmlLang}>
      <Head title={c.title} description={c.description} css={assets.css}>
        <link rel="canonical" href={SITE + c.path} />
        <link rel="alternate" hreflang="en" href={SITE + COPY.en.path} />
        <link rel="alternate" hreflang="pt-BR" href={SITE + COPY.pt.path} />
        <link rel="alternate" hreflang="x-default" href={SITE + COPY.en.path} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="bruno.rio" />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.description} />
        <meta property="og:url" content={SITE + c.path} />
        <meta property="og:image" content={`${SITE}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="bruno.rio" />
        <meta property="og:locale" content={c.ogLocale} />
        <meta property="og:locale:alternate" content={COPY[other].ogLocale} />
        <meta name="twitter:card" content="summary_large_image" />
        {lang === 'en' && <script dangerouslySetInnerHTML={{ __html: LANGUAGE_REDIRECT }} />}
      </Head>
      <body>
        <header class="wrap site-header">
          <a class="wordmark" href={c.path}>
            bruno.rio
          </a>
          <div class="header-end">
            <nav class="nav" aria-label={c.sectionsLabel}>
              <a href="#sobre">
                <span class="fx">{c.nav.about}</span>
              </a>
              <a href="#feito">
                <span class="fx">{c.nav.building}</span>
              </a>
              <a href="#upstream">
                <span class="fx">{c.nav.openSource}</span>
              </a>
              <a href="#contato">
                <span class="fx">{c.nav.contact}</span>
              </a>
            </nav>
            <nav class="lang-switch" aria-label={c.languageLabel}>
              <a
                class="lang"
                href={COPY.en.path}
                hreflang="en"
                lang="en"
                data-set-lang="en"
                aria-current={lang === 'en' ? 'true' : undefined}
              >
                EN
              </a>
              <a
                class="lang"
                href={COPY.pt.path}
                hreflang="pt-BR"
                lang="pt-BR"
                data-set-lang="pt"
                aria-current={lang === 'pt' ? 'true' : undefined}
              >
                PT
              </a>
            </nav>
          </div>
        </header>

        <main>
          <section class="wrap hero">
            <h1>
              <span>{c.hero[0]}</span>
              <span>{c.hero[1]}</span>
            </h1>
            <div class="hero-meta">
              <p class="tagline">{c.tagline}</p>
              <p class="coords">
                <span>{COORDINATES}</span>
                <span data-rio-time="" data-label={c.localTime} hidden />
              </p>
            </div>
          </section>

          <WaveBand id="calcadao-top" />

          <section id="sobre" class="wrap section">
            <div class="about-aside">
              <Label pt="Sobre" en="About" />
              <img
                class="portrait"
                src="/images/bruno.jpg"
                alt="Bruno Moreira"
                width="460"
                height="460"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div class="content prose">
              <p class="lead">{c.lead}</p>
              {c.about.map((paragraph) => (
                <p>{paragraph}</p>
              ))}
            </div>
          </section>

          <section id="feito" class="wrap section section--ruled">
            <Label pt="Construindo" en="Building" />
            <div class="content">
              <a class="card" href={OLLIE}>
                <div class="card__main">
                  <div class="card__head">
                    <img
                      class="card__logo"
                      src="/images/ollie-logo.svg"
                      alt="Ollie Shop"
                      width="120"
                      height="57"
                      loading="lazy"
                    />
                    <span class="card__eyebrow">{c.ollie.eyebrow}</span>
                  </div>
                  <div class="card__body">
                    <p class="card__description">{c.ollie.description}</p>
                    <span class="card__link">
                      ollie.shop <span class="nudge">↗</span>
                    </span>
                  </div>
                </div>
                <div class="stats">
                  {c.ollie.stats.map((stat) => (
                    <div class="stat">
                      <span class="stat__value">{stat.value}</span>
                      <span class="stat__label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </a>
            </div>
          </section>

          <section id="upstream" class="wrap section section--ruled">
            <Label pt="Contribuições" en="Open source" />
            <div class="content stack">
              <p class="intro">{c.upstreamIntro}</p>
              <ul class="prs">
                {PULL_REQUESTS.map((pr) => (
                  <li>
                    <a class="row" href={pr.url}>
                      <span class="row__name">
                        <span class="fx fx--quiet">{pr.project}</span>
                      </span>
                      <span class="row__summary">{pr.summary[lang]}</span>
                      <span class="row__date">
                        {formatMonth(pr.month, lang)} <span class="nudge">↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p class="more">
                {c.upstreamMore[0]}
                <a href={OPEN_PRS}>
                  <span class="fx">{c.upstreamMore[1]}</span>
                </a>
              </p>
            </div>
          </section>

          <section id="contato" class="wrap section section--ruled">
            <Label pt="Contato" en="Contact" />
            <div class="content contact">
              <a class="email" href={`mailto:${EMAIL}`}>
                <span class="fx">{EMAIL}</span>
              </a>
              <div class="social">
                <a href={GITHUB}>
                  <span class="fx">GitHub ↗</span>
                </a>
                <a href={LINKEDIN}>
                  <span class="fx">LinkedIn ↗</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer class="wrap site-footer">
          <span>bruno.rio</span>
          <span>{c.madeIn}</span>
        </footer>
        <WaveBand id="calcadao-bottom" short />

        <script dangerouslySetInnerHTML={{ __html: assets.js }} />
      </body>
    </html>
  )
}

export function NotFound({ assets }: { assets: Assets }) {
  return (
    <html lang="en">
      <Head title="Not found · bruno.rio" description="This page doesn't exist." css={assets.css}>
        <meta name="robots" content="noindex" />
      </Head>
      <body>
        <header class="wrap site-header">
          <a class="wordmark" href="/">
            bruno.rio
          </a>
        </header>
        <main class="wrap not-found">
          <h1>404</h1>
          <p>This page doesn't exist.</p>
          <p lang="pt-BR">Essa página não existe.</p>
          <p>
            <a href="/">
              <span class="fx">bruno.rio</span>
            </a>
          </p>
        </main>
        <WaveBand id="calcadao-404" short />
      </body>
    </html>
  )
}
