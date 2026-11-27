import {
  ArrowLeftRight,
  BarChart3,
  Boxes,
  ClipboardCheck,
  ClipboardList,
  Tags,
  type LucideIcon,
} from 'lucide-react'

export type Feature = {
  key: 'stock' | 'operations' | 'reservations' | 'counts' | 'catalog' | 'reports'
  icon: LucideIcon
  /** Grid span on large screens (bento layout). */
  wide?: boolean
}

export const features: Feature[] = [
  { key: 'stock', icon: Boxes, wide: true },
  { key: 'operations', icon: ArrowLeftRight },
  { key: 'reservations', icon: ClipboardList },
  { key: 'counts', icon: ClipboardCheck },
  { key: 'catalog', icon: Tags },
  { key: 'reports', icon: BarChart3, wide: true },
]
