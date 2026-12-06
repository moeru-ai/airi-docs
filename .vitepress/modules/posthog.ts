import type { BeforeSendFn } from 'posthog-js'

import posthogClient from 'posthog-js'

import { posthog } from '../meta'

const urlPropertyPattern = /(?:url|referrer)$/i

function stripUrlQueries(properties: Record<string, unknown> | undefined): void {
  if (!properties)
    return

  for (const [key, value] of Object.entries(properties)) {
    if (typeof value === 'string' && urlPropertyPattern.test(key))
      properties[key] = value.split(/[?#]/, 1)[0]
  }
}

// Page metadata must not include query values or URL fragments.
const stripPosthogUrlQueries: BeforeSendFn = (event) => {
  stripUrlQueries(event.properties)
  stripUrlQueries(event.$set)
  stripUrlQueries(event.$set_once)

  return event
}

if (!import.meta.env.DEV) {
  posthogClient.init(posthog.projectKey, {
    api_host: posthog.apiHost,
    defaults: '2025-05-24',
    person_profiles: 'identified_only',
    autocapture: false,
    capture_pageleave: false,
    before_send: stripPosthogUrlQueries,
  })
  posthogClient.register({ app_surface: 'docs' })
}
