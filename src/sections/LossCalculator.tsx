import { ArrowRight } from 'lucide-react'
import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { links } from '@/config/env'
import { plans } from '@/data/pricing'
import { useMoney } from '@/hooks/useMoney'

const WEEKS_PER_MONTH = 52 / 12
const PLAN = plans.find((p) => p.key === 'professional')!

function Slider({
  label,
  hint,
  value,
  text,
  onChange,
  ...range
}: {
  label: string
  hint?: string
  value: number
  text: string
  onChange: (value: number) => void
  min: number
  max: number
  step: number
}) {
  const id = useId()
  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-fg">
          {label}
        </label>
        <output
          htmlFor={id}
          className="shrink-0 font-display text-2xl font-extrabold text-primary tabular-nums"
        >
          {text}
        </output>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-fg-muted">
          {hint}
        </p>
      )}
      <input
        id={id}
        type="range"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={text}
        aria-describedby={hint && `${id}-hint`}
        className="mt-3 h-11 w-full cursor-pointer accent-primary"
        {...range}
      />
    </div>
  )
}

/**
 * What running out of stock costs a month, with the visitor's own numbers, next to the price of the plan.
 * It asks for the profit and not the price of a sale, so both amounts can be compared, and promises
 * nothing: when the plan does not pay for itself, it says so.
 */
export function LossCalculator() {
  const { t } = useTranslation()
  const money = useMoney()
  const [sales, setSales] = useState(2)
  const [profit, setProfit] = useState(15000)
  if (PLAN.monthly === null) return null

  const loss = Math.round((sales * WEEKS_PER_MONTH * profit) / 1000) * 1000
  const toRecover = Math.ceil(PLAN.monthly / profit)
  const plan = t('pricing.plans.professional.name')

  return (
    <Section id="calculator" labelledBy="calculator-title">
      <SectionHeading
        id="calculator-title"
        eyebrow={t('calculator.eyebrow')}
        title={t('calculator.title')}
        subtitle={t('calculator.subtitle')}
      />
      <Reveal className="mx-auto mt-12 grid max-w-5xl overflow-hidden rounded-2xl border border-outline-variant bg-surface shadow-card lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center gap-8 p-6 sm:p-10">
          <Slider
            label={t('calculator.sales')}
            value={sales}
            text={String(sales)}
            onChange={setSales}
            min={1}
            max={30}
            step={1}
          />
          <Slider
            label={t('calculator.profit')}
            hint={t('calculator.profitHint')}
            value={profit}
            text={money(profit)}
            onChange={setProfit}
            min={1000}
            max={100000}
            step={1000}
          />
        </div>
        <div className="border-t border-outline-variant bg-primary-container/50 p-6 sm:p-10 lg:border-t-0 lg:border-l">
          <div aria-live="polite">
            <p className="font-semibold text-fg">{t('calculator.loss')}</p>
            <p className="mt-1 font-display text-4xl font-extrabold text-fg tabular-nums sm:text-5xl">
              {money(loss)}
            </p>
            <p className="mt-5 border-t border-outline-variant pt-5 text-fg">
              {t('calculator.price', { plan, price: money(PLAN.monthly) })}
            </p>
            <p className="mt-2 font-semibold text-fg">
              {loss > PLAN.monthly
                ? t('calculator.paysOff', { count: toRecover })
                : t('calculator.notEnough')}
            </p>
          </div>
          <Button href={links.register} className="mt-6 w-full" icon={<ArrowRight size={16} />}>
            {t('hero.primary')}
          </Button>
          <p className="mt-4 text-xs text-fg-muted">{t('calculator.note')}</p>
        </div>
      </Reveal>
    </Section>
  )
}
