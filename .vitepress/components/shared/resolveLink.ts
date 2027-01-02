import { withBase } from 'vitepress'

const schemePattern = /^[a-z][a-z\d+.-]*:/i

/** Reports whether a link leaves the site (carries a URL scheme). */
export function isExternalLink(link: string): boolean {
  return schemePattern.test(link)
}

/**
 * Turns a Markdown-relative link prop into a clean published URL resolved against
 * the current page's `relativePath`. Absolute site paths, `#hash` fragments, and external
 * URLs are preserved cleanly.
 */
export function resolveLink(link: string, relativePath: string): string {
  if (isExternalLink(link) || link.startsWith('#'))
    return link
  if (link.startsWith('/'))
    return withBase(link)

  const [path = '', hash] = link.split('#', 2)
  const segments = relativePath.split('/').slice(0, -1)

  for (const segment of path.split('/')) {
    if (segment === '..')
      segments.pop()
    else if (segment !== '.' && segment !== '')
      segments.push(segment)
  }

  let url = `/${segments.join('/')}`.replace(/(?:README|index)\.md$/, '').replace(/\.md$/, '')
  if (path.endsWith('/') && !url.endsWith('/'))
    url += '/'

  return withBase(hash ? `${url}#${hash}` : url)
}
