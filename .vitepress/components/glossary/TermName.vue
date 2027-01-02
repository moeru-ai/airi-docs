<script setup lang="ts">
import type { GlossaryTerm } from '.'

import { termTone } from '.'
import TermIcon from './TermIcon.vue'
import { toneVarsClass } from './tones'

defineProps<{
  term: GlossaryTerm
  name: string
}>()
</script>

<template>
  <span
    :class="[
      'inline-flex',
      'items-center',
      'gap-[0.375em]',
      'font-semibold',
      toneVarsClass(termTone(term)),
      'text-[var(--airi-tone-text)]',
    ]"
  >
    <TermIcon :term="term" /><span>{{ name }}</span>
  </span>
</template>
