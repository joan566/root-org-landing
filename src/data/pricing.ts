/**
 * Standard plans, mirroring root-org-backend/docs/03-platform/03-requisitos/planes.md.
 * Copy lives in i18n (pricing.plans.*). Limits: `null` = unlimited.
 * `monthly` is the price per month; leave it `null` until prices are set (the card then hides the price).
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

export const plans: Plan[] = [
  { key: 'basic', monthly: null, limits: { users: 3, branches: 1, warehouses: 1 } },
  {
    key: 'professional',
    monthly: null,
    limits: { users: 10, branches: 3, warehouses: 3 },
    highlighted: true,
  },
  { key: 'enterprise', monthly: null, limits: { users: null, branches: null, warehouses: null } },
]
