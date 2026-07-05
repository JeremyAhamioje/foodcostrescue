import { motion } from 'framer-motion'
import { Button } from '@/components/Button'
import { InvoiceCard } from '@/components/InvoiceCard'
import { StatTicker } from '@/components/StatTicker'
import { staggerContainer, staggerItem, easeOut } from '@/utils/motion'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-surface">
      <div className="container-page relative z-10 pb-20 pt-36 sm:pt-40 lg:min-h-[88vh] lg:pb-28 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Copy */}
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={staggerItem}>
              <StatTicker />
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="mt-6 text-balance text-[2.7rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]"
            >
              Every dollar your distributor overcharges,{' '}
              <span className="bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">
                recovered.
              </span>
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted sm:text-xl"
            >
              Big distributors overcharge restaurants every week &mdash; quietly. We
              benchmark every invoice against fair market pricing and win the money back.
            </motion.p>

            <motion.div variants={staggerItem} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#book" variant="primary" size="lg" className="rounded-lg px-7">
                Book a 15-minute call
              </Button>
              <Button href="#how-it-works" variant="glass" size="lg" className="rounded-lg px-7">
                See how it works
              </Button>
            </motion.div>
          </motion.div>

          {/* Recreated invoice — kept in position on the right */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.2 }}
            className="justify-self-center lg:justify-self-center"
          >
            <InvoiceCard />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
