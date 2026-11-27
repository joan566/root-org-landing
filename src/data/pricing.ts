/**
 * Placeholder plans — edit prices and limits here; copy lives in i18n (pricing.plans.*).
 * `monthly` is the price per month; the yearly toggle shows `yearly` per month, billed yearly.
 * `null` means "custom" (contact sales).
 */
export type PlanKey = 'free' | 'pro' | 'enterprise'

export type Plan = {
  key: PlanKey
  monthly: number | null
  yearly: number | null
  highlighted?: boolean
  cta: 'register' | 'contact'
}

export const CURRENCY = 'USD'

export const plans: Plan[] = [
  { key: 'free', monthly: 0, yearly: 0, cta: 'register' },
  { key: 'pro', monthly: 29, yearly: 23, highlighted: true, cta: 'register' },
  { key: 'enterprise', monthly: null, yearly: null, cta: 'contact' },
]
