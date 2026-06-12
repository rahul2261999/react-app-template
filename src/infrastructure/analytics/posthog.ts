// PostHog initialisation — call initAnalytics() once at app startup
import posthog from 'posthog-js'

export function initAnalytics() {
  const key = import.meta.env.VITE_POSTHOG_KEY
  const host = import.meta.env.VITE_POSTHOG_HOST ?? 'https://us.i.posthog.com'

  if (!key) return

  posthog.init(key, {
    api_host: host,
    person_profiles: 'identified_only',
    capture_pageview: false, // handled manually via react-router
  })
}

export function identifyUser(id: string, traits?: Record<string, unknown>) {
  posthog.identify(id, traits)
}

export function resetAnalytics() {
  posthog.reset()
}
