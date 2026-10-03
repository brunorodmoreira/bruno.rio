import { watch } from 'node:fs'
import { join, normalize } from 'node:path'

// Rebuilds dist/ whenever src/ or public/ changes and serves it on localhost.
// For a production-faithful check, use `bun run preview` (wrangler dev).

const root = join(import.meta.dir, '..')
const dist = join(root, 'dist')
const port = Number(process.env.PORT ?? 3000)

async function rebuild() {
  // A fresh process picks up every edited module; Bun's import cache would not.
  const proc = Bun.spawn(['bun', join(root, 'scripts/build.tsx')], { stdout: 'inherit', stderr: 'inherit' })
  await proc.exited
}

await rebuild()

let pending: ReturnType<typeof setTimeout> | undefined
for (const dir of ['src', 'public']) {
  watch(join(root, dir), { recursive: true }, () => {
    clearTimeout(pending)
    pending = setTimeout(rebuild, 50)
  })
}

Bun.serve({
  port,
  async fetch(request) {
    const { pathname } = new URL(request.url)
    if (pathname === '/pt') {
      return Response.redirect('/pt/', 307)
    }
    const path = normalize(join(dist, pathname.endsWith('/') ? `${pathname}index.html` : pathname))
    if (!path.startsWith(dist)) {
      return new Response('Forbidden', { status: 403 })
    }
    const file = Bun.file(path)
    if (await file.exists()) {
      return new Response(file)
    }
    return new Response(Bun.file(join(dist, '404.html')), {
      status: 404,
      headers: { 'content-type': 'text/html; charset=utf-8' },
    })
  },
})

console.log(`Serving http://localhost:${port}`)
