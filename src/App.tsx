import { lazy, Suspense } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Hero } from '@/sections/Hero'
import { ProblemIntro } from '@/sections/ProblemIntro'

// Above-the-fold (Navbar + Hero) load eagerly; everything below is code-split
// and lazily loaded so the initial render stays lean.
const Problem = lazy(() => import('@/sections/Problem').then((m) => ({ default: m.Problem })))
const Solution = lazy(() => import('@/sections/Solution').then((m) => ({ default: m.Solution })))
const WhatWeAudit = lazy(() =>
  import('@/sections/WhatWeAudit').then((m) => ({ default: m.WhatWeAudit })),
)
const HowItWorks = lazy(() =>
  import('@/sections/HowItWorks').then((m) => ({ default: m.HowItWorks })),
)
const Pricing = lazy(() => import('@/sections/Pricing').then((m) => ({ default: m.Pricing })))
const Guarantee = lazy(() =>
  import('@/sections/Guarantee').then((m) => ({ default: m.Guarantee })),
)
const WhyChooseUs = lazy(() =>
  import('@/sections/WhyChooseUs').then((m) => ({ default: m.WhyChooseUs })),
)
const FAQ = lazy(() => import('@/sections/FAQ').then((m) => ({ default: m.FAQ })))
const FinalCTA = lazy(() => import('@/sections/FinalCTA').then((m) => ({ default: m.FinalCTA })))

/** Minimal fallback that preserves layout height while a section loads. */
function SectionFallback() {
  return <div className="h-64 w-full" aria-hidden />
}

/**
 * Stripe-style vertical rails framing the content column — thin lines at the
 * max-width edges that stay fixed as you scroll. Purely decorative.
 */
function PageFrame() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 flex justify-center"
    >
      <div className="h-full w-full max-w-[1360px] border-x border-hairline/70" />
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <PageFrame />
      <Navbar />
      <main>
        <Hero />
        <ProblemIntro />
        <Suspense fallback={<SectionFallback />}>
          <Problem />
          <Solution />
          <WhatWeAudit />
          <HowItWorks />
          <Pricing />
          <Guarantee />
          <WhyChooseUs />
          <FinalCTA />
          <FAQ />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
