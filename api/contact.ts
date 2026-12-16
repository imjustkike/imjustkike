// Vercel function: receives the contact form and forwards it by email through Resend.
// Every value from the browser is untrusted. It is validated here, never in the client only.

declare const process: { env: Record<string, string | undefined> }

export const topics = {
  project: 'New project',
  app: 'Existing app',
  job: 'Job opportunity',
  other: 'Other',
} as const

export type TopicId = keyof typeof topics

export type ContactMessage = Readonly<{
  topic: TopicId
  name: string
  email: string
  message: string
}>

export type ContactResult =
  | Readonly<{ kind: 'valid'; value: ContactMessage }>
  | Readonly<{ kind: 'spam' }>
  | Readonly<{ kind: 'invalid'; field: string }>

export const limits = {
  body_bytes: 8_000,
  name: 70,
  email: 254,
  message_min: 10,
  message_max: 600,
  links: 3,
  min_fill_ms: 3_000,
  max_fill_ms: 24 * 60 * 60 * 1000,
  per_window: 5,
  window_ms: 60 * 60 * 1000,
} as const

const email_pattern =
  /^[^\s@<>()[\]\\,;:"]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i
// Control characters except tab and line feed, plus bidi overrides used to disguise text.
const unsafe_characters = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F‪-‮⁦-⁩]/g

function is_record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function clean(value: unknown, multiline: boolean) {
  if (typeof value !== 'string') return undefined
  const text = value.normalize('NFC').replace(/\r\n?/g, '\n').replace(unsafe_characters, '')
  return multiline ? text.replace(/\n{3,}/g, '\n\n').trim() : text.replace(/\s+/g, ' ').trim()
}

export function parse_contact(input: unknown): ContactResult {
  if (!is_record(input)) return { kind: 'invalid', field: 'body' }
  // Honeypot: real visitors never see or fill this field.
  if (input['website'] !== undefined && input['website'] !== '') return { kind: 'spam' }
  const elapsed = input['elapsed']
  if (
    typeof elapsed !== 'number' ||
    !Number.isFinite(elapsed) ||
    elapsed < limits.min_fill_ms ||
    elapsed > limits.max_fill_ms
  )
    return { kind: 'spam' }

  const topic = input['topic']
  if (typeof topic !== 'string' || !Object.hasOwn(topics, topic))
    return { kind: 'invalid', field: 'topic' }

  const name = clean(input['name'] ?? '', false)
  if (name === undefined || name.length > limits.name) return { kind: 'invalid', field: 'name' }

  const email = clean(input['email'], false)?.toLowerCase()
  if (!email || email.length > limits.email || !email_pattern.test(email))
    return { kind: 'invalid', field: 'email' }

  const message = clean(input['message'], true)
  if (!message || message.length < limits.message_min || message.length > limits.message_max)
    return { kind: 'invalid', field: 'message' }
  if ((message.match(/https?:\/\/|www\./gi)?.length ?? 0) > limits.links) return { kind: 'spam' }

  return { kind: 'valid', value: { topic: topic as TopicId, name, email, message } }
}

export function compose_email({ topic, name, email, message }: ContactMessage) {
  return {
    subject: `[Portfolio] ${topics[topic]}${name ? ' · ' + name : ''}`,
    text: [`Topic: ${topics[topic]}`, `Name: ${name || '—'}`, `Email: ${email}`, '', message].join(
      '\n',
    ),
  }
}

// Best effort: each warm instance keeps its own counter. Pair it with a Vercel Firewall rule.
const attempts = new Map<string, number[]>()

export function is_rate_limited(key: string, now = Date.now()) {
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < limits.window_ms)
  recent.push(now)
  attempts.set(key, recent)
  if (attempts.size > 5_000) {
    for (const [stored, times] of attempts) {
      if (times.every((time) => now - time >= limits.window_ms)) attempts.delete(stored)
    }
  }
  return recent.length > limits.per_window
}

function allowed_origins() {
  const configured = process.env['CONTACT_ALLOWED_ORIGINS']?.split(',') ?? []
  const preview = process.env['VERCEL_URL'] ? ['https://' + process.env['VERCEL_URL']] : []
  return new Set(
    ['https://www.imjustkike.com', 'https://imjustkike.com', ...configured, ...preview]
      .map((origin) => origin.trim())
      .filter(Boolean),
  )
}

function reply(status: number, code: string, headers: Record<string, string> = {}) {
  return Response.json(
    { ok: status < 300, code },
    { status, headers: { 'Cache-Control': 'no-store', ...headers } },
  )
}

// Reads the body in chunks and stops as soon as it passes the limit, even without Content-Length.
export async function read_limited(request: Request, max_bytes: number) {
  if (!request.body) return ''
  const reader = request.body.getReader()
  const decoder = new TextDecoder()
  let size = 0
  let text = ''
  for (;;) {
    const { done, value } = await reader.read()
    if (done) return text + decoder.decode()
    size += value.byteLength
    if (size > max_bytes) {
      await reader.cancel().catch(() => undefined)
      return undefined
    }
    text += decoder.decode(value, { stream: true })
  }
}

type Send = (message: ContactMessage) => Promise<boolean>

async function send_with_resend(message: ContactMessage) {
  const key = process.env['RESEND_API_KEY']
  const to = process.env['CONTACT_TO_EMAIL']
  const from = process.env['CONTACT_FROM_EMAIL']
  if (!key || !to || !from) {
    console.error('contact: missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL')
    return false
  }
  const { subject, text } = compose_email(message)
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: message.email, subject, text }),
      signal: AbortSignal.timeout(8_000),
    })
    if (!response.ok) console.error('contact: Resend answered', response.status)
    return response.ok
  } catch (error) {
    console.error('contact: Resend request failed', error)
    return false
  }
}

export async function handle_contact(request: Request, send: Send = send_with_resend) {
  if (request.method !== 'POST') return reply(405, 'method', { Allow: 'POST' })
  const origin = request.headers.get('origin')
  if (!origin || !allowed_origins().has(origin)) return reply(403, 'origin')
  const media = request.headers.get('content-type')?.split(';')[0]?.trim().toLowerCase()
  if (media !== 'application/json') return reply(415, 'type')
  const declared = Number(request.headers.get('content-length') ?? 0)
  if (declared > limits.body_bytes) return reply(413, 'size')

  const ip =
    request.headers.get('x-real-ip') ??
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  if (is_rate_limited(ip)) return reply(429, 'limited', { 'Retry-After': '3600' })

  const raw = await read_limited(request, limits.body_bytes)
  if (raw === undefined) return reply(413, 'size')
  let input: unknown
  try {
    input = JSON.parse(raw)
  } catch {
    return reply(400, 'invalid')
  }

  const result = parse_contact(input)
  // Bots get the same answer as people so they learn nothing from the response.
  if (result.kind === 'spam') return reply(200, 'sent')
  if (result.kind === 'invalid') return reply(422, 'invalid_' + result.field)
  return (await send(result.value)) ? reply(200, 'sent') : reply(502, 'failed')
}

export function POST(request: Request) {
  return handle_contact(request)
}

export function GET(request: Request) {
  return handle_contact(request)
}
