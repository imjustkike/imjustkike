import { useEffect, useMemo, useRef, useState } from 'react'

import type { Locale, Messages } from '@shared/i18n/messages'

import {
  band_labels,
  cached_calendar,
  fetch_calendar,
  type Calendar,
} from '../../data/contributions'
import { freshness, username } from '../../data/insights'

import './contribution_calendar.css'

interface Props {
  initial: Calendar | null
  labels: Messages['github']
  locale: Locale
}
const cache_key = 'contributions_' + username
export function ContributionCalendar({ initial, labels, locale }: Props) {
  const [calendar, set_calendar] = useState(initial)
  const [failed, set_failed] = useState(false)
  const [attempt, set_attempt] = useState(0)
  const [active, set_active] = useState<number | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const saved = cached_calendar(cache_key)
    const latest = saved && (!initial || saved.updated > initial.updated) ? saved : initial
    if (latest) set_calendar(latest)
    if (latest && Date.now() - latest.updated < freshness) return
    const controller = new AbortController()
    let mounted = true
    const timer = setTimeout(() => controller.abort(), 10000)
    fetch_calendar(username, controller.signal)
      .then((result) => {
        if (!mounted) return
        set_calendar(result)
        try {
          localStorage.setItem(
            cache_key,
            JSON.stringify({ updated: result.updated, contributions: result.days }),
          )
        } catch {
          /* Storage is optional. */
        }
      })
      .catch(() => {
        if (mounted) set_failed(true)
      })
      .finally(() => clearTimeout(timer))
    return () => {
      mounted = false
      controller.abort()
      clearTimeout(timer)
    }
  }, [initial, attempt])
  const days = calendar?.days ?? []
  useEffect(() => {
    if (viewport.current) viewport.current.scrollLeft = viewport.current.scrollWidth
  }, [days.length])
  const { descriptions, months, weekdays, total } = useMemo(() => {
    const format = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })
    const month = new Intl.DateTimeFormat(locale, { month: 'short', timeZone: 'UTC' })
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })
    const number = new Intl.NumberFormat(locale, { useGrouping: 'always' })
    const count_label = (count: number) =>
      number.format(count) + ' ' + (count === 1 ? labels.contribution : labels.contributions)
    return {
      descriptions:
        calendar?.days.map(
          (day) => format.format(new Date(day.date)) + ' · ' + count_label(day.count),
        ) ?? [],
      months:
        calendar?.days.map((day) =>
          day.date.endsWith('-01') ? month.format(new Date(day.date)) : null,
        ) ?? [],
      weekdays: [1, 3, 5].map((day) => ({
        day,
        label: weekday.format(Date.UTC(2023, 0, 1 + day)),
      })),
      total: calendar ? count_label(calendar.total) : '',
    }
  }, [locale, labels, calendar])
  const current = active !== null && days[active] ? active : days.length - 1
  const offset = calendar?.offset ?? 0
  const weeks = Math.ceil((days.length + offset) / 7)
  return (
    <div className="calendar" role="group" aria-labelledby="calendar_title">
      <div className="calendar_title">
        <h3 id="calendar_title">{labels.calendar}</h3>
        {calendar && <strong>{total}</strong>}
      </div>
      {calendar && (
        <>
          <div className="calendar_frame" data-motion="calendar">
            <div className="calendar_scroll" ref={viewport}>
              <div
                className="calendar_grid"
                style={{ gridTemplateColumns: '2.5rem repeat(' + weeks + ', minmax(0,1fr))' }}
              >
                {weekdays.map(({ day, label }) => (
                  <span className="weekday" key={day} style={{ gridRow: day + 2, gridColumn: 1 }}>
                    {label}
                  </span>
                ))}
                {days.map(({ date }, index) => {
                  const week = Math.floor((index + offset) / 7)
                  if (!months[index]) return null
                  return (
                    <span
                      key={date}
                      style={{
                        gridRow: 1,
                        gridColumn:
                          Math.min(week, weeks - 2) +
                          2 +
                          ' / span ' +
                          Math.min(3, Math.max(2, weeks - week)),
                      }}
                    >
                      {months[index]}
                    </span>
                  )
                })}
                {days.map(({ date, level }, index) => (
                  <button
                    type="button"
                    className="day"
                    data-active={index === current}
                    data-level={level}
                    key={date}
                    aria-label={descriptions[index]}
                    tabIndex={index === current ? 0 : -1}
                    style={{
                      gridColumn: 2 + Math.floor((index + offset) / 7),
                      gridRow: 2 + ((index + offset) % 7),
                    }}
                    onPointerEnter={() => set_active(index)}
                    onClick={() => set_active(index)}
                    onFocus={() => set_active(index)}
                    onKeyDown={(event) => {
                      const steps: Record<string, number> = {
                        ArrowLeft: -7,
                        ArrowRight: 7,
                        ArrowUp: -1,
                        ArrowDown: 1,
                        Home: -index,
                        End: days.length - 1 - index,
                      }
                      const step = steps[event.key]
                      if (step === undefined) return
                      event.preventDefault()
                      const next = Math.max(0, Math.min(days.length - 1, index + step))
                      viewport.current?.querySelectorAll('button')[next]?.focus()
                    }}
                  />
                ))}
              </div>
            </div>
            <span className="sweep" aria-hidden="true" />
          </div>
          <div className="calendar_detail">
            <output>{descriptions[current]}</output>
            <span className="legend">
              {band_labels.map((label, level) => (
                <span className="band" key={label}>
                  <i aria-hidden="true" data-level={level} />
                  {level === 0 ? labels.inactive : label}
                </span>
              ))}
            </span>
          </div>
        </>
      )}
      {failed ? (
        <div role="status">
          {calendar ? labels.stale : labels.unavailable}{' '}
          <button
            type="button"
            onClick={() => {
              set_failed(false)
              set_attempt((value) => value + 1)
            }}
          >
            {labels.retry}
          </button>
        </div>
      ) : (
        !calendar && <span className="loading">{labels.loading}</span>
      )}
    </div>
  )
}
