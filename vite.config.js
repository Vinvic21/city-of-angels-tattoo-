import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Adds canonical URL, og:url, og:image, JSON-LD url/image, sitemap.xml and the
// Sitemap line in robots.txt, but only when VITE_SITE_URL is set at build time.
function siteUrlPlugin() {
  let siteUrl = ''
  return {
    name: 'site-url',
    configResolved(config) {
      const raw = (process.env.VITE_SITE_URL || config.env.VITE_SITE_URL || '').trim()
      if (!raw) return
      if (!/^https:\/\/[^/\s]+$/.test(raw)) {
        throw new Error('VITE_SITE_URL must start with https:// and have no path or trailing slash, e.g. https://example-shop.com')
      }
      siteUrl = raw
    },
    transformIndexHtml(html) {
      if (!siteUrl) return html
      const image = `${siteUrl}/og-image.png`
      html = html.replace('</head>',
        `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n    <meta property="og:image" content="${image}" />\n    <meta name="twitter:image" content="${image}" />\n  </head>`)
      return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_m, a, json, c) => {
        const data = JSON.parse(json)
        data.url = `${siteUrl}/`
        data.image = image
        return a + '\n' + JSON.stringify(data, null, 2) + '\n    ' + c
      })
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
      })
      if (siteUrl) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`,
        })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
})
