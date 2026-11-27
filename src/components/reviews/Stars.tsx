import { Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'

/** Read-only stars; `value` may be fractional (an average). */
export function Stars({
  value,
  size = 16,
  className,
}: {
  value: number
  size?: number
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <span
      role="img"
      aria-label={t('reviews.starsLabel', { value: value.toLocaleString() })}
      className={cn('inline-flex gap-0.5', className)}
    >
      {[1, 2, 3, 4, 5].map((n) => {
        const fill = Math.max(0, Math.min(1, value - (n - 1)))
        return (
          <span key={n} className="relative inline-block" style={{ width: size, height: size }}>
            <Star
              size={size}
              className="absolute inset-0 text-outline-variant"
              fill="currentColor"
            />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star size={size} className="text-accent" fill="currentColor" />
            </span>
          </span>
        )
      })}
    </span>
  )
}

/** 1–5 star picker as a radio group (arrow keys work natively). */
export function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const { t } = useTranslation()
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-fg">{t('reviews.form.rating')}</legend>
      <div className="mt-2 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <label
            key={n}
            className="cursor-pointer rounded-md p-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary"
          >
            <input
              type="radio"
              name="rating"
              value={n}
              checked={value === n}
              onChange={() => onChange(n)}
              className="sr-only"
              aria-label={t('reviews.starsOption', { count: n })}
            />
            <Star
              size={30}
              fill="currentColor"
              className={cn(
                'transition-colors',
                n <= value ? 'text-accent' : 'text-outline-variant hover:text-accent/60',
              )}
            />
          </label>
        ))}
      </div>
    </fieldset>
  )
}
