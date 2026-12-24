import { createHash } from 'node:crypto'
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Connect } from 'vite'
import { markSvg, wordSvg } from './vendor/brand.js'
import { billHtml, START } from './src/bill.ts'

const { version } = JSON.parse(readFileSync(join(import.meta.dirname, 'package.json'), 'utf8')) as { version: string }
const art = readFileSync(join(import.meta.dirname, 'vendor/done.svg'), 'utf8')
/** The parts of the tour video. Each link plays its part, and the steps say in words what the video shows. */
const film = JSON.parse(readFileSync(join(import.meta.dirname, 'src/tour.json'), 'utf8')) as { parts: { title: string; at: number; steps: string[] }[] }
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
const parts = film.parts.map((p) => `<li><a data-from="${p.at}" href="./tour.mp4#t=${p.at}"><b>${p.title}</b><span class="time">${clock(p.at)}</span></a><p>${p.steps.map((s) => s.replace(/\.$/, '')).join('. ')}.</p></li>`).join('')
/** Lets the download buttons work on this computer by serving the installers from downloads/. Online, put the files in downloads/ beside the page. */
const downloads: Connect.NextHandleFunction = (req, res, next) => {
  const name = /^\/downloads\/(Nidhi-[\w.-]+\.(?:dmg|exe))$/.exec(req.url ?? '')?.[1], file = name && join(import.meta.dirname, 'downloads', name)
  if (!file) return next()
  if (!existsSync(file)) { res.statusCode = 404; res.end('Put the installers in the downloads folder first.'); return }
  res.setHeader('content-length', statSync(file).size); res.setHeader('content-type', 'application/octet-stream'); res.setHeader('content-disposition', `attachment; filename="${name}"`)
  if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res)
}
const part = (name: string) => readFileSync(join(import.meta.dirname, 'partials', `${name}.html`), 'utf8').trim()
const PAGES = ['index', 'thozhil', 'download', 'help', 'privacy', '404']
/** The public address, for example SITE_URL=https://example.com npm run build. Search and share tags need it, so they are left out without it. */
const site = (process.env.SITE_URL ?? '').replace(/\/+$/, '')
const installer = (file: string) => join(import.meta.dirname, 'downloads', `Nidhi-${version}-${file}`)
/** Sizes and codes of the published installers, written by `npm run repo`. Used where the installers themselves are not present, as on Vercel. */
const published: Record<string, { size: number; sha: string }> = existsSync(join(import.meta.dirname, 'installers.json')) ? JSON.parse(readFileSync(join(import.meta.dirname, 'installers.json'), 'utf8')) : {}
const size = (_: string, file: string) => existsSync(installer(file)) ? `${Math.round(statSync(installer(file)).size / 1e6)} MB` : published[file] ? `${Math.round(published[file].size / 1e6)} MB` : 'size not known'
const sha = (_: string, file: string) => existsSync(installer(file)) ? createHash('sha256').update(readFileSync(installer(file))).digest('hex') : published[file]?.sha ?? 'not built yet'
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
function complete(html: string, path: string, build: boolean): string {
  const name = path.replace(/^\//, '').replace(/\.html$/, '') || 'index', title = /<title>(.*?)<\/title>/.exec(html)![1]!, about = /name="description" content="(.*?)"/.exec(html)![1]!, url = `${site}/${name === 'index' ? '' : `${name}.html`}`
  const film = name === 'thozhil'
  const tags = [`<meta property="og:type" content="website"><meta property="og:site_name" content="${film ? 'One For All' : 'Nidhi'}"><meta property="og:title" content="${title}"><meta property="og:description" content="${about}"><meta name="twitter:card" content="summary_large_image">`,
    site && name !== '404' ? `<link rel="canonical" href="${escape(url)}"><meta property="og:url" content="${escape(url)}"><meta property="og:image" content="${escape(site)}/${film ? 'thozhil-tour.jpg' : 'share.jpg'}"><meta property="og:image:width" content="${film ? 1920 : 1200}"><meta property="og:image:height" content="${film ? 1080 : 630}"><meta property="og:image:alt" content="${film ? 'A factory dashboard in Thozhil' : 'Nidhi, with a GST invoice being made'}">` : '',
    name === 'index' ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Nidhi', applicationCategory: 'BusinessApplication', operatingSystem: 'macOS 13 or newer, Windows 10 or newer', softwareVersion: version, description: about, ...(site ? { url } : {}) })}</script>` : '',
    // Bills carry their own styles, so inline styles stay allowed. Scripts may only come from this website.
    build ? `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; form-action 'self'">` : ''].join('')
  return html.replace('<!--head-->', () => part('head').replace(/(<meta name="viewport"[^>]*>)/, (m) => m + tags)).replace('<!--header-->', () => film ? part('header').replaceAll('./download.html">Download</a>', './download.html">Get Nidhi</a>') : part('header')).replace('<!--footer-->', () => part('footer'))
    .replace('<!--bill-->', () => billHtml(START)).replace('<!--art-->', () => art).replace('<!--parts-->', () => parts).replace(/%SIZE:([\w.-]+)%/g, size).replace(/%SHA:([\w.-]+)%/g, sha).replaceAll('%VERSION%', version).replaceAll('<!--mark-->', markSvg() + wordSvg())
}
export default defineConfig(({ command }) => ({ base: './', appType: 'mpa', server: { port: 5192, strictPort: true }, preview: { port: 5193, strictPort: true },
  build: { assetsInlineLimit: 0, rolldownOptions: { input: Object.fromEntries(PAGES.map((n) => [n, join(import.meta.dirname, `${n}.html`)])) } },
  plugins: [{ name: 'nidhi', transformIndexHtml: { order: 'pre', handler: (html, ctx) => complete(html, ctx.path, command === 'build') },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}` })
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGES.filter((n) => n !== '404').map((n) => `<url><loc>${escape(`${site}/${n === 'index' ? '' : `${n}.html`}`)}</loc></url>`).join('')}</urlset>\n` })
    },
    configureServer: (s) => void s.middlewares.use(downloads), configurePreviewServer: (s) => void s.middlewares.use(downloads) }] }))
