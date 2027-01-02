<script setup lang="ts">
import type { GlossaryTerm } from '.'

defineProps<{
  term: GlossaryTerm
}>()
</script>

<template>
  <span :class="['airi-term-icon', 'inline-flex', 'flex-none', 'items-center', 'justify-center', 'w-[1em]', 'h-[1em]']" aria-hidden="true">
    <span :class="[term.icon, 'w-[1em]', 'h-[1em]']" />
  </span>
</template>
