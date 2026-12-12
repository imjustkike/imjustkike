import { Icon } from '@shared/ui/atoms/icon'

import { profile_url, type Insights } from '../../data/insights'

export function RecentRepos({
  recent,
  format,
}: {
  recent: Insights['recent']
  format: Intl.DateTimeFormat
}) {
  return (
    <ul className="recent">
      {recent.map(({ name, pushed_at, language }) => (
        <li key={name}>
          <a
            href={profile_url + '/' + encodeURIComponent(name)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {name}
            <Icon name="north_east" size={17} />
          </a>
          {pushed_at && <time dateTime={pushed_at}>{format.format(new Date(pushed_at))}</time>}
          {language && <small>{language}</small>}
        </li>
      ))}
    </ul>
  )
}
