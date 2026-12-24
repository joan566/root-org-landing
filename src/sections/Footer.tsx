import { useTranslation } from 'react-i18next'
import { BrandLogo } from '@/components/ui/BrandLogo'
import { Container } from '@/components/ui/Container'
import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher'
import { links } from '@/config/env'
import { legalPaths } from '@/config/routes'

const YEAR = new Date().getFullYear()

export function Footer() {
  const { t } = useTranslation()
  const l = (k: string) => t(`footer.links.${k}`)
  const columns = [
    {
      title: t('footer.product'),
      items: [
        { label: l('features'), href: '/#features' },
        { label: l('modules'), href: '/#modules' },
        { label: l('pricing'), href: '/#pricing' },
      ],
    },
    {
      title: t('footer.resources'),
      items: [
        { label: l('faq'), href: '/#faq' },
        { label: l('app'), href: links.app },
        { label: l('contact'), href: links.contact },
        { label: l('reviews'), href: '/#reviews' },
      ],
    },
    {
      title: t('footer.legal'),
      items: [
        { label: l('privacy'), href: legalPaths.privacy },
        { label: l('terms'), href: legalPaths.terms },
      ],
    },
  ]
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <BrandLogo />
          <p className="mt-4 max-w-xs text-sm text-fg-muted">{t('footer.tagline')}</p>
          <LanguageSwitcher className="mt-5 w-fit" />
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-sans text-sm font-semibold text-fg">{c.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {c.items.map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    className="text-sm text-fg-muted transition-colors hover:text-primary"
                  >
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </Container>
      <div className="border-t border-outline-variant">
        <Container className="pt-6 pb-24 text-center text-xs text-fg-muted sm:pb-6 sm:text-left">
          © {YEAR} RootOrg. {t('footer.rights')}
        </Container>
      </div>
    </footer>
  )
}
