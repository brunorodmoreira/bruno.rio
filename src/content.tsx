import type { ReactNode } from 'react'

export type Lang = 'en' | 'pt'
export const LANGS: Lang[] = ['en', 'pt']

export const SITE = 'https://bruno.rio'
export const EMAIL = 'oi@bruno.rio'
export const GITHUB = 'https://github.com/brunorodmoreira'
export const LINKEDIN = 'https://www.linkedin.com/in/brunormoreira/'
export const OLLIE = 'https://ollie.shop'
export const OPEN_PRS =
  'https://github.com/search?q=is%3Apr+is%3Aopen+author%3Abrunorodmoreira+-user%3Abrunorodmoreira&type=pullrequests'

// Leblon, Rio de Janeiro
export const COORDINATES = '22°59′S · 43°13′W'

type PullRequest = {
  project: string
  url: string
  month: string // YYYY-MM
  summary: Record<Lang, ReactNode>
}

export const PULL_REQUESTS: PullRequest[] = [
  {
    project: 'Bun',
    url: 'https://github.com/oven-sh/bun/pull/33322',
    month: '2026-07',
    summary: {
      en: <>Scope <code>animation-name</code> to its <code>@keyframes</code> hash in CSS modules</>,
      pt: <>Associa o <code>animation-name</code> ao hash do seu <code>@keyframes</code> em CSS modules</>,
    },
  },
  {
    project: 'TablePro',
    url: 'https://github.com/TableProApp/TablePro/pull/1558',
    month: '2026-06',
    summary: {
      en: <>Send the database in the MSSQL login packet, so logins scoped to one database connect</>,
      pt: <>Envia o banco no pacote de login do MSSQL, para que logins restritos a um banco consigam conectar</>,
    },
  },
  {
    project: 'Zed',
    url: 'https://github.com/zed-industries/zed/pull/55562',
    month: '2026-05',
    summary: {
      en: <>Clear a stuck agent turn when the prompt task drops</>,
      pt: <>Limpa um turno de agente travado quando a tarefa do prompt é descartada</>,
    },
  },
  {
    project: 'OpenTelemetry',
    url: 'https://github.com/open-telemetry/opentelemetry-js/pull/6623',
    month: '2026-04',
    summary: {
      en: <>Fetch instrumentation tolerates a read-only <code>globalThis.fetch</code></>,
      pt: <>A instrumentação de fetch passa a tolerar um <code>globalThis.fetch</code> somente leitura</>,
    },
  },
  {
    project: 'SST',
    url: 'https://github.com/anomalyco/sst/pull/6582',
    month: '2026-03',
    summary: {
      en: <>A <code>--json</code> flag for <code>sst diff</code></>,
      pt: <>Uma flag <code>--json</code> para o <code>sst diff</code></>,
    },
  },
]

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
}

export function formatMonth(month: string, lang: Lang) {
  const [year, m] = month.split('-')
  return `${MONTHS[lang][Number(m) - 1]} ${year}`
}

const ollieLink = (
  <a href={OLLIE}>
    <span className="fx">Ollie Shop</span>
  </a>
)

export const COPY = {
  en: {
    path: '/',
    htmlLang: 'en',
    ogLocale: 'en_US',
    title: 'Bruno Moreira · Software engineer and entrepreneur',
    description:
      'Bruno Moreira is a software engineer and entrepreneur in Rio de Janeiro. He is building Ollie Shop and contributes to open source projects like Bun, Zed, OpenTelemetry and SST.',
    sectionsLabel: 'Sections',
    languageLabel: 'Language',
    nav: { about: 'About', building: 'Building', openSource: 'Open source', contact: 'Contact' },
    hero: ["Oi, I'm", 'Bruno.'],
    tagline: 'Software engineer and entrepreneur.',
    localTime: 'local time',
    lead: "I like making things. Most of what I make is software, and I don't have a favorite layer of it.",
    about: [
      <>
        Born in Paracambi, in Rio's Baixada Fluminense. Control and automation engineer from PUC-Rio, Vasco da Gama fan
        and owner of three dogs.
      </>,
      <>In a normal week I touch the database, the API, the screen people actually use and the script that deploys all of it.</>,
      <>
        Right now I'm building {ollieLink}, a checkout that online stores can extend with their own code. Before that I
        spent four and a half years at VTEX. I joined as a solution architect and left as a partner. Before VTEX I was at
        B2W, the company behind Americanas.com, where most of my work was data, from pipeline engineering to machine
        learning modeling.
      </>,
      <>I also contribute to the open source tools I build with every day, including Bun, Zed, OpenTelemetry and SST.</>,
      <>Furthermore, my real specialties are traveling and drinking beer on the beach.</>,
    ],
    ollie: {
      eyebrow: 'Founder · since 2023',
      description: 'Checkout for online stores that want full control. Stores extend it with their own code.',
      stats: [
        { value: 'R$1B+', label: 'transacted' },
        { value: '5', label: 'countries' },
      ],
    },
    upstreamIntro: 'Merged contributions to projects I build with.',
    upstreamMore: ['And ', 'many others still open ↗'],
    madeIn: 'Made in Rio de Janeiro',
  },
  pt: {
    path: '/pt/',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    title: 'Bruno Moreira · Engenheiro de software e empreendedor',
    description:
      'Bruno Moreira é engenheiro de software e empreendedor no Rio de Janeiro. Está construindo a Ollie Shop e contribui com projetos open source como Bun, Zed, OpenTelemetry e SST.',
    sectionsLabel: 'Seções',
    languageLabel: 'Idioma',
    nav: { about: 'Sobre', building: 'Construindo', openSource: 'Open source', contact: 'Contato' },
    hero: ['Oi, sou', 'Bruno.'],
    tagline: 'Engenheiro de software e empreendedor.',
    localTime: 'horário local',
    lead: 'Gosto de criar coisas. Quase tudo o que eu crio é software, e não tenho uma camada favorita.',
    about: [
      <>
        Nascido em Paracambi, na Baixada Fluminense. Engenheiro de controle e automação pela PUC-Rio, torcedor do Vasco
        e dono de três cachorros.
      </>,
      <>Numa semana normal eu mexo no banco de dados, na API, na tela que as pessoas usam de verdade e no script que coloca tudo no ar.</>,
      <>
        Hoje estou construindo a {ollieLink}, um checkout que lojas online podem estender com o próprio código. Antes
        disso, passei quatro anos e meio na VTEX. Entrei como arquiteto de soluções e saí como sócio. Antes da VTEX,
        estive na B2W, a empresa por trás da Americanas.com, onde trabalhei principalmente com dados, da engenharia de
        pipelines à modelagem de machine learning.
      </>,
      <>Também contribuo com as ferramentas open source que uso todo dia, como Bun, Zed, OpenTelemetry e SST.</>,
      <>Além disso, minha especialidade mesmo é viajar e tomar cerveja na praia.</>,
    ],
    ollie: {
      eyebrow: 'Minha empresa · desde 2023',
      description: 'Checkout para lojas online que querem controle total. Cada loja estende com o próprio código.',
      stats: [
        { value: 'R$ 1 bi+', label: 'transacionados' },
        { value: '5', label: 'países' },
      ],
    },
    upstreamIntro: 'Contribuições aceitas em projetos que uso no dia a dia.',
    upstreamMore: ['E ', 'muitas outras ainda abertas ↗'],
    madeIn: 'Feito no Rio de Janeiro',
  },
} satisfies Record<Lang, unknown>
