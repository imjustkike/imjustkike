import { themes } from '@shared/themes/registry'

const assets = import.meta.glob<string>('/public/{brand,stack}/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

type Mode = 'light' | 'dark'
type Activity = { days: { date: string; level: number }[]; offset: number; total: number }

// SVG images on GitHub cannot load other files. Inline the portfolio artwork at build time.
function logo(file: string, x: number, y: number, width: number, height: number) {
  const svg = assets['/public/' + file + '.svg']
  if (!svg) throw new Error('Missing profile logo ' + file)
  return svg.replace(/<svg\b[^>]*>/, (tag) =>
    tag
      .replace(/ (?:width|height)="[^"]*"/g, '')
      .replace('<svg ', `<svg x="${x}" y="${y}" width="${width}" height="${height}" `),
  )
}

function frame(mode: Mode, view_box: string | null, content: string, delay = 0) {
  const { ink, accent } = themes[mode]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" ${view_box ? `viewBox="${view_box}"` : ''} fill="${ink}">
    <style>
      text{font-family:Arial,Helvetica,sans-serif}
      .label{font:bold 19px 'Courier New',monospace;letter-spacing:1px}
      .heading{font-weight:700;font-size:34px;letter-spacing:-1.3px}
      .accent{fill:${accent}}
      @media(max-width:520px){
        .rule,.dates{display:none}
        .label{font-size:26px}
        .hero-label{font-size:38px;letter-spacing:0}
        .heading{font-size:39px}
      }
      @media (prefers-reduced-motion:no-preference){
        .arrival{animation:enter .56s cubic-bezier(.22,1,.36,1) ${delay}ms backwards}
        .enter{animation:enter .65s cubic-bezier(.16,1,.3,1) backwards}
        .draw{stroke-dasharray:1;animation:draw 1.65s ease-in-out backwards}
        .spark{transform-box:fill-box;transform-origin:center;animation:spark 4s ease-in-out infinite}
        .blink{animation:blink 2.8s ease-in-out infinite}
        .drift{animation:drift 5s ease-in-out infinite}
        .send{animation:send 3.8s ease-in-out infinite}
      }
      @keyframes enter{from{transform:translateY(6px);opacity:0}}
      @keyframes draw{from{stroke-dashoffset:1}}
      @keyframes spark{50%{transform:rotate(90deg) scale(.8)}}
      @keyframes blink{50%{opacity:.35}}
      @keyframes drift{50%{transform:translateY(-6px)}}
      @keyframes send{50%{transform:translate(5px,-5px)}}
    </style>
    <g class="arrival">${content}</g>
  </svg>`
}

function arrow(x: number, y: number, color: string) {
  return `<g transform="translate(${x} ${y})"><path class="send" d="M0 26 26 0M2 0h24v24" stroke="${color}" stroke-width="4" fill="none"/></g>`
}

function hero(mode: Mode) {
  const { line, accent, mint, on_mint, ink } = themes[mode]
  return frame(
    mode,
    '0 0 880 320',
    `
    <circle cx="13" cy="21" r="8" fill="${accent}" class="blink"/>
    <text class="label hero-label" x="35" y="28">FULL-STACK DEVELOPER</text>
    <path class="rule" d="M315 21H692" stroke="${line}"/>
    <text class="label hero-label" x="876" y="28" text-anchor="end">MADRID, ES</text>
    <g fill="none" stroke="${line}" stroke-width="1.5">
      <path d="M4 92H876M4 254H876M121 61V284M759 61V284" stroke-dasharray="4 7"/>
      <path d="M114 85h14v14h-14zM752 247h14v14h-14zM752 85h14v14h-14zM114 247h14v14h-14z" fill="${mint}" stroke="${on_mint}"/>
    </g>
    <path d="M51 235C-4 125 817-8 831 116" stroke="${accent}" stroke-width="2.5" fill="none" opacity=".62"/>
    <g class="enter">${logo('brand/logo_' + (mode === 'dark' ? 'light' : 'dark'), 121, 91, 638, 164)}</g>
    <g fill="none" stroke-linecap="round">
      <path d="M51 235C79 381 870 195 831 116" stroke="${on_mint}" stroke-width="13"/>
      <path class="draw" pathLength="1" d="M51 235C79 381 870 195 831 116" stroke="${mint}" stroke-width="7"/>
    </g>
    <g transform="translate(692 209)"><path class="spark" fill="${mint}" stroke="${on_mint}" stroke-width="3" d="M0-38Q5-5 38 0Q5 5 0 38Q-5 5-38 0Q-5-5 0-38Z"/></g>
    <g class="drift"><path d="M172 222l17 48 9-17 18-7Z" fill="${mint}" stroke="${on_mint}" stroke-width="3"/>
      <rect x="203" y="254" width="98" height="43" rx="12" fill="${mint}" stroke="${on_mint}" stroke-width="3"/>
      <path d="m237 267-11 9 11 9m20-21-9 24m20-21 11 9-11 9" stroke="${on_mint}" fill="none" stroke-width="3"/></g>
    ${arrow(839, 266, ink)}`,
  )
}

const menu = { about: 'About', work: 'Work', stack: 'Stack', contact: 'Contact' } as const
function link(mode: Mode, section: keyof typeof menu) {
  const { accent, line } = themes[mode]
  return frame(
    mode,
    '0 0 240 64',
    `
    <path d="M1 63H239" stroke="${line}"/>
    <text class="accent" x="1" y="45" font-size="39" font-weight="700" letter-spacing="-1.6">${menu[section]}</text>
    <g transform="translate(207 22) scale(.8)">${arrow(0, 0, accent)}</g>`,
    35 + Object.keys(menu).indexOf(section) * 40,
  )
}

function bio(mode: Mode) {
  const secondary = mode === 'light' ? '#5142b4' : '#baa8ff'
  return frame(
    mode,
    null,
    `
    <style>
      .bio{font-size:40px;font-weight:600;letter-spacing:-1.6px}
      .name{font:italic 64px Georgia,serif;letter-spacing:-3px}
      .compact{display:none}
      @media(max-width:580px){.wide{display:none}.compact{display:inline}}
    </style>
    <svg class="wide accent" viewBox="0 0 880 192" preserveAspectRatio="xMinYMid meet">
      <text class="name enter" x="0" y="62">I’m Kike García.</text>
      <text class="bio enter" style="animation-delay:.15s" x="0" y="122">I started in <tspan fill="${secondary}">graphic design</tspan> in Venezuela.</text>
      <text class="bio enter" style="animation-delay:.3s" x="0" y="171">Now I build <tspan fill="${secondary}">web and mobile apps</tspan> in Madrid.</text>
    </svg>
    <svg class="compact accent" viewBox="0 0 360 176" preserveAspectRatio="xMinYMid meet">
      <text class="enter" y="38" style="font:italic 38px Georgia,serif;letter-spacing:-1.6px">I’m Kike García.</text>
      <g font-size="21" font-weight="600" letter-spacing="-.6">
        <text class="enter" style="animation-delay:.15s" y="76">I started in <tspan fill="${secondary}">graphic design</tspan><tspan x="0" dy="25">in Venezuela.</tspan></text>
        <text class="enter" style="animation-delay:.3s" y="134">Now I build <tspan fill="${secondary}">web and mobile apps</tspan><tspan x="0" dy="25">in Madrid.</tspan></text>
      </g>
    </svg>`,
    120,
  )
}

const projects = { ridenow: '#ffcf25', pm: '#14213d', quikfixs: '#ffd02a' } as const
function project(mode: Mode, key: keyof typeof projects) {
  return frame(
    mode,
    null,
    `
    <rect width="100%" height="100%" rx="12" stroke="${themes[mode].line}" fill="${projects[key]}"/>
    <svg viewBox="0 0 280 106">
      ${logo('brand/' + key, 26, 26, 201, 54)}
    <g transform="translate(241 18) scale(.7)">${arrow(0, 0, key === 'pm' ? '#fff' : '#102d1b')}</g></svg>`,
    220 + Object.keys(projects).indexOf(key) * 45,
  )
}

function activity(mode: Mode, calendar: Activity | null) {
  const { accent, line } = themes[mode]
  const colors =
    mode === 'dark'
      ? ['#223027', '#245e37', '#398f51', '#66c773', '#a6f78b']
      : ['#e3ede4', '#abe597', '#5ebe66', '#268443', '#12522d']
  const recent = calendar?.days.at(-1)
  if (!calendar || !recent)
    return frame(
      mode,
      '0 0 880 352',
      `
    <g transform="translate(0 136)">
    <path d="M0 1H880" stroke="${line}"/>
    <text x="0" y="51" class="heading accent">GitHub activity</text>
    <text x="762" y="47" text-anchor="end" class="label accent">@IMJUSTKIKE</text>
    ${arrow(817, 24, accent)}</g>`,
      180,
    )

  // Move one strip, keeping all seven weekdays aligned and recent days visible at rest.
  const step = 32
  const weeks = Math.ceil((calendar.days.length + calendar.offset) / 7)
  const strip_width = weeks * step
  const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })
  const cells = calendar.days.map(({ date, level }, index) => {
    const day = index + calendar.offset
    const x = Math.floor(day / 7) * step
    const label =
      date.endsWith('-01') && x + 110 < strip_width
        ? `<text class="label accent" x="${x}" y="252">${month.format(new Date(date))}</text>`
        : ''
    return `<rect x="${x}" y="${(day % 7) * step}" width="27" height="27" rx="5" fill="${colors[level]}"/>${label}`
  })
  return frame(
    mode,
    null,
    `
    <style>
      .heading{font-size:clamp(20px,6vw,32px)}
      .label{font-size:16px}
      @media(max-width:650px){.dates{display:none}}
      .track{transform:translateX(min(0px,calc(100% - ${strip_width}px)))}
      @media(prefers-reduced-motion:no-preference){
        .track{animation:roll ${Math.max(1, strip_width / 48)}s linear infinite alternate}
        @keyframes roll{to{transform:translateX(0)}}
      }
    </style>
    <text x="0" y="36" class="heading accent">${calendar.total.toLocaleString('en-US')} contributions</text>
    <text x="100%" y="31" class="label accent dates" text-anchor="end">${calendar.days[0]?.date} — ${recent.date}</text>
    <defs>
      <linearGradient id="fade">
        <stop stop-color="white" stop-opacity=".15"/>
        <stop offset=".045" stop-color="white"/>
        <stop offset=".955" stop-color="white"/>
        <stop offset="1" stop-color="white" stop-opacity=".15"/>
      </linearGradient>
      <mask id="edges" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="260">
        <rect width="100%" height="260" fill="url(#fade)"/>
      </mask>
    </defs>
    <g transform="translate(0 60)" mask="url(#edges)">
      <g class="track">${cells.join('')}</g>
    </g>`,
    180,
  )
}

export const sections = [
  'hero',
  'about',
  'work',
  'stack',
  'contact',
  'bio',
  'activity',
  'ridenow',
  'pm',
  'quikfixs',
] as const
export const modes = ['light', 'dark'] as const
export function render_artwork(
  section: (typeof sections)[number],
  mode: Mode,
  calendar: Activity | null,
) {
  switch (section) {
    case 'hero':
      return hero(mode)
    case 'bio':
      return bio(mode)
    case 'activity':
      return activity(mode, calendar)
    case 'ridenow':
    case 'pm':
    case 'quikfixs':
      return project(mode, section)
    default:
      return link(mode, section)
  }
}
