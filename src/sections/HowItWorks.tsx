import { motion } from 'framer-motion'
import { Section } from '@/components/Section'
import { SectionHeading } from '@/components/SectionHeading'
import { staggerContainer, staggerItem } from '@/utils/motion'
import { HOW_IT_WORKS_IMAGES } from '@/assets/images'

const steps = [
  {
    img: HOW_IT_WORKS_IMAGES[0],
    title: 'Send us your invoices',
    body: 'Share 2–3 months of recent invoices from your main distributor. It takes most owners just a few minutes.',
  },
  {
    img: HOW_IT_WORKS_IMAGES[1],
    title: 'We benchmark every line item',
    body: 'We compare each item against fair-market pricing for your mix, region, and volume — and review your contract terms.',
  },
  {
    img: HOW_IT_WORKS_IMAGES[2],
    title: 'We flag the overcharges',
    body: 'You get a clear report: what’s overpriced, by how much, and exactly what it’s costing you per month and per year.',
  },
  {
    img: HOW_IT_WORKS_IMAGES[3],
    title: 'We negotiate on your behalf',
    body: 'We contact the distributor to recover credits, correct pricing, and honor the terms you originally agreed to.',
  },
  {
    img: HOW_IT_WORKS_IMAGES[4],
    title: 'You recover the money',
    body: 'Credits and refunds land back with you, and the corrected pricing takes effect on all of your future orders.',
  },
  {
    img: HOW_IT_WORKS_IMAGES[5],
    title: 'We keep watching',
    body: 'We monitor every new invoice so fresh overcharges get caught early — month after month, order after order.',
  },
]

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="white">
      <SectionHeading
        label="How it works"
        title="From invoice to recovery in six steps."
        subhead="No new software to learn and no access to your books. Just send invoices and we take it from there."
      />

      <motion.ol
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {steps.map(({ img, title, body }, i) => (
          <motion.li
            key={title}
            variants={staggerItem}
            className="group flex flex-col rounded-2xl bg-canvas p-5 ring-1 ring-hairline/60 transition-shadow duration-300 hover:shadow-card"
          >
            {/* Illustration — floats inside a padded inner canvas */}
            <div className="relative mb-6 overflow-hidden rounded-xl bg-surface ring-1 ring-hairline/50">
              <span className="absolute left-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-lg bg-slate-900/85 text-xs font-bold tabular-nums text-white shadow-soft backdrop-blur-sm">
                0{i + 1}
              </span>
              <img
                src={img}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <h3 className="text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
          </motion.li>
        ))}
      </motion.ol>
    </Section>
  )
}
