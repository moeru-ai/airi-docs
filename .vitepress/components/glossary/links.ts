import type { GlossaryLocale, GlossaryTerm, TermLink, TermLinks } from './types'

import { withBase } from 'vitepress'

import { isExternalLink } from '../shared/resolveLink'

export type TermLinkKind = keyof TermLinks

export interface ResolvedTermLink {
  kind: TermLinkKind
  href: string
  external: boolean
}

const linkOrder: TermLinkKind[] = ['guide', 'config', 'reference']

/** Maps a VitePress `relativePath` to the glossary locale (`zh-Hans` or `en` fallback). */
export function pageLocale(relativePath: string): GlossaryLocale {
  return relativePath.startsWith('zh-Hans/') ? 'zh-Hans' : 'en'
}

/** Resolves a glossary link target against the current page's locale prefix. */
export function resolveTermLink(target: TermLink, relativePath: string): string {
  const locale = pageLocale(relativePath)
  const raw = typeof target === 'string' ? target : target[locale]
  if (isExternalLink(raw))
    return raw

  const [path = '', hash] = raw.split('#', 2)
  const clean = path.replace(/index\.md$/, '').replace(/\.md$/, '')
  const url = `/${locale}/${clean.replace(/^\/+/, '')}`

  return withBase(hash ? `${url}#${hash}` : url)
}

export function resolveTermLinks(term: GlossaryTerm, relativePath: string): ResolvedTermLink[] {
  const resolved: ResolvedTermLink[] = []

  for (const kind of linkOrder) {
    const target = term.links[kind]
    if (!target)
      continue

    const href = resolveTermLink(target, relativePath)
    resolved.push({
      kind,
      href,
      external: isExternalLink(href),
    })
  }

  return resolved
}
