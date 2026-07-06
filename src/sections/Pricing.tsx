import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { staggerContainer, staggerItem } from '@/utils/motion'
import { cn } from '@/utils/cn'

interface Tier {
  name: string
  scope: string
  desc: string
  price: string
  unit: string
  badge?: string
  highlight?: boolean
  banner?: string
  cta: string
  features: string[]
}

const tiers: Tier[] = [
  {
    name: 'Single restaurant',
    scope: '1 location',
    desc: 'Full invoice auditing for one location.',
    price: '$300',
    unit: '/location · mo',
    cta: 'Book a call',
    features: [
      'Ongoing line-item invoice auditing',
      'Fair-market benchmarking report',
      'Distributor negotiation on your behalf',
      'You keep 100% of what we recover',
    ],
  },
  {
    name: 'Group',
    scope: '2–9 locations',
    desc: 'Volume pricing for growing groups.',
    price: '$250',
    unit: '/location · mo',
    badge: 'Save $50 / location',
    highlight: true,
    banner: 'Most popular',
    cta: 'Book a call',
    features: [
      'Everything in Single restaurant',
      'Consolidated multi-location reporting',
      'Priority support & faster turnarounds',
      'Quarterly savings review',
    ],
  },
  {
    name: 'Enterprise / chain',
    scope: '10+ locations',
    desc: 'Tailored for large operators.',
    price: 'Custom',
    unit: 'quote',
    cta: 'Talk to us',
    features: [
      'Everything in Group',
      'Dedicated account manager',
      'Custom integrations & data feeds',
      'Contract-wide benchmarking',
    ],
  },
]

const benefits = ['Simple flat monthly fee', 'No percentage cut, ever', 'Cancel anytime']

export function Pricing() {
  return (
    <Section id="pricing" tone="canvas">
      <SectionHeading
        label="Pricing"
        title="One flat monthly fee. That's the whole cost of working with us."
        subhead="A simple recurring subscription for ongoing invoice auditing and negotiation — no percentage cut, no surprise charges. You keep 100% of whatever we recover."
      />

      {/* Benefit checks */}
      <Reveal delay={0.05}>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
          {benefits.map((b) => (
            <span key={b} className="flex items-center gap-2 text-sm font-medium text-ink-soft">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              {b}
            </span>
          ))}
        </div>
      </Reveal>

      {/* Plans */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-12 grid items-start gap-6 lg:grid-cols-3"
      >
        {tiers.map((tier) => {
          const hi = tier.highlight
          return (
            <motion.div
              key={tier.name}
              variants={staggerItem}
              className={cn('relative flex flex-col', hi && 'lg:-mt-6')}
            >
              {tier.banner && (
                <div className="rounded-t-2xl bg-gradient-to-r from-emerald-400 to-teal-400 py-2 text-center text-[11px] font-bold uppercase tracking-[0.12em] text-slate-900">
                  {tier.banner}
                </div>
              )}
              <div
                className={cn(
                  'flex flex-1 flex-col p-6 sm:p-7',
                  hi
                    ? 'rounded-b-2xl bg-gradient-to-b from-neutral-900 to-brand-950 shadow-lift ring-1 ring-white/10'
                    : 'rounded-2xl border border-hairline/70 bg-surface shadow-soft',
                )}
              >
                <h3 className={cn('text-lg font-bold', hi ? 'text-white' : 'text-ink')}>
                  {tier.name}
                </h3>
                <p className={cn('mt-1 text-sm', hi ? 'text-slate-300' : 'text-ink-muted')}>
                  {tier.desc}
                </p>
                <p
                  className={cn(
                    'mt-3 text-[11px] font-semibold uppercase tracking-wide',
                    hi ? 'text-slate-400' : 'text-ink-faint',
                  )}
                >
                  {tier.scope}
                </p>

                {/* Price */}
                <div className="mt-5 min-h-[3.5rem]">
                  {tier.badge && (
                    <span
                      className={cn(
                        'mb-2 inline-block rounded-md px-2 py-0.5 text-[11px] font-semibold',
                        hi
                          ? 'bg-emerald-400/15 text-emerald-300'
                          : 'bg-emerald-50 text-emerald-700',
                      )}
                    >
                      {tier.badge}
                    </span>
                  )}
                  <div className="flex items-baseline gap-1">
                    <span
                      className={cn(
                        'text-4xl font-extrabold tracking-tight',
                        hi ? 'text-white' : 'text-ink',
                      )}
                    >
                      {tier.price}
                    </span>
                    <span className={cn('text-sm font-medium', hi ? 'text-slate-400' : 'text-ink-faint')}>
                      {tier.unit}
                    </span>
                  </div>
                </div>

                <Button href="#book" variant="primary" className="mt-5 w-full rounded-lg">
                  {tier.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>

                <ul
                  className={cn(
                    'mt-6 space-y-3 border-t pt-6',
                    hi ? 'border-white/10' : 'border-hairline/60',
                  )}
                >
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        'flex items-start gap-2.5 text-sm',
                        hi ? 'text-slate-200' : 'text-ink-soft',
                      )}
                    >
                      <Check
                        className={cn(
                          'mt-0.5 h-4 w-4 shrink-0',
                          hi ? 'text-emerald-400' : 'text-emerald-600',
                        )}
                        strokeWidth={2.5}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Value framing */}
      <Reveal delay={0.1}>
        <p className="mx-auto mt-10 max-w-xl text-center text-[15px] leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink">
            $300/month is often less than a single overcharged delivery.
          </span>{' '}
          Most restaurants lose far more than that each month to unnoticed pricing errors and
          lapsed contract rates.
        </p>
      </Reveal>
    </Section>
  )
}
