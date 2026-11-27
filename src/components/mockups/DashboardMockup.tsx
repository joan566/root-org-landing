import { motion } from 'framer-motion'
import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ClipboardCheck,
  LayoutDashboard,
  Package,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { tList } from '@/lib/i18n'
import { BrowserFrame } from './DeviceFrame'

const area = 'M0,70 C30,62 50,40 80,44 S130,60 160,38 S220,14 250,22 S300,30 320,10'
const bars = [82, 64, 47, 33]
const barColors = ['bg-chart-blue', 'bg-chart-green', 'bg-chart-amber', 'bg-chart-violet']

export function DashboardMockup({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const locations = tList(t, 'mockup.locations')
  const kpis = [
    { label: t('mockup.kpiStock'), value: '12.480', delta: '+8,2%', icon: Boxes },
    { label: t('mockup.kpiReserved'), value: '1.136', delta: '+3,1%', icon: ClipboardCheck },
    { label: t('mockup.kpiOps'), value: '342', delta: '+12%', icon: ArrowLeftRight },
    { label: t('mockup.kpiLow'), value: '7', delta: '−2', icon: Package },
  ]
  const activity = [
    { text: t('mockup.act1'), dot: 'bg-chart-blue' },
    { text: t('mockup.act2'), dot: 'bg-chart-green' },
    { text: t('mockup.act3'), dot: 'bg-chart-amber' },
  ]

  return (
    <BrowserFrame>
      <div className="flex text-left" aria-hidden="true">
        {!compact && (
          <aside className="hidden w-14 shrink-0 flex-col items-center gap-3 border-r border-outline-variant bg-surface py-4 sm:flex">
            {[LayoutDashboard, Boxes, ArrowLeftRight, ShoppingCart, BarChart3].map((Icon, i) => (
              <span
                key={i}
                className={
                  i === 0
                    ? 'grid size-9 place-items-center rounded-md bg-primary-container text-on-primary-container'
                    : 'grid size-9 place-items-center rounded-md text-fg-muted'
                }
              >
                <Icon size={17} />
              </span>
            ))}
          </aside>
        )}
        <div className="min-w-0 flex-1 bg-bg p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-sm font-bold text-fg">{t('mockup.dashboard')}</p>
            <span className="rounded-md border border-outline-variant bg-surface px-2 py-1 text-[10px] text-fg-muted">
              {t('mockup.period')}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {kpis.map(({ label, value, delta, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                className="rounded-lg border border-outline-variant bg-surface p-2.5"
              >
                <div className="flex items-center justify-between text-fg-muted">
                  <span className="truncate text-[10px]">{label}</span>
                  <Icon size={12} className="shrink-0" />
                </div>
                <p className="mt-1 font-display text-base font-bold text-fg">{value}</p>
                <p
                  className={
                    i === 3
                      ? 'text-[10px] font-semibold text-accent'
                      : 'text-[10px] font-semibold text-success'
                  }
                >
                  {delta}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-2 grid gap-2 lg:grid-cols-5">
            <div className="rounded-lg border border-outline-variant bg-surface p-3 lg:col-span-3">
              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-fg">
                <TrendingUp size={12} className="text-primary" />
                {t('mockup.chartTitle')}
              </div>
              <svg viewBox="0 0 320 80" className="h-20 w-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d={`${area} L320,80 L0,80 Z`}
                  fill="url(#dash-area)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1, duration: 0.8 }}
                />
                <motion.path
                  d={area}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.6, duration: 1.4, ease: 'easeInOut' }}
                />
              </svg>
              <div className="mt-2 space-y-1.5">
                {bars.map((w, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-20 truncate text-[10px] text-fg-muted">{locations[i]}</span>
                    <div className="h-1.5 flex-1 rounded-full bg-surface-2">
                      <motion.div
                        className={`h-full rounded-full ${barColors[i]}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${w}%` }}
                        transition={{
                          delay: 0.9 + i * 0.1,
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden rounded-lg border border-outline-variant bg-surface p-3 sm:block lg:col-span-2">
              <p className="mb-2 text-[11px] font-semibold text-fg">{t('mockup.activity')}</p>
              <ul className="space-y-2.5">
                {activity.map(({ text, dot }, i) => (
                  <motion.li
                    key={text}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.12 }}
                    className="flex items-start gap-2 text-[10px] leading-snug text-fg-muted"
                  >
                    <span className={`mt-1 size-1.5 shrink-0 rounded-full ${dot}`} />
                    {text}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  )
}
