import type { ReactNode } from 'react'

export type Lang = 'en' | 'pt'
export const LANGS: Lang[] = ['en', 'pt']

export const SITE = 'https://bruno.rio'
export const EMAIL = 'oi@bruno.rio'
export const GITHUB = 'https://github.com/brunorodmoreira'
export const LINKEDIN = 'https://www.linkedin.com/in/brunormoreira/'
export const OLLIE = 'https://www.ollie.shop/'
// Public open PRs to other people's projects from the last 12 months, counted from the build date,
// so the window moves forward with every deploy.
const prsSince = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
export const OPEN_PRS = `https://github.com/search?q=${encodeURIComponent(
  `is:pr is:open is:public author:brunorodmoreira -user:brunorodmoreira created:>=${prsSince}`,
)}&type=pullrequests`

// Leblon, Rio de Janeiro
export const COORDINATES = '22°59′S · 43°13′W'

type Project = {
  name: string
  repo: string // owner/name on GitHub, shown as the link
  language: string
  description: Record<Lang, ReactNode>
}

// Open source projects Bruno created, listed after Ollie Shop in Building, newest first.
export const PROJECTS: Project[] = [
  {
    name: 'discovery',
    repo: 'ollie-shop/discovery',
    language: 'Rust',
    description: {
      en: (
        <>
          Open source harness for experience discovery. It reads a store's analytics, browses it like real shoppers
          and returns hypotheses to test, sized in conversions per month.
        </>
      ),
      pt: (
        <>
          Harness open source de experience discovery. Lê o analytics da loja, navega como clientes reais e traz
          hipóteses para testar, com o impacto estimado em conversões por mês.
        </>
      ),
    },
  },
  {
    name: 'cam',
    repo: 'brunorodmoreira/cam',
    language: 'Rust',
    description: {
      en: <>Picks the Claude Code account for each folder, the way <code>.nvmrc</code> picks the Node version.</>,
      pt: <>Escolhe a conta do Claude Code de cada pasta, como o <code>.nvmrc</code> faz com a versão do Node.</>,
    },
  },
]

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
      'Bruno Moreira, software engineer and entrepreneur in Rio de Janeiro. Founder of Ollie Shop and contributor to Bun, Zed, OpenTelemetry and SST.',
    ogImageAlt: "bruno.rio and Bruno Moreira's name over the black and white waves of Copacabana's sidewalk",
    sectionsLabel: 'Sections',
    languageLabel: 'Language',
    nav: { about: 'About', building: 'Building', openSource: 'Open source', contact: 'Contact' },
    hero: ["Oi, I'm", 'Bruno.'],
    tagline: 'Software engineer and entrepreneur.',
    clockLabel: 'in Rio',
    lead: "I go where the hard problems are, and so far they've taken me through every layer of software.",
    about: [
      <>
        Born in Paracambi, in Rio's Baixada Fluminense. Control and automation engineer from PUC-Rio, Vasco da Gama fan
        and owner of three dogs.
      </>,
      <>
        Right now I'm building {ollieLink}, a checkout that online stores extend with their own code. I own the product
        and the engineering, from the Next.js runtime that partner developers plug into down to the AWS infrastructure.
      </>,
      <>
        Before Ollie I spent four and a half years at VTEX. I joined as a solution architect on its largest enterprise
        accounts and left as a partner. Before that I spent two years at B2W, the company behind Americanas.com. Most of
        my work there was data, from pipeline engineering to machine learning modeling.
      </>,
      <>
        I also create open source tools and contribute to the ones I build with. I've had patches merged in Rust, Go,
        TypeScript and Swift.
      </>,
      <>Furthermore, my real specialties are traveling and drinking beer on the beach.</>,
    ],
    ollie: {
      context: 'Founder · since 2023',
      description: 'Checkout for online stores that want full control. More than R$1 billion transacted, live in 5 countries.',
    },
    upstreamIntro: 'Merged contributions to projects I build with.',
    upstreamMore: ['And ', 'many others still open'],
    madeIn: 'Made in Rio de Janeiro',
  },
  pt: {
    path: '/pt/',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    title: 'Bruno Moreira · Engenheiro de software e empreendedor',
    description:
      'Bruno Moreira, engenheiro de software e empreendedor no Rio de Janeiro. Founder da Ollie Shop e contribuidor de Bun, Zed, OpenTelemetry e SST.',
    ogImageAlt: 'bruno.rio e o nome de Bruno Moreira sobre as ondas pretas e brancas do calçadão de Copacabana',
    sectionsLabel: 'Seções',
    languageLabel: 'Idioma',
    nav: { about: 'Sobre', building: 'Construindo', openSource: 'Open source', contact: 'Contato' },
    hero: ['Oi, sou', 'Bruno.'],
    tagline: 'Engenheiro de software e empreendedor.',
    clockLabel: 'no Rio',
    lead: 'Vou atrás dos problemas difíceis, e até hoje eles me levaram por todas as camadas do software.',
    about: [
      <>
        Nascido em Paracambi, na Baixada Fluminense. Engenheiro de controle e automação pela PUC-Rio, torcedor do Vasco
        e dono de três cachorros.
      </>,
      <>
        Hoje estou construindo a {ollieLink}, um checkout que lojas online estendem com o próprio código. Cuido do produto
        e da engenharia, do runtime em Next.js, onde desenvolvedores parceiros plugam suas extensões, até a
        infraestrutura na AWS.
      </>,
      <>
        Antes da Ollie, passei quatro anos e meio na VTEX. Entrei como arquiteto de soluções nas maiores contas
        enterprise e saí como sócio. Antes disso, passei dois anos na B2W, a empresa por trás da Americanas.com. Lá, a
        maior parte do meu trabalho era com dados, da engenharia de pipelines à modelagem de machine learning.
      </>,
      <>
        Também crio ferramentas open source e contribuo com as que uso no trabalho. Já tive patches aceitos em Rust, Go,
        TypeScript e Swift.
      </>,
      <>Além disso, minha especialidade mesmo é viajar e tomar cerveja na praia.</>,
    ],
    ollie: {
      context: 'Founder · desde 2023',
      description: 'Checkout para lojas online que querem controle total. Mais de R$ 1 bilhão transacionado, em 5 países.',
    },
    upstreamIntro: 'Contribuições aceitas em projetos que uso no dia a dia.',
    upstreamMore: ['E ', 'muitas outras ainda abertas'],
    madeIn: 'Feito no Rio de Janeiro',
  },
} satisfies Record<Lang, unknown>
