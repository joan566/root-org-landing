import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { links } from '@/config/env'

export function FinalCta() {
  const { t } = useTranslation()
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--band-from)] to-[var(--band-to)] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 -left-24 size-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -right-20 -bottom-28 size-80 rounded-full bg-orange/30 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.12)_1px,transparent_0)] [background-size:22px_22px]" />
          </div>
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold text-white sm:text-5xl">
              {t('finalCta.title')}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{t('finalCta.subtitle')}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                href={links.register}
                variant="onDark"
                size="lg"
                icon={<ArrowRight size={18} />}
              >
                {t('finalCta.primary')}
              </Button>
              <Button href={links.signIn} variant="onDarkGhost" size="lg">
                {t('finalCta.secondary')}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
