import { AnimatePresence, motion } from 'framer-motion'
import {
  Bell,
  Boxes,
  CheckCircle2,
  FileSpreadsheet,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react'
import { useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AppScreenShot, ClipPlayer } from '@/components/ui/ClipPlayer'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { alertsShot, featureClips } from '@/data/clips'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'

type TabKey = 'importing' | 'inventory' | 'sales' | 'notifications'

const TABS: { key: TabKey; icon: LucideIcon }[] = [
  { key: 'importing', icon: FileSpreadsheet },
  { key: 'inventory', icon: Boxes },
  { key: 'sales', icon: ShoppingCart },
  { key: 'notifications', icon: Bell },
]

export function Features() {
  const { t } = useTranslation()
  const [active, setActive] = useState<TabKey>('importing')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const title = t(`features.tabs.${active}.title`)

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
    <Section id="features" labelledBy="features-title" className="bg-surface/50">
      <SectionHeading
        id="features-title"
        eyebrow={t('features.eyebrow')}
        title={t('features.title')}
        subtitle={t('features.subtitle')}
      />

      <div
        role="tablist"
        aria-label={t('features.eyebrow')}
        className="mx-auto mt-12 grid grid-cols-2 gap-1 rounded-xl border border-outline-variant bg-surface p-1.5 shadow-card md:flex md:w-fit"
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
                'relative flex items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-center sm:px-3 text-sm font-semibold transition-colors md:shrink-0 md:px-4',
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
              <Icon size={16} className="relative shrink-0" />
              <span className="relative">{t(`features.tabs.${key}.label`)}</span>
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
            className="grid items-center gap-10 xl:grid-cols-[0.68fr_1fr] xl:gap-12"
          >
            <div className="min-w-0">
              <h3 className="text-2xl font-bold text-fg sm:text-3xl">{title}</h3>
              <ul className="mt-6 space-y-4">
                {tList(t, `features.tabs.${active}.points`).map((p, i) => (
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
            <div className="min-w-0">
              {active === 'notifications' ? (
                <AppScreenShot shot={alertsShot} label={title} />
              ) : (
                <ClipPlayer
                  clip={featureClips[active]}
                  steps={tList(t, `features.tabs.${active}.steps`)}
                  label={title}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  )
}
