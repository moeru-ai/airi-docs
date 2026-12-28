import type { DefaultTheme } from 'vitepress'

interface ExtraThemeConfig {
  /**
   * Buttons of the home page, read by the site's own `home` component.
   */
  homepage?: HomePageConfig
  /**
   * Links shown in the "Community" block next to the outline.
   */
  community?: CommunityLinks
  /**
   * Briefly highlights the heading an anchor link or a URL hash lands on.
   *
   * @default true
   */
  highlightTargetedHeading?: boolean
}

export interface CommunityLinks {
  github?: string
  discord?: string
  sponsor?: string
}

interface HomePageConfig {
  buttons: ButtonItem[]
}

export interface ButtonItem extends Link {
  primary?: boolean
}

export interface Link {
  text?: string
  link?: string

  /**
   * VitePress intercepts `<a>` tag clicks for SPA navigation, which can cause routing errors for external links.<br/>
   * Adding a `target` attribute allows the browser to handle the navigation natively, avoiding this problem.
   *
   * See:<br/>
   * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#target<br/>
   * https://stackoverflow.com/questions/79348337/redirect-main-title-link-in-vitepress-to-my-personal-website/79386388#79386388
   */
  target?: string
}

/**
 * A sidebar item of the theme: a VitePress sidebar item that may also carry an icon.
 */
export interface SidebarItem extends Omit<DefaultTheme.SidebarItem, 'items'> {
  /**
   * Icon rendered before the text, in the sidebar and in the section tabs.
   *
   * Either an UnoCSS icon class such as `i-lucide-book-open` (compiled into the site CSS,
   * so the site must list it in its UnoCSS content), or an Iconify name such as
   * `lucide:book-open` (rendered by `@iconify/vue`, which loads the icon at runtime).
   */
  icon?: string
  items?: SidebarItem[]
}

export interface SidebarMulti {
  [path: string]: SidebarItem[] | { items: SidebarItem[], base: string }
}

export type ThemeConfig = Omit<DefaultTheme.Config, 'sidebar'> & ExtraThemeConfig & {
  sidebar?: SidebarItem[] | SidebarMulti
}
