import { gsap } from 'gsap'

function animate_portrait(hero: HTMLElement, signal: AbortSignal) {
  const poster = hero.querySelector<HTMLElement>('.poster')
  const replay = hero.querySelector<HTMLButtonElement>('.seal button')
  const track = hero.querySelector<SVGPathElement>('.orbit path')
  const satellite = hero.querySelector<SVGCircleElement>('[data-satellite]')
  if (!poster || !replay || !track || !satellite) return

  const length = track.getTotalLength()
  const position = { distance: 0 }
  const orbit = gsap.timeline({ paused: true })
  const lines = hero.querySelectorAll<SVGPathElement>('.orbit path:nth-child(-n+2)')
  for (const line of lines) {
    const distance = line.getTotalLength()
    orbit.fromTo(
      line,
      { strokeDasharray: distance, strokeDashoffset: distance },
      {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: 'power2.inOut',
        clearProps: 'strokeDasharray,strokeDashoffset',
      },
      0,
    )
  }
  orbit
    .to(
      position,
      {
        distance: length,
        duration: 1.05,
        ease: 'power2.inOut',
        onUpdate: () => {
          const point = track.getPointAtLength(position.distance)
          satellite.setAttribute('cx', String(point.x))
          satellite.setAttribute('cy', String(point.y))
        },
      },
      0,
    )
    .to(satellite, { opacity: 1, duration: 0.12 }, 0.04)
    .to(satellite, { opacity: 0, duration: 0.16 }, 0.91)
    .fromTo(
      hero.querySelector('.orbit path:last-of-type'),
      { svgOrigin: '454 225', rotation: -100, scale: 0.1 },
      { rotation: 0, scale: 1, duration: 0.55, ease: 'back.out(2)' },
      0.68,
    )
    .fromTo(
      replay,
      { rotation: -135, scale: 0.6 },
      { rotation: 0, scale: 1, duration: 0.65, ease: 'back.out(1.7)' },
      0,
    )

  replay.hidden = false
  replay.addEventListener('click', () => orbit.restart(), { signal })
  signal.addEventListener(
    'abort',
    () => {
      replay.hidden = true
    },
    { once: true },
  )
  if (window.scrollY < hero.offsetHeight && !location.hash) {
    gsap.from(hero.querySelectorAll('.word'), {
      yPercent: 16,
      rotation: 1.5,
      stagger: 0.09,
      duration: 0.7,
      ease: 'power3.out',
      clearProps: 'transform',
    })
    gsap.from(poster, {
      rotation: -6,
      scale: 0.95,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform',
    })
    orbit.play()
  } else orbit.progress(1)

  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const layer = hero.querySelector<SVGSVGElement>('.orbit')
  if (!layer) return
  const shift_x = gsap.quickTo(layer, 'x', { duration: 0.45, ease: 'power3.out' })
  const shift_y = gsap.quickTo(layer, 'y', { duration: 0.45, ease: 'power3.out' })
  let bounds: DOMRect
  poster.addEventListener(
    'pointerenter',
    () => {
      bounds = poster.getBoundingClientRect()
    },
    { signal },
  )
  poster.addEventListener(
    'pointermove',
    (event) => {
      if (!bounds || event.pointerType !== 'mouse') return
      shift_x(((event.clientX - bounds.left) / bounds.width - 0.5) * 18)
      shift_y(((event.clientY - bounds.top) / bounds.height - 0.5) * 24)
    },
    { signal },
  )
  poster.addEventListener(
    'pointerleave',
    () => {
      shift_x(0)
      shift_y(0)
    },
    { signal },
  )
}

function draw_service(article: HTMLElement) {
  const shapes = article.querySelectorAll<SVGGeometryElement>('.art svg > *')
  gsap.fromTo(
    shapes,
    {
      strokeDasharray: (_: number, shape: SVGGeometryElement) => shape.getTotalLength(),
      strokeDashoffset: (_: number, shape: SVGGeometryElement) => shape.getTotalLength(),
    },
    {
      strokeDashoffset: 0,
      stagger: 0.075,
      duration: 0.74,
      ease: 'power2.inOut',
      clearProps: 'strokeDasharray,strokeDashoffset',
    },
  )
}

function reveal(target: HTMLElement, signal: AbortSignal) {
  switch (target.dataset.motion) {
    case 'service':
      draw_service(target)
      break
    case 'skills':
      gsap.from(target.querySelectorAll('li'), {
        scale: 0.86,
        y: 12,
        opacity: 0.35,
        stagger: 0.052,
        duration: 0.5,
        ease: 'back.out(1.45)',
        clearProps: 'transform,opacity',
      })
      break
    case 'signature':
      gsap.fromTo(
        target,
        { yPercent: 38, rotation: -9 },
        { yPercent: 0, rotation: -4, duration: 0.88, ease: 'power3.out', clearProps: 'transform' },
      )
      break
    case 'calendar':
      gsap.fromTo(
        target.querySelector('.sweep'),
        { xPercent: -110, opacity: 1 },
        { xPercent: 570, duration: 1.15, ease: 'power2.inOut', clearProps: 'transform,opacity' },
      )
      break
    case 'project':
      gsap.from(target.querySelector('summary strong'), {
        x: -18,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform',
      })
      if (target instanceof HTMLDetailsElement) setup_cover(target, signal)
  }
}

function setup_cover(project: HTMLDetailsElement, signal: AbortSignal) {
  const image = project.querySelector('img')
  if (!image) return
  const cover = gsap.fromTo(
    image,
    { scale: 0.94, rotation: -2, opacity: 0.45 },
    {
      scale: 1,
      rotation: 0,
      opacity: 1,
      duration: 0.62,
      ease: 'power3.out',
      paused: true,
      immediateRender: false,
      clearProps: 'transform,opacity',
    },
  )
  if (project.open) cover.play()
  project.addEventListener(
    'toggle',
    () => {
      if (project.open) cover.restart()
    },
    { signal },
  )
}

export function start_motion() {
  const controller = new AbortController()
  const { signal } = controller
  const context = gsap.context(() => {
    const hero = document.querySelector<HTMLElement>('[data-motion="hero"]')
    if (hero) animate_portrait(hero, signal)
  })
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const target = entry.target
        if (!entry.isIntersecting || !(target instanceof HTMLElement) || signal.aborted) continue
        observer.unobserve(target)
        context.add(() => reveal(target, signal))
      }
    },
    { threshold: 0.12 },
  )
  document
    .querySelectorAll('[data-motion]:not([data-motion="hero"])')
    .forEach((target) => observer.observe(target))

  // The calendar may arrive later than the server-rendered sections.
  const github = document.querySelector('#github')
  if (github && !github.querySelector('[data-motion="calendar"]')) {
    const mounted = new MutationObserver(() => {
      const calendar = github.querySelector('[data-motion="calendar"]')
      if (!calendar) return
      mounted.disconnect()
      observer.observe(calendar)
    })
    mounted.observe(github, { subtree: true, childList: true })
    signal.addEventListener('abort', () => mounted.disconnect(), { once: true })
  }
  return () => {
    controller.abort()
    observer.disconnect()
    context.revert()
  }
}
