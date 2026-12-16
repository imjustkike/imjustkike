type Project = Readonly<{
  id: string
  name: string
  category: 'rides' | 'construction' | 'services'
  detail: 'ride_detail' | 'pm_detail' | 'fix_detail'
  link: `https://${string}` | null
  store?: `https://${string}`
  tools: readonly string[]
  // Brand colours for devices, HUDs and placeholders.
  tint: `#${string}`
  on_tint: `#${string}`
  // Screen shown on the main phone of the cover and the project hero.
  hero: Screen
  screens: readonly Screen[]
  cover: Readonly<{
    // Showcase screens fanned behind the main phone, by id.
    side: readonly string[]
    // Optional transparent 3D artwork in front of the phones (base path, square).
    art: `/images/work/${string}` | null
    // Optional real project photo behind the composition (base path, 1080 × 1350).
    photo: `/images/work/${string}` | null
  }>
}>
/*
 * One screen per showcase step, in the same order as `work.showcase.projects` in messages.
 * `image` is a base path: export a phone capture as `<image>_390.webp` and `<image>_720.webp`
 * (portrait, about 1179 × 2556). With `image: null` the screen shows a placeholder that names
 * the expected file; `layout` picks its skeleton.
 */
export type Screen = Readonly<{
  id: string
  layout: 'map' | 'list' | 'form' | 'receipt'
  image: `/images/work/${string}` | null
}>
export const projects = [
  {
    id: 'ridenow',
    name: 'RideNow',
    category: 'rides',
    detail: 'ride_detail',
    link: 'https://www.ridenowtaxis.com/',
    tools: ['React Native', 'Expo', 'Firebase', 'Cloud Functions'],
    tint: '#ffcf25',
    on_tint: '#0d0d0e',
    hero: { id: 'home', layout: 'list', image: '/images/work/ridenow/home' },
    screens: [
      { id: 'request', layout: 'map', image: '/images/work/ridenow/request' },
      { id: 'offers', layout: 'list', image: '/images/work/ridenow/offers' },
      { id: 'payment', layout: 'receipt', image: '/images/work/ridenow/payment' },
      { id: 'trip', layout: 'map', image: '/images/work/ridenow/trip' },
    ],
    cover: { side: ['request', 'payment'], art: '/images/work/ridenow/car', photo: null },
  },
  {
    id: 'pm',
    name: 'PM Arquitectural',
    category: 'construction',
    detail: 'pm_detail',
    link: 'https://www.pmarquitecturalglassmirror.com/',
    tools: [],
    tint: '#14213d',
    on_tint: '#f5f5f5',
    hero: { id: 'project', layout: 'list', image: '/images/work/pm/project' },
    screens: [
      // Pending: a capture of the website's quote form on a phone.
      { id: 'quote', layout: 'form', image: null },
      { id: 'project', layout: 'list', image: '/images/work/pm/project' },
      { id: 'progress', layout: 'list', image: '/images/work/pm/progress' },
      // Pending: a capture of the CRM payment view.
      { id: 'payment', layout: 'receipt', image: null },
    ],
    cover: { side: ['progress'], art: null, photo: '/images/work/pm/railing' },
  },
  {
    id: 'quikfixs',
    name: 'QuikFixs',
    category: 'services',
    detail: 'fix_detail',
    link: 'https://www.quikfixs.com/',
    store: 'https://apps.apple.com/es/app/quikfixs-on-demand-help/id6746816542',
    tools: ['Firebase'],
    tint: '#ffd02a',
    on_tint: '#0d0d0e',
    hero: { id: 'home', layout: 'list', image: '/images/work/quikfixs/home' },
    screens: [
      { id: 'services', layout: 'list', image: '/images/work/quikfixs/services' },
      { id: 'request', layout: 'form', image: '/images/work/quikfixs/request' },
      { id: 'checkout', layout: 'receipt', image: '/images/work/quikfixs/checkout' },
      { id: 'broadcast', layout: 'list', image: '/images/work/quikfixs/broadcast' },
    ],
    cover: { side: ['services', 'checkout'], art: '/images/work/quikfixs/painter', photo: null },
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
