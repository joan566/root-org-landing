import { apiBase } from '@/config/env'

/** Mirror SiteEvent and SiteSource in root-org-backend (core/SiteVisits). */
export type SiteEvent = 'VISIT' | 'PRICING' | 'REGISTER' | 'WHATSAPP'
export type SiteSource = 'INSTAGRAM' | 'QR' | 'OTHER'

const isLocal = (host: string) => host === 'localhost' || host === '127.0.0.1'

/** Where the visit came from: the `?de=` of the link we shared or, without it, the site it was opened from. */
export function siteSource(search: string, referrer: string): SiteSource {
  const from = new URLSearchParams(search).get('de')?.toLowerCase()
  if (from === 'instagram') return 'INSTAGRAM'
  if (from === 'qr') return 'QR'
  return /^https?:\/\/([\w-]+\.)*instagram\.com(\/|$)/i.test(referrer) ? 'INSTAGRAM' : 'OTHER'
}

/** False when the page is reloaded or reached with "back" or from one of our own pages: same visit. */
export function isNewVisit(): boolean {
  const [nav] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  if (nav?.type === 'reload' || nav?.type === 'back_forward') return false
  return !document.referrer.startsWith(`${window.location.origin}/`)
}

/**
 * Adds one to the day's anonymous total. Nothing is stored in the browser and nothing identifies the
 * visitor. `keepalive` lets it finish when the click leaves the page, and without headers there is no
 * CORS preflight. A failure never reaches the page.
 */
export function sendSiteEvent(event: SiteEvent) {
  // A production build opened on this computer (vite preview) must not add to the real numbers.
  if (isLocal(window.location.hostname) && !isLocal(new URL(apiBase).hostname)) return
  const query = new URLSearchParams({
    event,
    source: siteSource(window.location.search, document.referrer),
  })
  fetch(`${apiBase}/api/v1/public/site-events?${query}`, {
    method: 'POST',
    keepalive: true,
    credentials: 'omit',
  }).catch(() => undefined)
}
