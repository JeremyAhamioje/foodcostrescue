import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { easeOut } from '@/utils/motion'
import { AUDIT_IMAGES } from '@/assets/images'
import { cn } from '@/utils/cn'

const audits = [
  {
    title: 'Surcharges & fees',
    body: 'Fuel, delivery, and “fuel adjustment” charges that shouldn’t apply to your account.',
    img: AUDIT_IMAGES.fees,
  },
  {
    title: 'Dry & paper goods',
    body: 'Bulk dry goods, oils, and paper/disposables checked against volume-tier pricing.',
    img: AUDIT_IMAGES.dryGoods,
  },
  {
    title: 'Contract terms & rebates',
    body: 'Agreed rebates, locked-in rates, and minimum-order clauses that aren’t being honored.',
    img: AUDIT_IMAGES.contracts,
  },
  {
    title: 'Proteins & perishables',
    body: 'Proteins, produce, dairy, and seafood pricing checked against regional benchmarks.',
    img: AUDIT_IMAGES.proteins,
  },
]

const DURATION = 3800

export function WhatWeAudit() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  // Auto-cycle through the categories; paused while a card is hovered/focused.
  useEffect(() => {
    if (paused || reduced) return
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % audits.length)
    }, DURATION)
    return () => window.clearInterval(id)
  }, [paused, reduced])

  const current = audits[active]

  return (
    <Section id="what-we-audit" tone="white">
      <SectionHeading
        label="What we audit"
        title="Every part of the invoice that can quietly cost you money."
      />

      {/* Category tabs */}
      <div
        className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        onMouseLeave={() => setPaused(false)}
      >
        {audits.map((a, i) => {
          const isActive = i === active
          return (
            <button
              key={a.title}
              type="button"
              aria-pressed={isActive}
              onMouseEnter={() => {
                setActive(i)
                setPaused(true)
              }}
              onFocus={() => {
                setActive(i)
                setPaused(true)
              }}
              onBlur={() => setPaused(false)}
              onClick={() => {
                setActive(i)
                setPaused(true)
              }}
              className={cn(
                'section-invert relative overflow-hidden rounded-xl border p-5 text-left transition-colors duration-300',
                isActive
                  ? 'border-brand-400/60 bg-surface ring-1 ring-inset ring-brand-400/50'
                  : 'border-hairline/60 bg-surface hover:border-hairline',
              )}
            >
              {isActive && (
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-brand-500 to-teal-500"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: paused || reduced ? 0 : DURATION / 1000, ease: 'linear' }}
                />
              )}
              <h3 className="text-base font-semibold text-ink">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{a.body}</p>
            </button>
          )
        })}
      </div>

      {/* Synced image */}
      <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-2xl border border-hairline/70 shadow-card sm:aspect-[16/8] lg:aspect-[16/6]">
        <AnimatePresence initial={false}>
          <motion.img
            key={active}
            src={current.img}
            alt={current.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent p-5 pt-16">
          <AnimatePresence mode="wait">
            <motion.p
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: easeOut }}
              className="text-base font-semibold text-white"
            >
              {current.title}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* CTA band */}
      <Reveal>
        <div className="relative mt-14 overflow-hidden border-y border-hairline">
          <div className="pointer-events-none absolute -right-16 top-1/2 h-48 w-[26rem] -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-400/25 to-teal-400/50 blur-3xl" />
          <div className="relative flex flex-col items-start gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="max-w-2xl text-lg leading-relaxed sm:text-xl">
              <span className="font-semibold text-ink">Don&rsquo;t see your distributor?</span>{' '}
              <span className="text-ink-muted">
                If they send itemized invoices, we can almost certainly audit them &mdash;
                book a call and we&rsquo;ll take a look.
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
