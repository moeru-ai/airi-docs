// Adapted from rc/docs and `@nolebase/vitepress-plugin-og-image`, rendered with Takumi.

import type { HeadConfig, SiteConfig, TransformContext } from 'vitepress'

import type { Card } from './card'
import type { OgLocale } from './page'

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

import { cardHeight, cardWidth, createCardRenderer } from './card'
import { describePage, trailOf, variantOf } from './page'

export interface OgImageOptions {
  /** Absolute public base URL of the docs site (e.g. `https://airi.moeru.ai/docs/`). */
  siteURL: string
  /** Static fallback OG image URL for locales/pages that do not render a dynamic card. */
  fallbackImage: string
  /** Default title used when a page sets none. */
  fallbackTitle: string
  /** Default description used when a page sets none. */
  fallbackDescription: string
  /** Absolute path to the VitePress `srcDir` (`content/`). */
  srcDir: string
}

/** Output path of a generated card under VitePress `outDir`, e.g. `og/en/docs/overview/index.jpg`. */
function cardPath(relativePath: string): string {
  return `og/${relativePath.replace(/\.md$/, '.jpg')}`
}

/**
 * Generates per-page OpenGraph cards during `vitepress build` using `takumi-js`.
 *
 * NOTICE: currently generates dynamic cards for `en` and `zh-Hans`, where bundled fonts
 * (`Allo` + `LXGW 975 Yuan SC`) cover every glyph reliably in headless CI containers.
 * Other locales (`ja`, `ko`, `zh-Hant`) and home pages cleanly fall back to `fallbackImage`.
 */
export function ogImage(options: OgImageOptions) {
  const siteURL = options.siteURL.replace(/\/+$/, '')
  const cards = new Map<string, Card>()

  async function cardOf({ pageData }: TransformContext): Promise<Card | undefined> {
    const [locale, ...rest] = pageData.relativePath.replace(/\.md$/, '').split('/')
    if (locale !== 'en' && locale !== 'zh-Hans')
      return undefined

    const frontmatter = pageData.frontmatter
    if (frontmatter.layout === 'home')
      return undefined

    const title = (frontmatter.title as string | undefined) || pageData.title
    if (!title)
      return undefined

    const path = rest.join('/')
    const rawDescription = (frontmatter.description as string | undefined)
      || (frontmatter.excerpt as string | undefined)
      || describePage(await readFile(join(options.srcDir, pageData.filePath), 'utf8'))

    const category = typeof frontmatter.category === 'string' ? frontmatter.category : undefined

    return {
      trail: trailOf(path, locale as OgLocale, category),
      title: title.trim(),
      description: rawDescription.replace(/\s+/g, ' ').trim(),
      variant: variantOf(path),
    }
  }

  return {
    async transformHead(context: TransformContext): Promise<HeadConfig[]> {
      const card = await cardOf(context)
      const title = card?.title || context.pageData.title || options.fallbackTitle
      const description = card?.description
        || (context.pageData.frontmatter.description as string | undefined)
        || options.fallbackDescription

      if (card) {
        cards.set(context.pageData.relativePath, card)
        const image = `${siteURL}/${cardPath(context.pageData.relativePath)}`

        return [
          ['meta', { property: 'og:title', content: title }],
          ['meta', { property: 'og:description', content: description }],
          ['meta', { property: 'og:image', content: image }],
          ['meta', { property: 'og:image:width', content: String(cardWidth) }],
          ['meta', { property: 'og:image:height', content: String(cardHeight) }],
          ['meta', { name: 'twitter:title', content: title }],
          ['meta', { name: 'twitter:description', content: description }],
          ['meta', { name: 'twitter:image', content: image }],
          ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
        ]
      }

      return [
        ['meta', { property: 'og:title', content: title }],
        ['meta', { property: 'og:description', content: description }],
        ['meta', { property: 'og:image', content: options.fallbackImage }],
        ['meta', { name: 'twitter:title', content: title }],
        ['meta', { name: 'twitter:description', content: description }],
        ['meta', { name: 'twitter:image', content: options.fallbackImage }],
        ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ]
    },

    async buildEnd(siteConfig: SiteConfig) {
      if (cards.size === 0)
        return

      const renderCard = await createCardRenderer()
      const queue = [...cards]
      const started = performance.now()

      await Promise.all(Array.from({ length: 4 }, async () => {
        for (let next = queue.shift(); next; next = queue.shift()) {
          const [relativePath, card] = next
          const file = join(siteConfig.outDir, cardPath(relativePath))
          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, await renderCard(card))
        }
      }))

      const seconds = ((performance.now() - started) / 1000).toFixed(1)
      console.info(`[og-image] Rendered ${cards.size} cards in ${seconds}s`)
    },
  }
}
