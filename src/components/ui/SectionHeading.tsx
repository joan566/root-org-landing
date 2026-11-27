import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}: {
  id?: string
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <motion.div
      variants={stagger()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      className={cn(
        'max-w-3xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className="mb-3 text-sm font-semibold tracking-wider text-accent uppercase"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        id={id}
        variants={fadeUp}
        className="text-3xl font-bold text-fg sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p variants={fadeUp} className="mt-4 text-lg text-fg-muted">
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  )
}
