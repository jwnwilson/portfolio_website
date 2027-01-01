const { isPageHidden } = require('./scripts/sitemapPages')

const OUT_DIR = './out'

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://noel-wilson.co.uk',
  generateRobotsTxt: true,
  outDir: OUT_DIR,
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
    additionalSitemaps: [],
  },
  trailingSlash: true,
  // the build time isn't when a page changed, so don't claim it is
  autoLastmod: false,
  // drafts and tutorials are marked noindex, so leave them out here too
  transform: async (_config, path) => (isPageHidden(OUT_DIR, path) ? null : { loc: path }),
}
