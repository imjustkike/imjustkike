import type { Insights } from '../../data/insights'

export function LanguageChart({ languages }: { languages: Insights['languages'] }) {
  const total = languages.reduce((sum, [, count]) => sum + count, 0)
  return (
    <ul className="distribution">
      {languages.slice(0, 5).map(([name, count]) => (
        <li key={name}>
          <span>{name}</span>
          <meter min={0} max={total} value={count} aria-label={name} />
          <strong>{count}</strong>
        </li>
      ))}
    </ul>
  )
}
