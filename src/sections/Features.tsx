import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { features } from '@/data/features'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

function StockVisual() {
  const rows = [
    { w: 78, c: 'bg-chart-blue' },
    { w: 56, c: 'bg-chart-green' },
    { w: 34, c: 'bg-chart-amber' },
  ]
  return (
    <div aria-hidden="true" className="mt-6 space-y-2.5">
      {rows.map((r, i) => (
        <div key={i} className="h-2.5 rounded-full bg-surface-2">
          <motion.div
            className={`h-full rounded-full ${r.c}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${r.w}%` }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      ))}
    </div>
  )
}

function ReportsVisual() {
  const h = [35, 52, 44, 68, 58, 80, 72, 92]
  return (
    <div aria-hidden="true" className="mt-6 flex h-20 items-end gap-1.5">
      {h.map((v, i) => (
        <motion.span
          key={i}
          className={cn('flex-1 rounded-t-sm', i === h.length - 1 ? 'bg-accent' : 'bg-primary/70')}
          initial={{ height: 0 }}
          whileInView={{ height: `${v}%` }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </div>
  )
}

export function Features() {
  const { t } = useTranslation()
  const ops = tList(t, 'features.opTypes')
  return (
    <Section id="features" labelledBy="features-title" className="bg-surface/50">
      <SectionHeading
        id="features-title"
        eyebrow={t('features.eyebrow')}
        title={t('features.title')}
        subtitle={t('features.subtitle')}
      />
      <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ key, icon: Icon, wide }) => (
          <motion.article
            key={key}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className={cn(
              'group relative overflow-hidden rounded-xl border border-outline-variant bg-surface p-6 shadow-card transition-shadow duration-300 hover:shadow-lift sm:p-7',
              wide && 'lg:col-span-2',
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="grid size-11 place-items-center rounded-lg bg-primary-container text-on-primary-container transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-xl font-bold text-fg">{t(`features.items.${key}.title`)}</h3>
            <p className="mt-2 text-fg-muted">{t(`features.items.${key}.desc`)}</p>
            {key === 'stock' && <StockVisual />}
            {key === 'reports' && <ReportsVisual />}
            {key === 'operations' && (
              <div aria-hidden="true" className="mt-5 flex flex-wrap gap-1.5">
                {ops.map((o) => (
                  <span
                    key={o}
                    className="rounded-full border border-outline-variant bg-surface-2 px-2.5 py-0.5 text-xs text-fg-muted"
                  >
                    {o}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        ))}
      </Stagger>
    </Section>
  )
}
