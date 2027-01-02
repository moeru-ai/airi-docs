import { readFileSync } from 'node:fs'

import { presetAiriTheme, themeContentGlobs } from '@proj-airi/vitepress-theme/unocss'
import { defineConfig, transformerDirectives, transformerVariantGroup } from 'unocss'

// Glossary icons are rendered dynamically from data in `components/glossary/terms/`, so read
// those files as text and safelist every icon class they reference.
const glossaryDir = new URL('./.vitepress/components/glossary/terms/', import.meta.url)
const glossaryIcons = [...new Set(
  ['airi.ts', 'tech.ts']
    .map(file => readFileSync(new URL(file, glossaryDir), 'utf8'))
    .flatMap(text => text.match(/i-(?:lucide|mingcute)-[a-z0-9-]+/g) ?? []),
)]

export default defineConfig<object>({
  content: {
    filesystem: [
      '.vitepress/**/*.{js,ts,vue}',
      'content/**/*.md',
      'node_modules/@proj-airi/ui/src/components/form/select-tab/*.vue',
      'node_modules/@proj-airi/ui/src/components/layouts/link-group*.vue',
      ...themeContentGlobs,
    ],
  },
  safelist: [
    ...glossaryIcons,
  ],
  shortcuts: {
    'i-solar:alt-arrow-right-linear': 'i-lucide:chevron-right',
  },
  presets: [
    presetAiriTheme(),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
