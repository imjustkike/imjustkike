type Project = Readonly<{
  id: string
  name: string
  category: 'rides' | 'construction' | 'cloud'
  detail: 'ride_detail' | 'pm_detail' | 'fix_detail'
  link: `https://${string}` | null
  tools: readonly string[]
  // Optional portfolio assets. Use paths relative to public, e.g. /images/work/trip.webp.
  screenshots: readonly string[]
}>
export const projects = [
  {
    id: 'ridenow',
    name: 'RideNow',
    category: 'rides',
    detail: 'ride_detail',
    link: 'https://www.ridenowtaxis.com/',
    tools: ['React Native', 'Expo', 'Firebase', 'Cloud Functions'],
    screenshots: [],
  },
  {
    id: 'pm',
    name: 'PM Arquitectural',
    category: 'construction',
    detail: 'pm_detail',
    link: null,
    tools: [],
    screenshots: [],
  },
  {
    id: 'quikfixs',
    name: 'QuikFixs',
    category: 'cloud',
    detail: 'fix_detail',
    link: null,
    tools: ['Firebase'],
    screenshots: [],
  },
] as const satisfies readonly Project[]
export type ProjectId = (typeof projects)[number]['id']
