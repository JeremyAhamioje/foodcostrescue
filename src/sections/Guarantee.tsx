import { ShieldCheck, RefreshCw, CalendarX, ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/Button'
import { GUARANTEE_IMAGE } from '@/assets/images'

const points = [
  { icon: RefreshCw, text: 'Month-to-month subscription' },
  { icon: CalendarX, text: 'Cancel anytime' },
  { icon: ShieldCheck, text: 'No long-term contract' },
]

export function Guarantee() {
  return (
    <Section id="guarantee" tone="canvas">
      <Reveal>
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-hairline/70 bg-surface shadow-card lg:grid-cols-2">
          {/* Visual */}
          <div className="relative min-h-[240px] overflow-hidden bg-slate-900 lg:min-h-full">
            <img
              src={GUARANTEE_IMAGE}
              alt="Cancel your foodcostrescue subscription anytime — no long-term contract"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Copy + CTA */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Try it risk-free. Cancel anytime.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Your subscription runs month to month — there’s no long-term contract and
              no lock-in. If we’re not finding you savings, cancel with a single email.
            </p>

            <ul className="mt-7 flex flex-col gap-3">
              {points.map(({ icon: Icon, text }) => (
                <li key={text} className="inline-flex items-center gap-2.5 text-sm font-medium text-ink-soft">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-400/10 dark:text-emerald-400">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="#book" variant="primary" size="lg" className="rounded-lg px-7">
                Book a call
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
