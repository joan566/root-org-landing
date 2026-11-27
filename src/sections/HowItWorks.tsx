import { motion, useScroll, useSpring } from 'framer-motion'
import { Building2, Rocket, Settings2 } from 'lucide-react'
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Stagger } from '@/components/motion/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

type Step = { title: string; desc: string }
const icons = [Building2, Settings2, Rocket]

export function HowItWorks() {
  const { t } = useTranslation()
  const steps = tList<Step>(t, 'how.steps')
  const ref = useRef<HTMLDivElement>(null)
  // The connector line draws itself as the steps scroll through the viewport.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

  return (
    <Section id="how" labelledBy="how-title" className="bg-surface/50">
      <SectionHeading id="how-title" eyebrow={t('how.eyebrow')} title={t('how.title')} />
      <div ref={ref} className="relative mt-16">
        {/* Horizontal connector (lg) */}
        <div
          aria-hidden="true"
          className="absolute top-8 right-[16%] left-[16%] hidden h-0.5 bg-outline-variant lg:block"
        >
          <motion.div
            style={{ scaleX: progress }}
            className="h-full origin-left bg-gradient-to-r from-primary to-accent"
          />
        </div>
        {/* Vertical connector (mobile) */}
        <div
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-8 w-0.5 bg-outline-variant lg:hidden"
        >
          <motion.div
            style={{ scaleY: progress }}
            className="h-full origin-top bg-gradient-to-b from-primary to-accent"
          />
        </div>

        <Stagger className="relative grid gap-10 lg:grid-cols-3 lg:gap-8" gap={0.15}>
          {steps.map((s, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className="flex gap-5 lg:flex-col lg:items-center lg:text-center"
              >
                <div className="relative shrink-0">
                  <span className="grid size-16 place-items-center rounded-2xl border border-outline-variant bg-surface text-primary shadow-card">
                    <Icon size={26} />
                  </span>
                  <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">
                    {i + 1}
                  </span>
                </div>
                <div className="pt-1 lg:pt-4">
                  <h3 className="text-xl font-bold text-fg">{s.title}</h3>
                  <p className="mt-2 text-fg-muted lg:mx-auto lg:max-w-xs">{s.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </Stagger>
      </div>
    </Section>
  )
}
