import { motion, type HTMLMotionProps } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/motion'

/** Fades and slides its content in the first time it scrolls into view. */
export function Reveal({ delay = 0, ...props }: HTMLMotionProps<'div'> & { delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: fadeUp.hidden,
        visible: {
          ...(fadeUp.visible as object),
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
        },
      }}
      {...props}
    />
  )
}

/** Parent that staggers children using the `fadeUp` variant (children: <motion.* variants={fadeUp}>). */
export function Stagger({
  delay = 0,
  gap = 0.08,
  amount = 0.2,
  ...props
}: HTMLMotionProps<'div'> & { delay?: number; gap?: number; amount?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={stagger(delay, gap)}
      {...props}
    />
  )
}
