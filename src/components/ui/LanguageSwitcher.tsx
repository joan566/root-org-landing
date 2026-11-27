import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '@/i18n'
import { cn } from '@/lib/cn'

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n, t } = useTranslation()
  const current = i18n.resolvedLanguage
  return (
    <div
      role="group"
      aria-label={t('a11y.language')}
      className={cn('relative flex rounded-md bg-surface-2 p-0.5 text-xs font-semibold', className)}
    >
      {LANGUAGES.map((lng) => (
        <button
          key={lng}
          type="button"
          onClick={() => void i18n.changeLanguage(lng)}
          aria-pressed={current === lng}
          className={cn(
            'relative z-10 rounded px-2.5 py-1.5 uppercase transition-colors',
            current === lng ? 'text-fg' : 'text-fg-muted hover:text-fg',
          )}
        >
          {current === lng && (
            <motion.span
              layoutId="lang-pill"
              className="absolute inset-0 -z-10 rounded bg-surface shadow-card"
              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
            />
          )}
          {lng}
        </button>
      ))}
    </div>
  )
}
