import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Maximize2, X } from 'lucide-react'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { staggerContainer, staggerItem, easeOut } from '@/utils/motion'
import { PROBLEM_CARD_IMAGES } from '@/assets/images'

const issues = [
  {
    img: PROBLEM_CARD_IMAGES.pricesCreep,
    title: 'Prices creep',
    body: 'Line-item costs drift upward between orders.',
    detail:
      'Distributors nudge line-item prices up a few cents at a time, order after order — no announcement, no flag on the invoice. Across hundreds of SKUs and dozens of weekly deliveries, that quiet drift becomes real money you never agreed to.',
  },
  {
    img: PROBLEM_CARD_IMAGES.contractLapse,
    title: 'Contract rates lapse',
    body: 'Agreed rates expire and revert to list price.',
    detail:
      'The negotiated rate you signed for has an expiry date. When it passes, pricing silently reverts to list — no renewal reminder, no heads-up. You keep ordering at the rate in your head while paying the one on the invoice.',
  },
  {
    img: PROBLEM_CARD_IMAGES.rebatesUnapplied,
    title: 'Rebates go unapplied',
    body: 'Earned rebates never make it onto the invoice.',
    detail:
      'Volume rebates and promotional discounts you’ve earned often never make it onto the invoice. The credit is owed, but unless someone reconciles every statement against the rebate terms, it quietly stays in the distributor’s pocket.',
  },
  {
    img: PROBLEM_CARD_IMAGES.phantomFees,
    title: 'Phantom fees appear',
    body: 'Surcharges get added that were never in the deal.',
    detail:
      'Fuel surcharges, delivery fees, and handling charges show up on invoices that were never part of your agreement. Individually they read like standard boilerplate — together they’re a recurring tax on every single order.',
  },
]

export function Problem() {
  const [active, setActive] = useState<number | null>(null)
  const openIssue = active !== null ? issues[active] : null

  // Close on Escape + lock background scroll while the modal is open.
  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  return (
    <Section id="problem" tone="white">
      {/* Narrative — above the cards */}
      <div className="max-w-3xl">
        <Reveal>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.18em] text-ink-muted">
            The problem
          </span>
        </Reveal>
        <Reveal>
          <h2 className="text-balance text-3xl font-bold leading-[1.12] sm:text-4xl">
            Your distributor is counting on you not checking the invoice.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-lg leading-relaxed text-ink-muted">
            Distributors slip in price creep, phantom fees, and broken contract terms
            &mdash; each one small enough to miss. Across a year of weekly deliveries,
            they quietly add up to thousands.
          </p>
        </Reveal>
      </div>

      {/* Interactive pain-point cards */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-12 grid gap-6 lg:grid-cols-2"
      >
        {issues.map((issue, i) => (
          <motion.div
            key={issue.title}
            variants={staggerItem}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="section-invert group relative flex min-h-[240px] overflow-hidden rounded-xl bg-surface shadow-lift ring-1 ring-hairline/50 transition-shadow duration-300 hover:shadow-card"
          >
            {/* Image bleeding to the right edge, faded into the card */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 right-0 w-[48%] [mask-image:linear-gradient(to_right,transparent,#000_44%)]"
            >
              <img
                src={issue.img}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Expand icon */}
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`More about ${issue.title}`}
              className="absolute right-4 top-4 z-20 grid h-9 w-9 place-items-center rounded-lg bg-surface/60 text-ink-faint ring-1 ring-inset ring-hairline/50 backdrop-blur-sm transition-colors group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600"
            >
              <Maximize2 className="h-4 w-4" />
            </button>

            {/* Text + Learn more */}
            <div className="relative z-10 flex flex-1 flex-col p-6">
              <div className="max-w-[56%]">
                <h3 className="text-xl font-semibold text-ink">{issue.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{issue.body}</p>
              </div>
              <a
                href="/the-real-cost-of-distributor-overcharges.html"
                className="group/btn mt-auto inline-flex items-center gap-1.5 self-start rounded-lg bg-brand-600 px-4 py-2 text-[13px] font-semibold text-white shadow-soft transition-colors hover:bg-brand-700"
              >
                Learn more
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA band below the cards — neatly separated by border lines */}
      <Reveal>
        <div className="relative mt-14 overflow-hidden border-y border-hairline lg:mt-16">
          <div className="pointer-events-none absolute -right-16 top-1/2 h-48 w-[26rem] -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-400/25 to-teal-400/50 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
              <span className="font-semibold text-ink">Not sure where to start?</span>{' '}
              <span className="text-ink-muted">
                Book a 15-minute call and we&rsquo;ll pinpoint exactly where your
                distributor is overcharging you.
              </span>
            </p>
            <Button href="#book" variant="primary" size="lg" className="shrink-0 rounded-lg px-7">
              Book a call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </Reveal>

      {/* Detail modal */}
      <AnimatePresence>
        {openIssue && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
              onClick={() => setActive(null)}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={openIssue.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: easeOut }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-hairline bg-surface shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-lg text-ink-faint transition-colors hover:bg-canvas hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="flex items-center justify-center bg-gradient-to-br from-brand-50 via-surface to-teal-50 px-8 py-10 dark:from-brand-950/40 dark:to-teal-950/30">
                <img
                  src={openIssue.img}
                  alt=""
                  aria-hidden
                  className="h-36 w-auto object-contain"
                />
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold text-ink">{openIssue.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {openIssue.detail}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
