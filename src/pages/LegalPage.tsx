import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Container } from '@/components/ui/Container'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import type { LegalDoc } from '@/config/routes'
import { tList } from '@/lib/i18n'
import { Footer } from '@/sections/Footer'

type LegalSection = { title: string; body?: string[]; items?: string[]; after?: string }

/** Terms and conditions or the personal data policy; the text lives in the locales under `legal`. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const { t, i18n } = useTranslation()
  const sections = tList<LegalSection>(t, `legal.${doc}.sections`)
  const note = t('legal.translationNote')

  useEffect(() => {
    document.title = t(`legal.${doc}.metaTitle`)
  }, [doc, t, i18n.resolvedLanguage])

  return (
    <>
      <header className="border-b border-outline-variant bg-bg/80 backdrop-blur-xl">
        <Container className="flex h-16 items-center justify-between gap-4">
          <a href="/" aria-label={t('a11y.home')} className="shrink-0">
            <BrandLogo />
          </a>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </Container>
      </header>
      <main id="main">
        <Container className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-primary"
            >
              <ArrowLeft size={16} aria-hidden />
              {t('legal.back')}
            </a>
            <article className="mt-6">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-fg sm:text-4xl">
                {t(`legal.${doc}.title`)}
              </h1>
              <p className="mt-3 text-sm text-fg-muted">
                {t('legal.updatedLabel')}: {t(`legal.${doc}.updated`)}
              </p>
              {note && (
                <p className="mt-4 rounded-md bg-surface-2 px-4 py-3 text-sm text-fg-muted">
                  {note}
                </p>
              )}
              {tList(t, `legal.${doc}.intro`).map((p) => (
                <p key={p} className="mt-6 leading-relaxed text-fg">
                  {p}
                </p>
              ))}
              {sections.map((s) => (
                <section key={s.title} className="mt-10">
                  <h2 className="font-display text-xl font-bold text-fg">{s.title}</h2>
                  {s.body?.map((p) => (
                    <p key={p} className="mt-3 leading-relaxed text-fg">
                      {p}
                    </p>
                  ))}
                  {s.items && (
                    <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-fg marker:text-fg-muted">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  )}
                  {s.after && <p className="mt-3 leading-relaxed text-fg">{s.after}</p>}
                </section>
              ))}
            </article>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}
