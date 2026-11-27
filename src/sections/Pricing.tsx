import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { links } from '@/config/env'
import { CURRENCY, plans } from '@/data/pricing'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

export function Pricing() {
  const { t, i18n } = useTranslation()
  const [yearly, setYearly] = useState(true)
  const fmt = new Intl.NumberFormat(i18n.resolvedLanguage === 'en' ? 'en-US' : 'es-CO', {
    style: 'currency',
    currency: CURRENCY,
    maximumFractionDigits: 0,
  })

  return (
    <Section id="pricing" labelledBy="pricing-title">
      <SectionHeading
        id="pricing-title"
        eyebrow={t('pricing.eyebrow')}
        title={t('pricing.title')}
        subtitle={t('pricing.subtitle')}
      />

      <div className="mt-10 flex items-center justify-center gap-3">
        <div
          role="radiogroup"
          aria-label={t('pricing.eyebrow')}
          className="relative flex rounded-full border border-outline-variant bg-surface p-1 shadow-card"
        >
          {[false, true].map((isYearly) => (
            <button
              key={String(isYearly)}
              type="button"
              role="radio"
              aria-checked={yearly === isYearly}
              onClick={() => setYearly(isYearly)}
              className={cn(
                'relative rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                yearly === isYearly ? 'text-on-primary' : 'text-fg-muted hover:text-fg',
              )}
            >
              {yearly === isYearly && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">
                {isYearly ? t('pricing.yearly') : t('pricing.monthly')}
              </span>
            </button>
          ))}
        </div>
        <span className="rounded-full bg-accent-container px-2.5 py-1 text-xs font-bold text-on-accent-container">
          {t('pricing.save')}
        </span>
      </div>

      <Stagger className="mt-12 grid items-stretch gap-6 lg:grid-cols-3" gap={0.12}>
        {plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly
          const features = tList(t, `pricing.plans.${plan.key}.features`)
          return (
            <motion.article
              key={plan.key}
              variants={fadeUp}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-surface p-7 sm:p-8',
                plan.highlighted
                  ? 'border-2 border-accent shadow-lift lg:-my-4 lg:py-12'
                  : 'border-outline-variant shadow-card',
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs font-bold text-on-accent">
                  <Sparkles size={12} /> {t('pricing.popular')}
                </span>
              )}
              <h3 className="text-xl font-bold text-fg">{t(`pricing.plans.${plan.key}.name`)}</h3>
              <p className="mt-1 text-sm text-fg-muted">{t(`pricing.plans.${plan.key}.desc`)}</p>

              <div className="mt-6 flex h-14 items-end gap-1">
                {price === null ? (
                  <span className="font-display text-4xl font-extrabold text-fg">
                    {t('pricing.custom')}
                  </span>
                ) : (
                  <>
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={price}
                        initial={{ y: 16, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -16, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="font-display text-5xl font-extrabold text-fg"
                      >
                        {fmt.format(price)}
                      </motion.span>
                    </AnimatePresence>
                    <span className="mb-1.5 text-fg-muted">{t('pricing.perMonth')}</span>
                  </>
                )}
              </div>
              <p className="h-5 text-xs text-fg-muted">
                {yearly && price ? t('pricing.billedYearly') : ''}
              </p>

              <Button
                href={plan.cta === 'contact' ? links.contact : links.register}
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="mt-6 w-full"
                icon={<ArrowRight size={16} />}
              >
                {t(`pricing.plans.${plan.key}.cta`)}
              </Button>

              <ul className="mt-8 space-y-3 text-sm">
                {features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-fg">
                    <Check size={18} className="shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          )
        })}
      </Stagger>
    </Section>
  )
}
