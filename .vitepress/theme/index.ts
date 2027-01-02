import type { PageAuthors } from '@proj-airi/vitepress-theme'

import { createTheme } from '@proj-airi/vitepress-theme'

import Card from '../components/Card.vue'
import Cards from '../components/Cards.vue'
import DocBackdrop from '../components/DocBackdrop.vue'
import VariantTab from '../components/environments/VariantTab.vue'
import VariantTabs from '../components/environments/VariantTabs.vue'
import { registerGlossary } from '../components/glossary/register'
import Home from '../components/Home.vue'
import Peekable from '../components/shared/Peekable.vue'
import Step from '../components/steps/Step.vue'
import Steps from '../components/steps/Steps.vue'
import messages from '../locales'

import * as authorsData from '../functions/authors.data'
import { data as blogPosts } from '../functions/blog.data'

import '../components/glossary/tones.css'
import './lite.css'

export default createTheme({
  home: Home,
  docBackdrop: DocBackdrop,
  messages,
  authors: (authorsData as unknown as { data: PageAuthors[] }).data,
  blogPosts,
  enhanceApp({ app }) {
    app.component('Cards', Cards)
    app.component('Card', Card)
    app.component('Steps', Steps)
    app.component('Step', Step)
    app.component('VariantTabs', VariantTabs)
    app.component('VariantTab', VariantTab)
    app.component('Peekable', Peekable)
    registerGlossary(app)

    if (!import.meta.env.SSR && import.meta.env.PROD) {
      import('../modules/posthog').catch(() => {})
    }
  },
})
