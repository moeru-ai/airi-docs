<script setup lang="ts">
import type { GlossaryTerm } from '.'

import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { pageLocale, resolveTermLinks } from './links'

const props = withDefaults(defineProps<{
  term: GlossaryTerm
  relativePath: string
  links?: boolean
}>(), {
  links: true,
})

const emit = defineEmits<{
  navigate: []
}>()

const { t } = useI18n()

const locale = computed(() => pageLocale(props.relativePath))
const resolved = computed(() => props.links ? resolveTermLinks(props.term, props.relativePath) : [])

const linkIcons = {
  guide: 'i-lucide-book-open',
  config: 'i-lucide-sliders-horizontal',
  reference: 'i-lucide-file-text',
} as const
</script>

<template>
  <div>
    <p :class="['m-0', 'text-[0.75rem]', 'font-semibold', 'text-[hsl(var(--muted-foreground))]']">
      {{ t(`docs.glossary.kinds.${term.kind}`) }}
    </p>
    <p :class="['mt-1', 'mb-0', 'mx-0']">
      {{ term.summary[locale] }}
    </p>
    <ul v-if="resolved.length" :class="['flex', 'flex-wrap', 'gap-1.5', 'mt-3', 'mb-0', 'mx-0', 'p-0', 'list-none']">
      <li v-for="link in resolved" :key="link.kind" class="m-0!">
        <a
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noreferrer' : undefined"
          :class="[
            'inline-flex',
            'items-center',
            'gap-1.5',
            'py-1',
            'px-2.5',
            'rounded-full',
            'bg-[hsl(var(--muted))]',
            'text-[hsl(var(--foreground))]',
            'text-[0.8125rem]',
            'font-medium',
            'no-underline',
            'transition-[background-color,color]',
            'duration-150',
            'ease-[ease]',
            'hover:bg-[hsl(var(--primary)/0.16)]',
            'hover:text-primary',
            'focus-visible:[outline:2px_solid_hsl(var(--primary))]',
            'focus-visible:outline-offset-2',
            'motion-reduce:transition-none',
          ]"
          @click="emit('navigate')"
        >
          <span :class="linkIcons[link.kind]" aria-hidden="true" />
          <span>{{ t(`docs.glossary.links.${link.kind}`) }}</span>
          <span v-if="link.external" :class="['i-lucide-arrow-up-right', 'opacity-60']" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </div>
</template>
