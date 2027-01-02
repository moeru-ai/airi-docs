import type { TermTone } from './types'

/** Maps a glossary tone onto its CSS variable class in `./tones.css`. */
export function toneVarsClass(tone: TermTone): string {
  return `airi-tone-${tone}`
}
