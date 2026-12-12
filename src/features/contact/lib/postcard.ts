import { gsap } from 'gsap'

export function animate_postcard() {
  const path = document.querySelector<SVGPathElement>('#flight')
  const plane = document.querySelector<SVGGElement>('[data-plane]')
  const trace = document.querySelector<SVGUseElement>('[data-trace]')
  const replay = document.querySelector<HTMLButtonElement>('[data-replay]')
  if (!path || !plane || !trace || !replay) return
  const length = path.getTotalLength()
  const original = plane.getAttribute('transform') ?? ''
  const travel = { distance: 0 }
  const move = () => {
    const point = path.getPointAtLength(travel.distance)
    const next = path.getPointAtLength(travel.distance + 1)
    const prev = path.getPointAtLength(travel.distance - 1)
    const angle = (Math.atan2(next.y - prev.y, next.x - prev.x) * 180) / Math.PI
    plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`)
    trace.style.strokeDashoffset = String(length - travel.distance)
  }
  trace.style.strokeDasharray = String(length)
  move()
  const flight = gsap
    .timeline()
    .from('[data-city]', {
      y: 32,
      opacity: 0,
      duration: 0.72,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
    .to(travel, { distance: length, duration: 2.9, ease: 'power1.inOut', onUpdate: move }, 0.05)
  const play = () => flight.restart()
  replay.hidden = false
  replay.addEventListener('click', play)
  return () => {
    flight.revert()
    plane.setAttribute('transform', original)
    trace.style.removeProperty('stroke-dasharray')
    trace.style.removeProperty('stroke-dashoffset')
    replay.hidden = true
    replay.removeEventListener('click', play)
  }
}
