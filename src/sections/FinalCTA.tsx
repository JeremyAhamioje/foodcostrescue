import { ArrowRight, Upload, TriangleAlert, TrendingUp } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { GridPattern, GradientBlob } from '@/components/BackgroundDecor'
import { cn } from '@/utils/cn'

const reviewRows = [
  { item: 'Ground Beef 80/20 (40 lb)', amount: '$182.40', flagged: false },
  { item: 'Fuel Surcharge', amount: '$86.00', flagged: true },
  { item: 'Cooking Oil (5 gal)', amount: '$51.00', flagged: false },
  { item: 'Delivery Handling Fee', amount: '$34.00', flagged: true },
]

/**
 * Light invoice-review card that contrasts the banner. The banner reverses
 * between themes (dark in light mode, light in dark mode), so the card reverses
 * with it: white in light mode, slate-900 in dark mode.
 */
function ReviewCard() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-white text-slate-900 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/5 dark:bg-neutral-900 dark:text-white dark:ring-white/10">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-neutral-800">
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          Invoice review
        </span>
        <span className="inline-flex items-center gap-1 bg-red-50 px-2 py-1 text-[11px] font-bold text-red-600 dark:bg-red-500/15 dark:text-red-400">
          <TriangleAlert className="h-3 w-3" />2 flags
        </span>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-neutral-800">
        {reviewRows.map((r) => (
          <div
            key={r.item}
            className={cn(
              'relative flex items-center justify-between px-5 py-3 text-sm',
              r.flagged && 'bg-red-50/60 dark:bg-red-500/10',
            )}
          >
            {r.flagged && <span className="absolute left-0 top-0 h-full w-[3px] bg-red-500" />}
            <span
              className={cn(
                'pr-4',
                r.flagged
                  ? 'font-medium text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-neutral-300',
              )}
            >
              {r.item}
            </span>
            <span
              className={cn(
                'shrink-0 font-semibold tabular-nums',
                r.flagged ? 'text-red-600 dark:text-red-400' : 'text-slate-900 dark:text-white',
              )}
            >
              {r.amount}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-4 dark:border-neutral-800 dark:bg-neutral-800/60">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" />
          Recoverable / year
        </span>
        <span className="text-2xl font-extrabold tabular-nums text-emerald-600 dark:text-emerald-400">
          $18,430
        </span>
      </div>
    </div>
  )
}

export function FinalCTA() {
  return (
    // Reverses between themes: dark banner in light mode, light banner in dark mode.
    <Section id="book" tone="dark" className="overflow-hidden dark:bg-slate-50 dark:text-slate-900">
      <GridPattern className="opacity-[0.12] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_75%)]" />
      <GradientBlob
        className="-right-24 top-0 h-72 w-72"
        from="from-emerald-500/30"
        to="to-teal-500/15"
      />

      <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Visual */}
        <Reveal className="order-2 flex justify-center lg:order-1 lg:justify-start">
          <ReviewCard />
        </Reveal>

        {/* Copy + CTA */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
              Before your next delivery
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-balance text-3xl font-bold leading-[1.1] text-white dark:text-slate-900 sm:text-4xl lg:text-[2.6rem]">
              Find out what you&rsquo;re overpaying &mdash;{' '}
              <span className="bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text text-transparent dark:from-emerald-600 dark:to-teal-600">
                before your next delivery.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300 dark:text-slate-600">
              Send us your last few invoices and we&rsquo;ll tell you exactly where the
              money is going. One call is all it takes to get started.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="#book" size="lg">
                Book a 15-minute call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <a
                href="#book"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-slate-200 transition-colors hover:text-white dark:text-slate-600 dark:hover:text-slate-900"
              >
                <Upload className="h-4 w-4" />
                Or send us your invoices and we&rsquo;ll reach out
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
