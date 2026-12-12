import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('home ships useful HTML before hydration', () => {
  const html = readFileSync('dist/index.html', 'utf8')
  assert.equal(html.match(/<h1\b/g)?.length, 1)
  assert.match(html, /<title>[^<]+<\/title>/)
  assert.match(html, /href="mailto:[^"]+@[^"]+"/)
  assert.match(html, /<astro-island\b/)
  assert.match(html, /<button\b[^>]*aria-label="Copy email address"/)
})
