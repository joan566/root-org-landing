import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'onDark' | 'onDarkGhost'
type Size = 'sm' | 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary:
    'bg-primary text-on-primary shadow-card hover:shadow-lift hover:-translate-y-0.5 hover:brightness-110',
  // Orange fill keeps dark text (white on orange is only 3.2:1).
  accent:
    'bg-accent text-on-accent shadow-card hover:shadow-lift hover:-translate-y-0.5 hover:brightness-105',
  secondary:
    'bg-surface text-fg border border-outline-variant hover:border-outline hover:bg-surface-2',
  ghost: 'text-fg hover:bg-surface-2',
  onDark: 'bg-white text-deep-blue hover:-translate-y-0.5 hover:shadow-lift',
  onDarkGhost: 'text-white border border-white/30 hover:bg-white/10',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 text-base',
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  size?: Size
  icon?: ReactNode
}

/** Every CTA on the landing is a link (to a section or to the app), so this renders an <a>. */
export function Button({
  variant = 'primary',
  size = 'md',
  icon,
  className,
  children,
  ...rest
}: Props) {
  return (
    <a
      className={cn(
        'group inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-all duration-200',
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
      {icon && (
        <span className="transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </a>
  )
}
