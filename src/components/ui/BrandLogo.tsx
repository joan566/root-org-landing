import logoColor from '@/assets/brand/rootorg-horizontal-color.svg'
import logoOnDark from '@/assets/brand/rootorg-horizontal-fondo-oscuro.svg'
import { cn } from '@/lib/cn'

/**
 * The horizontal logo (RO monogram + "RootOrg Inventory") from the brand pack: the color version on light
 * backgrounds and the one with white letters on dark ones. 200 px wide, the brand's minimum on screen.
 */
export function BrandLogo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  const size = { width: 200, height: 54 }
  return (
    <span className={cn('inline-flex items-center', className)}>
      {onDark ? (
        <img src={logoOnDark} alt="RootOrg Inventory" className="h-auto w-[200px]" {...size} />
      ) : (
        <>
          <img src={logoColor} alt="RootOrg Inventory" className="h-auto w-[200px] dark:hidden" {...size} />
          <img
            src={logoOnDark}
            alt="RootOrg Inventory"
            className="hidden h-auto w-[200px] dark:block"
            {...size}
          />
        </>
      )}
    </span>
  )
}
