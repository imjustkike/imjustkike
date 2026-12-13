import assert from 'node:assert/strict'
import test from 'node:test'

import {
  parse_calendar,
  calendar_month,
  band_labels,
  activity_level,
} from '../src/features/github/data/contributions.ts'
import { summarize, username } from '../src/features/github/data/insights.ts'

const user = { login: username, followers: 5, public_repos: 3 }
function repository(name, language, fork = false) {
  return {
    name,
    full_name: username + '/' + name,
    private: false,
    stargazers_count: 2,
    language,
    fork,
    pushed_at: '2026-01-02T03:04:05Z',
  }
}
test('GitHub summary distinguishes owned repositories and original work', () => {
  const data = summarize(
    user,
    [
      repository('alpha', 'JavaScript'),
      repository('beta', 'Rust', true),
      repository('gamma', null),
    ],
    0,
  )
  assert.equal(data.stars, 6)
  assert.equal(data.followers, 5)
  assert.deepEqual(data.languages, [['JavaScript', 1]])
  assert.deepEqual(
    data.recent.map((item) => item.name),
    ['alpha', 'gamma'],
  )
  assert.equal(data.partial, false)
  assert.deepEqual(summarize({ ...user, public_repos: 0 }, [], 0).recent, [])
})
test('GitHub summary rejects private, unrelated and malformed data', () => {
  const repo = repository('alpha', 'TypeScript')
  for (const overrides of [
    { private: true },
    { full_name: 'other/alpha' },
    { pushed_at: 'bad' },
    { stargazers_count: -1 },
  ])
    assert.throws(() => summarize(user, [{ ...repo, ...overrides }], 0))
  assert.throws(() => summarize({ message: 'API rate limit exceeded' }, [], 0))
})

test('calendar keeps weekday alignment and totals through leap day', () => {
  const contributions = [
    { date: '2024-03-01', level: 4, count: 12 },
    { date: '2024-02-28', level: 0, count: 0 },
    { date: '2024-02-29', level: 1, count: 1 },
  ]
  const calendar = parse_calendar({ contributions }, 0)
  assert.equal(calendar.offset, 3)
  assert.equal(calendar.total, 13)
  assert.deepEqual(
    calendar.days.map((day) => day.date),
    ['2024-02-28', '2024-02-29', '2024-03-01'],
  )
})
test('calendar rejects gaps, duplicate dates and malformed activity', () => {
  const day = { date: '2026-02-28', level: 2, count: 3 }
  for (const contributions of [
    [],
    [day, day],
    [day, { ...day, date: '2026-03-02' }],
    [{ ...day, date: '2026-02-29' }],
    [{ ...day, count: -1 }],
    [{ ...day, level: 5 }],
  ]) {
    assert.throws(() => parse_calendar({ contributions }, 0))
  }
})

test('calendar separates inactive days and matches the legend at every threshold', () => {
  assert.deepEqual(band_labels, ['0', '1–3', '4–7', '8–14', '15+'])
  assert.deepEqual([0, 1, 3, 4, 7, 8, 14, 15, 100].map(activity_level), [0, 1, 1, 2, 2, 3, 3, 4, 4])
  const { days } = parse_calendar(
    {
      contributions: [
        { date: '2026-01-01', level: 1, count: 0 },
        { date: '2026-01-02', level: 1, count: 15 },
      ],
    },
    0,
  )
  assert.deepEqual(
    days.map((day) => day.level),
    [0, 4],
  )
})

test('monthly view keeps partial months aligned and covers the entire rolling year', () => {
  const contributions = Array.from({ length: 366 }, (_, index) => ({
    date: new Date(Date.UTC(2023, 11, 17 + index)).toISOString().slice(0, 10),
    level: 0,
    count: 0,
  }))
  const { days } = parse_calendar({ contributions }, 0)
  for (const monday_first of [true, false]) {
    let index = 0
    const seen = []
    while (index < days.length) {
      const page = calendar_month(days, index, monday_first)
      assert.equal(page.first, index)
      assert.equal(page.slots.length, 42)
      assert.equal(calendar_month(days, page.last, monday_first).first, index)
      for (const [slot, day] of page.slots.entries()) {
        if (day === null) continue
        assert.equal(slot % 7, (new Date(days[day].date).getUTCDay() + (monday_first ? 6 : 0)) % 7)
        seen.push(day)
      }
      index = page.last + 1
    }
    assert.deepEqual(
      seen,
      days.map((_, i) => i),
    )
  }
})
