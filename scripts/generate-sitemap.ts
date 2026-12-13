import { writeFileSync } from 'fs'
import { resolve } from 'path'

const baseUrl = 'https://heberthsilva.com'
const locales = ['pt', 'en']
const routes = [
  '',
  '/about',
  '/projects',
  '/skills',
  '/experience',
  '/contact',
  '/resume'
]

function generateSitemap() {
  const today = new Date().toISOString().split('T')[0]
  
  const urls = locales.flatMap(locale => 
    routes.map(route => {
      const url = `${baseUrl}/${locale}${route}`
      const lastmod = today
      const changefreq = route === '' ? 'weekly' : 'monthly'
      const priority = route === '' ? '1.0' : '0.8'
      
      return `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
    ${locales.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${baseUrl}/${l}${route}"/>`).join('\n    ')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/pt${route}"/>
  </url>`
    })
  )

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>`

  const outputPath = resolve(__dirname, '../public/sitemap.xml')
  writeFileSync(outputPath, sitemap)
  console.log(`Sitemap generated at ${outputPath}`)
}

generateSitemap()