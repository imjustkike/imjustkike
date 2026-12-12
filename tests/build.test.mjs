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
