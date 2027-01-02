import type { ComputedRef } from 'vue'

import { useMediaQuery } from '@vueuse/core'

/** Breakpoint where inline previews switch from bottom drawers to desktop tooltips/popovers. */
export const MEDIA_DESKTOP = '(min-width: 768px)'

/**
 * Reports whether the viewport is at the `md` breakpoint or wider.
 * Returns `true` during SSR and hydration so server and client markup match before switching.
 */
export function useIsDesktop(): ComputedRef<boolean> {
  return useMediaQuery(MEDIA_DESKTOP, { ssrWidth: 768 })
}
