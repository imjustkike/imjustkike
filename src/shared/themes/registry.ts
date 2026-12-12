type Palette = {
  scheme: 'light' | 'dark'
  paper: string
  ink: string
  muted: string
  line: string
  accent: string
  mint: string
  on_mint: string
}

export const themes = {
  light: {
    scheme: 'light',
    paper: '#f8faf6',
    ink: '#112019',
    muted: '#43564a',
    line: '#c4d2c8',
    accent: '#206337',
    mint: '#a6f78b',
    on_mint: '#102d1b',
  },
  dark: {
    scheme: 'dark',
    paper: '#101713',
    ink: '#f3f9f4',
    muted: '#bacbbe',
    line: '#37493d',
    accent: '#a6f78b',
    mint: '#a6f78b',
    on_mint: '#102d1b',
  },
  forest: {
    scheme: 'dark',
    paper: '#07332c',
    ink: '#f1fff5',
    muted: '#c0dfd4',
    line: '#417269',
    accent: '#ceff8a',
    mint: '#ceff8a',
    on_mint: '#143824',
  },
} as const satisfies Record<string, Palette>

export type Theme = keyof typeof themes | 'system'

function theme_css({ scheme, ...colors }: Palette) {
  const tokens = Object.entries(colors)
    .map(([key, value]) => `--${key}:${value};`)
    .join('')
  return `color-scheme:${scheme};--logo:url('/brand/logo_${scheme === 'dark' ? 'light' : 'dark'}.svg');${tokens}`
}

export const theme_styles = [
  `:root{${theme_css(themes.light)}}`,
  `@media(prefers-color-scheme:dark){:root:not([data-theme]){${theme_css(themes.dark)}}}`,
  ...Object.entries(themes).map(
    ([id, palette]) => `:root[data-theme="${id}"]{${theme_css(palette)}}`,
  ),
].join('')
