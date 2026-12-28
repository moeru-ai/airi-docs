<script setup lang="ts">
import type { SidebarItem } from '../config'

import DocSidebarItem from './DocSidebarItem.vue'

defineProps<{
  items: SidebarItem[]
}>()
</script>

<template>
  <DocSidebarItem
    v-for="item in items"
    :key="item.text"
    :item="item"
  />
</template>
