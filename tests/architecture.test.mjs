import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import test from 'node:test'

const root = resolve('src')
const files = readdirSync(root, { recursive: true, withFileTypes: true })
const layers = ['atoms', 'molecules', 'organisms', 'templates']

test('source paths use snake_case', () => {
  for (const file of files) {
    const path = relative(root, join(file.parentPath, file.name))
    if (
      path.startsWith('pages' + sep) &&
      /^\[(\.\.\.)?[a-z][a-z0-9_]*\]\.(?:astro|ts)$/.test(file.name)
    )
      continue
    assert.match(file.name, /^[a-z0-9]+(?:_[a-z0-9]+)*(?:\.[a-z0-9]+)*$/, path)
  }
})

test('static imports respect feature and UI boundaries', () => {
  for (const file of files) {
    if (!file.isFile() || !/\.(astro|tsx?|jsx?|css)$/.test(file.name)) continue
    const path = join(file.parentPath, file.name)
    const source = relative(root, path).split(sep)
    const code = readFileSync(path, 'utf8')
    const imports = /(?:\bfrom\s*|\bimport\s*\(?\s*)['"]([^'"]+)['"]/g
    for (const [, specifier] of code.matchAll(imports)) {
      if (!/^(?:\.|@(?:layouts|features|shared)\/)/.test(specifier)) continue
      const target = specifier.startsWith('@')
        ? resolve(root, specifier.slice(1))
        : resolve(dirname(path), specifier)
      const dest = relative(root, target).split(sep)
      const hint = source.join('/') + ' → ' + specifier
      assert.notEqual(dest[0], '..', hint)
      if (source[0] === 'shared') assert.equal(dest[0], 'shared', hint)
      if (source[0] === 'layouts') assert.ok(['shared', 'layouts'].includes(dest[0]), hint)
      if (source[0] === 'features' && dest[0] !== 'shared') {
        assert.deepEqual(dest.slice(0, 2), source.slice(0, 2), hint)
        assert.ok(specifier.startsWith('.'), hint)
      }
      if (dest[0] === 'features' && source[0] !== 'features') {
        assert.equal(specifier, '@features/' + dest[1], hint)
      }
      const from_layer = layers.indexOf(source[source.indexOf('ui') + 1])
      const to_layer = layers.indexOf(dest[dest.indexOf('ui') + 1])
      if (from_layer >= 0 && to_layer >= 0 && !specifier.endsWith('.css')) {
        assert.ok(to_layer < from_layer, hint)
      }
    }
  }
})
