/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://heberthsilva.com',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ['/server-sitemap.xml'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/_next/', '/*.json$', '/*.xml$'] }
    ],
    additionalSitemaps: [
      'https://heberthsilva.com/sitemap.xml'
    ]
  },
  sitemapSize: 5000,
  changefreq: 'monthly',
  priority: 0.7,
  lastmod: new Date().toISOString(),
  alternateRefs: {
    canonical: 'https://heberthsilva.com',
    languages: {
      pt: 'https://heberthsilva.com/pt',
      en: 'https://heberthsilva.com/en'
    }
  },
  transform: async (config, path) => {
    const priority = path === '/' ? 1.0 : 0.8
    const changefreq = path === '/' ? 'weekly' : 'monthly'
    
    return {
      loc: path,
      changefreq,
      priority,
      lastmod: config.lastmod,
      alternateRefs: {
        canonical: 'https://heberthsilva.com',
        languages: {
          pt: `https://heberthsilva.com/pt${path}`,
          en: `https://heberthsilva.com/en${path}`
        }
      }
    }
  }
}