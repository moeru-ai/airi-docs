export type OgLocale = 'en' | 'zh-Hans'
export type CardVariant = 'iru' | 'summer'

const sectionLabels: Record<OgLocale, Record<string, string>> = {
  'en': {
    'about': 'About',
    'blog': 'Blog',
    'brand': 'Brand Kit',
    'docs/chronicles': 'Chronicles',
    'docs/contributing': 'Developer Guide',
    'docs/contributing/design-guidelines': 'Design Guidelines',
    'docs/integrations': 'Integration Services',
    'docs/manual': 'Manual',
    'docs/manual/config': 'Configuration',
    'docs/manual/config/providers/artistry': 'Artistry Providers',
    'docs/manual/config/providers/consciousness': 'Chat Providers',
    'docs/manual/config/providers/speech': 'Speech Providers',
    'docs/manual/config/providers/transcription': 'Transcription Providers',
    'docs/manual/tamagotchi': 'Desktop',
    'docs/manual/web': 'Web',
    'docs/overview': 'Overview',
    'lite': 'AIRI Lite',
    'references/research': 'Research',
  },
  'zh-Hans': {
    'about': '关于',
    'blog': '博客 / 开发日志',
    'brand': '品牌资源',
    'docs/chronicles': '编年史',
    'docs/contributing': '开发者指南',
    'docs/contributing/design-guidelines': '设计指南',
    'docs/integrations': '集成服务',
    'docs/manual': '用户手册',
    'docs/manual/config': '配置',
    'docs/manual/config/providers/artistry': '艺术创作服务商',
    'docs/manual/config/providers/consciousness': '聊天服务商',
    'docs/manual/config/providers/speech': '语音合成服务商',
    'docs/manual/config/providers/transcription': '语音识别服务商',
    'docs/manual/tamagotchi': '桌面端',
    'docs/manual/web': '网页端',
    'docs/overview': '概览',
    'lite': 'AIRI Lite',
    'references/research': '研究参考',
  },
}

/**
 * Computes human-readable breadcrumb segments for an OG card from a locale-relative page path,
 * e.g. `docs/manual/config/providers/consciousness/openai` -> `['Manual', 'Configuration', 'Chat Providers']`.
 */
export function trailOf(path: string, locale: OgLocale, category?: string): string[] {
  const labels = sectionLabels[locale]
  const parts = path.split('/').filter(Boolean)
  const dirParts = parts.at(-1) === 'index' ? parts.slice(0, -1) : parts.slice(0, -1)

  const trail: string[] = []
  for (let i = 0; i < dirParts.length; i++) {
    const key = dirParts.slice(0, i + 1).join('/')
    const label = labels[key]
    if (label)
      trail.push(label)
  }

  if (category && !trail.includes(category))
    trail.push(category)

  return trail
}

/**
 * Selects the illustration layer shown on the right side of the card:
 * Blog posts and Chronicles use the vibrant seasonal artwork, while technical docs use Iru.
 */
export function variantOf(path: string): CardVariant {
  if (path.startsWith('blog/') || path.startsWith('docs/chronicles/'))
    return 'summer'

  return 'iru'
}

/**
 * Extracts a plain-text first paragraph from Markdown when frontmatter omits `description`
 * and `excerpt`. Drops frontmatter, Vue blocks, headings, alerts, raw tags, and inline markup.
 */
export function describePage(markdown: string): string {
  const body = markdown
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/^<(script|style)\b[^>]*>[\s\S]+?^<\/\1>/gm, '')

  const lines: string[] = []

  for (const line of body.split('\n')) {
    const text = line.trim()
    if (!text) {
      if (lines.length)
        break
      continue
    }

    if (/^(?:[#<>]|[-*+] |\d+\. |:::|\[!)/.test(text)) {
      if (lines.length)
        break
      continue
    }

    if (/^(?:```|~~~|\|)/.test(text))
      break

    lines.push(text)
  }

  return lines.join(' ')
    .replace(/<[^>]+>/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__|\*|_)(\S(?:.*?\S)?)\1/g, '$2')
    .replace(/\s+/g, ' ')
    .trim()
}
