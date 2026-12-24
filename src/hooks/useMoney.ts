import { useTranslation } from 'react-i18next'
import { CURRENCY } from '@/data/pricing'

/** Formats whole amounts in the prices' currency, in the page's language. */
export function useMoney() {
  const { i18n } = useTranslation()
  const fmt = new Intl.NumberFormat(i18n.resolvedLanguage === 'en' ? 'en-US' : 'es-CO', {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  })
  return (amount: number) => fmt.format(amount)
}
