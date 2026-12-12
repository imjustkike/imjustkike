import assert from 'node:assert/strict'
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
    assert.match(html, /<img[^>]+src="\/images\/kike.png"[^>]+alt="Kike García"/)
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
            ?.some((link) => link.includes('href="https://imjustkike.com' + base + suffix + '"')),
        )
        assert.ok(
          html.match(/<a [^>]+hreflang="[^"]+"[^>]*>/g)?.some((link) => link.includes(target)),
        )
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
        for (const size of [640, 1440]) {
          const asset = '/images/work/' + id + '_' + size + '.webp'
          assert.ok(html.includes(asset))
          assert.equal(readFileSync('dist' + asset).toString('ascii', 8, 12), 'WEBP')
        }
      }
    })
  }
}

test('search metadata and sitemap reference the same localized pages', () => {
  const site = 'https://imjustkike.com'
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  assert.equal(new Set(urls).size, 16)
  assert.ok(readFileSync('dist/robots.txt', 'utf8').includes('Sitemap: ' + site + '/sitemap.xml'))
  for (const url of urls) {
    assert.equal(new URL(url).origin, site)
    const html = readFileSync('dist' + new URL(url).pathname + 'index.html', 'utf8')
    assert.ok(html.includes('rel="canonical" href="' + url + '"'))
    assert.ok(html.includes('property="og:url" content="' + url + '"'))
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)[1],
    )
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
      assert.ok(!other.includes('data-landing-motion') && !other.includes(script))
    }
  }
})
