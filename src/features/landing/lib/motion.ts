import { gsap } from 'gsap'

function animate_portrait(hero: HTMLElement, signal: AbortSignal) {
  const replay = hero.querySelector<HTMLButtonElement>('.etching button')
  if (!replay) return
  const sequence = gsap.timeline({
    paused: true,
    defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
  })
  sequence
    .from(hero.querySelector('.portrait'), { scale: 1.04, duration: 1.15 })
    .from(
      hero.querySelectorAll('h1 span, .role span'),
      { yPercent: 16, opacity: 0, stagger: 0.07, duration: 0.72 },
      0,
    )
    .from(hero.querySelector('.role i'), { xPercent: -15, opacity: 0, duration: 0.65 }, 0.27)
    .from(
      hero.querySelectorAll('.etching ellipse'),
      { opacity: 0, stagger: 0.014, duration: 0.25 },
      0,
    )
  replay.hidden = false
  replay.addEventListener('click', () => sequence.restart(), { signal })
  signal.addEventListener(
    'abort',
    () => {
      replay.hidden = true
    },
    { once: true },
  )
  if (window.scrollY === 0 && !location.hash) sequence.play()
  else sequence.progress(1)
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

function reveal(target: HTMLElement) {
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
  }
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
        context.add(() => reveal(target))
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
