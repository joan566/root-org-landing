import {
  Building,
  Factory,
  Pill,
  ShoppingBag,
  UtensilsCrossed,
  Warehouse,
  Wrench,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Container } from '@/components/ui/Container'
import { tList } from '@/lib/i18n'

const icons = [Wrench, Factory, ShoppingBag, UtensilsCrossed, Pill, Warehouse, Building]

/** Industries the product fits (not customer logos). */
export function LogosStrip() {
  const { t } = useTranslation()
  const items = tList(t, 'logos.items')
  const row = [...items, ...items]
  return (
    <section
      aria-label={t('logos.title')}
      className="border-y border-outline-variant bg-surface/60 py-8"
    >
      <Container>
        <p className="mb-6 text-center text-sm font-medium text-fg-muted">{t('logos.title')}</p>
      </Container>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <ul className="animate-marquee flex w-max gap-12 hover:[animation-play-state:paused]">
          {row.map((label, i) => {
            const Icon = icons[i % items.length]
            return (
              <li
                key={`${label}-${i}`}
                aria-hidden={i >= items.length}
                className="flex items-center gap-2.5 text-lg font-semibold whitespace-nowrap text-fg-muted/80"
              >
                <Icon size={22} className="text-primary/70" />
                {label}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
