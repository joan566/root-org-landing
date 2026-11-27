import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'primary' | 'accent' | 'neutral'

const tones: Record<Tone, string> = {
  primary: 'bg-primary-container text-on-primary-container',
  accent: 'bg-accent-container text-on-accent-container',
  neutral: 'bg-surface-2 text-fg-muted border border-outline-variant',
}

export function Badge({
  tone = 'primary',
  className,
  children,
}: {
  tone?: Tone
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
