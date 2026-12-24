import { useEffect, useRef, useState } from 'react'
import { links, whatsappUrl } from '@/config/env'
import {
  applyOwnVisitsLink,
  cleanOwnVisitsLink,
  isNewVisit,
  sendSiteEvent,
  type SiteEvent,
} from '@/lib/siteEvents'

const whatsappBase = whatsappUrl('').split('?')[0]

/** The event a click on `target` counts as, whichever button of the page it was. */
function clickEvent(target: EventTarget | null): SiteEvent | null {
  const href = target instanceof Element ? target.closest('a')?.getAttribute('href') : null
  if (href === links.register) return 'REGISTER'
  return href?.startsWith(whatsappBase) ? 'WHATSAPP' : null
}

/**
 * Counts the visit, whether it reached the plans, and the clicks on register and WhatsApp: once each
 * per load. Returns what to tell the owner after opening the link that ignores their own visits.
 */
export function useSiteEvents() {
  const sent = useRef(new Set<SiteEvent>())
  const [ownVisits] = useState(applyOwnVisitsLink)

  useEffect(() => {
    cleanOwnVisitsLink()
    const once = (event: SiteEvent) => {
      if (sent.current.has(event)) return
      sent.current.add(event)
      sendSiteEvent(event)
    }
    const onClick = (e: MouseEvent) => {
      const event = clickEvent(e.target)
      if (event) once(event)
    }
    document.addEventListener('click', onClick)

    let plans: IntersectionObserver | undefined
    if (isNewVisit()) {
      once('VISIT')
      const pricing = document.getElementById('pricing')
      if (pricing && 'IntersectionObserver' in window) {
        // Reached when the section's top passes the middle of the screen.
        plans = new IntersectionObserver(
          (entries) => entries.some((e) => e.isIntersecting) && once('PRICING'),
          { rootMargin: '0px 0px -50% 0px' },
        )
        plans.observe(pricing)
      }
    }
    return () => {
      document.removeEventListener('click', onClick)
      plans?.disconnect()
    }
  }, [])

  return ownVisits
}
