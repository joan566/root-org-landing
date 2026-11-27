import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Container } from './Container'

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative py-20 sm:py-28', className)}
    >
      <Container>{children}</Container>
    </section>
  )
}
