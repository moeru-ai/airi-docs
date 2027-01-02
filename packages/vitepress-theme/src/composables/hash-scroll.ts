import type { Router } from 'vitepress'

// How long to wait for the target to render, and to keep it in place while content above it
// settles. Both end early when the reader scrolls.
const FIND_TIMEOUT = 2000
const SETTLE_TIMEOUT = 2500

const READER_EVENTS = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const

let cancelPrevious: (() => void) | undefined

/**
 * Scrolls to the `#hash` target of the current URL once it exists, and keeps it at the top
 * while content above it changes height, until the reader scrolls or a few seconds pass.
 *
 * WORKAROUND: VitePress 2 alpha looks up the hash target one tick after the route changes,
 * before `Docs.vue`'s leaving article transition finishes and before client-only blocks
 * (such as diagrams or images) finish settling. The sidebar also calls `scrollIntoView` on
 * its active item, which can scroll the window away from the target.
 */
export function scrollToHashTarget() {
  cancelPrevious?.()
  const rawHash = globalThis.location?.hash.slice(1)
  if (!rawHash)
    return

  let id: string
  try {
    id = decodeURIComponent(rawHash)
  }
  catch {
    return
  }

  let frame = 0
  let observer: ResizeObserver | undefined
  let settleTimer: ReturnType<typeof setTimeout> | undefined
  const started = performance.now()

  const stop = () => {
    cancelAnimationFrame(frame)
    observer?.disconnect()
    clearTimeout(settleTimer)
    for (const type of READER_EVENTS)
      window.removeEventListener(type, stop)
    cancelPrevious = undefined
  }

  cancelPrevious = stop
  for (const type of READER_EVENTS)
    window.addEventListener(type, stop, { passive: true })

  const find = () => {
    const target = document.getElementById(id)
    if (!target) {
      if (performance.now() - started < FIND_TIMEOUT)
        frame = requestAnimationFrame(find)
      else
        stop()
      return
    }

    // `scroll-padding-top` on `html` keeps the target clear of the sticky header and topbar.
    const align = () => target.scrollIntoView({ block: 'start' })
    align()
    observer = new ResizeObserver(align)
    observer.observe(document.body)
    settleTimer = setTimeout(stop, SETTLE_TIMEOUT)
  }

  frame = requestAnimationFrame(find)
}

/** Runs `scrollToHashTarget` after each client-side navigation and after the first load. */
export function installHashScroll(router: Router) {
  if (typeof window === 'undefined')
    return

  const previous = router.onAfterRouteChange
  router.onAfterRouteChange = async (href) => {
    await previous?.(href)
    scrollToHashTarget()
  }
  window.addEventListener('load', scrollToHashTarget, { once: true })
}
