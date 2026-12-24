/**
 * Standard plans, mirroring root-org-backend/docs/03-platform/03-requisitos/planes.md.
 * Copy lives in i18n (pricing.plans.*). Limits: `null` = unlimited.
 * `monthly` is the list price per month in COP, final: no taxes are added (v1 prices, 2026-12-18); `null` hides the price.
 */
export type PlanKey = 'basic' | 'professional' | 'enterprise'

export type Plan = {
  key: PlanKey
  monthly: number | null
  limits: { users: number | null; branches: number | null; warehouses: number | null }
  highlighted?: boolean
}

export const CURRENCY = 'COP'
export const TRIAL_DAYS = 14

/** In the order the cards are shown: from the highest price to the lowest. */
export const plans: Plan[] = [
  { key: 'enterprise', monthly: 199000, limits: { users: null, branches: null, warehouses: null } },
  {
    key: 'professional',
    monthly: 99000,
    limits: { users: 10, branches: 3, warehouses: 3 },
    highlighted: true,
  },
  { key: 'basic', monthly: 49000, limits: { users: 3, branches: 1, warehouses: 1 } },
]
