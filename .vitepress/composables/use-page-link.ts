import type { MaybeRefOrGetter } from 'vue'

import { useData } from 'vitepress'
import { computed, toValue } from 'vue'

import { isExternalLink, resolveLink } from '../components/shared/resolveLink'

/** Returns a resolver that turns a Markdown-relative link into a published site URL. */
export function useLinkResolver(): (link: string) => string {
  const { page } = useData()

  return link => resolveLink(link, page.value.relativePath)
}

/** Resolves a component's `link` prop against the current page and reports whether it is external. */
export function usePageLink(link: MaybeRefOrGetter<string | undefined>) {
  const resolve = useLinkResolver()

  const href = computed(() => {
    const value = toValue(link)
    return value ? resolve(value) : undefined
  })

  const isExternal = computed(() => {
    const value = toValue(link)
    return !!value && isExternalLink(value)
  })

  return { href, isExternal }
}
