import { Quote } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'

type Testimonial = { quote: string; name: string; role: string }

/**
 * Placeholder testimonials, labelled as illustrative on the page.
 * Replace with real customer quotes (and drop the note) before launch.
 */
export function Testimonials() {
  const { t } = useTranslation()
  const items = tList<Testimonial>(t, 'testimonials.items')
  const row = [...items, ...items]
  return (
    <Section labelledBy="testimonials-title" className="overflow-hidden bg-surface/50">
      <SectionHeading
        id="testimonials-title"
        eyebrow={t('testimonials.eyebrow')}
        title={t('testimonials.title')}
      />
      <p className="mt-3 text-center text-xs text-fg-muted">{t('testimonials.note')}</p>
      <div className="relative mt-12 -mx-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] sm:-mx-6 lg:-mx-8">
        <ul className="animate-marquee flex w-max gap-5 py-2 hover:[animation-play-state:paused]">
          {row.map((it, i) => (
            <li
              key={`${it.name}-${i}`}
              aria-hidden={i >= items.length}
              className="w-80 shrink-0 rounded-xl border border-outline-variant bg-surface p-6 shadow-card sm:w-96"
            >
              <Quote size={24} className="text-accent" />
              <blockquote className="mt-3 text-fg">“{it.quote}”</blockquote>
              <div className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-primary-container font-bold text-on-primary-container">
                  {it.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-fg">{it.name}</span>
                  <span className="block text-xs text-fg-muted">{it.role}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
