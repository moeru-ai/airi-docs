<script setup lang="ts">
defineProps<{
  /** Minimum card width before the grid wraps, as a CSS length. */
  min?: string
}>()
</script>

<template>
  <div
    :class="[
      'not-prose',
      'grid',
      'grid-cols-[repeat(auto-fill,minmax(min(100%,var(--airi-card-min,15rem)),1fr))]',
      'gap-3',
      'mt-6',
      'mb-8',
    ]"
    :style="min ? { '--airi-card-min': min } : undefined"
  >
    <slot />
  </div>
</template>
