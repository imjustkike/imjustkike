let is_loaded = false

/*
 * Loads GSAP only after the page has finished loading and only when the visitor
 * accepts motion. Every section stays complete and readable without it.
 */
export function load_work_motion() {
  if (is_loaded) return
  is_loaded = true
  const preference = matchMedia('(prefers-reduced-motion: no-preference)')
  let stop: (() => void) | undefined
  async function sync_motion() {
    if (!preference.matches) {
      stop?.()
      stop = undefined
      return
    }
    if (stop) return
    try {
      const { start_work_motion } = await import('./work_motion')
      if (preference.matches && !stop) stop = start_work_motion()
    } catch {
      // The optional animation bundle failed to load; content is unaffected.
    }
  }
  preference.addEventListener('change', sync_motion)
  if (document.readyState === 'complete') void sync_motion()
  else window.addEventListener('load', sync_motion, { once: true })
}
