import {
  ArrowLeftRight,
  BarChart3,
  BellRing,
  Boxes,
  ClipboardCheck,
  ClipboardList,
  FileSpreadsheet,
  ScanBarcode,
  WifiOff,
  type LucideIcon,
} from 'lucide-react'

export type Feature = {
  key:
    | 'stock'
    | 'operations'
    | 'reservations'
    | 'counts'
    | 'importing'
    | 'scanning'
    | 'reports'
    | 'offline'
    | 'alerts'
  icon: LucideIcon
  /** Grid span on large screens (bento layout). */
  wide?: boolean
}

export const features: Feature[] = [
  { key: 'stock', icon: Boxes, wide: true },
  { key: 'operations', icon: ArrowLeftRight },
  { key: 'reservations', icon: ClipboardList },
  { key: 'counts', icon: ClipboardCheck },
  { key: 'importing', icon: FileSpreadsheet },
  { key: 'scanning', icon: ScanBarcode },
  { key: 'reports', icon: BarChart3, wide: true },
  { key: 'offline', icon: WifiOff, wide: true },
  { key: 'alerts', icon: BellRing },
]
