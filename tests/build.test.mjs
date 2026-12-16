import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'

test('home ships useful HTML before hydration', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert.match(html, /<title>[^<]+<\/title>/)
  assert.match(html, /href="mailto:[^"]+@[^"]+"/)
  assert.match(html, /<astro-island\b/)
  assert.match(html, /<button\b[^>]*aria-label="Copy email address"/)
})

for (const [locale, file, copy, title] of [
  ['en', 'index.html', 'Copy email address', 'Full-stack'],
  ['es', 'es/index.html', 'Copiar correo electrónico', 'Desarrollador'],
]) {
  test(`radial navigation omits About and the current page in ${locale}`, () => {
    const home = locale === 'es' ? '/es/' : '/'
    const destinations = ['', 'work/', 'stack/', '#github', 'contact/']
    for (const page of ['', 'work/', 'stack/', 'contact/', 'about/']) {
      const html = readFileSync(`dist${home}${page}index.html`, 'utf8')
      const radial = html.match(/<nav[^>]*data-radial[^>]*>[\s\S]*?<\/nav>/)?.[0]
      assert.ok(radial)
      assert.match(radial, /aria-controls="radial_links" aria-expanded="false"/)
      assert.match(radial, /<ul id="radial_links" hidden inert/)
      const links = [...radial.matchAll(/<a href="([^"]+)"/g)].map((match) => match[1])
      assert.deepEqual(
        links,
        destinations.filter((path) => path !== page).map((path) => home + path),
      )
    }
  })

  test(`localized markup and preferences in ${locale}`, () => {
    const html = readFileSync('dist/' + file, 'utf8')
    assert.ok(html.includes(`<html lang="${locale}">`))
    assert.ok(html.includes(`<title>Kike García — ${title}`))
    assert.ok(html.includes(`aria-label="${copy}"`))
    assert.match(html, /hreflang="es" href="\/es\/"/)
    assert.match(html, /hreflang="en" href="\/"/)
    for (const id of ['system', 'light', 'dark', 'forest']) {
      assert.ok(html.includes(`<option value="${id}"`))
    }
    for (const path of ['/brand/logo_light.svg', '/brand/logo_dark.svg', '/favicon.svg']) {
      assert.ok(html.includes(path))
      assert.match(readFileSync('dist' + path, 'utf8'), /<svg\b/)
    }
  })
}

test('theme selection survives reload and falls back safely', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1])
  const init = scripts.find(
    (script) => script.includes('portfolio_theme') && script.includes('getItem'),
  )
  const select = scripts.find((script) => script.includes('#theme_picker'))
  assert.ok(init && select)
  let saved = 'removed_theme'
  function load(blocked = false) {
    const dataset = {}
    const picker = new EventTarget()
    const document = {
      documentElement: { dataset },
      querySelector: (id) => (id === '#theme_picker' ? picker : { removeAttribute() {} }),
    }
    const localStorage = {
      getItem() {
        if (blocked) throw Error()
        return saved
      },
      setItem(key, value) {
        if (blocked) throw Error()
        assert.equal(key, 'portfolio_theme')
        saved = value
      },
    }
    runInNewContext(init, { document, localStorage })
    runInNewContext(select, { document, localStorage })
    return {
      dataset,
      picker,
      change(value) {
        picker.value = value
        picker.dispatchEvent(new Event('change'))
      },
    }
  }
  const first = load()
  assert.equal(first.picker.value, 'system')
  first.change('forest')
  assert.equal(first.dataset.theme, 'forest')
  const next = load()
  assert.equal(next.picker.value, 'forest')
  const restricted = load(true)
  assert.equal(restricted.picker.value, 'system')
  restricted.change('dark')
  assert.equal(restricted.dataset.theme, 'dark')
  next.change('system')
  assert.equal(load().dataset.theme, undefined)
})

for (const [file, story, action] of [
  ['index.html', 'I started as a graphic designer.', 'Let’s talk'],
  ['es/index.html', 'Empecé como diseñador gráfico.', 'Hablemos'],
]) {
  test(`portfolio navigation, projects and footer in ${file}`, () => {
    const html = readFileSync('dist/' + file, 'utf8')
    for (const id of ['work', 'about', 'stack', 'contact', 'top', 'main']) {
      const prefix = file.startsWith('es/') ? '/es/' : '/'
      const href = ['main', 'top', 'work'].includes(id) ? '#' + id : prefix + id + '/'
      assert.ok(html.includes(`href="${href}"`), href)
      assert.equal(html.split(` id="${id}"`).length, 2, id)
    }
    const navigation = file === 'index.html' ? 'Main navigation' : 'Navegación principal'
    assert.ok(html.includes('aria-label="' + navigation + '"'))
    for (const id of ['main', 'top']) {
      assert.match(html, new RegExp('<[^>]+id="' + id + '"[^>]+tabindex="-1"'))
    }
    assert.match(
      html,
      /<img[^>]+src="\/images\/kike_illustration_640.webp"[^>]+alt="[^"]*Kike García[^"]*AirPods"/,
    )
    assert.ok(readFileSync('dist/images/kike.png').length > 0)
    assert.match(html, /<details\b[^>]*\bopen\b[^>]*id="ridenow"/)
    const work = html.match(/<section id="work".*?<\/section>/s)?.[0]
    assert.ok(work)
    const summaries = [...work.matchAll(/<summary\b[^>]*>(.*?)<\/summary>/gs)]
    assert.equal(summaries.length, 3)
    for (const name of ['RideNow', 'PM Arquitectural', 'QuikFixs']) {
      assert.ok(summaries.some(([, summary]) => summary.includes(name)))
    }
    assert.ok(html.includes(story))
    for (const technology of ['TypeScript', 'React Native', 'Cloud Functions']) {
      assert.ok(html.includes(technology))
    }
    const footer = html.match(/<footer\b.*?<\/footer>/s)?.[0]
    assert.ok(footer?.includes(action))
    assert.ok(footer.includes('mailto:'))
    assert.ok(footer.includes('href="#top"'))
  })
}

for (const prefix of ['/', '/es/']) {
  const sections = ['work', 'about', 'stack', 'contact']
  const projects = ['ridenow', 'pm', 'quikfixs']
  for (const path of ['', ...sections, ...projects.map((id) => 'work/' + id)]) {
    const suffix = path ? path + '/' : ''
    test('navigation and localized content for ' + prefix + suffix, () => {
      const html = readFileSync('dist' + prefix + suffix + 'index.html', 'utf8')
      assert.equal(html.match(/<h1\b/g)?.length, 1)
      assert.equal(html.match(/<title>/g)?.length, 1)
      assert.ok(html.includes('<html lang="' + (prefix === '/' ? 'en' : 'es') + '">'))
      for (const route of sections) assert.ok(html.includes('href="' + prefix + route + '/"'))
      for (const base of ['/', '/es/']) {
        const target = 'href="' + base + suffix + '"'
        assert.ok(
          html
            .match(/<link [^>]*rel="alternate"[^>]*>/g)
            ?.some((link) =>
              link.includes('href="https://www.imjustkike.com' + base + suffix + '"'),
            ),
        )
        assert.ok(
          html.match(/<a [^>]+hreflang="[^"]+"[^>]*>/g)?.some((link) => link.includes(target)),
        )
      }
      const site = 'https://www.imjustkike.com'
      for (const [link, href] of html.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*>/g)) {
        const url = new URL(href, site)
        if (['http:', 'https:'].includes(url.protocol) && url.origin !== site) {
          assert.match(link, /\starget="_blank"/)
          assert.match(link, /\srel="noopener noreferrer"/)
        } else {
          assert.doesNotMatch(link, /\starget=/)
        }
      }
      for (const [, target, anchor] of html.matchAll(/href="(\/[^"]*\/|\/)"|href="(#[^"]+)"/g)) {
        if (anchor) assert.ok(html.includes(' id="' + anchor.slice(1) + '"'))
        if (target)
          assert.ok(readFileSync('dist' + target + 'index.html', 'utf8').includes('<main'))
      }
      if (!path || path === 'work') {
        for (const id of projects) assert.ok(html.includes('href="' + prefix + 'work/' + id + '/"'))
        assert.equal(html.match(/<details\b[^>]*\bopen\b/g)?.length, path ? 3 : 1)
      }
      if (path.startsWith('work/')) {
        const id = path.split('/')[1]
        assert.ok(html.includes(prefix === '/' ? 'The challenge' : 'El reto'))
        assert.ok(html.includes(prefix === '/' ? 'How I tackled it' : 'Cómo lo abordé'))
        assert.ok(!html.includes('<h2>' + (prefix === '/' ? 'Results' : 'Resultados') + '</h2>'))
        if (id === 'quikfixs') {
          assert.ok(html.includes('href="https://www.quikfixs.com/"'))
          assert.ok(
            html.includes(
              'href="https://apps.apple.com/es/app/quikfixs-on-demand-help/id6746816542"',
            ),
          )
          assert.ok(html.includes(prefix === '/' ? 'Service offline' : 'Servicio inactivo'))
          assert.ok(html.includes(prefix === '/' ? 'first to accept' : 'primero en aceptar'))
          assert.ok(html.includes('Android'))
          assert.doesNotMatch(html, /play\.google\.com/)
        }
        if (id === 'pm') {
          assert.ok(html.includes('href="https://www.pmarquitecturalglassmirror.com/"'))
          assert.ok(html.includes(prefix === '/' ? 'Internal use only' : 'Uso interno'))
          assert.doesNotMatch(html, /apps\.apple\.com|play\.google\.com/)
        }
        if (id === 'ridenow') {
          for (const name of ['Cloud Functions', 'RideNow App', 'RideNow Website', 'RideNow CRM']) {
            assert.ok(html.includes('>' + name + '</h3>'))
          }
          assert.ok(
            html.includes(
              prefix === '/' ? 'Sharing offers with drivers' : 'Distribuir las ofertas',
            ),
          )
          for (const url of [
            'https://www.ridenowtaxis.com/',
            'https://apps.apple.com/ve/app/ridenow-viaja-y-conduce/id6742415073',
            'https://play.google.com/store/apps/details?id=com.ridenow.taxi',
          ])
            assert.ok(html.includes('href="' + url + '"'))
        }
        const asset = '/images/work/' + id + '_1440.webp'
        assert.ok(html.includes('property="og:image" content="' + site + asset + '"'))
        assert.equal(readFileSync('dist' + asset).toString('ascii', 8, 12), 'WEBP')
      }
      if (!path || path === 'work' || path.startsWith('work/')) {
        const ids = path.startsWith('work/') ? [path.split('/')[1]] : projects
        const covers = html.match(/<div data-project-cover="[^"]+"[^>]*>.*?<\/div>/gs) ?? []
        assert.equal(covers.length, ids.length)
        for (const id of ids) {
          const cover = covers.find((item) => item.includes('data-project-cover="' + id + '"'))
          assert.ok(cover?.includes('src="/brand/' + id + '.svg"'))
          const pattern = '/brand/' + id + '_pattern.svg'
          assert.ok(cover.includes('src="' + pattern + '"'))
          assert.match(readFileSync('dist' + pattern, 'utf8'), /<pattern /)
          assert.ok(cover.includes('dev by'))
          const background = { ridenow: '#ffcf25', pm: '#14213d', quikfixs: '#ffd02a' }
          assert.ok(cover.includes(background[id]))
          const variant = id === 'pm' ? 'light' : 'dark'
          assert.ok(cover.includes('src="/brand/logo_' + variant + '.svg"'))
          assert.match(readFileSync('dist/brand/' + id + '.svg', 'utf8'), /<svg [^>]*viewBox=/)
        }
      }
    })
  }
}

test('search metadata and sitemap reference the same localized pages', () => {
  const site = 'https://www.imjustkike.com'
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  assert.equal(new Set(urls).size, 16)
  assert.ok(readFileSync('dist/robots.txt', 'utf8').includes('Sitemap: ' + site + '/sitemap.xml'))
  const titles = new Set()
  const descriptions = new Set()
  assert.equal(urls.length, 16)
  assert.ok(sitemap.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'))
  for (const url of urls) {
    assert.equal(new URL(url).origin, site)
    const html = readFileSync('dist' + new URL(url).pathname + 'index.html', 'utf8')
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    assert.ok(html.includes('property="og:url" content="' + url + '"'))
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1],
    )
    const route = new URL(url).pathname.replace(/^\/es\//, '/')
    const entry = sitemap.split('<url>').find((item) => item.startsWith('<loc>' + url + '</loc>'))
    for (const language of ['en', 'es', 'x-default']) {
      const target = site + (language === 'es' ? '/es' : '') + route
      const alternate = 'rel="alternate" hreflang="' + language + '" href="' + target + '"'
      assert.ok(entry?.includes(alternate) && html.includes(alternate))
    }
    assert.ok(html.includes('name="robots" content="index,follow,max-image-preview:large"'))
    assert.ok(!html.includes('https://imjustkike.com/'))
    assert.equal(schema.isPartOf.url, site + '/')
    assert.equal(schema.isPartOf['@type'], 'WebSite')
    assert.equal(schema.inLanguage, url.startsWith(site + '/es/') ? 'es' : 'en')
    assert.ok(html.includes('<title>' + schema.name + '</title>'))
    assert.equal(html.match(/<meta name="description"/g)?.length, 1)
    titles.add(schema.name)
    descriptions.add(schema.description)
    if (route !== '/') {
      assert.equal(schema.breadcrumb['@type'], 'BreadcrumbList')
      const trail = schema.breadcrumb.itemListElement
      assert.equal(trail.at(-1).item, url)
      assert.equal(trail.length, route.startsWith('/work/') && route !== '/work/' ? 3 : 2)
      for (const [i, step] of trail.entries()) {
        assert.equal(step.position, i + 1)
        assert.ok(urls.includes(step.item))
      }
    }
    if (route === '/work/') {
      assert.equal(schema.mainEntity['@type'], 'ItemList')
      assert.equal(schema.mainEntity.itemListElement.length, 3)
      for (const entry of schema.mainEntity.itemListElement) assert.ok(urls.includes(entry.url))
    }
    assert.equal(schema.url, url)
    assert.ok(schema.description)
    assert.ok(readFileSync('dist' + new URL(schema.image).pathname).length)
    assert.ok(html.includes('aria-controls="primary_links"'))
    if (['/', '/es/'].includes(new URL(url).pathname)) {
      assert.equal(schema.mainEntity.name, 'Kike García')
      for (const id of ['github', 'expertise', 'questions'])
        assert.ok(html.includes('id="' + id + '"'))
      assert.ok(html.includes('href="https://github.com/imjustkike"'))
    }
  }
  assert.equal(titles.size, urls.length)
  assert.equal(descriptions.size, urls.length)
})

test('only the GitHub section hydrates, and portrait pages prioritize a compact WebP', () => {
  const portrait = readFileSync('dist/images/kike.webp')
  assert.equal(portrait.toString('ascii', 8, 12), 'WEBP')
  assert.ok(portrait.length < readFileSync('dist/images/kike.png').length / 2)
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname
    const route = path.replace(/^\/es\//, '/')
    const html = readFileSync('dist' + path + 'index.html', 'utf8')
    const islands = html.match(/<astro-island\b[^>]+>/g) ?? []
    assert.equal(islands.length, route === '/' ? 1 : 0)
    if (route === '/') {
      assert.ok(islands[0].includes('component-export="GithubInsights"'))
      assert.ok(islands[0].includes('client="visible"'))
    }
    const has_portrait = route === '/' || route === '/about/'
    assert.equal(html.includes('rel="preload" as="image"'), has_portrait)
    if (route === '/') {
      assert.match(
        html,
        /<img[^>]*src="\/images\/kike_illustration_640.webp"[^>]*fetchpriority="high"/,
      )
      assert.ok(!html.includes('href="/images/kike.webp"'))
    } else if (has_portrait)
      assert.match(html, /<img[^>]*src="\/images\/kike.webp"[^>]*fetchpriority="high"/)
    if (route !== '/contact/') assert.ok(html.includes('data-copy-email='))
  }
})

test('both homepages and biographies reflect graphic design work', () => {
  for (const [base, header, experience] of [
    [
      '/',
      'I started as a graphic designer.',
      'social media graphics, brand identities and packaging',
    ],
    [
      '/es/',
      'Empecé como diseñador gráfico.',
      'redes sociales, identidades corporativas y packaging',
    ],
  ]) {
    for (const path of ['', 'about/']) {
      const html = readFileSync('dist' + base + path + 'index.html', 'utf8')
      assert.ok(html.includes(header) && html.includes(experience))
      if (!path) assert.ok(html.includes('id="calendar_title"'))
    }
  }
})

test('contact offers direct email, a localized draft editor and a Madrid postcard', () => {
  for (const [prefix, open, copy, replay] of [
    ['/', 'Send message', 'Copy message', 'Replay'],
    ['/es/', 'Enviar mensaje', 'Copiar mensaje', 'Repetir'],
  ]) {
    const html = readFileSync('dist' + prefix + 'contact/index.html', 'utf8')
    const home = readFileSync('dist' + prefix + 'index.html', 'utf8')
    assert.ok(home.match(/<footer.*?<\/footer>/s)?.[0].includes('href="' + prefix + 'contact/"'))
    assert.match(html, /href="mailto:imjustkike@gmail.com"/)
    const form = html.match(/<form [^>]*id="message_editor".*?<\/form>/s)?.[0]
    assert.ok(form && form.includes(open) && form.includes(copy))
    assert.equal(form.match(/type="radio"/g)?.length, 4)
    assert.match(form, /<textarea [^>]*required[^>]*maxlength="600"/)
    assert.doesNotMatch(form, /action="https?:/)
    assert.match(form, /action="\/api\/contact"/)
    assert.match(form, /<input [^>]*type="email"[^>]*required/)
    assert.match(form, /class="trap[^"]*"[^>]*aria-hidden="true"/)
    assert.deepEqual(
      [...form.matchAll(/name="topic" value="([a-z]+)"/g)].map((match) => match[1]),
      ['project', 'app', 'job', 'other'],
    )
    assert.ok(html.includes('data-plane') && html.includes('data-madrid') && html.includes(replay))
  }
})

test('the stack uses distinct transparent SVG marks and localized notes for all four groups', () => {
  for (const prefix of ['/', '/es/']) {
    const home = readFileSync('dist' + prefix + 'index.html', 'utf8')
    const html = readFileSync('dist' + prefix + 'stack/index.html', 'utf8')
    const groups = ['languages', 'interfaces', 'services', 'ai']
    for (const id of groups) {
      assert.ok(html.includes('href="#' + id + '"'))
      assert.ok(html.includes('id="' + id + '_title"'))
    }
    const cards = html.match(/<details[^>]*>.*?<\/details>/gs) ?? []
    assert.equal(cards.length, 15)
    const drawings = new Set()
    const marks = new Set()
    for (const card of cards) {
      const svg = card.match(/<svg [^>]*data-mark="([^"]+)"[^>]*>.*?<\/svg>/s)
      assert.ok(svg)
      assert.ok(home.includes('data-mark="' + svg[1] + '"'))
      assert.match(svg[0], /aria-hidden="true"/)
      assert.match(svg[0], /fill="none" stroke="currentColor"/)
      assert.match(svg[0], /var\(--mark_detail/)
      assert.doesNotMatch(svg[0], /<image|<rect|<script|<foreignObject/)
      assert.doesNotMatch(card, /<img\b/)
      marks.add(svg[1])
      drawings.add([...svg[0].matchAll(/<path d="([^"]+)"/g)].map(([, path]) => path).join(' '))
      assert.match(card, /<p[^>]*>[^<]+<\/p>/)
    }
    assert.equal(marks.size, 15)
    assert.equal(drawings.size, 15)
    assert.doesNotMatch(home, /<img[^>]*src="\/stack\//)
    const ai = html.match(/<section id="ai".*?<\/section>/s)?.[0]
    assert.ok(ai?.includes(prefix === '/' ? 'AI-assisted development' : 'Desarrollo con IA'))
    for (const name of ['Antigravity', 'Codex', 'Claude Code', 'Gentle Shell']) {
      assert.ok(home.includes(name) && ai.includes(name))
    }
  }
})

test('career milestones and project links follow the selected language', () => {
  for (const prefix of ['/', '/es/']) {
    const html = readFileSync('dist' + prefix + 'about/index.html', 'utf8')
    const timeline = html.match(/<section [^>]*id="career".*?<\/section>/s)?.[0]
    assert.ok(timeline)
    const stages = ['design', 'web', 'training', 'projects', 'rides']
    assert.deepEqual(
      [...timeline.matchAll(/<li id="stage_(\w+)"/g)].map((match) => match[1]),
      stages,
    )
    for (const id of stages) assert.ok(timeline.includes('href="#stage_' + id + '"'))
    for (const id of ['ridenow', 'pm', 'quikfixs'])
      assert.ok(timeline.includes('href="' + prefix + 'work/' + id + '/"'))
    const current = timeline.slice(timeline.indexOf('id="stage_rides"'))
    assert.ok(
      current.includes(prefix === '/' ? '2023–present · RideNow' : '2023–actualidad · RideNow'),
    )
    assert.ok(current.includes(prefix === '/' ? 'I maintain it' : 'me encargo de su mantenimiento'))
    assert.ok(current.includes('href="' + prefix + 'work/ridenow/"'))
    assert.ok(timeline.includes(prefix === '/' ? 'Full-stack developer' : 'Programador full stack'))
  }
})

test('only landing pages opt into lazy motion and expose a localized replay control', () => {
  for (const [base, label] of [
    ['/', 'Replay portrait animation'],
    ['/es/', 'Repetir animación del retrato'],
  ]) {
    const html = readFileSync('dist' + base + 'index.html', 'utf8')
    const script = html.match(/<script[^>]+src="([^"]*landing_motion[^"]+\.js)"/)?.[1]
    assert.ok(script)
    const loader = readFileSync('dist' + script, 'utf8')
    assert.match(loader, /prefers-reduced-motion:\s*no-preference/)
    assert.match(loader, /import\(/)
    assert.ok(html.includes('aria-label="' + label + '"'))
    assert.match(
      html,
      /<button[^>]*hidden[^>]*aria-label="(?:Replay portrait animation|Repetir animación del retrato)"/,
    )
    assert.match(html, /<div class="halo" aria-hidden="true"/)
    assert.match(html, /<div class="reflection" aria-hidden="true"/)
    assert.match(html, /<a class="ticket"[^>]*href="#work"/)
    assert.match(html, /<div class="etching"[^>]*>\s*<svg/)
    assert.match(
      html,
      /<p class="bio"[^>]*>[^<]+ <em[^>]*>(?:apps web y móviles|web and mobile apps)\.<\/em> <span/,
    )
    for (const hook of ['hero', 'project', 'service', 'skills', 'signature'])
      assert.ok(html.includes('data-motion="' + hook + '"'))
    for (const path of [
      'about',
      'contact',
      'stack',
      'work',
      'work/pm',
      'work/quikfixs',
      'work/ridenow',
    ]) {
      const other = readFileSync('dist' + base + path + '/index.html', 'utf8')
      // Astro lists every chunk in the CSP integrity map. Only src/href load it.
      assert.ok(!other.includes('data-landing-motion'))
      assert.ok(!other.includes('src="' + script + '"'))
      assert.ok(!other.includes('href="' + script + '"'))
    }
  }
})

for (const [project, scenes] of [
  ['ridenow', ['ride_whatsapp', 'ride_dispatch', 'ride_payment', 'ride_trip']],
  ['quikfixs', ['fix_request', 'fix_broadcast', 'fix_acceptance']],
  ['pm', ['pm_facade', 'pm_team', 'pm_field', 'pm_collection']],
]) {
  test(project + ' scenes have localized controls, descriptions and valid SVG references', () => {
    for (const [prefix, pause, resume] of [
      ['/', 'Pause', 'Resume'],
      ['/es/', 'Pausar', 'Reanudar'],
    ]) {
      const html = readFileSync('dist' + prefix + 'work/' + project + '/index.html', 'utf8')
      const figures = [
        ...html.matchAll(/<figure data-project-scene="([^"]+)"[^>]*>(.*?)<\/figure>/gs),
      ]
      assert.deepEqual(
        figures.map(([, scene]) => scene),
        scenes,
      )
      for (const [, scene, content] of figures) {
        assert.ok(content.includes('aria-controls="' + scene + '"'))
        assert.ok(content.includes('data-pause="' + pause + '"'))
        assert.ok(content.includes('data-resume="' + resume + '"'))
        assert.match(content, /<svg [^>]+role="img"/)
        const ids = [...content.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)
        assert.equal(new Set(ids).size, ids.length)
        for (const [, id] of content.matchAll(
          /(?:aria-labelledby="|aria-describedby="|href="#|url\(#)([\w-]+)/g,
        )) {
          assert.ok(ids.includes(id), id)
        }
      }
      for (const page of ['', 'work/']) {
        assert.doesNotMatch(
          readFileSync('dist' + prefix + page + 'index.html', 'utf8'),
          /<figure data-project-scene=/,
        )
      }
    }
  })
}

test('GitHub profile serves standalone artwork in both themes from the production site', () => {
  const readme = readFileSync('README.md', 'utf8')
  assert.equal(readFileSync('dist/readme/README.md', 'utf8'), readme)
  assert.ok(readFileSync('dist/readme/preview.html', 'utf8').includes(readme))
  assert.doesNotMatch(readme, /localhost|127\.0\.0\.1/)
  const pictures = [...readme.matchAll(/<picture>(.*?)<\/picture>/gs)]
  assert.equal(pictures.length, 10)
  assert.ok(readme.includes('align="right"'))
  assert.equal(readme.split('</p>')[0].match(/<br>/g)?.length, 3)
  for (const name of ['about', 'work', 'stack', 'contact']) {
    assert.ok(readme.includes('href="https://imjustkike.com/' + name + '/"'))
    assert.ok(readme.includes('/readme/' + name + '-dark.svg'))
  }
  assert.doesNotMatch(readme, /For a <strong>RideNow/)
  for (const [, picture] of pictures) {
    assert.match(picture, /media="\(prefers-color-scheme: dark\)"/)
    assert.match(picture, /<img [^>]*width="\d+%" height="[1-9]\d*"/)
    assert.match(picture, /alt="[^"]+"/)
    const images = [
      ...picture.matchAll(
        /(?:srcset|src)="https:\/\/imjustkike\.com\/readme\/([a-z]+)-(dark|light)\.svg(?:\?v=\d+)?"/g,
      ),
    ]
    assert.deepEqual(
      images.map((image) => image[2]),
      ['dark', 'light'],
    )
    assert.equal(images[0][1], images[1][1])
    for (const [, section, theme] of images) {
      const svg = readFileSync('dist/readme/' + section + '-' + theme + '.svg', 'utf8')
      assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg"/)
      assert.match(svg, /<g class="arrival">/)
      assert.match(svg, /prefers-reduced-motion:no-preference/)
      assert.doesNotMatch(
        svg,
        /<script|<foreignObject|<image\b|(?:href|src)="https?:|undefined|NaN/i,
      )
    }
  }
  for (const [, path] of readme.matchAll(/href="https:\/\/imjustkike\.com(\/[^"#]*)/g)) {
    assert.ok(readFileSync('dist' + path + 'index.html', 'utf8').includes('<main'))
  }
})

test('portrait hero keeps its layout across browser toolbar height changes', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)]
    .map(([, file]) => readFileSync('dist' + file, 'utf8'))
    .join('\n')
  assert.match(css, /--available:\s*calc\(100svh\s*-\s*var\(--header_size\)\)/)
  // A portrait resize must never toggle the line break between first and last name.
  const source = readFileSync('src/features/profile/ui/organisms/profile_hero.astro', 'utf8')
  const rules = source
    .split('@media ')
    .slice(1)
    .filter((block) => block.includes('h1 {'))
  assert.ok(rules.length)
  for (const rule of rules) {
    const query = rule.split('{')[0]
    if (query.includes('height')) assert.match(query, /orientation:\s*landscape/)
  }
})

test('all pages reserve image space and preload the same portrait candidates they render', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const html = readFileSync('dist' + new URL(url).pathname + 'index.html', 'utf8')
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(img, / width="[1-9]\d*"/)
      assert.match(img, / height="[1-9]\d*"/)
      const candidates = img.match(/ srcset="([^"]+)"/)?.[1]
      if (img.includes('/images/kike')) {
        const is_hero = img.includes('illustration')
        assert.match(candidates, is_hero ? /360w, .*640w, .*1024w/ : /768w, .*1536w/)
        if (is_hero)
          assert.ok(readFileSync('dist/images/kike_illustration_360.webp').length < 70000)
        assert.ok(html.includes('imagesrcset="' + candidates + '"'))
        assert.ok(html.includes('imagesizes="' + img.match(/ sizes="([^"]+)"/)[1] + '"'))
      }
      if (!candidates) continue
      for (const candidate of candidates.split(', ')) {
        const [path] = candidate.split(' ')
        const file = readFileSync('dist' + path)
        assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      }
    }
  }
})

test('CSP authorizes bundled scripts and styles in every language without inline script exceptions', () => {
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const html = readFileSync('dist' + new URL(url).pathname + 'index.html', 'utf8')
    const policy = html.match(/<meta http-equiv="content-security-policy" content="([^"]+)"/)
    assert.ok(policy)
    const scripts = policy[1].match(/script-src ([^;]+)/)[1]
    assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval/)
    const body = html.slice(policy.index)
    const integrity = JSON.parse(
      body.match(/<script type="importmap">(.*?)<\/script>/s)[1],
    ).integrity
    for (const [, tag, attrs, content] of body.matchAll(
      /<(script|style)([^>]*)>([\s\S]*?)<\/\1>/g,
    )) {
      const src = attrs.match(/ src="([^"]+)"/)?.[1]
      const bytes = src ? readFileSync('dist' + src) : content
      const hash = 'sha256-' + createHash('sha256').update(bytes).digest('base64')
      if (src) assert.equal(integrity[src], hash)
      assert.ok((tag === 'script' ? scripts : policy[1]).includes(hash), url + ' ' + hash)
    }
  }
})

test('production CSS keeps reading progress tied to root scroll', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)]
    .map(([, file]) => readFileSync('dist' + file, 'utf8'))
    .join('\n')
  const bar = css.match(/body::?before\s*\{([^{}]*\bread_progress\b[^{}]*)\}/)?.[1]
  assert.ok(bar)
  assert.match(bar, /animation-timeline:\s*scroll\(root\)/)
  assert.doesNotMatch(bar, /animation:[^;]*scroll\(/)
  assert.match(bar, /scale:\s*0 1/)
})
