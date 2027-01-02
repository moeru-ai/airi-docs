<script setup lang="ts">
defineProps<{
  title: string
  /** Optional UnoCSS icon class shown before the title. */
  icon?: string
}>()
</script>

<template>
  <li
    :class="[
      'group/step',
      'relative',
      'flex',
      'gap-4',
      'm-0!',
      'px-0',
      'pt-0',
      'pb-3.5',
      'last:pb-0',
      '[counter-increment:airi-step]',
      'not-last:before:content-empty',
      'not-last:before:absolute',
      'not-last:before:top-[3.125rem]',
      'not-last:before:bottom-[-0.375rem]',
      'not-last:before:left-[calc(1rem-1px)]',
      'not-last:before:w-[2px]',
      'not-last:before:rounded-[1px]',
      'not-last:before:bg-[linear-gradient(hsl(var(--primary)/0.45),hsl(var(--border)))]',
    ]"
  >
    <span
      :class="[
        'inline-flex',
        'flex-none',
        'items-center',
        'justify-center',
        'w-8',
        'h-8',
        'rounded-full',
        'bg-[hsl(var(--primary)/0.14)]',
        'text-primary',
        'text-[0.875rem]',
        'font-bold',
        'tabular-nums',
        'mt-2.5',
        '[transition:background-color_0.2s_ease,color_0.2s_ease]',
        'motion-reduce:transition-none',
        'before:content-[counter(airi-step)]',
        'group-hover/step:bg-primary',
        'group-hover/step:text-primary-foreground',
      ]"
      aria-hidden="true"
    />
    <div
      :class="[
        'flex-1',
        'min-w-0',
        'pt-3.5',
        'px-[1.125rem]',
        'pb-4',
        'rounded-[0.875rem]',
        'bg-secondary/85',
        'dark:bg-secondary/55',
        '[transition:background-color_0.2s_ease]',
        'motion-reduce:transition-none',
        'group-hover/step:bg-[hsl(var(--primary)/0.08)]',
      ]"
    >
      <div
        :class="[
          'flex',
          'items-center',
          'gap-2',
          'mb-1.5',
          'font-semibold',
          'text-[1.0625rem]',
          'leading-6',
          'text-foreground',
        ]"
      >
        <span v-if="icon" :class="[icon, 'text-[1rem]', 'text-primary']" aria-hidden="true" />
        {{ title }}
      </div>
      <div :class="['airi-step-body', 'text-[0.9375rem]', 'leading-[1.7]', 'text-foreground/82']">
        <slot />
      </div>
    </div>
  </li>
</template>

<style>
.airi-step-body > :first-child {
  margin-top: 0;
}

.airi-step-body > :last-child {
  margin-bottom: 0;
}

.airi-step-body p {
  margin: 0.375rem 0;
}

.airi-step-body ul {
  margin: 0.375rem 0;
  padding-left: 1.125rem;
  list-style: disc;
}

.airi-step-body li + li {
  margin-top: 0.125rem;
}

.airi-step-body a:not(.airi-peek-trigger) {
  color: hsl(var(--foreground));
  font-weight: 500;
  text-decoration: underline;
  text-decoration-color: hsl(var(--primary) / 0.45);
  text-underline-offset: 3px;
  transition: color 0.2s ease, text-decoration-color 0.2s ease;
}

.airi-step-body a:not(.airi-peek-trigger):hover {
  color: hsl(var(--primary));
  text-decoration-color: currentColor;
}

@media (prefers-reduced-motion: reduce) {
  .airi-step-body a {
    transition: none;
  }
}
</style>
