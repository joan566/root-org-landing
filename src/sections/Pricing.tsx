import { motion } from 'framer-motion'
import { ArrowRight, Check, Gift, Sparkles, Store } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { links } from '@/config/env'
import { annualPrice, annualSavings, plans, TRIAL_DAYS } from '@/data/pricing'
import { useMoney } from '@/hooks/useMoney'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

const LIMITS = ['users', 'branches', 'warehouses'] as const

function FeatureList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-fg">
          <Check size={18} className="shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Pricing() {
  const { t } = useTranslation()
  const money = useMoney()
  const common = tList(t, 'pricing.common.items')

  return (
    <Section id="pricing" labelledBy="pricing-title">
      <SectionHeading
        id="pricing-title"
        eyebrow={t('pricing.eyebrow')}
        title={t('pricing.title')}
        subtitle={t('pricing.subtitle', { days: TRIAL_DAYS })}
      />

      <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 rounded-2xl border border-accent/40 bg-accent-container/40 p-5 text-center sm:flex-row sm:text-left">
        <Gift size={28} className="shrink-0 text-accent" />
        <p className="flex-1 text-sm text-fg">
          <strong>{t('pricing.trialTitle', { days: TRIAL_DAYS })}</strong> {t('pricing.trialText')}
        </p>
        <Button href={links.register} variant="accent" size="sm" icon={<ArrowRight size={16} />}>
          {t('pricing.trialCta')}
        </Button>
      </div>

      <Stagger className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3" gap={0.12}>
        {plans.map((plan) => {
          const features = tList(t, `pricing.plans.${plan.key}.features`)
          return (
            <motion.article
              key={plan.key}
              variants={fadeUp}
              className={cn(
                'relative flex flex-col rounded-2xl border bg-surface p-5 sm:p-8',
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
              <p className="mt-1 min-h-10 text-sm text-fg-muted">
                {t(`pricing.plans.${plan.key}.desc`)}
              </p>

              {plan.monthly !== null && (
                <>
                  <p className="mt-6 flex items-end gap-1">
                    <span className="font-display text-4xl font-extrabold text-fg sm:text-5xl lg:text-4xl xl:text-5xl">
                      {money(plan.monthly)}
                    </span>
                    <span className="mb-1.5 text-fg-muted">{t('pricing.perMonth')}</span>
                  </p>
                  <p className="mt-2 text-sm text-fg">
                    {t('pricing.annual', { price: money(annualPrice(plan.monthly)) })}
                  </p>
                  <p className="text-sm font-semibold text-primary">
                    {t('pricing.annualSavings', { amount: money(annualSavings(plan.monthly)) })}
                  </p>
                </>
              )}

              <dl className="mt-6 grid grid-cols-3 gap-2 rounded-xl bg-surface-2 p-3 text-center">
                {LIMITS.map((k) => (
                  <div key={k}>
                    <dt className="text-[11px] text-fg-muted">{t(`pricing.limits.${k}`)}</dt>
                    <dd className="font-display text-lg font-bold text-fg">
                      {plan.limits[k] ?? t('pricing.unlimited')}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex-1 text-sm">
                {features.length > 0 && <FeatureList items={features} className="mb-6" />}
                <p className="mb-3 font-semibold text-fg">{t('pricing.common.title')}</p>
                <FeatureList items={common} />
              </div>

              <Button
                href={plan.key === 'enterprise' ? links.contact : links.register}
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="mt-8 w-full"
                icon={<ArrowRight size={16} />}
              >
                {t(`pricing.plans.${plan.key}.cta`)}
              </Button>
            </motion.article>
          )
        })}
      </Stagger>

      <p className="mt-8 text-center text-xs text-fg-muted">{t('pricing.taxNote')}</p>

      <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-outline-variant bg-surface p-5 text-left">
        <Store size={24} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm text-fg">
          <strong>{t('pricing.addon.title')}</strong> {t('pricing.addon.text')}
        </p>
      </div>

      <p className="mt-8 text-center text-sm text-fg-muted">
        {t('pricing.custom')}{' '}
        <a href={links.contact} className="font-semibold text-primary hover:underline">
          {t('pricing.customCta')}
        </a>
      </p>
    </Section>
  )
}
