const { readFileSync } = require('fs')
const { join } = require('path')

const NOINDEX = /<meta name="robots" content="noindex/

/** Reads the exported page, so the sitemap always agrees with the page's own noindex tag. */
const isPageHidden = (outDir, pagePath) =>
  NOINDEX.test(readFileSync(join(outDir, pagePath, 'index.html'), 'utf8'))

module.exports = { isPageHidden }
