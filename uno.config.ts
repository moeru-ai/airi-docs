import { presetAiriTheme, themeContentGlobs } from '@proj-airi/vitepress-theme/unocss'
import { defineConfig, transformerDirectives, transformerVariantGroup } from 'unocss'

// LXGW 975 Yuan SC, subsetted by `.vitepress/plugins/cjk-font.ts`, sits right after the Latin
// fonts only on Simplified Chinese (`zh-Hans`) pages so Latin text keeps Allo / DM Mono and
// Japanese, Korean, and Traditional Chinese pages keep their own script fallback fonts.
// NOTICE: kept as a literal instead of importing `CJK_FONT_FAMILY`, because the UnoCSS config
// loader would otherwise pull `subset-font` and its native dependencies on every config load.
const cjk = '"LXGW 975 Yuan SC"'
const emoji = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"'
const zhSans = `"Allo", ${cjk}, ui-sans-serif, system-ui, sans-serif, ${emoji}`
const zhMono = `"DM Mono", ${cjk}, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`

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
  shortcuts: {
    'i-solar:alt-arrow-right-linear': 'i-lucide:chevron-right',
  },
  presets: [
    presetAiriTheme(),
  ],
  preflights: [
    {
      getCSS: () => [
        `html:lang(zh-Hans),html:lang(zh-Hans) .font-sans,html:lang(zh-Hans) .font-sans-rounded,:lang(zh-Hans).font-sans,:lang(zh-Hans).font-sans-rounded{font-family:${zhSans};}`,
        `html:lang(zh-Hans) code,html:lang(zh-Hans) kbd,html:lang(zh-Hans) samp,html:lang(zh-Hans) pre,html:lang(zh-Hans) .font-mono,:lang(zh-Hans) code,:lang(zh-Hans) kbd,:lang(zh-Hans) samp,:lang(zh-Hans) pre{font-family:${zhMono};}`,
      ].join(''),
    },
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
