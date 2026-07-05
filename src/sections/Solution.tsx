import { motion } from 'framer-motion'
import { ArrowRight, BadgeCheck, Maximize2, Lock } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { CountUp } from '@/components/CountUp'
import { easeOut, viewportOnce } from '@/utils/motion'
import { SOLUTION_ITEM_IMAGES } from '@/assets/images'
import { cn } from '@/utils/cn'

interface Line {
  img: string
  item: string
  unit: string
  category: string
  paid: number
  fair: number
  saved: number
  flagged: boolean
}

const lines: Line[] = [
  { img: SOLUTION_ITEM_IMAGES.groundBeef, item: 'Ground beef, 80/20', unit: '40 lb', category: 'Protein', paid: 182.4, fair: 164.8, saved: 17.6, flagged: true },
  { img: SOLUTION_ITEM_IMAGES.canolaOil, item: 'Canola oil', unit: '35 lb jug', category: 'Pantry', paid: 41.2, fair: 41.2, saved: 0, flagged: false },
  { img: SOLUTION_ITEM_IMAGES.fuelSurcharge, item: 'Fuel surcharge', unit: 'per delivery', category: 'Fees', paid: 28, fair: 0, saved: 28, flagged: true },
  { img: SOLUTION_ITEM_IMAGES.tomatoes, item: 'Roma tomatoes', unit: '25 lb', category: 'Produce', paid: 34.75, fair: 29.5, saved: 5.25, flagged: true },
]

const TOTAL_RECOVERED = lines.reduce((sum, l) => sum + l.saved, 0)
const barHeights = [38, 52, 34, 63, 47, 80, 58, 92, 71, 88]

export function Solution() {
  return (
    <Section id="solution" tone="canvas" className="relative overflow-hidden">
      <HatchDecor className="-bottom-10 -left-10 [mask-image:radial-gradient(circle_at_bottom_left,#000,transparent_72%)]" gradient="linear-gradient(135deg,#60a5fa,#2dd4bf,#a78bfa)" />
      <HatchDecor className="-right-10 -top-10 [mask-image:radial-gradient(circle_at_top_right,#000,transparent_72%)]" gradient="linear-gradient(135deg,#a78bfa,#f472b6)" />

      {/* Heading */}
      <div className="relative max-w-2xl">
        <Reveal>
          <h2 className="text-balance text-3xl font-bold leading-[1.12] sm:text-4xl">
            We find where you&rsquo;re overpaying. You keep the savings.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            We collect your recent supplier invoices and benchmark every line item against
            fair market pricing for your region and volume &mdash; then recover the
            credits and correct pricing going forward, so the overcharges stop.
          </p>
        </Reveal>
      </div>

      {/* Dashboard visual — summary cards left, full table right (no overlap) */}
      <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-10">
        <div className="order-2 grid gap-6 sm:grid-cols-2 lg:order-1 lg:grid-cols-1">
          <RecoveryReceipt />
          <RecoveredStat />
        </div>
        <AuditTable className="order-1 lg:order-2" />
      </div>

      {/* Repurposed "what makes this different" → CTA band */}
      <Reveal>
        <div className="relative mt-16 overflow-hidden border-y border-hairline">
          <div className="pointer-events-none absolute -right-16 top-1/2 h-48 w-[26rem] -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-400/25 to-teal-400/50 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
              <span className="font-semibold text-ink">See what &ldquo;fair&rdquo; actually looks like.</span>{' '}
              <span className="text-ink-muted">
                We compare real market prices across many restaurants and suppliers, so you
                know exactly where you&rsquo;re overpaying before you pick up the phone.
              </span>
            </p>
            <Button href="#book" variant="primary" size="lg" className="shrink-0 rounded-lg px-7">
              Book a call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

function HatchDecor({ className, gradient }: { className?: string; gradient: string }) {
  return (
    <div aria-hidden className={cn('pointer-events-none absolute h-72 w-72 opacity-50', className)}>
      <div
        className="h-full w-full"
        style={{
          background: gradient,
          WebkitMaskImage: 'repeating-linear-gradient(135deg,#000 0 1.5px,transparent 1.5px 11px)',
          maskImage: 'repeating-linear-gradient(135deg,#000 0 1.5px,transparent 1.5px 11px)',
        }}
      />
    </div>
  )
}

function AuditTable({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: easeOut }}
      className={cn('overflow-hidden rounded-xl border border-hairline/70 bg-surface shadow-card', className)}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-hairline/60 bg-canvas/60 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <div className="mx-auto hidden items-center gap-1.5 rounded-md bg-surface px-3 py-1 text-xs font-medium text-ink-faint ring-1 ring-inset ring-hairline/60 sm:flex">
          <Lock className="h-3 w-3" />
          app.foodcostrescue.com/audits
        </div>
        <button
          type="button"
          aria-label="Expand"
          className="grid h-7 w-7 place-items-center rounded-md text-ink-faint ring-1 ring-inset ring-hairline/70 transition-colors hover:bg-brand-600 hover:text-white hover:ring-brand-600"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 sm:px-6">
        <div>
          <h3 className="text-base font-semibold text-ink">Audited line items</h3>
          <p className="text-xs text-ink-faint">Invoice #48213 &middot; benchmarked against regional fair market</p>
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 ring-1 ring-inset ring-teal-100 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/20">
          3 flagged
        </span>
      </div>

      {/* Column labels */}
      <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-center gap-4 px-5 pb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-faint sm:grid-cols-[1fr_auto_auto_auto] sm:px-6">
        <span>Item</span>
        <span className="hidden w-16 text-right sm:block">You paid</span>
        <span className="w-16 text-right">Fair price</span>
        <span className="w-16 text-right">Recovered</span>
      </div>

      {/* Rows */}
      <div className="divide-y divide-hairline/60 px-5 sm:px-6">
        {lines.map((line, i) => (
          <motion.div
            key={line.item}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: easeOut, delay: 0.15 + i * 0.08 }}
            className={cn(
              'grid grid-cols-[1fr_auto_auto] items-center gap-4 py-3 sm:grid-cols-[1fr_auto_auto_auto]',
              line.flagged && 'rounded-lg',
            )}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-inset ring-hairline/50">
                <img src={line.img} alt="" aria-hidden className="h-full w-full object-contain p-1" loading="lazy" decoding="async" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{line.item}</p>
                <p className="truncate text-xs text-ink-faint">
                  {line.unit} &middot; {line.category}
                </p>
              </div>
            </div>
            <CountUp value={line.paid} prefix="$" decimals={2} className="hidden w-16 text-right text-sm tabular-nums text-ink-muted sm:block" />
            <CountUp value={line.fair} prefix="$" decimals={2} className="w-16 text-right text-sm tabular-nums text-ink-soft" />
            {line.saved > 0 ? (
              <CountUp
                value={line.saved}
                prefix="$"
                decimals={2}
                className="w-16 rounded-md bg-teal-50 py-0.5 text-right text-sm font-semibold tabular-nums text-teal-700 dark:bg-teal-400/10 dark:text-teal-300"
              />
            ) : (
              <span className="w-16 text-right text-sm tabular-nums text-ink-faint">&mdash;</span>
            )}
          </motion.div>
        ))}
      </div>

      {/* Footer total */}
      <div className="flex items-center justify-between border-t border-hairline/60 bg-canvas/60 px-5 py-4 sm:px-6">
        <span className="text-sm font-medium text-ink-soft">Recovered on this invoice</span>
        <CountUp value={TOTAL_RECOVERED} prefix="$" decimals={2} className="text-lg font-bold text-teal-600 dark:text-teal-400" />
      </div>
    </motion.div>
  )
}

function RecoveryReceipt({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.2 }}
      className={cn('rounded-xl border border-hairline/70 bg-surface p-5 shadow-lift', className)}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg bg-white ring-1 ring-inset ring-hairline/50">
          <img src={SOLUTION_ITEM_IMAGES.groundBeef} alt="" aria-hidden className="h-full w-full object-contain p-1" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">Ground beef, 80/20</p>
          <p className="text-xs text-ink-faint">Invoice #48213</p>
        </div>
        <BadgeCheck className="ml-auto h-6 w-6 shrink-0 text-emerald-500" />
      </div>

      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20">
        Overcharge recovered
      </div>

      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-ink-muted">You paid</dt>
          <dd className="tabular-nums text-ink-soft line-through decoration-ink-faint/60">$182.40</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-ink-muted">Fair price</dt>
          <dd className="tabular-nums text-ink">$164.80</dd>
        </div>
        <div className="flex items-center justify-between border-t border-hairline/60 pt-2.5">
          <dt className="font-semibold text-ink">Recovered</dt>
          <CountUp value={17.6} prefix="$" decimals={2} className="text-base font-bold tabular-nums text-emerald-600 dark:text-emerald-400" />
        </div>
      </dl>
    </motion.div>
  )
}

function RecoveredStat({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: easeOut, delay: 0.35 }}
      className={cn('rounded-xl border border-hairline/70 bg-surface p-4 shadow-lift', className)}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
        Recovered this quarter
      </p>
      <CountUp value={12480} prefix="$" className="mt-1 block text-2xl font-bold tabular-nums text-ink" />
      <div className="mt-3 flex h-14 items-end gap-1">
        {barHeights.map((h, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: easeOut, delay: 0.4 + i * 0.04 }}
            style={{ height: `${h}%` }}
            className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-brand-500 to-teal-400"
          />
        ))}
      </div>
    </motion.div>
  )
}
