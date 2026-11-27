import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, MessageSquarePlus, RefreshCw, ShieldCheck } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { ReviewDialog } from '@/components/reviews/ReviewDialog'
import { Stars } from '@/components/reviews/Stars'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { fadeUp } from '@/lib/motion'
import { reviewsApi, type PublicReviews } from '@/lib/reviewsApi'

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; data: PublicReviews }

/**
 * Real reviews only: every review comes from the backend and was written by a verified customer
 * (signed in, active member of an active organization). Nothing here is curated or hard-coded.
 */
export function Reviews() {
  const { t, i18n } = useTranslation()
  const [state, setState] = useState<State>({ status: 'loading' })
  const [writing, setWriting] = useState(false)

  const load = useCallback(() => {
    reviewsApi
      .list()
      .then((data) => setState({ status: 'ready', data }))
      .catch(() => setState({ status: 'error' }))
  }, [])

  useEffect(load, [load])

  const date = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'en' ? 'en-US' : 'es-CO', {
    month: 'long',
    year: 'numeric',
  })
  const write = (
    <button
      type="button"
      onClick={() => setWriting(true)}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-on-primary shadow-card transition hover:-translate-y-0.5 hover:shadow-lift hover:brightness-110"
    >
      <MessageSquarePlus size={18} /> {t('reviews.write')}
    </button>
  )

  return (
    <Section id="reviews" labelledBy="reviews-title" className="bg-surface/50">
      <SectionHeading
        id="reviews-title"
        eyebrow={t('reviews.eyebrow')}
        title={t('reviews.title')}
        subtitle={t('reviews.subtitle')}
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit rounded-2xl border border-outline-variant bg-surface p-6 shadow-card lg:sticky lg:top-24">
          {state.status === 'ready' && state.data.total > 0 ? (
            <>
              <p className="font-display text-5xl font-extrabold text-fg">
                {state.data.average?.toLocaleString(i18n.resolvedLanguage)}
              </p>
              <Stars value={state.data.average ?? 0} size={20} className="mt-2" />
              <p className="mt-2 text-sm text-fg-muted">
                {t('reviews.count', { count: state.data.total })}
              </p>
              <ul className="mt-5 space-y-1.5" aria-label={t('reviews.distribution')}>
                {[5, 4, 3, 2, 1].map((n) => {
                  const c = state.data.distribution[String(n)] ?? 0
                  return (
                    <li key={n} className="flex items-center gap-2 text-xs text-fg-muted">
                      <span className="w-3 text-right">{n}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
                        <span
                          className="block h-full rounded-full bg-accent"
                          style={{ width: `${(c / state.data.total) * 100}%` }}
                        />
                      </span>
                      <span className="w-6 text-right">{c}</span>
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <p className="text-fg-muted">{t('reviews.summaryEmpty')}</p>
          )}
          <div className="mt-6">{write}</div>
          <ul className="mt-6 space-y-3 border-t border-outline-variant pt-5 text-sm text-fg-muted">
            {(['verified', 'unfiltered', 'own'] as const).map((k) => (
              <li key={k} className="flex gap-2">
                <ShieldCheck size={18} className="shrink-0 text-primary" />
                {t(`reviews.trust.${k}`)}
              </li>
            ))}
          </ul>
        </aside>

        <div aria-live="polite">
          {state.status === 'loading' && (
            <ul className="grid gap-4 sm:grid-cols-2" aria-label={t('reviews.loading')}>
              {[0, 1, 2, 3].map((i) => (
                <li
                  key={i}
                  className="h-44 animate-pulse rounded-xl border border-outline-variant bg-surface"
                />
              ))}
            </ul>
          )}

          {state.status === 'error' && (
            <div className="rounded-xl border border-outline-variant bg-surface p-8 text-center">
              <p className="text-fg-muted">{t('reviews.error')}</p>
              <button
                type="button"
                onClick={() => {
                  setState({ status: 'loading' })
                  load()
                }}
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <RefreshCw size={15} /> {t('reviews.retry')}
              </button>
            </div>
          )}

          {state.status === 'ready' && state.data.items.length === 0 && (
            <div className="rounded-xl border border-dashed border-outline bg-surface p-10 text-center">
              <MessageSquarePlus size={32} className="mx-auto text-primary" />
              <p className="mt-4 text-lg font-semibold text-fg">{t('reviews.emptyTitle')}</p>
              <p className="mx-auto mt-2 max-w-md text-fg-muted">{t('reviews.emptyText')}</p>
            </div>
          )}

          {state.status === 'ready' && state.data.items.length > 0 && (
            <Stagger className="grid gap-4 sm:grid-cols-2" gap={0.06}>
              {state.data.items.map((r) => (
                <motion.article
                  key={r.id}
                  variants={fadeUp}
                  className="flex flex-col rounded-xl border border-outline-variant bg-surface p-6 shadow-card"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Stars value={r.rating} />
                    <time dateTime={r.updatedAt} className="text-xs text-fg-muted">
                      {date.format(new Date(r.updatedAt))}
                    </time>
                  </div>
                  <blockquote className="mt-3 flex-1 whitespace-pre-line text-fg">
                    {r.comment}
                  </blockquote>
                  <footer className="mt-5 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-container font-bold text-on-primary-container"
                    >
                      {r.authorName.charAt(0)}
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 text-sm font-semibold text-fg">
                        {r.authorName}
                        <BadgeCheck
                          size={15}
                          className="text-primary"
                          aria-label={t('reviews.verifiedBadge')}
                        />
                      </span>
                      <span className="block truncate text-xs text-fg-muted">
                        {[r.jobTitle, r.organizationName].filter(Boolean).join(' · ') ||
                          t('reviews.verifiedBadge')}
                      </span>
                    </span>
                  </footer>
                </motion.article>
              ))}
            </Stagger>
          )}
          {state.status === 'ready' && state.data.total > state.data.items.length && (
            <p className="mt-4 text-center text-xs text-fg-muted">
              {t('reviews.showing', { shown: state.data.items.length, total: state.data.total })}
            </p>
          )}
        </div>
      </div>

      <AnimatePresence>
        {writing && <ReviewDialog onClose={() => setWriting(false)} onChanged={load} />}
      </AnimatePresence>
    </Section>
  )
}
