import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Check, CheckCircle2, PackageX } from 'lucide-react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BrowserFrame } from '@/components/mockups/DeviceFrame'
import { PosMockup } from '@/components/mockups/PosMockup'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { links } from '@/config/env'
import { heroClip } from '@/data/clips'
import { useIsDark } from '@/hooks/useIsDark'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'
import { tList } from '@/lib/i18n'
import { ease, fadeUp, stagger } from '@/lib/motion'

/** The hero's story: a sale is charged and the low stock alert arrives. Stands in until there is a clip. */
function SaleAndAlert() {
  const { t } = useTranslation()
  return (
    <>
      <PosMockup />
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1 }}
        className="absolute -top-6 -right-3 hidden w-56 items-center gap-3 rounded-lg border border-outline-variant bg-surface p-3 shadow-lift sm:flex lg:-right-6"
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
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6, ease }}
        className="relative z-10 mx-3 -mt-2 flex items-start gap-3 rounded-lg border-2 border-accent bg-surface p-4 shadow-lift sm:mr-auto sm:-ml-4 sm:w-96 lg:-ml-8"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-md bg-accent-container text-on-accent-container">
          <PackageX size={20} />
        </span>
        <span>
          <span className="block text-sm font-bold text-fg">{t('hero.floatLowStock')}</span>
          <span className="block text-sm text-fg-muted">{t('hero.alertText')}</span>
        </span>
      </motion.div>
    </>
  )
}

/**
 * Only the clip for this screen and theme is downloaded. The steps under it say what is happening, fill as it plays
 * and jump to their moment. With reduced motion (`still`) it waits for the visitor to play it.
 */
function HeroVideo({ clip, still }: { clip: NonNullable<typeof heroClip>; still: boolean }) {
  const { t } = useTranslation()
  const phone = useMediaQuery('(max-width: 639px)')
  const { light, dark, steps, length } = phone ? clip.tall : clip.wide
  const { src, poster } = useIsDark() ? dark : light
  const ref = useRef<HTMLVideoElement>(null)
  const [time, setTime] = useState(0)

  const video = (
    <video
      key={src}
      ref={ref}
      className={cn('block w-full object-cover', phone ? 'aspect-[390/600]' : 'aspect-video')}
      src={src}
      poster={poster}
      aria-label={t('hero.clipLabel')}
      autoPlay={!still}
      controls={still}
      muted
      loop
      playsInline
      preload="metadata"
      // Changing the theme swaps the file: carry on from the same moment.
      onLoadedMetadata={(e) => {
        if (!time) return
        e.currentTarget.currentTime = time
        if (!still) e.currentTarget.play().catch(() => {})
      }}
      onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
    />
  )
  const jump = (to: number) => {
    if (ref.current) ref.current.currentTime = to
    setTime(to)
  }

  return (
    <div className="mx-auto max-w-sm sm:max-w-none">
      {phone ? (
        <div className="overflow-hidden rounded-xl border border-outline-variant shadow-lift">
          {video}
        </div>
      ) : (
        <BrowserFrame>{video}</BrowserFrame>
      )}
      <ol className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
        {tList(t, 'hero.steps').map((label, i) => {
          const start = steps[i]
          const end = steps[i + 1] ?? length
          const filled = Math.min(1, Math.max(0, (time - start) / (end - start)))
          const active = time >= start && time < end
          return (
            <li key={label}>
              <button
                type="button"
                onClick={() => jump(start)}
                className={cn(
                  'w-full text-left text-xs font-semibold transition-colors sm:text-sm',
                  active ? 'text-fg' : 'text-fg-muted hover:text-fg',
                )}
              >
                <span className="mb-2.5 block h-1 overflow-hidden rounded-full bg-outline/40">
                  <span
                    className="block h-full origin-left rounded-full bg-primary transition-transform duration-300 ease-linear"
                    style={{ transform: `scaleX(${filled})` }}
                  />
                </span>
                {label}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

export function Hero() {
  const { t } = useTranslation()
  const reduce = useReducedMotion()
  const chips = tList(t, 'hero.chips')

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      {/* Background: dot grid + one soft brand glow behind the window */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="dot-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute -top-24 -right-40 h-[44rem] w-[64rem] rounded-full bg-primary/10 blur-3xl" />
      </div>

      <Container className="relative grid items-center gap-14 xl:grid-cols-[0.68fr_1fr] xl:gap-10">
        <motion.div variants={stagger(0.1, 0.1)} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <Badge>
              <span className="size-1.5 rounded-full bg-accent" />
              {t('hero.eyebrow')}
            </Badge>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl leading-[1.08] font-extrabold text-fg sm:text-5xl lg:text-6xl xl:text-5xl"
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
              {t('hero.secondary')}
              <ArrowDown size={18} className="text-primary" />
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
          className="relative"
        >
          {heroClip ? <HeroVideo clip={heroClip} still={!!reduce} /> : <SaleAndAlert />}
        </motion.div>
      </Container>
    </section>
  )
}
