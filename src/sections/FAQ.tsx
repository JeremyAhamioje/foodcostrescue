import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Section } from '@/components/Section'
import { SectionHeading } from '@/components/SectionHeading'
import { easeOut } from '@/utils/motion'
import { cn } from '@/utils/cn'

interface QA {
  q: string
  a: ReactNode
}

function Confirm({ children }: { children: ReactNode }) {
  return (
    <span className="rounded bg-amber-100/70 px-1 font-medium text-amber-800">
      {children}
    </span>
  )
}

const faqs: QA[] = [
  {
    q: 'Which distributors do you audit?',
    a: (
      <>
        Sysco, US Foods, Performance Food Group, and most regional or independent
        distributors that send itemized invoices.
      </>
    ),
  },
  {
    q: 'Will this hurt my relationship with my distributor?',
    a: (
      <>
        Our goal is to fix pricing and terms, not create conflict. In most cases the
        outcome is a credit or corrected rate, not a dispute &mdash; distributors expect
        some accounts to check their invoices.
      </>
    ),
  },
  {
    q: 'How do you know what price is "fair"?',
    a: (
      <>
        We benchmark against pricing data collected across restaurants, regions, and
        order volumes, so you can see how your invoice compares to what similar accounts
        are paying.{' '}
        <Confirm>[CONFIRM: describe actual data sourcing methodology.]</Confirm>
      </>
    ),
  },
  {
    q: "What if you don't find any overcharges?",
    a: (
      <>
        You still get the peace of mind of an ongoing check on every invoice, and we keep
        monitoring going forward &mdash; pricing and contract terms change over time, so
        a clean invoice today doesn&rsquo;t mean a clean one next month.{' '}
        <Confirm>
          [CONFIRM: whether to offer a discount or pause option if a location shows no
          findings for X months.]
        </Confirm>
      </>
    ),
  },
  {
    q: 'Do you need access to my bank or accounting system?',
    a: (
      <>
        No. We only need your supplier invoices &mdash; PDFs, photos, or exports from
        your ordering system.
      </>
    ),
  },
  {
    q: 'How much can I expect to recover?',
    a: (
      <>
        It varies by order volume and distributor, but overcharges of several percent of
        total food spend are common. We&rsquo;ll give you an exact number after reviewing
        your invoices.{' '}
        <Confirm>[CONFIRM: any average/benchmark figure you&rsquo;re comfortable publishing.]</Confirm>
      </>
    ),
  },
  {
    q: 'Is my invoice data safe?',
    a: (
      <>
        <Confirm>
          [CONFIRM: data security specifics &mdash; NDA, access controls, how long data
          is retained.]
        </Confirm>
      </>
    ),
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section id="faq" tone="canvas">
      <SectionHeading label="FAQ" title="Answers before you hand over a single invoice." />

      <div className="mx-auto mt-12 max-w-3xl">
        <div className="divide-y divide-hairline/70 border-y border-hairline/70">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-[15px] font-semibold text-ink sm:text-base">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      'grid h-8 w-8 shrink-0 place-items-center rounded-md bg-ink text-surface transition-transform duration-300',
                      isOpen && 'rotate-45',
                    )}
                  >
                    <Plus className="h-4 w-4" strokeWidth={2.5} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: easeOut }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-12 text-[15px] leading-relaxed text-ink-muted">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
