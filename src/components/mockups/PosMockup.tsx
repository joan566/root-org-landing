import { Minus, Plus, Search, ShoppingCart, User } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { tList } from '@/lib/i18n'
import { BrowserFrame } from './DeviceFrame'

const prices = [289900, 12500, 24900, 18900]
const tints = ['bg-chart-blue/15', 'bg-chart-green/15', 'bg-chart-amber/15', 'bg-chart-violet/15']
const fmt = (n: number) => `$${n.toLocaleString('es-CO')}`

export function PosMockup() {
  const { t } = useTranslation()
  const products = tList(t, 'mockup.products')
  const cart = [
    { name: products[0], qty: 1, price: prices[0] },
    { name: products[1], qty: 3, price: prices[1] },
  ]
  const total = cart.reduce((s, i) => s + i.qty * i.price, 0)

  return (
    <BrowserFrame url="root-inventory-app.onrender.com/#/sales/pos">
      <div className="grid gap-3 bg-bg p-3 text-left sm:grid-cols-5 sm:p-4" aria-hidden="true">
        <div className="sm:col-span-3">
          <div className="mb-3 flex items-center gap-2 rounded-md border border-outline-variant bg-surface px-3 py-2 text-[11px] text-fg-muted">
            <Search size={13} /> {t('mockup.posSearch')}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {products.map((p, i) => (
              <div key={p} className="rounded-lg border border-outline-variant bg-surface p-2.5">
                <div className={`mb-2 h-10 rounded-md ${tints[i]}`} />
                <p className="truncate text-[11px] font-semibold text-fg">{p}</p>
                <p className="text-[10px] text-fg-muted">{fmt(prices[i])}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col rounded-lg border border-outline-variant bg-surface p-3 sm:col-span-2">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-fg">
            <ShoppingCart size={13} className="text-primary" /> {t('mockup.pos')}
          </div>
          <p className="mb-2 flex items-center gap-1 text-[10px] text-fg-muted">
            <User size={11} /> {t('mockup.posCustomer')}
          </p>
          <ul className="flex-1 space-y-2">
            {cart.map((c) => (
              <li key={c.name} className="flex items-center justify-between gap-2 text-[10px]">
                <span className="truncate text-fg">{c.name}</span>
                <span className="flex items-center gap-1 text-fg-muted">
                  <Minus size={10} />
                  <span className="w-3 text-center font-semibold text-fg">{c.qty}</span>
                  <Plus size={10} />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-outline-variant pt-2 text-[11px]">
            <span className="text-fg-muted">{t('mockup.posTotal')}</span>
            <span className="font-display font-bold text-fg">{fmt(total)}</span>
          </div>
          <span className="mt-2 rounded-md bg-primary py-1.5 text-center text-[11px] font-semibold text-on-primary">
            {t('mockup.posCharge')}
          </span>
        </div>
      </div>
    </BrowserFrame>
  )
}
