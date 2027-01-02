import type { MarkdownOptions } from 'vitepress'

type MarkdownRenderer = Parameters<NonNullable<MarkdownOptions['config']>>[0]

/**
 * Wraps every Markdown table in `<div class="airi-table">`. The wrapper provides the rounded
 * frame and horizontal scroll on narrow screens, so the table itself can stay `display: table`
 * with `width: 100%` and fill the frame. A table that scrolls by itself must be `display: block`,
 * which leaves its rows as wide as their content instead of filling the frame.
 */
export function tableFrames(md: MarkdownRenderer) {
  md.renderer.rules.table_open = (tokens, index, options, _env, self) =>
    `<div class="airi-table">${self.renderToken(tokens, index, options)}`
  md.renderer.rules.table_close = (tokens, index, options, _env, self) =>
    `${self.renderToken(tokens, index, options)}</div>\n`
}
