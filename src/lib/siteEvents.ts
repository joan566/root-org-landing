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

const OWN_KEY = 'rootorg-own-visits'
const OWN_PARAM = 'mis-visitas'

/**
 * The owner's link: `?mis-visitas=no` stops counting this browser and `=si` counts it again.
 * Returns how it ended up, or null when the address asks for nothing. Safe to call twice.
 */
export function applyOwnVisitsLink(): 'ignored' | 'counted' | null {
  const value = new URLSearchParams(window.location.search).get(OWN_PARAM)
  if (value !== 'no' && value !== 'si') return null
  try {
    if (value === 'no') localStorage.setItem(OWN_KEY, '1')
    else localStorage.removeItem(OWN_KEY)
  } catch {
    // Storage blocked: the visits keep counting.
  }
  return ignoresVisits() ? 'ignored' : 'counted'
}

/** Takes the owner's choice off the address, so it isn't shared by mistake. */
export function cleanOwnVisitsLink() {
  const url = new URL(window.location.href)
  if (!url.searchParams.has(OWN_PARAM)) return
  url.searchParams.delete(OWN_PARAM)
  window.history.replaceState(window.history.state, '', url)
}

export function ignoresVisits(): boolean {
  try {
    return localStorage.getItem(OWN_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Adds one to the day's anonymous total. Nothing is stored in a visitor's browser (only the owner's, with
 * their link) and nothing identifies them. `keepalive` lets it finish when the click leaves the page, and without headers there is no
 * CORS preflight. A failure never reaches the page.
 */
export function sendSiteEvent(event: SiteEvent) {
  // A production build opened on this computer (vite preview) must not add to the real numbers.
  if (isLocal(window.location.hostname) && !isLocal(new URL(apiBase).hostname)) return
  if (ignoresVisits()) return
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
