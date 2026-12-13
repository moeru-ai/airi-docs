<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useI18n } from 'vue-i18n'

import { useLanguageLinks } from '../composables/language-links'

import DropdownMenu from './DropdownMenu.vue'

const props = defineProps<{
  hideIcon?: boolean
}>()

const { t } = useI18n()
const languages = useLanguageLinks()
</script>

<template>
  <DropdownMenu
    :label="t('docs.theme.navbar.language.title')"
    :items="languages"
  >
    <template #trigger>
      <Icon
        v-if="!props.hideIcon"
        icon="lucide:globe"
        class="text-lg"
      />
      <Icon
        icon="lucide:chevron-down"
        class="ml-1 text-lg"
      />
    </template>
  </DropdownMenu>
</template>
