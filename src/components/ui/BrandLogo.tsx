import markDark from '@/assets/brand/mark-dark.svg'
import markLight from '@/assets/brand/mark-light.svg'
import markWhite from '@/assets/brand/mark-white.svg'
import { cn } from '@/lib/cn'

/** Brand mark (from root-org-frontend/assets/brand) + wordmark set in the display font, so it follows the theme. */
export function BrandLogo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      {onDark ? (
        <img src={markWhite} alt="" className="h-8 w-auto" width={28} height={32} />
      ) : (
        <>
          <img src={markLight} alt="" className="h-8 w-auto dark:hidden" width={28} height={32} />
          <img
            src={markDark}
            alt=""
            className="hidden h-8 w-auto dark:block"
            width={28}
            height={32}
          />
        </>
      )}
      <span
        className={cn(
          'font-display text-xl font-extrabold tracking-tight',
          onDark ? 'text-white' : 'text-fg',
        )}
      >
        Root<span className={onDark ? 'text-light-blue' : 'text-primary'}>Org</span>
      </span>
    </span>
  )
}
