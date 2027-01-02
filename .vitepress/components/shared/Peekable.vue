<script setup lang="ts">
/**
 * An inline highlighted chip that reveals a preview card on hover/focus on desktop,
 * or opens a bottom drawer on tap below the `md` breakpoint.
 *
 * The tint, hover outline, and focus ring derive from `currentColor` via `color-mix`,
 * so any text color class or CSS tone variable works seamlessly in light and dark mode.
 */
import { TooltipArrow, TooltipContent, TooltipPortal, TooltipProvider, TooltipRoot, TooltipTrigger } from 'reka-ui'
import { DrawerTitle } from 'vaul-vue'
import { computed, ref, useSlots } from 'vue'

import { useIsDesktop } from '../../composables/use-is-desktop'
import BottomDrawer from './BottomDrawer.vue'
import { isExternalLink } from './resolveLink'

const props = defineProps<{
  /** Destination URL opened on click (desktop) or inside the preview card. */
  href?: string
  /** Accessible drawer title. Defaults to trigger text. */
  label?: string
}>()

const slots = useSlots()
const hasPeek = computed(() => !!slots.peek)
const external = computed(() => !!props.href && isExternalLink(props.href))

const isDesktop = useIsDesktop()
const drawerOpen = ref(false)
const drawerMounted = ref(false)
const trigger = ref<HTMLElement>()

const linkHref = computed(() => isDesktop.value || !hasPeek.value ? props.href : undefined)
const opensDrawer = computed(() => !isDesktop.value && hasPeek.value)

function openDrawer(event: Event) {
  if (!opensDrawer.value)
    return

  event.preventDefault()
  drawerMounted.value = true
  drawerOpen.value = true
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ')
    openDrawer(event)
}

const cardSurface = ['bg-[hsl(var(--popover,var(--background)))]', 'dark:bg-[hsl(207_12%_11%)]']

const drawerTitle = computed(() => props.label ?? trigger.value?.textContent?.trim() ?? '')
</script>

<template>
  <span
    :class="[
      'airi-peek',
      'not-prose',
      'inline',
      'pt-[0.0625em]',
      'pr-[0.3em]',
      'pb-[0.0625em]',
      'pl-[0.25em]',
      'rounded-[0.375em]',
      '[--airi-peek-tint:10%]',
      'dark:[--airi-peek-tint:15%]',
      'bg-[color-mix(in_srgb,currentColor_var(--airi-peek-tint),transparent)]',
      'font-medium',
      'leading-[1.45]',
      'whitespace-nowrap',
      '[outline:2px_solid_transparent]',
      'outline-offset-0',
      '[transition:background-color_0.15s_ease,outline-color_0.15s_ease,outline-offset_0.15s_ease]',
      'motion-reduce:transition-none',
    ]"
  >
    <TooltipProvider :delay-duration="220" :skip-delay-duration="300">
      <TooltipRoot :disabled="!isDesktop || !hasPeek">
        <TooltipTrigger as-child>
          <component
            :is="linkHref ? 'a' : 'span'"
            ref="trigger"
            :class="['airi-peek-trigger', 'inline', 'text-inherit', 'no-underline', '[outline:none]', 'cursor-pointer']"
            :href="linkHref"
            :target="linkHref && external ? '_blank' : undefined"
            :rel="linkHref && external ? 'noreferrer' : undefined"
            :role="opensDrawer ? 'button' : undefined"
            :aria-haspopup="opensDrawer ? 'dialog' : undefined"
            :tabindex="linkHref ? undefined : 0"
            @click="openDrawer"
            @keydown="onKeydown"
          >
            <slot />
          </component>
        </TooltipTrigger>
        <TooltipPortal>
          <TooltipContent
            :class="[
              'z-40',
              'w-max',
              'max-w-[min(20rem,calc(100vw-2rem),var(--reka-tooltip-content-available-width,100vw))]',
              'max-h-[min(24rem,var(--reka-tooltip-content-available-height,100vh))]',
              'overflow-y-auto',
              'overscroll-contain',
              '[overflow-wrap:anywhere]',
              'py-[0.875rem]',
              'px-4',
              'rounded-[0.875rem]',
              ...cardSurface,
              'text-[hsl(var(--popover-foreground,var(--foreground)))]',
              'text-[0.8125rem]',
              'font-normal',
              'leading-[1.55]',
              'whitespace-normal',
              '[box-shadow:0_12px_32px_-12px_hsl(0_0%_0%/0.25),0_0_0_1px_hsl(var(--foreground)/0.06)]',
              'dark:[box-shadow:0_12px_32px_-12px_hsl(0_0%_0%/0.7),0_0_0_1px_hsl(0_0%_100%/0.08)]',
              'origin-[var(--reka-tooltip-content-transform-origin)]',
              'animate-[airi-peek-in_0.14s_cubic-bezier(0.22,1,0.36,1)]',
              'motion-reduce:animate-none',
            ]"
            side="top"
            :side-offset="8"
            :collision-padding="12"
          >
            <slot name="peek" />
            <TooltipArrow :class="['fill-[hsl(var(--popover,var(--background)))]', 'dark:fill-[hsl(207_12%_11%)]']" :width="12" :height="6" />
          </TooltipContent>
        </TooltipPortal>
      </TooltipRoot>
    </TooltipProvider>

    <BottomDrawer v-if="drawerMounted && opensDrawer" v-model:open="drawerOpen" :surface-class="cardSurface">
      <DrawerTitle class="sr-only">{{ drawerTitle }}</DrawerTitle>
      <slot name="peek" :close="() => (drawerOpen = false)" />
    </BottomDrawer>
  </span>
</template>

<style>
/* Override UnoCSS typography `cssExtend` `.prose a` dotted underline and color on inline term chips. */
.airi-peek .airi-peek-trigger,
.airi-peek .airi-peek-trigger:hover {
  color: inherit !important;
  text-decoration: none !important;
}

.airi-peek:hover,
.airi-peek:has(> .airi-peek-trigger[data-state$='open']) {
  --airi-peek-tint: 17%;
  outline-color: color-mix(in srgb, currentColor 45%, transparent);
  outline-offset: 2px;
}

.dark .airi-peek:hover,
.dark .airi-peek:has(> .airi-peek-trigger[data-state$='open']) {
  --airi-peek-tint: 25%;
}

.airi-peek:has(> .airi-peek-trigger:focus-visible) {
  outline-color: currentColor;
  outline-offset: 2px;
}

.airi-peek-trigger > :is([class^='i-'], [class*=' i-'], svg, img, .airi-peek-icon) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-right: 0.25em;
  vertical-align: -0.125em;
}

@keyframes airi-peek-in {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
}
</style>
