import { motion } from 'framer-motion'
import { GitBranch, KeyRound, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal, Stagger } from '@/components/motion/Reveal'
import { OrgTree } from '@/components/mockups/OrgTree'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

type Point = { title: string; desc: string }
const icons = [GitBranch, KeyRound, Users]

export function MultiOrg() {
  const { t } = useTranslation()
  const points = tList<Point>(t, 'multiorg.points')
  return (
    <Section labelledBy="multiorg-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="multiorg-title"
            align="left"
            eyebrow={t('multiorg.eyebrow')}
            title={t('multiorg.title')}
            subtitle={t('multiorg.subtitle')}
          />
          <Stagger className="mt-8 space-y-5">
            {points.map((p, i) => {
              const Icon = icons[i]
              return (
                <motion.div key={p.title} variants={fadeUp} className="flex gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-container text-on-accent-container">
                    <Icon size={19} />
                  </span>
                  <div>
                    <h3 className="font-sans font-semibold text-fg">{p.title}</h3>
                    <p className="text-fg-muted">{p.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </Stagger>
        </div>
        <Reveal delay={0.1}>
          <OrgTree />
        </Reveal>
      </div>
    </Section>
  )
}
