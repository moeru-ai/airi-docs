export type GlossaryLocale = 'en' | 'zh-Hans'

export interface Localized<T> {
  'en': T
  'zh-Hans': T
}

export type TermKind = 'airi' | 'tech'

export type TermFamily
  = | 'surface'
    | 'module'
    | 'provider'
    | 'character'
    | 'model'
    | 'audio'
    | 'integration'

export type TermTone
  = | 'surface'
    | 'module'
    | 'provider'
    | 'character'
    | 'model'
    | 'audio'
    | 'integration'
    | 'tech'

export const familyTones: Record<TermFamily, TermTone> = {
  surface: 'surface',
  module: 'module',
  provider: 'provider',
  character: 'character',
  model: 'model',
  audio: 'audio',
  integration: 'integration',
}

export type TermLink = string | Localized<string>

export interface TermLinks {
  guide?: TermLink
  config?: TermLink
  reference?: TermLink
}

export interface GlossaryTerm {
  id: string
  /** Global Markdown component name, e.g. `AiriConsciousness` or `TechLive2D`. */
  component: string
  kind: TermKind
  family?: TermFamily
  tone?: TermTone
  name: Localized<string>
  aliases?: Localized<string[]>
  /** UnoCSS icon class (`i-lucide-*` or `i-mingcute-*`), written as a literal for safelisting. */
  icon: string
  summary: Localized<string>
  links: TermLinks
}
