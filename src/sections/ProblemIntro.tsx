import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { easeOut, viewportOnce } from '@/utils/motion'
import { PROBLEM_VIDEO, PROBLEM_VIDEO_POSTER } from '@/assets/images'

/**
 * Minimalist problem statement that sits between the hero and the Problem
 * section. `.section-invert` flips the theme locally, so it reads as a dark band
 * in light mode and a light band in dark mode. Copy left, video right.
 */
export function ProblemIntro() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')

  return (
    <section className="section-invert relative overflow-hidden bg-canvas text-ink">
      <div className="container-page py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease: easeOut }}
            className="max-w-xl"
          >
            <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
              You&rsquo;re overpaying. You just can&rsquo;t see it.
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
              Big distributors process thousands of invoices a week. Any single overcharge
              looks small. Across a year of weekly deliveries, it adds up to thousands of
              dollars &mdash; money that&rsquo;s already left your account.
            </p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-muted">
              You&rsquo;re running a restaurant, not auditing freight invoices. Nobody on
              staff has the time to compare every line item against what it should cost
              &mdash; or the leverage to call the distributor and get it fixed.
            </p>
            <a
              href="/the-real-cost-of-distributor-overcharges.html"
              className="group mt-9 inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3 text-[15px] font-semibold text-canvas transition-transform hover:-translate-y-0.5"
            >
              See how it adds up
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
            className="relative overflow-hidden rounded-2xl shadow-2xl ring-1 ring-hairline/50"
          >
            {reduced ? (
              <img
                src={PROBLEM_VIDEO_POSTER}
                alt="Inside a busy restaurant kitchen at service"
                className="aspect-video w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <video
                className="aspect-video w-full object-cover"
                poster={PROBLEM_VIDEO_POSTER}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden
              >
                <source src={PROBLEM_VIDEO} type="video/mp4" />
              </video>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
