import { reactive } from 'vue'

/** Selected label per named `<VariantTabs>` group, shared across groups on the page. */
export const sharedSelections = reactive<Record<string, string | undefined>>({})
