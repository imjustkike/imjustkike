import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type Conditions = { wide: boolean; fine: boolean }
type StepDetail = { index: number; previous: number }

const reveal_start = 'top 88%'

// Content already on screen when motion loads stays put instead of blinking out and back.
function is_offscreen(target: Element | null) {
  return !!target && !ScrollTrigger.isInViewport(target, 0.05)
}

function all<T extends Element = HTMLElement>(selector: string, root: ParentNode = document) {
  return [...root.querySelectorAll<T>(selector)]
}

/* Home and archive list: rules draw in, names rise from a mask, panels unfold. */
function animate_rows(signal: AbortSignal) {
  for (const row of all('[data-work-row]')) {
    if (is_offscreen(row))
      gsap
        .timeline({
          scrollTrigger: { trigger: row, start: reveal_start, once: true },
          defaults: { ease: 'expo.out', duration: 1 },
        })
        .fromTo(row, { '--rule': 0 }, { '--rule': 1, duration: 1.2, ease: 'power3.inOut' })
        .from(row.querySelector('.name > span'), { yPercent: 110, duration: 0.9 }, 0.15)
        .from(row.querySelectorAll('summary .micro'), { opacity: 0, x: -14, stagger: 0.08 }, 0.3)
        .from(row.querySelector('.toggle'), { scale: 0, rotation: -90, duration: 0.8 }, 0.35)
    if (!(row instanceof HTMLDetailsElement)) continue
    row.addEventListener(
      'toggle',
      () => {
        if (!row.open) return
        const panel = row.querySelector('.case')
        if (!panel) return
        gsap
          .timeline({ defaults: { ease: 'expo.out', duration: 0.9 } })
          .fromTo(
            panel.querySelector('[data-project-cover]'),
            { clipPath: 'inset(14% 10% 14% 10% round 1rem)', scale: 0.96 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 1rem)',
              scale: 1,
              clearProps: 'clipPath,transform',
            },
          )
          .from(panel.querySelectorAll('.copy > *'), { y: 26, opacity: 0, stagger: 0.07 }, 0.12)
      },
      { signal },
    )
  }
}

/* Floating cover that follows the pointer over closed rows. Fine pointers only. */
function follow_preview(signal: AbortSignal) {
  const list = document.querySelector<HTMLElement>('[data-work-list]')
  if (!list) return
  const preview = document.createElement('div')
  preview.className = 'work_preview'
  preview.setAttribute('aria-hidden', 'true')
  list.append(preview)
  signal.addEventListener('abort', () => preview.remove(), { once: true })
  gsap.set(preview, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 })
  const move_x = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3' })
  const move_y = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3' })
  const tilt = gsap.quickTo(preview, 'rotation', { duration: 0.8, ease: 'power3' })
  const settle = gsap.delayedCall(0.12, () => tilt(0)).pause()
  let last_x = 0
  let current: string | null = null
  function hide() {
    current = null
    gsap.to(preview, { scale: 0.4, opacity: 0, duration: 0.35, ease: 'power3.in' })
  }
  for (const row of all<HTMLDetailsElement>('[data-work-row]', list)) {
    const summary = row.querySelector('summary')
    const toggle = row.querySelector('.toggle')
    if (!summary) continue
    const magnet_x = toggle ? gsap.quickTo(toggle, 'x', { duration: 0.5, ease: 'power3' }) : null
    const magnet_y = toggle ? gsap.quickTo(toggle, 'y', { duration: 0.5, ease: 'power3' }) : null
    summary.addEventListener(
      'pointermove',
      (event) => {
        const bounds = list.getBoundingClientRect()
        move_x(event.clientX - bounds.left)
        move_y(event.clientY - bounds.top)
        tilt(gsap.utils.clamp(-12, 12, (event.clientX - last_x) * 0.6))
        settle.restart(true)
        last_x = event.clientX
        if (toggle && magnet_x && magnet_y) {
          const box = toggle.getBoundingClientRect()
          magnet_x(gsap.utils.clamp(-14, 14, (event.clientX - (box.left + box.width / 2)) * 0.12))
          magnet_y(gsap.utils.clamp(-10, 10, (event.clientY - (box.top + box.height / 2)) * 0.25))
        }
        if (row.open) {
          if (current) hide()
          return
        }
        if (current === row.id) return
        const cover = row.querySelector('[data-project-cover]')
        if (!cover) return
        current = row.id
        preview.replaceChildren(cover.cloneNode(true))
        gsap.set(preview, { x: event.clientX - bounds.left, y: event.clientY - bounds.top })
        gsap.to(preview, { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' })
      },
      { signal },
    )
    summary.addEventListener(
      'pointerleave',
      () => {
        magnet_x?.(0)
        magnet_y?.(0)
        hide()
      },
      { signal },
    )
    row.addEventListener('toggle', () => row.open && hide(), { signal })
  }
}

/*
 * Covers are layered: photo, side phones, main phone and artwork carry `data-depth`.
 * Scroll separates the layers; on fine pointers they also follow the cursor.
 */
function layer_covers({ fine }: Conditions, signal: AbortSignal) {
  for (const cover of all('[data-project-cover]')) {
    const layers = all('[data-depth]', cover)
    for (const layer of layers) {
      const depth = Number(layer.dataset.depth) || 0
      gsap.fromTo(
        layer,
        { yPercent: depth * 9 },
        {
          yPercent: depth * -9,
          ease: 'none',
          scrollTrigger: { trigger: cover, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        },
      )
    }
    if (!fine) continue
    const movers = layers.map((layer) => ({
      depth: Number(layer.dataset.depth) || 0,
      x: gsap.quickTo(layer, 'x', { duration: 0.8, ease: 'power3' }),
      y: gsap.quickTo(layer, 'y', { duration: 0.8, ease: 'power3' }),
    }))
    cover.addEventListener(
      'pointermove',
      (event) => {
        const box = cover.getBoundingClientRect()
        const dx = (event.clientX - box.left) / box.width - 0.5
        const dy = (event.clientY - box.top) / box.height - 0.5
        for (const { depth, x, y } of movers) {
          x(dx * depth * box.width * 0.06)
          y(dy * depth * box.height * 0.06)
        }
      },
      { signal },
    )
    cover.addEventListener(
      'pointerleave',
      () => {
        for (const { x, y } of movers) {
          x(0)
          y(0)
        }
      },
      { signal },
    )
  }
}

/* Project hero: the cover's stage tilts in 3D towards the pointer. */
function animate_hero({ fine }: Conditions, signal: AbortSignal) {
  const visual = document.querySelector<HTMLElement>('[data-hero_visual]')
  const stage = visual?.querySelector<HTMLElement>('.stage')
  if (!visual || !stage || !fine) return
  gsap.set(stage, { transformPerspective: 1100, transformStyle: 'preserve-3d' })
  const turn_y = gsap.quickTo(stage, 'rotationY', { duration: 0.9, ease: 'power3' })
  const turn_x = gsap.quickTo(stage, 'rotationX', { duration: 0.9, ease: 'power3' })
  visual.addEventListener(
    'pointermove',
    (event) => {
      const box = visual.getBoundingClientRect()
      turn_y(((event.clientX - box.left) / box.width - 0.5) * 12)
      turn_x(((event.clientY - box.top) / box.height - 0.5) * -9)
    },
    { signal },
  )
  visual.addEventListener(
    'pointerleave',
    () => {
      turn_y(0)
      turn_x(0)
    },
    { signal },
  )
}

/* Showcase: a 3D rig scrubbed by scroll plus HUD choreography on every step. */
function animate_showcase({ wide }: Conditions, signal: AbortSignal) {
  for (const showcase of all('[data-showcase]')) {
    const rig = showcase.querySelector<HTMLElement>('[data-rig]')
    const stage = showcase.querySelector('.stage')
    if (is_offscreen(showcase.querySelector('header')))
      gsap.from(showcase.querySelectorAll('header > *'), {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: showcase, start: 'top 75%', once: true },
      })
    if (rig && stage) {
      gsap.set(rig, { transformPerspective: 1400 })
      gsap
        .timeline({
          scrollTrigger: { trigger: stage, start: 'top 80%', end: 'bottom bottom', scrub: 0.8 },
        })
        .fromTo(
          rig,
          { rotationY: wide ? -24 : -10, rotationX: wide ? 12 : 6, scale: 0.86 },
          { rotationY: 0, rotationX: 0, scale: 1, ease: 'power2.out', duration: 0.25 },
        )
        .to(rig, { rotationY: wide ? 14 : 8, rotationX: -4, ease: 'none', duration: 0.75 })
      gsap.fromTo(
        showcase.querySelector('.aura'),
        { scale: 0.7, opacity: 0.4 },
        {
          scale: 1.1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: stage, start: 'top bottom', end: 'center center', scrub: 1 },
        },
      )
    }
    showcase.addEventListener(
      'showcase_step',
      (event) => {
        if (!(event instanceof CustomEvent)) return
        const { index, previous } = event.detail as StepDetail
        const direction = index > previous ? 1 : -1
        const layer = showcase.querySelector(`.layer[data-index="${index}"]`)
        const hud = showcase.querySelector(`.hud[data-index="${index}"]`)
        const card = showcase.querySelector(`.steps li[data-index="${index}"] .card`)
        const timeline = gsap.timeline({ defaults: { ease: 'expo.out', overwrite: 'auto' } })
        timeline
          .fromTo(
            layer,
            { yPercent: 8 * direction, scale: 1.08 },
            { yPercent: 0, scale: 1, duration: 0.8 },
          )
          .fromTo(
            showcase.querySelector('[data-island]'),
            { scaleX: 0.82, scaleY: 0.9 },
            { scaleX: 1, scaleY: 1, duration: 0.9, ease: 'elastic.out(1, 0.45)' },
            0,
          )
        if (hud) {
          timeline
            .fromTo(
              hud.querySelector('[data-hud="notice"]'),
              { y: -36, scale: 0.86, opacity: 0 },
              { y: 0, scale: 1, opacity: 1, duration: 0.85, ease: 'back.out(1.7)' },
              0.12,
            )
            .fromTo(
              hud.querySelector('[data-hud="chip"]'),
              { x: 40, scale: 0.7, opacity: 0 },
              { x: 0, scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(2)' },
              0.28,
            )
        }
        if (card) timeline.from(card.children, { y: 22 * direction, stagger: 0.05 }, 0)
      },
      { signal },
    )
  }
}

/* Detail pages: system parts, simulations and the next project reveal on scroll. */
function reveal_story() {
  const groups: [string, gsap.TweenVars][] = [
    ['.system .parts > li', { y: 40, opacity: 0, stagger: 0.09 }],
    ['[data-project-scene]', { y: 70, scale: 0.94, opacity: 0 }],
    ['.journey li > div', { y: 40, opacity: 0 }],
    ['[data-next] > *', { yPercent: 60, opacity: 0, stagger: 0.08 }],
  ]
  for (const [selector, vars] of groups) {
    for (const target of all(selector)) {
      const batch = 'stagger' in vars
      if (batch && target.previousElementSibling?.matches(selector)) continue
      const targets = batch ? all(selector, target.parentElement ?? document) : [target]
      if (!is_offscreen(target)) continue
      gsap.from(targets, {
        duration: 1,
        ease: 'expo.out',
        ...vars,
        scrollTrigger: { trigger: target, start: reveal_start, once: true },
      })
    }
  }
}

export function start_work_motion() {
  const media = gsap.matchMedia()
  media.add(
    { wide: '(min-width: 48rem)', fine: '(hover: hover) and (pointer: fine)' },
    (context) => {
      const controller = new AbortController()
      const conditions = context.conditions as Conditions
      animate_rows(controller.signal)
      if (conditions.fine) follow_preview(controller.signal)
      layer_covers(conditions, controller.signal)
      animate_hero(conditions, controller.signal)
      animate_showcase(conditions, controller.signal)
      reveal_story()
      return () => controller.abort()
    },
  )
  return () => media.revert()
}
