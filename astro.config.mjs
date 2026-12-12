import { writeFile } from 'node:fs/promises'

import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

import locales from './src/shared/i18n/locales.json' with { type: 'json' }

const site = 'https://imjustkike.com'
const index_pages = {
  name: 'portfolio_index',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const urls = pages.map(({ pathname }) => new URL(pathname, site).href)
      const xml = urls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n')
      await writeFile(
        new URL('sitemap.xml', dir),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
          xml +
          '</urlset>',
      )
      await writeFile(
        new URL('robots.txt', dir),
        'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n',
      )
    },
  },
}

export default defineConfig({
  site,
  output: 'static',
  integrations: [react(), index_pages],
  i18n: {
    defaultLocale: 'en',
    locales: Object.keys(locales),
    routing: { prefixDefaultLocale: false },
  },
})
