import { motion } from 'framer-motion'
import { Building2, MapPin, Shield, Store } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/cn'

function Node({
  icon,
  label,
  tone = 'surface',
  delay,
  className,
}: {
  icon: ReactNode
  label: string
  tone?: 'root' | 'unit' | 'surface'
  delay: number
  className?: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'relative z-10 inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold shadow-card',
        tone === 'root' && 'border-transparent bg-primary text-on-primary',
        tone === 'unit' && 'border-primary/30 bg-primary-container text-on-primary-container',
        tone === 'surface' && 'border-outline-variant bg-surface text-fg',
        className,
      )}
    >
      {icon}
      <span className="whitespace-nowrap">{label}</span>
    </motion.div>
  )
}

function Line({ delay, className }: { delay: number; className: string }) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      className={cn('block origin-top bg-outline', className)}
    />
  )
}

/** Organization → units → locations, with the roles that can act on each branch. */
export function OrgTree() {
  const { t } = useTranslation()
  const k = (s: string) => t(`multiorg.tree.${s}`)
  return (
    <div
      role="img"
      aria-label={`${k('root')}: ${k('unitA')} (${k('locA1')}, ${k('locA2')}), ${k('unitB')} (${k('locB1')})`}
      className="relative overflow-hidden rounded-xl border border-outline-variant bg-surface p-5 shadow-lift sm:p-8"
    >
      <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative flex flex-col items-center">
        <Node icon={<Building2 size={14} />} label={k('root')} tone="root" delay={0} />
        <Line delay={0.3} className="h-6 w-px" />
        <div className="relative grid w-full grid-cols-2 gap-3 sm:gap-6">
          <Line delay={0.4} className="absolute top-0 right-1/4 left-1/4 h-px origin-center" />
          {[
            { unit: 'unitA', locs: ['locA1', 'locA2'], roles: ['roleAdmin', 'roleSeller'] },
            { unit: 'unitB', locs: ['locB1'], roles: ['roleAdmin', 'roleWarehouse'] },
          ].map((b, bi) => (
            <div key={b.unit} className="flex flex-col items-center">
              <Line delay={0.5} className="h-5 w-px" />
              <Node
                icon={<Store size={14} />}
                label={k(b.unit)}
                tone="unit"
                delay={0.6 + bi * 0.1}
              />
              <Line delay={0.8} className="h-4 w-px" />
              <div className="flex flex-col items-center gap-2">
                {b.locs.map((l, li) => (
                  <Node
                    key={l}
                    icon={<MapPin size={13} className="text-accent" />}
                    label={k(l)}
                    delay={0.9 + li * 0.1}
                    className="font-medium"
                  />
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2 }}
                className="mt-4 flex flex-wrap justify-center gap-1.5"
              >
                {b.roles.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-1 rounded-full bg-accent-container px-2 py-0.5 text-[10px] font-semibold text-on-accent-container"
                  >
                    <Shield size={10} /> {k(r)}
                  </span>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
