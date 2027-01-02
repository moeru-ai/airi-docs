import type { GlossaryTerm, TermTone } from './types'

import { airiTerms } from './terms/airi'
import { techTerms } from './terms/tech'
import { familyTones } from './types'

export type { GlossaryLocale, GlossaryTerm, Localized, TermFamily, TermKind, TermLink, TermLinks, TermTone } from './types'

export const glossaryTerms: GlossaryTerm[] = [
  ...airiTerms,
  ...techTerms,
]

export const termsByComponent = new Map<string, GlossaryTerm>(
  glossaryTerms.map(term => [term.component, term]),
)

const lookup = new Map<string, GlossaryTerm>()
for (const term of glossaryTerms) {
  const keys = [
    term.id,
    term.component,
    term.name.en,
    term.name['zh-Hans'],
    ...(term.aliases?.en ?? []),
    ...(term.aliases?.['zh-Hans'] ?? []),
  ]

  for (const key of keys)
    lookup.set(key.toLowerCase(), term)
}

export function findTerm(name: string): GlossaryTerm | undefined {
  return lookup.get(name.trim().toLowerCase())
}

export function termTone(term: GlossaryTerm): TermTone {
  if (term.tone)
    return term.tone
  if (term.family)
    return familyTones[term.family]

  return 'tech'
}

export function primaryTermLink(term: GlossaryTerm) {
  return term.links.guide ?? term.links.config ?? term.links.reference
}
