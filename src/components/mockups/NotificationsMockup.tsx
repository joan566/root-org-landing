import { Bell, Check, PackageX, UserPlus } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { BrowserFrame } from './DeviceFrame'

export function NotificationsMockup() {
  const { t } = useTranslation()
  const items = [
    {
      icon: PackageX,
      title: t('hero.floatLowStock'),
      detail: t('hero.floatLowStockDetail'),
      tint: 'bg-accent-container text-on-accent-container',
      unread: true,
    },
    {
      icon: Check,
      title: t('hero.floatSale'),
      detail: t('hero.floatSaleDetail'),
      tint: 'bg-success/15 text-success',
      unread: true,
    },
    {
      icon: UserPlus,
      title: t('modules.tabs.notifications.points.1'),
      detail: t('multiorg.tree.root'),
      tint: 'bg-primary-container text-on-primary-container',
      unread: false,
    },
  ]
  return (
    <BrowserFrame url="root-inventory-app.onrender.com/#/notifications">
      <div className="bg-bg p-4 text-left" aria-hidden="true">
        <div className="mb-3 flex items-center gap-2 text-sm font-bold text-fg">
          <span className="relative">
            <Bell size={16} className="text-primary" />
            <span className="absolute -top-1.5 -right-2 grid size-4 place-items-center rounded-full bg-accent text-[9px] font-bold text-on-accent">
              2
            </span>
          </span>
          <span className="ml-1 font-display">{t('modules.tabs.notifications.label')}</span>
        </div>
        <ul className="space-y-2">
          {items.map(({ icon: Icon, title, detail, tint, unread }) => (
            <li
              key={title}
              className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface p-3"
            >
              <span className={`grid size-8 shrink-0 place-items-center rounded-md ${tint}`}>
                <Icon size={15} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-fg">{title}</span>
                <span className="block truncate text-[11px] text-fg-muted">{detail}</span>
              </span>
              {unread && <span className="size-2 shrink-0 rounded-full bg-primary" />}
            </li>
          ))}
        </ul>
      </div>
    </BrowserFrame>
  )
}
