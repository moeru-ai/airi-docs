type ScrollOffset
  = | number
    | string
    | string[]
    | { selector: string | string[], padding: number }

/**
 * Returns how far below the top of the viewport a heading counts as "reached",
 * from the site's `scrollOffset` config. Sites without one fall back to the root
 * element's `scroll-padding-top`, which is also what places a heading after a jump.
 *
 * Source: https://github.com/vuejs/vitepress/blob/v2.0.0-alpha.17/src/client/app/utils.ts
 * NOTICE: VitePress exported this as `getScrollOffset` up to 2.0.0-alpha.19 and dropped it
 * from its public client API afterwards, so the theme keeps its own copy to build on
 * every VitePress 2 alpha.
 */
export function getScrollOffset(site: object): number {
  // NOTICE: VitePress 2.0.0-alpha.21 also removed the `scrollOffset` site option from its types,
  // so it is read loosely for sites that still set it on earlier alphas.
  let selector: ScrollOffset | undefined = (site as { scrollOffset?: ScrollOffset }).scrollOffset
  let padding = 24

  if (selector == null)
    return readScrollPaddingTop()

  if (typeof selector === 'object' && !Array.isArray(selector)) {
    padding = selector.padding
    selector = selector.selector
  }

  if (typeof selector === 'number')
    return selector

  if (typeof selector === 'string')
    return tryOffsetSelector(selector, padding)

  if (Array.isArray(selector)) {
    for (const candidate of selector) {
      const offset = tryOffsetSelector(candidate, padding)
      if (offset)
        return offset
    }
  }

  return 0
}

function tryOffsetSelector(selector: string, padding: number): number {
  const element = document.querySelector(selector)
  if (!element)
    return 0

  const bottom = element.getBoundingClientRect().bottom
  if (bottom < 0)
    return 0

  return bottom + padding
}

/**
 * Reads the root element's computed `scroll-padding-top` in pixels.
 *
 * NOTICE: VitePress 2.0.0-alpha.21 drops `scrollOffset` from the site data and scrolls to a hash with
 * `scrollIntoView({ block: 'start' })`, so a site that reserves space for a sticky header does it with
 * `scroll-padding-top`. Reading the same value keeps the active outline link on the heading the jump
 * landed on instead of the one above it.
 * Source: vitepress/dist/client/app/router.js `scrollTo` in 2.0.0-alpha.21
 */
function readScrollPaddingTop(): number {
  if (typeof document === 'undefined')
    return 0

  const value = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
  return Number.isFinite(value) ? value : 0
}
