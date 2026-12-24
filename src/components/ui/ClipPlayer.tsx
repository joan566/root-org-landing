import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BrowserFrame } from '@/components/mockups/DeviceFrame'
import type { ResponsiveClip, ScreenShot } from '@/data/clips'
import { useIsDark } from '@/hooks/useIsDark'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/cn'

const PHONE = '(max-width: 639px)'

/** The app's screen: in a browser window, or alone in a card on phones. */
function Screen({ phone, children }: { phone: boolean; children: ReactNode }) {
  return phone ? (
    <div className="overflow-hidden rounded-xl border border-outline-variant shadow-lift">
      {children}
    </div>
  ) : (
    <BrowserFrame>{children}</BrowserFrame>
  )
}

const screenClass = (phone: boolean) =>
  cn('block w-full object-cover', phone ? 'aspect-[390/600]' : 'aspect-video')

/** A still of the real app, for this screen and theme. */
export function AppScreenShot({ shot, label }: { shot: ScreenShot; label: string }) {
  const phone = useMediaQuery(PHONE)
  const { light, dark } = phone ? shot.tall : shot.wide
  return (
    <div className="mx-auto max-w-sm sm:max-w-none">
      <Screen phone={phone}>
        <img
          src={useIsDark() ? dark : light}
          alt={label}
          loading="lazy"
          className={screenClass(phone)}
        />
      </Screen>
    </div>
  )
}

/**
 * Plays a recording of the app. Only the file for this screen and theme is downloaded, and unless `eager`
 * (the hero) not until it is on screen; it pauses when it leaves. The steps under it say what is happening,
 * fill as it plays and jump to their moment. With reduced motion it waits for the visitor to play it.
 */
export function ClipPlayer({
  clip,
  steps: labels,
  label,
  eager = false,
}: {
  clip: ResponsiveClip
  steps: string[]
  label: string
  eager?: boolean
}) {
  const still = !!useReducedMotion()
  const phone = useMediaQuery(PHONE)
  const { light, dark, steps, length } = phone ? clip.tall : clip.wide
  const { src, poster } = useIsDark() ? dark : light
  const box = useRef<HTMLDivElement>(null)
  const ref = useRef<HTMLVideoElement>(null)
  const visible = useInView(box, { amount: 0.25 })
  const [time, setTime] = useState(0)

  useEffect(() => {
    const video = ref.current
    if (!video || still) return
    if (visible) video.play()?.catch(() => {})
    else if (!video.paused) video.pause()
  }, [visible, still, src])

  const jump = (to: number) => {
    if (ref.current) ref.current.currentTime = to
    setTime(to)
  }

  return (
    <div ref={box} className="mx-auto max-w-sm sm:max-w-none">
      <Screen phone={phone}>
        <video
          key={src}
          ref={ref}
          className={screenClass(phone)}
          src={src}
          poster={poster}
          aria-label={label}
          autoPlay={eager && !still}
          controls={still}
          muted
          loop
          playsInline
          preload={eager ? 'metadata' : 'none'}
          // Changing the theme swaps the file: carry on from the same moment.
          onLoadedMetadata={(e) => {
            if (time) e.currentTarget.currentTime = time
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        />
      </Screen>
      <ol className="mt-6 grid grid-cols-3 gap-3 sm:gap-5">
        {labels.map((text, i) => {
          const start = steps[i]
          const end = steps[i + 1] ?? length
          const filled = Math.min(1, Math.max(0, (time - start) / (end - start)))
          const active = time >= start && time < end
          return (
            <li key={text}>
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
                {text}
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
