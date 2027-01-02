<script setup lang="ts">
import { TabsContent } from 'reka-ui'

defineProps<{
  /** Matches one of the `labels` on the enclosing `<VariantTabs>`. */
  label: string
}>()
</script>

<template>
  <TabsContent
    :value="label"
    :class="[
      '[&>:first-child]:mt-3',
      '[&[hidden]]:hidden',
    ]"
  >
    <slot />
  </TabsContent>
</template>
