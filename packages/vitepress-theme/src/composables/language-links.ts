import { useData, useRoute } from 'vitepress'
import { computed } from 'vue'

/** Share page-specific translations across the desktop and mobile menus, falling back to site locales. */
export function useLanguageLinks() {
  const { site, lang, frontmatter } = useData()
  const route = useRoute()

  return computed(() => {
    const links = frontmatter.value.languageLinks as { text: string, link: string }[] | undefined
    return links ?? Object.values(site.value.locales).map(locale => ({
      text: locale.label,
      link: route.path.replace(`/${lang.value}/`, `/${locale.lang}/`),
    }))
  })
}
