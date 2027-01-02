<script setup lang="ts">
/**
 * Renders a glossary term inline as a highlighted `<Peekable>` chip:
 *
 *   <AiriConsciousness />
 *   <AiriProvider>Providers</AiriProvider>
 *   <TechLive2D plain />
 *   <Term name="Consciousness" />
 */
import { useData } from 'vitepress'
import { computed } from 'vue'

import Peekable from '../shared/Peekable.vue'
import { findTerm, primaryTermLink, termTone } from '.'
import { pageLocale, resolveTermLink } from './links'
import TermDetails from './TermDetails.vue'
import TermIcon from './TermIcon.vue'
import TermName from './TermName.vue'
import { toneVarsClass } from './tones'

const props = defineProps<{
  name: string
  plain?: boolean
}>()

const { page } = useData()

const term = computed(() => findTerm(props.name))
if (import.meta.env.DEV && !term.value)
  console.warn(`[Term] Unknown glossary term "${props.name}" on ${page.value.relativePath}. Add it under .vitepress/components/glossary/terms/.`)

const locale = computed(() => pageLocale(page.value.relativePath))
const termName = computed(() => term.value?.name[locale.value] ?? props.name)
const href = computed(() => {
  if (!term.value || props.plain)
    return undefined

  const link = primaryTermLink(term.value)
  return link ? resolveTermLink(link, page.value.relativePath) : undefined
})
</script>

<template>
  <span v-if="!term"><slot>{{ termName }}</slot></span>
  <Peekable
    v-else
    :class="['airi-term', toneVarsClass(termTone(term)), 'text-[var(--airi-tone-text)]']"
    :href="href"
    :label="termName"
  >
    <TermIcon :term="term" class="airi-peek-icon" /><span><slot>{{ termName }}</slot></span>
    <template #peek="{ close }">
      <TermName :term="term" :name="termName" :class="['mb-1', 'text-[0.9375rem]']" />
      <TermDetails :term="term" :relative-path="page.relativePath" :links="!plain" @navigate="close?.()" />
    </template>
  </Peekable>
</template>
