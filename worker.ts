// Cloudflare runs this only for requests to / (see run_worker_first in wrangler.jsonc).
// It picks the language before any HTML is sent. Every other path is a static asset.

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } }
type Lang = 'en' | 'pt'

const PATHS: Record<Lang, string> = { en: '/', pt: '/pt/' }
const COOKIE = 'lang'
const ONE_YEAR = 60 * 60 * 24 * 365

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)

    // The EN/PT switch links to /?lang=en and /?lang=pt. Remember the choice, then go there.
    const chosen = asLang(url.searchParams.get('lang'))
    if (chosen) {
      url.searchParams.delete('lang')
      return redirect(PATHS[chosen] + url.search, `${COOKIE}=${chosen}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax; Secure`)
    }

    const lang = asLang(readCookie(request, COOKIE)) ?? browserLang(request)
    if (lang === 'pt') {
      return redirect(PATHS.pt + url.search)
    }

    const page = await env.ASSETS.fetch(request)
    const response = new Response(page.body, page)
    response.headers.append('Vary', 'Accept-Language, Cookie')
    return response
  },
}

function asLang(value: string | null | undefined): Lang | undefined {
  return value === 'en' || value === 'pt' ? value : undefined
}

function readCookie(request: Request, name: string) {
  for (const pair of (request.headers.get('Cookie') ?? '').split(';')) {
    const [key, value] = pair.trim().split('=')
    if (key === name) return value
  }
}

/** The visitor's most preferred language from Accept-Language, as 'pt' or 'en'. */
function browserLang(request: Request): Lang {
  const preferred = (request.headers.get('Accept-Language') ?? '')
    .split(',')
    .map((part) => {
      const [tag = '', ...params] = part.trim().toLowerCase().split(';')
      const q = params.find((param) => param.trim().startsWith('q='))
      return { tag: tag.trim(), weight: q ? Number(q.trim().slice(2)) : 1 }
    })
    .filter((language) => language.tag && language.tag !== '*')
    .sort((a, b) => b.weight - a.weight)
  return preferred[0]?.tag.startsWith('pt') ? 'pt' : 'en'
}

// The browser keeps the #fragment of the original URL when following the redirect.
function redirect(location: string, cookie?: string) {
  const headers = new Headers({ Location: location, 'Cache-Control': 'no-store', Vary: 'Accept-Language, Cookie' })
  if (cookie) headers.set('Set-Cookie', cookie)
  return new Response(null, { status: 302, headers })
}
