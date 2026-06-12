// Typed event tracking — centralise all track() calls here so events are searchable
import posthog from 'posthog-js'

type EventName =
  | 'user_logged_in'
  | 'user_logged_out'
  | 'user_registered'
  | 'page_viewed'
  | 'button_clicked'

export function trackEvent(event: EventName, properties?: Record<string, unknown>) {
  posthog.capture(event, properties)
}

export function trackPageView(path: string) {
  posthog.capture('$pageview', { $current_url: path })
}
