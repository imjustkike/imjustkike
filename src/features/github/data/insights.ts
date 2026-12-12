export const username = 'imjustkike'
export const profile_url = 'https://github.com/' + username
const endpoint = 'https://api.github.com/users/' + username
export const freshness = 30 * 60 * 1000

function count(value: unknown) {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0)
    throw Error('Invalid count')
  return value
}
function parse_repository(item: unknown) {
  if (
    !item ||
    typeof item !== 'object' ||
    !('private' in item) ||
    item.private !== false ||
    !('full_name' in item) ||
    typeof item.full_name !== 'string' ||
    !item.full_name.startsWith(username + '/') ||
    !('name' in item) ||
    typeof item.name !== 'string' ||
    !/^[\w.-]+$/.test(item.name) ||
    item.full_name !== username + '/' + item.name ||
    !('language' in item) ||
    !(item.language === null || typeof item.language === 'string') ||
    !('fork' in item) ||
    typeof item.fork !== 'boolean' ||
    !('stargazers_count' in item) ||
    !('pushed_at' in item) ||
    !(
      item.pushed_at === null ||
      (typeof item.pushed_at === 'string' && Number.isFinite(Date.parse(item.pushed_at)))
    )
  )
    throw Error('Invalid repository')
  return {
    name: item.name,
    language: item.language,
    fork: item.fork,
    stars: count(item.stargazers_count),
    pushed_at: item.pushed_at,
  }
}
export function summarize(user: unknown, items: unknown, updated: number) {
  if (
    !user ||
    typeof user !== 'object' ||
    !('login' in user) ||
    user.login !== username ||
    !('public_repos' in user) ||
    !('followers' in user) ||
    !Array.isArray(items)
  )
    throw Error('Invalid profile')
  const repos = count(user.public_repos)
  const repositories = items.map(parse_repository)
  const originals = repositories.filter((item) => !item.fork)
  const distribution = new Map<string, number>()
  for (const { language } of originals)
    if (language) distribution.set(language, (distribution.get(language) ?? 0) + 1)
  const languages = [...distribution.entries()].sort((a, b) => b[1] - a[1])
  return {
    updated,
    repos,
    followers: count(user.followers),
    stars: repositories.reduce((sum, item) => sum + item.stars, 0),
    languages,
    partial: repos > repositories.length,
    recent: originals.filter((item) => item.pushed_at).slice(0, 3),
  }
}
export type Insights = ReturnType<typeof summarize>
const cache_key = 'github_' + username
export function read_cache() {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(cache_key) ?? 'null')
    if (
      saved &&
      typeof saved === 'object' &&
      'user' in saved &&
      'items' in saved &&
      'updated' in saved &&
      typeof saved.updated === 'number' &&
      saved.updated <= Date.now() &&
      Date.now() - saved.updated < 86400000
    )
      return summarize(saved.user, saved.items, saved.updated)
  } catch {
    /* Storage may be disabled or stale. */
  }
  return null
}
export async function fetch_insights(signal: AbortSignal) {
  const read = async (path: string): Promise<unknown> => {
    const response = await fetch(endpoint + path, {
      signal,
      credentials: 'omit',
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) throw Error('GitHub unavailable')
    return response.json()
  }
  const [user, items] = await Promise.all([
    read(''),
    read('/repos?type=owner&sort=pushed&direction=desc&per_page=100'),
  ])
  const updated = Date.now()
  const result = summarize(user, items, updated)
  if (typeof window !== 'undefined' && Array.isArray(items)) {
    try {
      const compact = items
        .map(parse_repository)
        .map(({ name, language, stars, fork, pushed_at }) => ({
          name,
          language,
          fork,
          pushed_at,
          stargazers_count: stars,
          private: false,
          full_name: username + '/' + name,
        }))
      localStorage.setItem(
        cache_key,
        JSON.stringify({
          updated,
          user: { login: username, followers: result.followers, public_repos: result.repos },
          items: compact,
        }),
      )
    } catch {
      /* The current visit works without persistent storage. */
    }
  }
  return result
}
