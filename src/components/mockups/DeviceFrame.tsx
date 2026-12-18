import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** A browser-like window around a mockup. */
export function BrowserFrame({
  children,
  className,
  url = 'root-inventory-app.onrender.com',
}: {
  children: ReactNode
  className?: string
  url?: string
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-outline-variant bg-surface shadow-lift',
        className,
      )}
    >
      <div className="flex items-center gap-2 border-b border-outline-variant bg-surface-2 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="mx-auto hidden rounded-md bg-surface px-3 py-0.5 text-[11px] text-fg-muted sm:block">
          {url}
        </span>
      </div>
      {children}
    </div>
  )
}

/** A phone outline around a mockup. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[2.2rem] border-[6px] border-graphite bg-surface shadow-lift dark:border-[#33454f]',
        className,
      )}
    >
      <div className="absolute top-2 left-1/2 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-graphite dark:bg-[#33454f]" />
      {children}
    </div>
  )
}
