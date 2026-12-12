import type { APIRoute, GetStaticPaths } from 'astro'

import { fetch_calendar, username } from '@features/github'
import { modes, render_artwork, sections } from '@features/readme'

import source from '/README.md?raw'

export const getStaticPaths = (async () => {
  const calendar = await fetch_calendar(username, AbortSignal.timeout(4500)).catch(() => null)
  return [
    ...sections.flatMap((section) =>
      modes.map((mode) => ({
        params: { asset: section + '-' + mode + '.svg' },
        props: { section, mode, calendar: section === 'activity' ? calendar : null },
      })),
    ),
    { params: { asset: 'preview.html' } },
    { params: { asset: 'README.md' } },
    ...(import.meta.env.DEV
      ? modes.map((theme) => ({
          params: { asset: 'preview-' + theme + '.html' },
          props: { theme },
        }))
      : []),
  ]
}) satisfies GetStaticPaths

type Props = {
  section?: (typeof sections)[number]
  mode?: (typeof modes)[number]
  calendar?: Awaited<ReturnType<typeof fetch_calendar>> | null
  theme?: (typeof modes)[number]
}

export const GET: APIRoute<Props> = ({ props, params, url, site }) => {
  const { section, mode, calendar = null, theme } = props
  if (section && mode) {
    return new Response(render_artwork(section, mode, calendar), {
      headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
    })
  }
  // GitHub reads the committed file directly. Only the local preview rewrites its origin.
  const content =
    import.meta.env.DEV && site
      ? source
          .replaceAll(site.origin, url.origin)
          .replaceAll(site.origin.replace('://www.', '://'), url.origin)
      : source
  if (params.asset === 'README.md')
    return new Response(content, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
  const preview = theme
    ? content.replaceAll('(prefers-color-scheme: dark)', theme === 'dark' ? 'all' : 'not all')
    : content
  return new Response(
    `<!doctype html>
    <html lang="en" class="${theme ?? ''}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex"><title>Kike García · GitHub README</title>
    <style>
      html{color-scheme:light dark;background:#fff;color:#1f2328}
      body{margin:24px auto;max-width:831px;padding:0 20px;font:16px/1.5 system-ui,sans-serif}
      p{margin:0 0 16px}img{max-width:100%}img[align="right"]{float:right}p{display:flow-root}a{color:#0969da;text-decoration:none}a:hover{text-decoration:underline}
      @media(prefers-color-scheme:dark){html{background:#0d1117;color:#f0f6fc}a{color:#58a6ff}}
      html.light{background:#fff;color:#1f2328}html.light a{color:#0969da}
      html.dark{background:#0d1117;color:#f0f6fc}html.dark a{color:#58a6ff}
      nav{display:flex;justify-content:center;gap:20px;margin-bottom:24px;font-size:14px}
    </style></head><body>${import.meta.env.DEV ? '<nav><a href="preview.html">Auto</a><a href="preview-light.html">Light</a><a href="preview-dark.html">Dark</a><a href="README.md">README.md</a></nav>' : ''}${preview}</body></html>`,
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } },
  )
}
