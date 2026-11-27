import { ArrowLeftRight, Boxes, Home, ShoppingCart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { tList } from '@/lib/i18n'
import { PhoneFrame } from './DeviceFrame'

const stock = [148, 62, 35, 9]

export function PhoneMockup({ className }: { className?: string }) {
  const { t } = useTranslation()
  const products = tList(t, 'mockup.products')
  return (
    <PhoneFrame className={className}>
      <div className="flex h-full flex-col bg-bg pt-8 text-left" aria-hidden="true">
        <div className="px-4 pb-3">
          <p className="text-[10px] text-fg-muted">{t('mockup.locations.1')}</p>
          <p className="font-display text-sm font-bold text-fg">{t('mockup.kpiStock')}</p>
        </div>
        <div className="mx-4 mb-3 rounded-lg bg-primary p-3 text-on-primary">
          <p className="text-[10px] opacity-80">{t('mockup.kpiStock')}</p>
          <p className="font-display text-xl font-bold">12.480</p>
        </div>
        <ul className="flex-1 space-y-1.5 px-4">
          {products.map((p, i) => (
            <li
              key={p}
              className="flex items-center justify-between rounded-md border border-outline-variant bg-surface px-2.5 py-2"
            >
              <span className="truncate text-[11px] font-medium text-fg">{p}</span>
              <span
                className={
                  stock[i] < 10
                    ? 'rounded bg-accent-container px-1.5 text-[10px] font-bold text-on-accent-container'
                    : 'text-[10px] font-bold text-fg-muted'
                }
              >
                {stock[i]}
              </span>
            </li>
          ))}
        </ul>
        <nav className="mt-3 flex justify-around border-t border-outline-variant bg-surface py-2.5 text-fg-muted">
          <Home size={16} className="text-primary" />
          <Boxes size={16} />
          <ArrowLeftRight size={16} />
          <ShoppingCart size={16} />
        </nav>
      </div>
    </PhoneFrame>
  )
}
