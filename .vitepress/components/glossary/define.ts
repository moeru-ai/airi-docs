import type { GlossaryTerm, Localized, TermFamily, TermKind } from './types'

export interface TermEntry extends Omit<GlossaryTerm, 'kind' | 'family' | 'name' | 'aliases' | 'icon'> {
  name: string | Localized<string>
  aliases?: Partial<Localized<string[]>>
  icon?: string
}

export interface TermGroup {
  kind: TermKind
  family?: TermFamily
  icon?: string
}

export function defineTerms(group: TermGroup, entries: TermEntry[]): GlossaryTerm[] {
  return entries.map(({ name, aliases, icon, ...entry }) => {
    const termIcon = icon ?? group.icon
    if (!termIcon)
      throw new Error(`glossary: "${entry.id}" has no icon`)

    return {
      ...entry,
      kind: group.kind,
      ...(group.family ? { family: group.family } : {}),
      name: typeof name === 'string' ? { 'en': name, 'zh-Hans': name } : name,
      ...(aliases ? { aliases: { 'en': aliases.en ?? [], 'zh-Hans': aliases['zh-Hans'] ?? [] } } : {}),
      icon: termIcon,
    }
  })
}
