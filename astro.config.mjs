import { writeFile } from 'node:fs/promises'

import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

import locales from './src/shared/i18n/locales.json' with { type: 'json' }

const site = 'https://www.imjustkike.com'
const default_locale = 'en'
const languages = Object.keys(locales)
const prefixes = languages
  .filter((language) => language !== default_locale)
  .map((language) => language + '/')

function sitemap_entry(pathname, paths) {
  const prefix = prefixes.find((candidate) => pathname.startsWith(candidate))
  const route = pathname.slice(prefix?.length ?? 0)
  const links = [...languages, 'x-default'].map((language) => {
    const target =
      language === default_locale || language === 'x-default' ? route : language + '/' + route
    if (!paths.has(target)) throw new Error('Missing translation for ' + target)
    return `<xhtml:link rel="alternate" hreflang="${language}" href="${new URL(target, site).href}"/>`
  })
  return `<url><loc>${new URL(pathname, site).href}</loc>${links.join('')}</url>`
}

const index_pages = {
  name: 'portfolio_index',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const paths = new Set(pages.map(({ pathname }) => pathname.replace(/^\//, '')))
      const xml = [...paths].map((path) => sitemap_entry(path, paths)).join('\n')
      await writeFile(
        new URL('sitemap.xml', dir),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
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
  // Inline the small shared stylesheet, keep larger bundles cacheable.
  vite: { build: { assetsInlineLimit: 8192 } },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'none'",
        "object-src 'none'",
        "form-action 'self' mailto:",
        "img-src 'self' data:",
        "connect-src 'self' https://api.github.com https://github-contributions-api.jogruber.de",
      ],
      scriptDirective: { strictDynamic: true },
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  integrations: [react(), index_pages],
  i18n: {
    defaultLocale: default_locale,
    locales: languages,
    routing: { prefixDefaultLocale: false },
  },
})
