import react from '@astrojs/react'
import { defineConfig } from 'astro/config'

import locales from './src/shared/i18n/locales.json' with { type: 'json' }

export default defineConfig({
  output: 'static',
  integrations: [react()],
  i18n: {
    defaultLocale: 'en',
    locales: Object.keys(locales),
    routing: { prefixDefaultLocale: false },
  },
})
