type Project = Readonly<{
  id: string
  name: string
  category: 'rides' | 'construction' | 'services'
  detail: 'ride_detail' | 'pm_detail' | 'fix_detail'
  link: `https://${string}` | null
  store?: `https://${string}`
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
    link: 'https://www.pmarquitecturalglassmirror.com/',
    tools: [],
    screenshots: [],
  },
  {
    id: 'quikfixs',
    name: 'QuikFixs',
    category: 'services',
    detail: 'fix_detail',
    link: 'https://www.quikfixs.com/',
    store: 'https://apps.apple.com/es/app/quikfixs-on-demand-help/id6746816542',
    tools: ['Firebase'],
    screenshots: [],
  },
] as const satisfies readonly Project[]
export type ProjectId = (typeof projects)[number]['id']

export const ride_stores = [
  { name: 'App Store', link: 'https://apps.apple.com/ve/app/ridenow-viaja-y-conduce/id6742415073' },
  { name: 'Google Play', link: 'https://play.google.com/store/apps/details?id=com.ridenow.taxi' },
] as const

export const ride_components = [
  { id: 'backend', name: 'Cloud Functions' },
  { id: 'app', name: 'RideNow App' },
  { id: 'website', name: 'RideNow Website' },
  { id: 'crm', name: 'RideNow CRM' },
] as const
