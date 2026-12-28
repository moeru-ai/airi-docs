import type { Ref } from 'vue'

import type { ThemeConfig } from '../config'

import { useEventListener } from '@vueuse/core'
import { inBrowser, onContentUpdated, useData, useRoute } from 'vitepress'
import { onMounted } from 'vue'

const highlightClass = 'airi-targeted-heading'
const staticHighlightClass = 'airi-targeted-heading-static'
const headingTags = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6'])

/**
 * Returns the heading the URL hash points at, or `null` when the hash is empty,
 * malformed, or points at something that is not a heading.
 */
function findTargetedHeading(hash: string): HTMLElement | null {
  if (!hash || hash === '#')
    return null

  let id: string
  try {
    // Headings of non-Latin locales have percent-encoded ids in the URL.
    id = decodeURIComponent(hash.slice(1))
  }
  catch {
    return null
  }

  const element = document.getElementById(id)
  if (!element || !headingTags.has(element.tagName))
    return null

  return element
}

/**
 * Briefly highlights the heading the URL hash points at, after the page scrolled to it,
 * so the reader sees where an anchor link landed.
 *
 * It runs on the first load, on SPA route changes, on hash changes, and when the
 * link to the hash that is already in the URL is clicked again. Sites turn it off
 * with `themeConfig.highlightTargetedHeading: false`. The look comes from
 * `styles/highlight-targeted-heading.css`.
 *
 * Source: https://github.com/nolebase/integrations/blob/e7a81af023191b778e3175d8a983c499bfb22da2/packages/vitepress-plugin-highlight-targeted-heading/src/client/components/HighlightTargetedHeading.vue
 * NOTICE: unlike the nolebase plugin, it waits for the page content to mount instead of
 * `nextTick` after a route change, because `layouts/Docs.vue` swaps the article only after
 * the leaving one finished its exit animation, and it also handles a click on the hash
 * that is already in the URL, which does not fire `hashchange`.
 *
 * @param reduceMotion The theme "reduce motion" setting. With it, or with the
 * `prefers-reduced-motion` media query, the highlight shows without animation.
 */
export function useHighlightTargetedHeading(reduceMotion: Ref<boolean>) {
  const { theme } = useData<ThemeConfig>()
  const route = useRoute()

  let lastHeading: HTMLElement | null = null
  let lastPath: string | null = null

  function highlight() {
    if (!inBrowser || theme.value.highlightTargetedHeading === false)
      return

    const heading = findTargetedHeading(window.location.hash)
    if (!heading)
      return

    if (lastHeading && lastHeading !== heading)
      lastHeading.classList.remove(highlightClass, staticHighlightClass)

    lastHeading = heading
    lastPath = route.path

    heading.classList.remove(highlightClass, staticHighlightClass)
    // NOTICE: reading layout between removing and adding the class restarts the CSS
    // animation, so clicking the same anchor again replays the highlight.
    void heading.offsetWidth
    heading.classList.add(highlightClass)
    if (reduceMotion.value)
      heading.classList.add(staticHighlightClass)
  }

  // Both the animated and the static highlight end with `animationend`, so the
  // heading never keeps the class, and `:hover` or a later highlight start clean.
  useEventListener(globalThis.document, 'animationend', (event: AnimationEvent) => {
    const target = event.target as HTMLElement | null
    if (target?.classList.contains(highlightClass) && event.animationName.startsWith('airi-targeted-heading'))
      target.classList.remove(highlightClass, staticHighlightClass)
  })

  onMounted(highlight)

  // The VitePress router fires `hashchange` for links to another hash on the same
  // page, and the browser fires it on back and forward between hashes.
  useEventListener(globalThis.window, 'hashchange', highlight)

  // NOTICE: a link to the hash that is already in the URL fires no `hashchange`;
  // VitePress only scrolls to it again. The router handles the click in the capture
  // phase and changes the URL asynchronously, so here `location` still holds the URL
  // from before the click, and a link to another hash is left to `hashchange`.
  useEventListener(globalThis.window, 'click', (event: MouseEvent) => {
    if (event.button !== 0 || event.ctrlKey || event.shiftKey || event.altKey || event.metaKey)
      return

    const link = (event.target as Element | null)?.closest?.('a')
    const href = link?.getAttribute('href')
    if (!link || !href?.includes('#') || link.hasAttribute('target'))
      return

    const url = new URL(href, link.baseURI)
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash !== window.location.hash)
      return

    // Runs after the router scrolled to the heading, which it does in a frame too.
    requestAnimationFrame(highlight)
  })

  // NOTICE: after a route change, the leaving article first renders the new page while it
  // fades out, then is replaced by the entering one (see `layouts/Docs.vue`), so the content
  // mounts twice. Highlighting again once the highlighted heading left the DOM moves the
  // highlight onto the heading the reader sees, and edits under HMR, which keep the heading
  // connected on the same path, do not replay it. The callback is only registered in the
  // browser, since server rendering never unmounts the layout to unregister it.
  if (inBrowser) {
    onContentUpdated(() => {
      if (lastPath === route.path && lastHeading?.isConnected)
        return

      highlight()
    })
  }
}
