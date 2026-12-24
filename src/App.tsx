import { MotionConfig } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Faq } from '@/sections/Faq'
import { Features } from '@/sections/Features'
import { FinalCta } from '@/sections/FinalCta'
import { Footer } from '@/sections/Footer'
import { Hero } from '@/sections/Hero'
import { HowItWorks } from '@/sections/HowItWorks'
import { LogosStrip } from '@/sections/LogosStrip'
import { ModulesShowcase } from '@/sections/ModulesShowcase'
import { MultiOrg } from '@/sections/MultiOrg'
import { Navbar } from '@/sections/Navbar'
import { Platforms } from '@/sections/Platforms'
import { Pricing } from '@/sections/Pricing'
import { Problem } from '@/sections/Problem'
import { Stats } from '@/sections/Stats'
import { Reviews } from '@/sections/Reviews'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'
import { useReviews } from '@/hooks/useReviews'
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
        <ModulesShowcase />
        <HowItWorks />
        <MultiOrg />
        <Platforms />
        <Stats />
        <Pricing />
        {shown && <Reviews {...reviews} />}
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}
