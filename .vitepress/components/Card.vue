<script setup lang="ts">
import type { CardSurface } from './card-classes'

import { computed } from 'vue'

import { usePageLink } from '../composables/use-page-link'
import {
  cardArrowClasses,
  cardBadgeClasses,
  cardHeadClasses,
  cardKindClasses,
  cardRootClasses,
  cardSurfaceClasses,
  cardTitleClasses,
} from './card-classes'

const props = withDefaults(defineProps<{
  /** One or more UnoCSS icon classes separated by spaces, e.g. `i-lucide-laptop`. */
  icon?: string
  title: string
  /** Relative Markdown path, absolute site path, or external URL. */
  link?: string
  /** Optional muted category label below the title. */
  kind?: string
  /** Optional short badge pills. */
  badges?: string[]
  surface?: CardSurface
}>(), {
  surface: 'soft',
})

const { href, isExternal } = usePageLink(() => props.link)
const icons = computed(() => props.icon?.split(/\s+/).filter(Boolean) ?? [])

const rootClasses = computed(() => [
  'airi-card',
  ...href.value ? ['is-link', 'group/card'] : [],
  ...cardRootClasses,
  ...cardSurfaceClasses[props.surface].rest,
  ...href.value ? cardSurfaceClasses[props.surface].link : [],
])
</script>

<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    :target="isExternal ? '_blank' : undefined"
    :rel="isExternal ? 'noreferrer' : undefined"
    :class="rootClasses"
  >
    <span :class="cardHeadClasses">
      <span
        v-if="icons.length"
        :class="[
          'inline-flex',
          'flex-none',
          'items-center',
          'justify-center',
          'gap-1',
          'min-w-5',
          'h-[1.375rem]',
          'text-[1.125rem]',
          'leading-none',
          'text-primary',
        ]"
        aria-hidden="true"
      >
        <span v-for="name in icons" :key="name" :class="name" />
      </span>
      <span :class="cardTitleClasses(!!href)">
        {{ title }}
        <template v-if="!kind">
          <span v-for="(label, index) in badges" :key="label" :class="cardBadgeClasses(index, true)">{{ label }}</span>
        </template>
      </span>
      <span v-if="href" :class="cardArrowClasses(isExternal)" aria-hidden="true" />
    </span>
    <span v-if="kind" :class="cardKindClasses">
      {{ kind }}
      <span v-for="(label, index) in badges" :key="label" :class="cardBadgeClasses(index, false)">{{ label }}</span>
    </span>
    <div
      v-if="$slots.default"
      :class="[
        'text-[0.875rem]',
        'leading-[1.6]',
        'text-muted-foreground',
        '[&_p]:m-0',
        '[&_p+p]:mt-2',
        '[&_code]:[font-size:0.8125rem]!',
      ]"
    >
      <slot />
    </div>
  </component>
</template>
