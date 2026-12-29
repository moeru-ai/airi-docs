<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed } from 'vue'

const props = defineProps<{
  /**
   * An UnoCSS icon class (`i-lucide-book-open`) or an Iconify name (`lucide:book-open`).
   */
  icon: string
}>()

// UnoCSS icon classes come from `presetIcons` and are compiled into the site CSS, so they
// render during SSR without a request. Other values go to `@iconify/vue`.
const isClass = computed(() => props.icon.startsWith('i-'))
</script>

<template>
  <span
    v-if="isClass"
    :class="icon"
    class="inline-block flex-none"
    aria-hidden="true"
  />
  <Icon
    v-else
    :icon="icon"
    class="flex-none"
    aria-hidden="true"
  />
</template>
