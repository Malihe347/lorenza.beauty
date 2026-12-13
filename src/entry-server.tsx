/// <reference types="node" />
// Runs after `vite build`: writes server-rendered HTML, robots.txt and sitemap.xml.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { renderToString } from 'react-dom/server'
import { getPage, routes } from './routes.tsx'
import { site } from './content.tsx'

const siteUrl = (process.env.SITE_URL ?? 'https://www.lorenza.example').replace(/\/+$/, '')
if (!process.env.SITE_URL) console.warn('SITE_URL is not set, using a placeholder domain.')

const template = readFileSync('dist/index.html', 'utf8')
const jsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: site.name,
  url: `${siteUrl}/`,
  telephone: (!site.isSample && site.phone) || undefined,
  email: (!site.isSample && site.email) || undefined,
  address: (!site.isSample && site.address) || undefined,
  sameAs: !site.isSample && site.instagram ? [site.instagram] : undefined,
  description: site.description,
})

const page = (html: string) =>
  template.replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)

mkdirSync('dist/checkout', { recursive: true })
for (const route of routes) {
  const url = `${siteUrl}${route.path}`
  const head = `<link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="fa_IR" />
    <meta property="og:title" content="${route.title.replace(/&/g, '&amp;')}" />
    <meta property="og:description" content="${route.description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${siteUrl}/images/og.png" />
  </head>`
  const schema = route.path === '/' ? `<script type="application/ld+json">${jsonLd}</script>` : ''
  writeFileSync(
    `dist${route.path === '/' ? '/index' : route.path}.html`,
    page(renderToString(getPage(route.path)))
      .replace(/<title>.*<\/title>/, () => `<title>${route.title.replace(/&/g, '&amp;')}</title>`)
      .replace(/(name="description"\s+content=")[^"]*/, (_, start) => start + route.description)
      .replace('</head>', () => schema + head),
  )
}

// The 404 page is static: no client script, and it must not be indexed.
writeFileSync(
  'dist/404.html',
  page(renderToString(getPage('/404')))
    .replace(/<script type="module"[^>]*><\/script>/, '')
    .replace(/<title>.*<\/title>/, `<title>صفحه پیدا نشد | ${site.name}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, '<meta name="robots" content="noindex" />'),
)

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  ${routes.map((r) => `<url><loc>${siteUrl}${r.path}</loc></url>`).join('')}\n</urlset>\n`,
)
