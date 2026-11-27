import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Check, CheckCircle2, PackageX, PlayCircle } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { DashboardMockup } from '@/components/mockups/DashboardMockup'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { links } from '@/config/env'
import { tList } from '@/lib/i18n'
import { fadeUp, stagger } from '@/lib/motion'

export function Hero() {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const chips = tList(t, 'hero.chips')

  // Subtle 3D tilt of the mockup following the pointer.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 20 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 120, damping: 20 })
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  const float = (delay: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -10, 0] },
          transition: { duration: 5, repeat: Infinity, ease: 'easeInOut' as const, delay },
        }

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background: dot grid + soft brand glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-40 left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-40 -right-40 size-[28rem] rounded-full bg-accent/15 blur-3xl" />
      </div>

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Badge>
              <span className="size-1.5 rounded-full bg-accent" />
              {t('hero.eyebrow')}
            </Badge>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl leading-[1.08] font-extrabold text-fg sm:text-5xl lg:text-6xl"
          >
            {t('hero.titleA')} <span className="text-gradient">{t('hero.titleB')}</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-lg text-fg-muted">
            {t('hero.subtitle')}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={links.register} size="lg" icon={<ArrowRight size={18} />}>
              {t('hero.primary')}
            </Button>
            <Button href="#how" variant="secondary" size="lg">
              <PlayCircle size={18} className="text-primary" />
              {t('hero.secondary')}
            </Button>
          </motion.div>
          <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {chips.map((c) => (
              <li key={c} className="flex items-center gap-1.5 text-sm text-fg-muted">
                <Check size={16} className="text-success" />
                {c}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="relative [perspective:1200px]"
        >
          <motion.div style={{ rotateX, rotateY }} className="relative">
            <DashboardMockup />

            <motion.div
              {...float(0)}
              className="absolute -bottom-6 -left-3 hidden w-60 rounded-lg border border-outline-variant bg-surface p-3 shadow-lift sm:block lg:-left-10"
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5 }}
                className="flex items-center gap-3"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent-container text-on-accent-container">
                  <PackageX size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-fg">{t('hero.floatLowStock')}</span>
                  <span className="block truncate text-[11px] text-fg-muted">
                    {t('hero.floatLowStockDetail')}
                  </span>
                </span>
              </motion.div>
            </motion.div>

            <motion.div
              {...float(1.5)}
              className="absolute -top-6 -right-3 hidden w-56 rounded-lg border border-outline-variant bg-surface p-3 shadow-lift sm:block lg:-right-8"
            >
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8 }}
                className="flex items-center gap-3"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-md bg-success/15 text-success">
                  <CheckCircle2 size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-bold text-fg">{t('hero.floatSale')}</span>
                  <span className="block truncate text-[11px] text-fg-muted">
                    {t('hero.floatSaleDetail')}
                  </span>
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
