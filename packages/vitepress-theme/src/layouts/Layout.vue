<script setup lang="ts">
import { useLocalStorage, useScroll } from '@vueuse/core'
import { MotionConfig } from 'motion-v'
import { TooltipProvider } from 'reka-ui'
import type { DefaultTheme } from 'vitepress'

import { Content, useData, useRoute, withBase } from 'vitepress'
import { computed, onMounted, toRefs, watch } from 'vue'
import { useI18n } from 'vue-i18n'

import Navbar from '../components/Navbar.vue'
import SearchTrigger from '../components/SearchTrigger.vue'
import Docs from './Docs.vue'
import Showcase from './Showcase.vue'

import { useHighlightTargetedHeading } from '../composables/highlight-targeted-heading'
import { themeColorFromValue, useThemeColor } from '../composables/theme-color'

const { site, theme, frontmatter, lang, isDark } = useData<DefaultTheme.Config>()
const route = useRoute()

const { locale } = useI18n()
const { arrivedState } = useScroll(globalThis.window)

const { top } = toRefs(arrivedState)
/**
 * `logo` takes the same shapes as the VitePress default theme: a path, `{ src }`,
 * or `{ light, dark }` for a logo per color scheme.
 */
const logo = computed(() => {
  const value = theme.value.logo
  if (value == null)
    return undefined
  if (typeof value === 'string')
    return { light: value, dark: value, alt: undefined }
  if ('src' in value)
    return { light: value.src, dark: value.src, alt: value.alt }

  return { light: value.light, dark: value.dark, alt: value.alt }
})
const title = computed(() => site.value.title)
/** `siteTitle: false` hides the title next to the logo, for logos that already spell the name. */
const siteTitle = computed(() => theme.value.siteTitle === false ? undefined : (theme.value.siteTitle || title.value))
/**
 * The logo links to the current locale's home. Sites whose locale homes do not live
 * under `/<lang>/` set `logoLink`, as in the VitePress default theme.
 */
const logoLink = computed(() => {
  const value = theme.value.logoLink
  if (typeof value === 'string')
    return value
  if (value?.link)
    return value.link

  return withBase(`/${lang.value}/`)
})
const layout = computed(() => frontmatter.value.layout)
const isHome = computed(() => layout.value === 'home')

const { updateThemeColor } = useThemeColor(themeColorFromValue({ light: 'rgb(255 255 255)', dark: 'rgb(18 18 18)' }))
watch(isDark, () => updateThemeColor(), { immediate: true })
watch(route, () => updateThemeColor(), { immediate: true })
onMounted(() => updateThemeColor())

const shouldReduceMotion = useLocalStorage('docs:settings/reduce-motion', false)

useHighlightTargetedHeading(shouldReduceMotion)

watch(lang, () => locale.value = lang.value, { immediate: true })
</script>

<template>
  <TooltipProvider>
    <MotionConfig :reduced-motion="shouldReduceMotion ? 'always' : 'user'">
      <div class="h-full min-h-screen flex flex-col items-center font-sans-rounded">
        <header
          class="sticky top-0 z-20 h-[68px] w-full py-4 transition-all duration-500"
          :class="[
            top && !isHome ? 'bg-transparent backdrop-blur-0' : 'bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/90',
          ]"
        >
          <div class="mx-auto max-w-[1440px] flex items-center justify-between px-6">
            <div class="w-full flex items-center justify-between gap-8 md:justify-normal">
              <a
                :href="logoLink"
                class="flex translate-y--1 items-center gap-2"
              >
                <template v-if="logo">
                  <img
                    class="w-6 dark:hidden md:w-9"
                    :alt="logo.alt ?? `${title} logo`"
                    :src="logo.light"
                  >
                  <img
                    class="hidden w-6 dark:block md:w-9"
                    :alt="logo.alt ?? `${title} logo`"
                    :src="logo.dark"
                  >
                </template>
                <span v-if="siteTitle" class="translate-y-1 text-xl font-bold font-sans-rounded md:text-2xl">{{ siteTitle }}</span>
              </a>
              <SearchTrigger />
            </div>

            <Navbar />
          </div>
        </header>

        <div v-if="layout === 'home'" class="w-full flex flex-1 flex-col justify-between">
          <main h-full w-full flex flex-1 flex-col justify-between>
            <slot name="home" />
          </main>
        </div>

        <div v-else-if="layout === 'showcase'" class="h-full max-w-[1440px] w-full grow">
          <Showcase />
        </div>

        <!-- Full-width Markdown content, the page renders its own layout -->
        <main v-else-if="layout === 'page'" class="w-full grow">
          <Content />
        </main>

        <div v-else class="h-full max-w-[1440px] w-full grow">
          <Docs>
            <template #doc-backdrop>
              <slot name="doc-backdrop" />
            </template>
          </Docs>
        </div>
      </div>
    </MotionConfig>
  </TooltipProvider>
</template>
