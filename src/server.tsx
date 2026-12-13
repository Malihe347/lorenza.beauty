/// <reference types="node" />
// Production server: 301 redirects for duplicate URLs and real 404 responses.
import { readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { handleApi } from './api.tsx'

const root = resolve('dist')
const port = Number(process.env.PORT ?? 3000)
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
}

const isFile = (path: string) => {
  try {
    return statSync(path).isFile()
  } catch {
    return false
  }
}

createServer((req, res) => {
  const [path, ...query] = (req.url ?? '/').split('?')
  if (path.startsWith('/api/')) {
    void handleApi(path, req, res)
    return
  }
  const suffix = query.length ? `?${query.join('?')}` : ''

  // /index.html, repeated slashes and trailing slashes are duplicates.
  const clean = path.replace(/\\|%5c/gi, '/').replace(/\/{2,}/g, '/').replace(/\/index\.html$/, '/').replace(/(.)\/+$/, '$1').replace(/(?!\/404)(.)\.html$/, '$1').replace(/^\/index$/, '/')
  if (clean !== path) {
    res.writeHead(301, { Location: clean + suffix }).end()
    return
  }

  const file = join(root, clean === '/' ? 'index.html' : extname(clean) ? clean : `${clean}.html`)
  const found = !/^\/404(\.html)?$/.test(clean) && file.startsWith(root) && isFile(file)
  const target = found ? file : join(root, '404.html')
  const type = types[extname(target)] ?? 'application/octet-stream'
  const gzip = /text|xml|javascript/.test(type) && /\bgzip\b/.test(String(req.headers['accept-encoding']))
  const body = readFileSync(target)

  // Byte ranges let browsers (notably Safari) play and seek videos.
  const range = found && type.startsWith('video/') && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '')
  if (range) {
    const start = Number(range[1])
    const end = Math.min(range[2] ? Number(range[2]) : body.length - 1, body.length - 1)
    if (start <= end) {
      res.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${start}-${end}/${body.length}` })
      res.end(body.subarray(start, end + 1))
      return
    }
  }

  res.writeHead(found ? 200 : 404, {
    'Content-Type': type,
    'Cache-Control': found && clean.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    Vary: 'Accept-Encoding',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'SAMEORIGIN',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...(gzip && { 'Content-Encoding': 'gzip' }),
  })
  res.end(req.method === 'HEAD' ? undefined : gzip ? gzipSync(body) : body)
}).listen(port, () => console.log(`http://localhost:${port}`))
