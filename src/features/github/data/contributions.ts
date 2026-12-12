export const contribution_bands = [0, 1, 4, 8, 15] as const
export function activity_level(count: number) {
  return contribution_bands.findLastIndex((minimum) => count >= minimum)
}
export const band_labels = contribution_bands.map((minimum, index) => {
  const next = contribution_bands[index + 1]
  if (next === undefined) return minimum + '+'
  return next === minimum + 1 ? String(minimum) : minimum + '–' + (next - 1)
})

const day_ms = 86400000
function parse_day(item: unknown) {
  if (
    !item ||
    typeof item !== 'object' ||
    !('date' in item) ||
    typeof item.date !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(item.date) ||
    !Number.isFinite(Date.parse(item.date)) ||
    new Date(item.date).toISOString().slice(0, 10) !== item.date ||
    !('count' in item) ||
    typeof item.count !== 'number' ||
    !Number.isSafeInteger(item.count) ||
    item.count < 0 ||
    !('level' in item) ||
    typeof item.level !== 'number' ||
    !Number.isInteger(item.level) ||
    item.level < 0 ||
    item.level > 4
  )
    throw Error('Invalid contribution day')
  return { date: item.date, count: item.count, level: activity_level(item.count) }
}
export function parse_calendar(payload: unknown, updated: number) {
  if (
    !payload ||
    typeof payload !== 'object' ||
    !('contributions' in payload) ||
    !Array.isArray(payload.contributions) ||
    !payload.contributions.length ||
    payload.contributions.length > 371
  )
    throw Error('Invalid calendar')
  const days = payload.contributions.map(parse_day).sort((a, b) => a.date.localeCompare(b.date))
  const first = days[0]
  if (!first) throw Error('Empty calendar')
  const start = Date.parse(first.date)
  if (days.some((day, index) => Date.parse(day.date) !== start + day_ms * index))
    throw Error('Missing or duplicate day')
  const offset = new Date(start).getUTCDay()
  return { updated, days, offset, total: days.reduce((sum, day) => sum + day.count, 0) }
}
export type Calendar = ReturnType<typeof parse_calendar>
export async function fetch_calendar(username: string, signal: AbortSignal) {
  const response = await fetch(
    'https://github-contributions-api.jogruber.de/v4/' + encodeURIComponent(username) + '?y=last',
    { signal, credentials: 'omit', referrerPolicy: 'no-referrer' },
  )
  if (!response.ok) throw Error('Calendar unavailable')
  return parse_calendar(await response.json(), Date.now())
}
export function cached_calendar(key: string) {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (
      stored &&
      typeof stored === 'object' &&
      'updated' in stored &&
      typeof stored.updated === 'number' &&
      stored.updated <= Date.now() &&
      Date.now() - stored.updated < 7 * day_ms
    )
      return parse_calendar(stored, stored.updated)
  } catch {
    /* Invalid or blocked storage. */
  }
  return null
}
