import { motion } from 'framer-motion'
import { Database, PhoneCall, Lock, Percent, Radar, ListChecks } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/Section'
import { SectionHeading } from '@/components/SectionHeading'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { staggerContainer, staggerItem } from '@/utils/motion'
import { cn } from '@/utils/cn'
import type { ReactNode } from 'react'

interface Pillar {
  icon: typeof Database
  tile: string
  title: string
  body: ReactNode
}

// Soft, on-brand tiles (green + warm) — no blue. Squared to match the site.
const tiles = [
  'bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
  'bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
]

const pillars: Pillar[] = [
  {
    icon: Database,
    tile: tiles[0],
    title: 'A benchmarking approach, not a guess',
    body: 'We compare your invoices against pricing gathered across many restaurants, regions, and order volumes — not a one-off opinion on whether a number looks high.',
  },
  {
    icon: PhoneCall,
    tile: tiles[1],
    title: 'We make the uncomfortable call',
    body: 'Negotiating with a distributor rep is awkward when you rely on them for tomorrow’s delivery. We handle that conversation, so your relationship stays intact.',
  },
  {
    icon: Lock,
    tile: tiles[2],
    title: 'No access to your books',
    body: 'We only ever need your supplier invoices — no bank logins, no accounting system, and no new software for your team to learn.',
  },
  {
    icon: Percent,
    tile: tiles[0],
    title: 'A flat fee, never a cut',
    body: 'You pay one simple monthly fee and keep 100% of everything we recover. We never take a percentage of your savings.',
  },
  {
    icon: Radar,
    tile: tiles[1],
    title: 'We keep watching',
    body: 'Pricing and contract terms drift over time. We monitor every new invoice so fresh overcharges get caught early — month after month.',
  },
  {
    icon: ListChecks,
    tile: tiles[2],
    title: 'Line-item level detail',
    body: 'We check every line, every surcharge, and every contract term — not just the invoice total — so nothing quietly slips through.',
  },
]

export function WhyChooseUs() {
  return (
    <Section id="why-us" tone="white">
      <SectionHeading
        label="Why foodcostrescue"
        title="Independent, data-backed, and built for the awkward conversations."
      />

      <Reveal delay={0.08}>
        <div className="mt-8 flex justify-center">
          <Button href="#book" variant="primary" size="lg" className="px-7">
            Book a call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      </Reveal>

      <motion.div
        variants={staggerContainer(0.09, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        {pillars.map(({ icon: Icon, tile, title, body }) => (
          <motion.div key={title} variants={staggerItem} className="flex flex-col">
            <div className={cn('mb-5 grid h-12 w-12 place-items-center rounded-lg', tile)}>
              <Icon className="h-6 w-6" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-semibold leading-snug text-ink">{title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{body}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}
