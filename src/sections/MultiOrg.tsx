import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal, Stagger } from '@/components/motion/Reveal'
import { OrgTree } from '@/components/mockups/OrgTree'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

export function MultiOrg() {
  const { t } = useTranslation()
  return (
    <Section labelledBy="multiorg-title" className="bg-surface/50">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="multiorg-title"
            align="left"
            eyebrow={t('multiorg.eyebrow')}
            title={t('multiorg.title')}
            subtitle={t('multiorg.subtitle')}
          />
          <Stagger className="mt-8 space-y-4">
            {tList(t, 'multiorg.points').map((p) => (
              <motion.p key={p} variants={fadeUp} className="flex gap-3 text-fg">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-primary" />
                {p}
              </motion.p>
            ))}
          </Stagger>
        </div>
        <Reveal delay={0.1}>
          <OrgTree />
        </Reveal>
      </div>
    </Section>
  )
}
