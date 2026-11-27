import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Loader2, LogIn, Trash2, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { links } from '@/config/env'
import { cn } from '@/lib/cn'
import {
  ApiError,
  reviewsApi,
  type ApiErrorKind,
  type MyReview,
  type ReviewDraft,
  type Session,
} from '@/lib/reviewsApi'
import { StarInput } from './Stars'

const MIN_COMMENT = 10
const MAX_COMMENT = 600

type Step = 'signIn' | 'form' | 'notVerified' | 'done'

const field =
  'mt-1.5 w-full rounded-md border border-outline-variant bg-bg px-3 py-2.5 text-fg placeholder:text-fg-muted/70 focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none'

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-fg">
      {label}
      {hint && <span className="ml-1 font-normal text-fg-muted">{hint}</span>}
      {children}
    </label>
  )
}

/**
 * Sign in with a RootOrg account, then write, edit or delete the review. The session lives only in
 * memory while the dialog is open and is closed on the server when the dialog closes.
 */
export function ReviewDialog({
  onClose,
  onChanged,
}: {
  onClose: () => void
  onChanged: () => void
}) {
  const { t } = useTranslation()
  const [step, setStep] = useState<Step>('signIn')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<ApiErrorKind | 'tooShort' | 'noRating' | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [me, setMe] = useState<MyReview | null>(null)
  const [deleted, setDeleted] = useState(false)
  const [draft, setDraft] = useState<ReviewDraft>({
    rating: 0,
    comment: '',
    jobTitle: '',
    organizationUnitId: null,
  })
  const sessionRef = useRef<Session | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    sessionRef.current = session
  }, [session])

  // Close the server session when the dialog goes away, whatever the path.
  useEffect(
    () => () => {
      if (sessionRef.current) void reviewsApi.signOut(sessionRef.current)
    },
    [],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    panelRef.current?.querySelector<HTMLElement>('input, button')?.focus()
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, step])

  const run = async (fn: () => Promise<void>) => {
    setBusy(true)
    setError(null)
    try {
      await fn()
    } catch (e) {
      setError(e instanceof ApiError ? e.kind : 'network')
    } finally {
      setBusy(false)
    }
  }

  const signIn = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    void run(async () => {
      const s = await reviewsApi.signIn(String(data.get('email')), String(data.get('password')))
      setSession(s)
      const mine = await reviewsApi.mine(s)
      setMe(mine)
      if (mine.review) {
        setDraft({
          rating: mine.review.rating,
          comment: mine.review.comment,
          jobTitle: mine.review.jobTitle ?? '',
          organizationUnitId: mine.review.organizationUnitId,
        })
      }
      setStep(mine.verified ? 'form' : 'notVerified')
    })
  }

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (!session) return
    if (draft.rating < 1) return setError('noRating')
    if (draft.comment.trim().length < MIN_COMMENT) return setError('tooShort')
    void run(async () => {
      await reviewsApi.save(session, draft)
      setDeleted(false)
      setStep('done')
      onChanged()
    })
  }

  const remove = () => {
    if (!session || !window.confirm(t('reviews.form.confirmDelete'))) return
    void run(async () => {
      await reviewsApi.remove(session)
      setDeleted(true)
      setStep('done')
      onChanged()
    })
  }

  const errorText = error && (
    <p role="alert" className="rounded-md bg-error/10 px-3 py-2 text-sm text-error">
      {t(`reviews.errors.${error}`, { min: MIN_COMMENT })}
    </p>
  )

  const submit = (label: string, icon?: ReactNode) => (
    <button
      type="submit"
      disabled={busy}
      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-on-primary shadow-card transition hover:brightness-110 disabled:opacity-60"
    >
      {busy ? <Loader2 size={16} className="animate-spin" /> : icon}
      {label}
    </button>
  )

  return (
    <motion.div
      className="fixed inset-0 z-[60] grid place-items-center overflow-y-auto bg-graphite/60 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-dialog-title"
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-lg rounded-2xl border border-outline-variant bg-surface p-6 shadow-lift sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t('reviews.form.close')}
          className="absolute top-4 right-4 grid size-9 place-items-center rounded-md text-fg-muted hover:bg-surface-2 hover:text-fg"
        >
          <X size={18} />
        </button>
        <h2 id="review-dialog-title" className="pr-10 text-2xl font-bold text-fg">
          {t(`reviews.form.title.${step}`)}
        </h2>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            {step === 'signIn' && (
              <form onSubmit={signIn} className="mt-4 space-y-4">
                <p className="text-sm text-fg-muted">{t('reviews.form.signInIntro')}</p>
                <Field label={t('reviews.form.email')}>
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={field}
                  />
                </Field>
                <Field label={t('reviews.form.password')}>
                  <input
                    name="password"
                    type="password"
                    required
                    autoComplete="current-password"
                    className={field}
                  />
                </Field>
                {errorText}
                {submit(t('reviews.form.signIn'), <LogIn size={16} />)}
                <p className="text-center text-xs text-fg-muted">{t('reviews.form.privacy')}</p>
              </form>
            )}

            {step === 'notVerified' && (
              <div className="mt-4 space-y-4 text-fg-muted">
                <p>{t('reviews.form.notVerified')}</p>
                <a
                  href={links.register}
                  className="inline-flex h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-on-primary"
                >
                  {t('reviews.form.startTrial')}
                </a>
              </div>
            )}

            {step === 'form' && me && (
              <form onSubmit={save} className="mt-4 space-y-5">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-primary-container px-3 py-1 text-xs font-semibold text-on-primary-container">
                  <BadgeCheck size={14} /> {t('reviews.form.as', { name: me.displayName })}
                </p>
                <StarInput
                  value={draft.rating}
                  onChange={(rating) => setDraft({ ...draft, rating })}
                />
                <div>
                  <Field label={t('reviews.form.comment')}>
                    <textarea
                      required
                      rows={5}
                      maxLength={MAX_COMMENT}
                      value={draft.comment}
                      onChange={(e) => setDraft({ ...draft, comment: e.target.value })}
                      placeholder={t('reviews.form.commentPlaceholder')}
                      className={cn(field, 'resize-y')}
                    />
                  </Field>
                  <p className="mt-1 text-right text-xs text-fg-muted">
                    {draft.comment.length}/{MAX_COMMENT}
                  </p>
                </div>
                <Field label={t('reviews.form.jobTitle')} hint={t('reviews.form.optional')}>
                  <input
                    maxLength={80}
                    value={draft.jobTitle}
                    onChange={(e) => setDraft({ ...draft, jobTitle: e.target.value })}
                    placeholder={t('reviews.form.jobTitlePlaceholder')}
                    className={field}
                  />
                </Field>
                <Field label={t('reviews.form.organization')}>
                  <select
                    value={draft.organizationUnitId ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        organizationUnitId: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    className={field}
                  >
                    <option value="">{t('reviews.form.noOrganization')}</option>
                    {me.organizations.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <p className="text-xs text-fg-muted">
                  {t('reviews.form.publicNote', { name: me.displayName })}
                </p>
                {errorText}
                {submit(t(me.review ? 'reviews.form.update' : 'reviews.form.publish'))}
                {me.review && (
                  <button
                    type="button"
                    onClick={remove}
                    disabled={busy}
                    className="inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-error hover:underline disabled:opacity-60"
                  >
                    <Trash2 size={15} /> {t('reviews.form.delete')}
                  </button>
                )}
              </form>
            )}

            {step === 'done' && (
              <div className="mt-4 space-y-5">
                <p className="text-fg-muted">
                  {t(deleted ? 'reviews.form.deleted' : 'reviews.form.thanks')}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 w-full items-center justify-center rounded-md border border-outline-variant bg-surface px-5 text-sm font-semibold text-fg hover:bg-surface-2"
                >
                  {t('reviews.form.close')}
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
