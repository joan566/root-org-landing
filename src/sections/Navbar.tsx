import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/Button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Container } from '@/components/ui/Container'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { links } from '@/config/env'
import { useScrolled } from '@/hooks/useScrolled'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { cn } from '@/lib/cn'
import { ease } from '@/lib/motion'

const NAV = ['features', 'modules', 'how', 'pricing', 'reviews', 'faq'] as const

/**
 * Fixed top bar. Transparent at the top of the page; once scrolled it turns solid with a soft shadow.
 * On small screens the menu opens as a panel under the bar that closes with Escape (focus goes back
 * to the toggle), when a section is chosen, when tapping outside or when the screen becomes desktop.
 * `reviews`: whether that section is on the page.
 */
export function Navbar({ reviews }: { reviews: boolean }) {
  const { t } = useTranslation()
  const scrolled = useScrolled(24)
  const nav = NAV.filter((id) => id !== 'reviews' || reviews)
  // The hero ('top') is observed too, so nothing is marked while it is on screen.
  const active = useScrollSpy(['top', ...nav])
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const solid = scrolled || open

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const mq = window.matchMedia('(min-width: 1280px)')
    const onResize = () => mq.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    mq.addEventListener('change', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onResize)
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        // With the menu open the bar is opaque and without blur: backdrop-filter would make the header
        // the containing block of the fixed backdrop, which then would not cover the page.
        open
          ? 'border-b border-outline-variant bg-bg'
          : solid
            ? 'border-b border-outline-variant/80 bg-bg/85 shadow-card backdrop-blur-xl'
            : 'border-b border-transparent',
      )}
    >
      <Container className="flex h-[4.5rem] items-center justify-between gap-2 sm:gap-6">
        <a href="#top" aria-label={t('a11y.home')} className="shrink-0 rounded-md">
          <BrandLogo />
        </a>

        <nav className="hidden xl:block" aria-label="Main">
          <ul className="flex items-center gap-1">
            {nav.map((id) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-fg-muted hover:text-fg',
                    )}
                  >
                    {t(`nav.${id}`)}
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.3, ease }}
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary"
                    />
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center sm:gap-2">
          {/* max-*:hidden and not "hidden sm:inline-flex": Button already sets inline-flex, which wins over
              a plain "hidden" in the stylesheet and pushed the menu button off the screen on phones. */}
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <Button href={links.signIn} variant="ghost" size="sm" className="max-md:hidden">
            {t('nav.signIn')}
          </Button>
          <Button href={links.register} size="sm" className="max-sm:hidden">
            {t('nav.getStarted')}
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-11 place-items-center rounded-md text-fg hover:bg-surface-2 xl:hidden"
            aria-label={open ? t('a11y.closeMenu') : t('a11y.openMenu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[4.5rem] -z-10 bg-deep-blue/40 backdrop-blur-sm xl:hidden"
              aria-hidden="true"
            />
            <motion.nav
              key="panel"
              id="mobile-menu"
              aria-label="Main"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease }}
              className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-outline-variant bg-bg xl:hidden"
            >
              <Container className="pt-3 pb-6">
                <ul className="divide-y divide-outline-variant">
                  {nav.map((id) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? 'true' : undefined}
                        className={cn(
                          'flex items-center justify-between py-4 text-lg font-medium',
                          active === id ? 'text-primary' : 'text-fg',
                        )}
                      >
                        {t(`nav.${id}`)}
                        <span aria-hidden="true" className="text-fg-muted">
                          →
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <LanguageSwitcher className="mt-4 w-fit sm:hidden" />
                <div className="mt-4 flex flex-col gap-3">
                  <Button
                    href={links.signIn}
                    variant="secondary"
                    size="lg"
                    onClick={() => setOpen(false)}
                  >
                    {t('nav.signIn')}
                  </Button>
                  <Button
                    href={links.register}
                    size="lg"
                    icon={<ArrowRight size={18} />}
                    onClick={() => setOpen(false)}
                  >
                    {t('nav.getStarted')}
                  </Button>
                </div>
              </Container>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
