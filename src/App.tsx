import { MotionConfig } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Faq } from '@/sections/Faq'
import { Features } from '@/sections/Features'
import { FinalCta } from '@/sections/FinalCta'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { HowItWorks } from '@/sections/HowItWorks'
import { LogosStrip } from '@/sections/LogosStrip'
import { MultiOrg } from '@/sections/MultiOrg'
import { Navbar } from '@/sections/Navbar'
import { LossCalculator } from '@/sections/LossCalculator'
import { Pricing } from '@/sections/Pricing'
import { Problem } from '@/sections/Problem'
import { Reviews } from '@/sections/Reviews'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useReviews } from '@/hooks/useReviews'
import { useSiteEvents } from '@/hooks/useSiteEvents'
import { legalDocFor } from '@/config/routes'
import { LegalPage } from '@/pages/LegalPage'

export default function App() {
  const legalDoc = legalDocFor(window.location.pathname)
  if (legalDoc) {
    return (
      <MotionConfig reducedMotion="user">
        <LegalPage doc={legalDoc} />
      </MotionConfig>
    )
  }
  return <Home />
}

function Home() {
  const { t } = useTranslation()
  const { shown, ...reviews } = useReviews()
  const ownVisits = useSiteEvents()
  return (
    // reducedMotion="user": framer skips transform animations when the OS asks for less motion.
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
      >
        {t('a11y.skip')}
      </a>
      <Navbar reviews={shown} />
      <main id="main">
        <Hero />
        <LogosStrip />
        <Problem />
        <Features />
        <HowItWorks />
        <MultiOrg />
        <LossCalculator />
        <Pricing />
        {shown && <Reviews {...reviews} />}
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
      {ownVisits && (
        <p
          role="status"
          className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-sm rounded-xl border border-outline-variant bg-surface p-4 text-center text-sm font-semibold text-fg shadow-lift"
        >
          {t(`ownVisits.${ownVisits}`)}
        </p>
      )}
    </MotionConfig>
  )
}
