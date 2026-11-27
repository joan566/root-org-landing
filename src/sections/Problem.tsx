import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

type Item = { pain: string; fix: string }

export function Problem() {
  const { t } = useTranslation()
  const items = tList<Item>(t, 'problem.items')
  return (
    <Section labelledBy="problem-title">
      <SectionHeading
        id="problem-title"
        eyebrow={t('problem.eyebrow')}
        title={t('problem.title')}
        subtitle={t('problem.subtitle')}
      />
      <Stagger className="mt-14 grid gap-4 lg:grid-cols-3" gap={0.12}>
        {items.map((it) => (
          <motion.article
            key={it.pain}
            variants={fadeUp}
            className="flex flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-card"
          >
            <div className="flex gap-3 p-6">
              <XCircle size={20} className="mt-0.5 shrink-0 text-error" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-fg-muted uppercase">
                  {t('problem.before')}
                </p>
                <p className="mt-1 text-fg">{it.pain}</p>
              </div>
            </div>
            <div className="relative flex flex-1 gap-3 border-t border-outline-variant bg-primary-container/50 p-6">
              <span className="absolute -top-3.5 left-6 grid size-7 place-items-center rounded-full border border-outline-variant bg-surface text-primary">
                <ArrowRight size={14} className="rotate-90" />
              </span>
              <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-success" />
              <div>
                <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                  {t('problem.after')}
                </p>
                <p className="mt-1 font-medium text-fg">{it.fix}</p>
              </div>
            </div>
          </motion.article>
        ))}
      </Stagger>
    </Section>
  )
}
