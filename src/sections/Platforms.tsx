import { motion } from 'framer-motion'
import { AppWindow, ArrowRight, Globe, Laptop, Monitor, Smartphone, Terminal } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal, Stagger } from '@/components/motion/Reveal'
import { DashboardMockup } from '@/components/mockups/DashboardMockup'
import { PhoneMockup } from '@/components/mockups/PhoneMockup'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { links } from '@/config/env'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

const icons = [Globe, Smartphone, Smartphone, Monitor, Laptop, Terminal]

export function Platforms() {
  const { t } = useTranslation()
  const items = tList(t, 'platforms.items')
  return (
    <Section labelledBy="platforms-title" className="bg-surface/50">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="platforms-title"
            align="left"
            eyebrow={t('platforms.eyebrow')}
            title={t('platforms.title')}
            subtitle={t('platforms.subtitle')}
          />
          <Stagger className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3" gap={0.06}>
            {items.map((p, i) => {
              const Icon = icons[i] ?? AppWindow
              return (
                <motion.div
                  key={p}
                  variants={fadeUp}
                  className="flex items-center gap-2.5 rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm font-semibold text-fg shadow-card"
                >
                  <Icon size={18} className="text-primary" />
                  {p}
                </motion.div>
              )
            })}
          </Stagger>
          <Reveal delay={0.2} className="mt-8">
            <Button href={links.app} icon={<ArrowRight size={18} />}>
              {t('platforms.cta')}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative pb-10 sm:pr-16">
          <DashboardMockup compact />
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 4 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 -bottom-2 w-36 sm:w-44"
          >
            <PhoneMockup className="h-80 sm:h-[22rem]" />
          </motion.div>
        </Reveal>
      </div>
    </Section>
  )
}
