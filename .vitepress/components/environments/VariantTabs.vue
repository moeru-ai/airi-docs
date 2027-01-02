<script setup lang="ts">
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { computed, ref } from 'vue'

import { sharedSelections } from './selections'

const props = defineProps<{
  /** Tab labels in order; the first label is selected initially. */
  labels: string[]
  /** Groups with the same name synchronize their active tab across the page. */
  group?: string
}>()

const local = ref<string>()

const selected = computed<string | undefined>({
  get: () => {
    const value = props.group ? sharedSelections[props.group] : local.value
    return value && props.labels.includes(value) ? value : props.labels[0]
  },
  set: (value) => {
    if (props.group)
      sharedSelections[props.group] = value
    else
      local.value = value
  },
})
</script>

<template>
  <TabsRoot
    v-model="selected"
    :class="['my-4']"
    :unmount-on-hide="false"
  >
    <TabsList
      :class="[
        'relative',
        'inline-flex flex-wrap gap-0.5',
        'max-w-full',
        'p-1',
        'rounded-xl',
        'bg-secondary/85 dark:bg-secondary/55',
      ]"
      :aria-label="group"
    >
      <TabsIndicator
        :class="[
          'absolute top-1 bottom-1 left-0',
          'w-[var(--reka-tabs-indicator-size)]',
          'rounded-lg',
          'bg-[hsl(var(--primary)/0.16)]',
          '[transform:translateX(var(--reka-tabs-indicator-position))]',
          '[transition:width_0.2s_ease,transform_0.2s_ease]',
          'motion-reduce:transition-none',
        ]"
      />
      <TabsTrigger
        v-for="label in labels"
        :key="label"
        :value="label"
        :class="[
          'relative z-1',
          'px-3 py-1.5',
          'rounded-lg',
          'border-0',
          'bg-transparent',
          'text-[0.875rem] font-medium',
          'text-muted-foreground',
          'data-[state=inactive]:hover:text-foreground',
          'data-[state=active]:text-primary',
          'cursor-pointer',
          '[transition:color_0.15s_ease]',
          'motion-reduce:transition-none',
          'focus-visible:[outline:2px_solid_hsl(var(--primary)/0.6)]',
          'focus-visible:outline-offset-[-2px]',
        ]"
      >
        {{ label }}
      </TabsTrigger>
    </TabsList>
    <slot />
  </TabsRoot>
</template>
