import type { App } from 'vue'

import { defineComponent, h } from 'vue'

import { glossaryTerms } from '.'
import Term from './Term.vue'

/**
 * Registers `<Term>` and one global shorthand component per glossary entry
 * (e.g. `<AiriConsciousness />`, `<TechLive2D />`) so Markdown pages can embed
 * peekable terms directly.
 */
export function registerGlossary(app: App) {
  app.component('Term', Term)

  for (const term of glossaryTerms) {
    app.component(term.component, defineComponent({
      name: term.component,
      props: {
        plain: { type: Boolean, default: false },
      },
      setup(props, { slots }) {
        return () => h(Term, { name: term.id, plain: props.plain }, slots)
      },
    }))
  }
}
