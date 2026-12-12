import { useEffect, useState } from 'react'

import type { Locale, Messages } from '@shared/i18n/messages'
import { Icon } from '@shared/ui/atoms/icon'

import {
  fetch_insights,
  freshness,
  read_cache,
  profile_url,
  username,
  type Insights,
} from '../../data/insights'
import type { Calendar } from '../../data/contributions'
import { ContributionCalendar } from '../molecules/contribution_calendar'
import { LanguageChart } from '../molecules/language_chart'
import { RecentRepos } from '../molecules/recent_repos'

import './github_insights.css'

interface Props {
  locale: Locale
  labels: Messages['github']
  initial: Insights | null
  calendar: Calendar | null
}
export function GithubInsights({ locale, labels, initial, calendar }: Props) {
  const [data, set_data] = useState(initial)
  const [failed, set_failed] = useState(false)
  const [attempt, set_attempt] = useState(0)
  const format = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })
  useEffect(() => {
    const cached = read_cache()
    const latest = cached && (!initial || cached.updated > initial.updated) ? cached : initial
    if (latest) set_data(latest)
    if (latest && Date.now() - latest.updated < freshness) return
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 8000)
    let active = true
    fetch_insights(controller.signal)
      .then((result) => {
        if (active) set_data(result)
      })
      .catch(() => {
        if (active) set_failed(true)
      })
      .finally(() => clearTimeout(timer))
    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [attempt, initial])
  return (
    <section id="github" className="insights" aria-labelledby="github_heading">
      <div className="intro">
        <h2 className="display" id="github_heading">
          {labels.title}
        </h2>
        <a
          href={profile_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels.profile + ' @' + username}
        >
          @{username} <Icon name="north_east" />
        </a>
      </div>
      {data && (
        <>
          <dl>
            {(['repos', 'stars', 'followers'] as const).map((key) => (
              <div key={key}>
                <dt className="micro">{labels[key]}</dt>
                <dd>{data[key]}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <ContributionCalendar initial={calendar} labels={labels} locale={locale} />
      {data && (
        <>
          <div className="panels">
            <div>
              <h3>{labels.languages}</h3>
              {data.languages.length ? (
                <LanguageChart languages={data.languages} />
              ) : (
                <p>{labels.empty}</p>
              )}
            </div>
            <div>
              <h3>{labels.recent}</h3>
              {data.recent.length ? (
                <RecentRepos recent={data.recent} format={format} />
              ) : (
                <p>{labels.empty}</p>
              )}
            </div>
          </div>
          <p className="source">
            {labels.scope} {data.partial && labels.partial} {labels.updated} ·{' '}
            <time dateTime={new Date(data.updated).toISOString()}>
              {format.format(data.updated)}
            </time>
          </p>
        </>
      )}
      <div role="status">
        {failed ? (
          <>
            {data ? labels.stale : labels.failed}{' '}
            <button
              type="button"
              onClick={() => {
                set_failed(false)
                set_attempt((value) => value + 1)
              }}
            >
              {labels.retry}
            </button>
          </>
        ) : (
          !data && <span className="loading">{labels.loading}</span>
        )}
      </div>
    </section>
  )
}
