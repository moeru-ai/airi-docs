<script setup lang="ts">
// A numbered list of steps joined by a vertical line. Each child is a `<Step>`.
</script>

<template>
  <ol
    :class="[
      'not-prose',
      '[counter-reset:airi-step]',
      'mt-[1.75rem]!',
      'mb-8!',
      'mx-0',
      'p-0',
      'list-none',
    ]"
  >
    <slot />
  </ol>
</template>
