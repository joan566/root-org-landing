import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { CountUp } from '@/components/motion/CountUp'
import { Stagger } from '@/components/motion/Reveal'
import { Container } from '@/components/ui/Container'
import { tList } from '@/lib/i18n'
import { fadeUp } from '@/lib/motion'

type Stat = { value: number; suffix: string; label: string }

/** Product facts (not customer metrics), so they stay true without marketing data. */
export function Stats() {
  const { t } = useTranslation()
  const items = tList<Stat>(t, 'stats.items')
  return (
    <section aria-label="RootOrg" className="py-16">
      <Container>
        <Stagger className="grid grid-cols-2 gap-6 rounded-2xl border border-outline-variant bg-surface p-8 shadow-card lg:grid-cols-4 lg:divide-x lg:divide-outline-variant">
          {items.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center lg:px-4">
              <p className="font-display text-4xl font-extrabold text-primary sm:text-5xl">
                <CountUp to={s.value} />
                {s.suffix}
              </p>
              <p className="mt-2 text-sm text-fg-muted">{s.label}</p>
            </motion.div>
          ))}
        </Stagger>
      </Container>
    </section>
  )
}
