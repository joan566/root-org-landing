import { useTranslation } from 'react-i18next'
import { Reveal } from '@/components/motion/Reveal'
import { Accordion, type AccordionItem } from '@/components/ui/Accordion'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { tList } from '@/lib/i18n'

export function Faq() {
  const { t } = useTranslation()
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          align="left"
          eyebrow={t('faq.eyebrow')}
          title={t('faq.title')}
        />
        <Reveal>
          <Accordion items={tList<AccordionItem>(t, 'faq.items')} />
        </Reveal>
      </div>
    </Section>
  )
}
