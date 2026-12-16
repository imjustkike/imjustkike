import assert from 'node:assert/strict'
import test from 'node:test'

import {
  compose_email,
  handle_contact,
  is_rate_limited,
  limits,
  parse_contact,
  read_limited,
} from '../api/contact.ts'

const valid = {
  topic: 'project',
  name: 'Ana',
  email: 'ana@example.com',
  message: 'Quiero una app para reservar clases.',
  website: '',
  elapsed: 8_000,
}

let ip = 0
function request(body, headers = {}) {
  return new Request('https://www.imjustkike.com/api/contact', {
    method: 'POST',
    headers: {
      origin: 'https://www.imjustkike.com',
      'content-type': 'application/json',
      'x-real-ip': '10.0.0.' + ip++,
      ...headers,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('accepts a well formed message and normalizes it', () => {
  const result = parse_contact({ ...valid, name: '  Ana \r\n Pérez ', email: 'ANA@Example.com' })
  assert.equal(result.kind, 'valid')
  assert.equal(result.value.name, 'Ana Pérez')
  assert.equal(result.value.email, 'ana@example.com')
})

test('rejects invalid fields', () => {
  for (const [patch, field] of [
    [{ topic: 'admin' }, 'topic'],
    [{ topic: '__proto__' }, 'topic'],
    [{ name: 'x'.repeat(limits.name + 1) }, 'name'],
    [{ email: 'no-at-sign' }, 'email'],
    [{ email: 'a@b.com\r\nBcc: victim@example.com' }, 'email'],
    [{ email: 'a@b' }, 'email'],
    [{ message: 'hola' }, 'message'],
    [{ message: 'x'.repeat(limits.message_max + 1) }, 'message'],
    [{ message: 42 }, 'message'],
  ]) {
    assert.deepEqual(parse_contact({ ...valid, ...patch }), { kind: 'invalid', field }, field)
  }
  assert.equal(parse_contact(null).kind, 'invalid')
  assert.equal(parse_contact([valid]).kind, 'invalid')
})

test('flags bots: honeypot, instant submits and link floods', () => {
  assert.equal(parse_contact({ ...valid, website: 'https://spam.example' }).kind, 'spam')
  assert.equal(parse_contact({ ...valid, elapsed: 200 }).kind, 'spam')
  assert.equal(parse_contact({ ...valid, elapsed: '9000' }).kind, 'spam')
  const links = 'see https://a.io https://b.io https://c.io www.d.io now'
  assert.equal(parse_contact({ ...valid, message: links }).kind, 'spam')
})

test('emails are plain text with control characters removed', () => {
  const result = parse_contact({ ...valid, message: 'Hola\u0000 <b>mundo</b>‮ al revés' })
  assert.equal(result.kind, 'valid')
  const { subject, text } = compose_email(result.value)
  assert.equal(subject, '[Portfolio] New project · Ana')
  assert.ok(text.includes('Hola <b>mundo</b> al revés'))
  assert.ok(!/[\u0000‮]/.test(text))
})

test('the handler guards method, origin, type, size and rate', async () => {
  const sent = []
  const send = async (message) => (sent.push(message), true)
  const get = new Request('https://www.imjustkike.com/api/contact')
  assert.equal((await handle_contact(get, send)).status, 405)
  assert.equal(
    (await handle_contact(request(valid, { origin: 'https://evil.example' }), send)).status,
    403,
  )
  assert.equal((await handle_contact(request(valid, { origin: '' }), send)).status, 403)
  assert.equal(
    (await handle_contact(request(valid, { 'content-type': 'text/plain' }), send)).status,
    415,
  )
  const big = { ...valid, message: 'x'.repeat(limits.body_bytes) }
  assert.equal((await handle_contact(request(big), send)).status, 413)
  assert.equal((await handle_contact(request('{oops'), send)).status, 400)
  assert.equal((await handle_contact(request({ ...valid, email: 'x' }), send)).status, 422)
  assert.equal(sent.length, 0)

  const spam = await handle_contact(request({ ...valid, website: 'bot' }), send)
  assert.equal(spam.status, 200)
  assert.equal(sent.length, 0)

  const ok = await handle_contact(request(valid), send)
  assert.equal(ok.status, 200)
  assert.deepEqual(await ok.json(), { ok: true, code: 'sent' })
  assert.equal(sent.length, 1)

  const failing = await handle_contact(request(valid), async () => false)
  assert.equal(failing.status, 502)

  const flood = { 'x-real-ip': '192.0.2.1' }
  const statuses = []
  for (let i = 0; i <= limits.per_window; i++) {
    statuses.push((await handle_contact(request(valid, flood), send)).status)
  }
  assert.equal(statuses.at(-1), 429)
})

test('the rate limit window expires', () => {
  const start = 1_000_000
  for (let i = 0; i < limits.per_window; i++) assert.equal(is_rate_limited('k', start), false)
  assert.equal(is_rate_limited('k', start), true)
  assert.equal(is_rate_limited('k', start + limits.window_ms + 1), false)
})

test('content type must be exactly JSON', async () => {
  const send = async () => true
  for (const type of ['application/jsonp', 'application/json-patch+json', 'text/plain']) {
    assert.equal((await handle_contact(request(valid, { 'content-type': type }), send)).status, 415)
  }
  const ok = await handle_contact(
    request(valid, { 'content-type': 'application/json; charset=utf-8' }),
    send,
  )
  assert.equal(ok.status, 200)
})

test('streamed bodies without Content-Length stop at the limit', async () => {
  const chunk = new TextEncoder().encode('x'.repeat(1024))
  let pulled = 0
  const body = new ReadableStream({
    pull(controller) {
      pulled++
      controller.enqueue(chunk)
    },
  })
  const streamed = new Request('https://www.imjustkike.com/api/contact', {
    method: 'POST',
    body,
    duplex: 'half',
  })
  assert.equal(await read_limited(streamed, limits.body_bytes), undefined)
  assert.ok(pulled < 20)
  const small = new Request('https://x.test', { method: 'POST', body: '{"a":"ñ"}' })
  assert.equal(await read_limited(small, limits.body_bytes), '{"a":"ñ"}')
})
