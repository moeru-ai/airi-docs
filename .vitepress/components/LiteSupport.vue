<script setup lang="ts">
import LinkGroupItem from '@proj-airi/ui/src/components/layouts/link-group-item.vue'
import LinkGroup from '@proj-airi/ui/src/components/layouts/link-group.vue'
import Button from '@proj-airi/vitepress-theme/components/Button.vue'
import { useTimeoutFn } from '@vueuse/core'
import { useData, withBase } from 'vitepress'
import { computed, ref } from 'vue'

import { copyText } from './brand/feedback'

const email = 'support-airi@moeru.ai'
const { frontmatter } = useData()
const labels = computed(() => frontmatter.value.support)
const base = computed(() => withBase(`/${frontmatter.value.lang}/lite/`))
const legalBase = computed(() => `https://neko-233.github.io/airi-pocket-privacy/${frontmatter.value.lang}/`)
const result = ref<'copied' | 'failed'>()
const { start: resetFeedback } = useTimeoutFn(() => result.value = undefined, 3200, { immediate: false })

/** Announce success only when the clipboard accepted the address, keeping mailto available on failure. */
async function copyEmail() {
  result.value = await copyText(email) ? 'copied' : 'failed'
  resetFeedback()
}
</script>

<template>
  <article :lang="frontmatter.lang" class="lite-support mx-auto max-w-240 px-5 pb-12 pt-8 md:px-10 md:pt-16">
    <header class="intro">
      <h1 class="text-balance font-bold">
        {{ frontmatter.title }}
      </h1>
      <p class="text-pretty text-base text-neutral-600 leading-relaxed md:text-lg dark:text-neutral-300">
        {{ labels.intro }}
      </p>
      <div class="flex flex-wrap items-center gap-2">
        <a
          :href="`mailto:${email}`"
          class="inline-flex items-center gap-2 rounded-xl bg-primary/12 px-4 py-3 text-base font-semibold transition-colors hover:bg-primary/20"
        >
          <span class="i-lucide:mail size-5 text-primary" aria-hidden="true" />
          {{ email }}
        </a>
        <Button
          type="button" variant="secondary" size="md"
          class="min-h-12" :icon="result === 'copied' ? 'i-lucide:check' : 'i-lucide:copy'"
          aria-live="polite" :label="result === 'copied' ? labels.copied : labels.copy"
          @click="copyEmail"
        />
      </div>
      <p v-if="result === 'failed'" role="status" class="text-sm">
        {{ labels.failed }}
      </p>
    </header>

    <div class="grid gap-4 sm:grid-cols-2">
      <LinkGroup :title="labels.accounts" icon="i-lucide:wallet">
        <LinkGroupItem :href="`${legalBase}account-deletion/`">
          {{ labels.deletion }}
        </LinkGroupItem>
        <LinkGroupItem href="https://apps.apple.com/account/subscriptions">
          {{ labels.subscription }}
        </LinkGroupItem>
        <LinkGroupItem href="https://reportaproblem.apple.com/">
          {{ labels.refund }}
        </LinkGroupItem>
      </LinkGroup>
      <LinkGroup :title="labels.legal" icon="i-lucide:shield-check">
        <LinkGroupItem :href="`${base}privacy/`">
          {{ labels.privacy }}
        </LinkGroupItem>
        <LinkGroupItem :href="`${base}privacy/#face-data`" target="_self">
          {{ labels.face }}
        </LinkGroupItem>
        <LinkGroupItem :href="`${legalBase}terms/`">
          {{ labels.terms }}
        </LinkGroupItem>
      </LinkGroup>
    </div>

    <section id="faq" aria-labelledby="faq-heading" class="mt-9 scroll-mt-24">
      <h2 id="faq-heading" class="mb-3 text-xl font-semibold">
        {{ labels.faqTitle }}
      </h2>
      <details v-for="item of labels.faq" :key="item.question" class="group border-t border-border">
        <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium hover:text-primary">
          {{ item.question }}
          <span class="i-lucide:chevron-down size-5 shrink-0 text-muted-foreground group-open:rotate-180" aria-hidden="true" />
        </summary>
        <p class="max-w-180 pb-5 text-pretty text-neutral-600 leading-7 dark:text-neutral-300">
          {{ item.answer }}
        </p>
      </details>
    </section>

    <section class="mt-8 flex items-start gap-3">
      <span class="i-lucide:message-square-text mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
      <div>
        <h2 class="mb-1 font-semibold">
          {{ labels.help }}
        </h2>
        <div class="max-w-180 text-pretty text-sm text-neutral-600 leading-6 dark:text-neutral-400">
          <slot />
        </div>
      </div>
    </section>

    <nav :aria-label="labels.language" class="mt-8 flex flex-wrap items-center gap-x-5 border-t border-border pt-3 text-sm">
      <span class="i-lucide:languages size-4 text-muted-foreground" aria-hidden="true" />
      <a
        v-for="language of frontmatter.languageLinks" :key="language.link"
        :href="language.link" :aria-current="language.link === `${base}support/` ? 'page' : undefined"
        class="py-3 hover:underline"
      >{{ language.text }}</a>
    </nav>
  </article>
</template>

<style scoped>
.intro {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.intro h1 {
  font-family: 'Comfortaa Variable', 'Comfortaa', ui-rounded, system-ui, sans-serif;
  font-size: clamp(2.25rem, 5.2vw, 3.5rem);
  line-height: 1.2;
  letter-spacing: -0.03em;
}

.lite-support :deep(.link-group-item-name) {
  white-space: normal;
  overflow-wrap: anywhere;
}

.lite-support :deep(.link-group-item) {
  min-height: 2.875rem;
}

.lite-support :focus-visible {
  outline: 2px solid hsl(var(--primary));
  outline-offset: 2px;
}

summary::-webkit-details-marker {
  display: none;
}

nav [aria-current] {
  font-weight: 700;
  text-decoration: underline;
  text-decoration-color: hsl(var(--primary));
  text-decoration-thickness: 2px;
  text-underline-offset: 0.35rem;
}

@media (max-width: 48rem) {
  .intro {
    gap: 0.875rem;
    margin-bottom: 1.75rem;
  }

  .intro h1 {
    font-size: clamp(1.7rem, 6.6vw, 2.25rem);
  }
}

@media (max-width: 30rem) {
  .intro :is(a, button) {
    flex-grow: 1;
    justify-content: center;
  }
}
</style>
