// Adapted from injeca Docs and rc/docs for a multi-locale VitePress site.
// Source: https://github.com/moeru-ai/injeca/blob/a361694ff67b4f2b2feb4b4cf0bf585e0f328a68/apps/docs/scripts/cjk-font.ts

import type { Plugin } from 'vite'

import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import subsetFont from 'subset-font'

const ID = 'virtual:cjk-font'

/** The family name that `uno.config.ts` places after the Latin fonts for `zh-Hans` pages. */
export const CJK_FONT_FAMILY = 'LXGW 975 Yuan SC'

const WEIGHTS = [400, 700] as const

const docsRoot = fileURLToPath(new URL('../..', import.meta.url))
const cacheDir = join(docsRoot, 'node_modules/.cache/cjk-font')
const require = createRequire(import.meta.url)

function fontPath(weight: number) {
  return require.resolve(`@proj-airi/font-lxgw-975yuan/files/LXGW975YuanSC-${weight}W.ttf`)
}

/**
 * Collects every Simplified Chinese source file whose characters appear on `zh-Hans` pages:
 * markdown content, site config/components/locales, and theme locale strings.
 */
function textFiles(): string[] {
  const roots = [
    { dir: join(docsRoot, 'content/zh-Hans'), pattern: /\.md$/ },
    { dir: join(docsRoot, '.vitepress'), pattern: /\.(?:ts|vue|ya?ml)$/ },
    { dir: join(docsRoot, 'packages/vitepress-theme/src/locales/zh-Hans'), pattern: /\.(?:ts|json|ya?ml)$/ },
  ]
  const skipped = new Set(['cache', 'dist', 'node_modules', 'public'])

  const files: string[] = []

  const walk = (dir: string, pattern: RegExp) => {
    if (!existsSync(dir))
      return

    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name)
      if (entry.isDirectory()) {
        if (!skipped.has(entry.name))
          walk(path, pattern)
      }
      else if (pattern.test(entry.name)) {
        files.push(path)
      }
    }
  }

  for (const { dir, pattern } of roots)
    walk(dir, pattern)

  return files
}

/**
 * Subsets LXGW 975 Yuan SC at build time to only the CJK characters present in the site's
 * Simplified Chinese sources. Each full TTF weight is ~15 MB; the subset woff2 is a few
 * hundred KB. Latin characters stay on Allo and DM Mono, and `uno.config.ts` scopes this
 * font stack to `:lang(zh-Hans)` so `ja`, `ko`, and `zh-Hant` keep their own script glyphs.
 */
export function cjkFont(): Plugin {
  return {
    name: 'airi-docs:cjk-font',
    resolveId: id => (id === ID ? `\0${ID}` : undefined),
    async load(id) {
      if (id !== `\0${ID}`)
        return

      const files = textFiles()
      for (const file of files)
        this.addWatchFile(file)

      // Characters outside Latin and basic punctuation: CJK radicals, ideographs, and full-width forms.
      const text = [...new Set(
        [...files.map(file => readFileSync(file, 'utf8')).join('')]
          .filter(char => char.codePointAt(0)! >= 0x2E80),
      )].sort().join('')

      mkdirSync(cacheDir, { recursive: true })
      const imports: string[] = []

      for (const weight of WEIGHTS) {
        const hash = createHash('sha256').update(`${weight}:${text}`).digest('hex').slice(0, 10)
        const path = join(cacheDir, `975-${weight}-${hash}.woff2`)
        try {
          readFileSync(path)
        }
        catch {
          writeFileSync(path, await subsetFont(readFileSync(fontPath(weight)), text, { targetFormat: 'woff2' }))
        }

        imports.push(`import w${weight} from ${JSON.stringify(`${path}?url`)}`)
      }

      return `${imports.join('\n')}
for (const [url, weight] of [${WEIGHTS.map(weight => `[w${weight}, '${weight}']`).join(', ')}])
  document.fonts.add(new FontFace(${JSON.stringify(CJK_FONT_FAMILY)}, \`url(\${url}) format('woff2')\`, { weight, display: 'swap' }))
`
    },
  }
}
