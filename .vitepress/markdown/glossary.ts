import type { MarkdownOptions } from 'vitepress'

import { termsByComponent } from '../components/glossary/index'

type MarkdownRenderer = Parameters<NonNullable<MarkdownOptions['config']>>[0]

// Matches `<Airi...>` or `<Tech...>` component tags written in Markdown.
const tagName = String.raw`((?:Airi|Tech)[A-Z]\w*)\b`
const anyTag = new RegExp(`<${tagName}`, 'g')
const leadingTag = new RegExp(`^<${tagName}`)

/**
 * Validates glossary tags at build time:
 * - Warns when a tag names no registered glossary term (e.g. `<AiriSpeechs />`).
 * - Warns when a line starts with a glossary tag followed by bare text, which VitePress
 *   would split out of the surrounding paragraph.
 */
export function glossaryTags(md: MarkdownRenderer) {
  md.core.ruler.push('airi_glossary_tags', (state) => {
    const page = (state.env as { relativePath?: string } | undefined)?.relativePath ?? 'unknown page'
    const check = (html: string) => {
      for (const match of html.matchAll(anyTag)) {
        if (!termsByComponent.has(match[1]))
          console.warn(`[glossary] <${match[1]}> in ${page} names no glossary term. See .vitepress/components/glossary/terms/.`)
      }
    }

    state.tokens.forEach((token, index) => {
      if (token.type === 'html_block')
        check(token.content)

      if (token.type === 'html_inline') {
        check(token.content)
        const leading = leadingTag.exec(token.content)
        const next = state.tokens[index + 1]
        if (leading && next?.type === 'inline' && next.content.trim())
          console.warn(`[glossary] A line in ${page} starts with <${leading[1]}>, which splits its paragraph. Move the tag off the start of the line.`)
      }

      for (const child of token.children ?? []) {
        if (child.type === 'html_inline')
          check(child.content)
      }
    })
  })
}
