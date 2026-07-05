/**
 * ARCHIVED — 3-slide framed carousel. Currently not mounted (the hero uses a
 * background video). Kept intact for reuse in a later section; drop <HeroCarousel />
 * anywhere and it works standalone.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { HERO_SLIDES } from '@/assets/images'
import { easeOut } from '@/utils/motion'
import { cn } from '@/utils/cn'

const AUTO_ADVANCE_MS = 5000
const COUNT = HERO_SLIDES.length

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48, scale: 0.98 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48, scale: 0.98 }),
}

export function HeroCarousel() {
  // [current index, travel direction] — direction drives the slide animation.
  const [[index, dir], setSlide] = useState<[number, number]>([0, 0])
  const paused = useRef(false)

  const goTo = useCallback((next: number, direction: number) => {
    setSlide([(next + COUNT) % COUNT, direction])
  }, [])

  // Auto-advance, paused while the pointer is over the frame.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (!paused.current) setSlide(([i]) => [(i + 1) % COUNT, 1])
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(id)
  }, [])

  const slide = HERO_SLIDES[index]

  return (
    <div
      className="relative mx-auto w-full max-w-4xl"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {/* Ambient glow behind the frame */}
      <div className="absolute -inset-6 -z-10 rounded-[2.75rem] bg-gradient-to-tr from-brand-500/25 via-teal-400/15 to-transparent blur-3xl" />

      {/* Browser-style frame */}
      <div className="overflow-hidden rounded-3xl border border-white/70 bg-surface/85 shadow-lift ring-1 ring-slate-900/5 backdrop-blur">
        {/* Top chrome */}
        <div className="flex items-center gap-2 border-b border-hairline/70 bg-surface/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          <div className="mx-auto hidden items-center gap-2 rounded-md bg-canvas px-3 py-1 text-xs font-medium text-ink-faint sm:flex">
            recoup.app/dashboard
          </div>
        </div>

        {/* Slide viewport */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-brand-50 via-white to-teal-50">
          <AnimatePresence initial={false} custom={dir}>
            <motion.img
              key={index}
              src={slide.src}
              alt={slide.alt}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.55, ease: easeOut }}
              className={cn(
                'absolute inset-0 h-full w-full',
                slide.fit === 'cover' ? 'object-cover' : 'object-contain p-4 sm:p-8',
              )}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Prev / next controls */}
      <button
        type="button"
        onClick={() => goTo(index - 1, -1)}
        aria-label="Previous slide"
        className="group absolute left-2 top-[calc(50%+1rem)] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-hairline/80 bg-surface/80 text-ink-soft shadow-soft backdrop-blur transition hover:bg-surface hover:text-brand-700 sm:-left-5"
      >
        <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
      </button>
      <button
        type="button"
        onClick={() => goTo(index + 1, 1)}
        aria-label="Next slide"
        className="group absolute right-2 top-[calc(50%+1rem)] grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-hairline/80 bg-surface/80 text-ink-soft shadow-soft backdrop-blur transition hover:bg-surface hover:text-brand-700 sm:-right-5"
      >
        <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
      </button>

      {/* Dot indicators */}
      <div className="mt-6 flex items-center justify-center gap-2.5">
        {HERO_SLIDES.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => goTo(i, i > index ? 1 : -1)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={cn(
              'h-2.5 rounded-full transition-all duration-300',
              i === index
                ? 'w-7 bg-gradient-to-r from-brand-600 to-teal-500'
                : 'w-2.5 bg-slate-300 hover:bg-slate-400',
            )}
          />
        ))}
      </div>
    </div>
  )
}
