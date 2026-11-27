import { AnimatePresence, motion } from 'framer-motion'
import { Bell, Boxes, CheckCircle2, Network, ShoppingCart, type LucideIcon } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { DashboardMockup } from '@/components/mockups/DashboardMockup'
import { NotificationsMockup } from '@/components/mockups/NotificationsMockup'
import { OrgTree } from '@/components/mockups/OrgTree'
import { PosMockup } from '@/components/mockups/PosMockup'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'

type TabKey = 'inventory' | 'sales' | 'organization' | 'notifications'

const TABS: { key: TabKey; icon: LucideIcon; visual: () => ReactNode }[] = [
  { key: 'inventory', icon: Boxes, visual: () => <DashboardMockup compact /> },
  { key: 'sales', icon: ShoppingCart, visual: () => <PosMockup /> },
  { key: 'organization', icon: Network, visual: () => <OrgTree /> },
  { key: 'notifications', icon: Bell, visual: () => <NotificationsMockup /> },
]

export function ModulesShowcase() {
  const { t } = useTranslation()
  const [active, setActive] = useState<TabKey>('inventory')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const current = TABS.find((x) => x.key === active)!

  // WAI-ARIA tabs: arrow keys move between tabs.
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (i + delta + TABS.length) % TABS.length
    setActive(TABS[next].key)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section id="modules" labelledBy="modules-title">
      <SectionHeading
        id="modules-title"
        eyebrow={t('modules.eyebrow')}
        title={t('modules.title')}
        subtitle={t('modules.subtitle')}
      />

      <div
        role="tablist"
        aria-label={t('modules.eyebrow')}
        className="mx-auto mt-12 flex max-w-full gap-1 overflow-x-auto rounded-xl border border-outline-variant bg-surface p-1.5 shadow-card sm:w-fit [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map(({ key, icon: Icon }, i) => {
          const selected = key === active
          return (
            <button
              key={key}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              role="tab"
              id={`tab-${key}`}
              aria-selected={selected}
              aria-controls={`panel-${key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(key)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'relative flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors',
                selected ? 'text-on-primary' : 'text-fg-muted hover:text-fg',
              )}
            >
              {selected && (
                <motion.span
                  layoutId="module-tab"
                  className="absolute inset-0 rounded-lg bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <Icon size={16} className="relative" />
              <span className="relative">{t(`modules.tabs.${key}.label`)}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16"
          >
            <div>
              <h3 className="text-2xl font-bold text-fg sm:text-3xl">
                {t(`modules.tabs.${active}.title`)}
              </h3>
              <ul className="mt-6 space-y-4">
                {tList(t, `modules.tabs.${active}.points`).map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.07 }}
                    className="flex gap-3 text-fg"
                  >
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </div>
            <div>{current.visual()}</div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
