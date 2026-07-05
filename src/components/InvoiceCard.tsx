import { useEffect, useState } from 'react'
import { animate, AnimatePresence, motion } from 'framer-motion'
import { UtensilsCrossed, TriangleAlert, TrendingUp } from 'lucide-react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { easeOut } from '@/utils/motion'
import { cn } from '@/utils/cn'
import { INVOICE_BURGER, INVOICE_FOOD_BG } from '@/assets/images'

/**
 * A faithful recreation of the reference "AMERICAN FOOD" invoice, built in
 * markup so it stays crisp at any size — with a looping micro-story layered on
 * top: a supplier line flags as an overcharge (red), then a green "Recovered"
 * figure animates in and counts up. Palette: warm cream (#efe7db) + brown (#33281e).
 */

const ROWS = [
  { qty: '01', item: 'Ground Beef 80/20 (40 lb)', amount: '$ 182.40' },
  { qty: '01', item: 'Fuel Surcharge', amount: '$ 86.00', flagged: true },
  { qty: '01', item: 'Cooking Oil (5 gal)', amount: '$ 51.00' },
]

const RECOVERED_TARGET = 18430

export function InvoiceCard({ className }: { className?: string }) {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  // Story beats: 0 = idle, 1 = overcharge flagged, 2 = recovered.
  const [step, setStep] = useState(reduced ? 2 : 0)
  const [recovered, setRecovered] = useState(reduced ? RECOVERED_TARGET : 0)

  // Loop the beats so the hero feels alive; static final state if reduced-motion.
  useEffect(() => {
    if (reduced) return
    const durations = [900, 1400, 3200]
    let i = 0
    let timer: number
    const run = () => {
      setStep(i % 3)
      timer = window.setTimeout(() => {
        i += 1
        run()
      }, durations[i % 3])
    }
    run()
    return () => window.clearTimeout(timer)
  }, [reduced])

  // Count the recovered figure up when the final beat arrives.
  useEffect(() => {
    if (reduced) return
    if (step < 2) {
      setRecovered(0)
      return
    }
    const controls = animate(0, RECOVERED_TARGET, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setRecovered(v),
    })
    return () => controls.stop()
  }, [step, reduced])

  const flagged = step >= 1
  const showRecovered = step >= 2

  return (
    <div className={cn('relative', className)}>
      {/* Invoice paper */}
      <div className="relative w-[300px] overflow-hidden rounded-md bg-[#efe7db] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-black/10 sm:w-[340px]">
        {/* Header */}
        <div className="px-5 pb-3 pt-5 text-center">
          <div className="pl-[0.3em] text-[22px] font-extrabold leading-none tracking-[0.3em] text-[#33281e]">
            INVOICE
          </div>
          <div className="mt-1 pl-[0.4em] text-[7px] font-semibold tracking-[0.4em] text-[#9a8871]">
            AMERICAN FOOD
          </div>
        </div>

        {/* Body */}
        <div className="flex">
          {/* Left sidebar */}
          <div className="relative flex w-[34%] flex-col items-center bg-[#33281e]">
            <div className="mt-4 flex flex-col items-center text-[#efe7db]">
              <div className="grid h-10 w-10 place-items-center rounded-full border border-[#efe7db]/60">
                <UtensilsCrossed className="h-[15px] w-[15px]" />
              </div>
              <div className="mt-1 text-[7px] font-bold tracking-[0.2em]">LOGO</div>
              <div className="text-[5px] tracking-[0.3em] text-[#efe7db]/60">SLOGAN HERE</div>
            </div>

            <div className="flex flex-1 items-center justify-center gap-0.5 py-3">
              <div className="[writing-mode:vertical-rl] rotate-180 text-[30px] font-extrabold leading-none tracking-[0.15em] text-[#efe7db]">
                INVOICE
              </div>
              <div className="[writing-mode:vertical-rl] rotate-180 text-[6px] font-medium tracking-[0.35em] text-[#efe7db]/70">
                YOUR RESTAURANT NAME
              </div>
            </div>

            <img
              src={INVOICE_BURGER}
              alt=""
              aria-hidden
              className="pointer-events-none -mb-1 w-[132%] max-w-none drop-shadow-[0_8px_10px_rgba(0,0,0,0.4)]"
            />
          </div>

          {/* Right main panel — food photo under a heavy warm tint */}
          <div className="relative flex-1 bg-[#efe7db]">
            <img
              src={INVOICE_FOOD_BG}
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover opacity-[0.22]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#efe7db]/55 via-[#e7d9c1]/45 to-[#d8c6a6]/55" />

            <div className="relative px-4 py-4 text-[#33281e]">
              <div className="text-right text-[8px] font-semibold tracking-wide">26 November 2020</div>

              <div className="mt-3">
                <div className="text-[9px] font-bold">Client Name</div>
                <div className="text-[7px] text-[#6f6152]">Company Name</div>
              </div>

              <div className="mt-2.5 space-y-0.5 text-[7px] text-[#4a4036]">
                <div>
                  <span className="font-semibold text-[#33281e]">Date issued</span> : 15 June &rsquo;20
                </div>
                <div>
                  <span className="font-semibold text-[#33281e]">Invoice No</span> : 23569
                </div>
              </div>

              {/* Table */}
              <div className="mt-3.5">
                <div className="flex items-center border-b border-[#33281e]/40 pb-1 text-[7px] font-bold tracking-wide">
                  <div className="w-[16%]">QTY</div>
                  <div className="flex-1">ITEM</div>
                  <div className="w-[30%] text-right">AMOUNT</div>
                </div>
                {ROWS.map((r, i) => {
                  const isFlagged = Boolean(r.flagged) && flagged
                  return (
                    <div
                      key={r.item}
                      className={cn(
                        'relative flex items-center px-1 py-1.5 text-[7px] transition-colors duration-300',
                        i === 1 && 'bg-[#e5dbc9]',
                        isFlagged && 'bg-red-500/15',
                      )}
                    >
                      {/* red accent bar on the flagged line */}
                      {r.flagged && (
                        <motion.span
                          aria-hidden
                          className="absolute left-0 top-0 h-full w-[2px] origin-top bg-red-600"
                          initial={false}
                          animate={{ scaleY: isFlagged ? 1 : 0 }}
                          transition={{ duration: 0.35, ease: easeOut }}
                        />
                      )}
                      <div className="w-[16%] font-semibold">{r.qty}</div>
                      <div className="flex-1 text-[#4a4036]">{r.item}</div>
                      <motion.div
                        className="w-[30%] text-right font-semibold"
                        initial={false}
                        animate={{ color: isFlagged ? '#dc2626' : '#33281e' }}
                        transition={{ duration: 0.35 }}
                      >
                        {r.amount}
                      </motion.div>
                    </div>
                  )
                })}
              </div>

              {/* Subtotal */}
              <div className="mt-1.5 flex items-center bg-[#33281e] px-2.5 py-1.5 text-[8px] font-bold text-[#efe7db]">
                <div className="flex-1 tracking-wide">SUBTOTAL</div>
                <div>$ 319.40</div>
              </div>

              {/* Bank info */}
              <div className="mt-3.5 flex text-[7px]">
                <div className="w-[26%] space-y-0.5 font-bold">
                  <div>BANK</div>
                  <div>INFO</div>
                </div>
                <div className="flex-1 space-y-0.5 text-[#4a4036]">
                  <div>Account no : 897 543 09</div>
                  <div>Sort code : 12 98 54</div>
                </div>
              </div>

              {/* Payment to */}
              <div className="mt-3 space-y-0.5 text-[7px] text-[#4a4036]">
                <div className="font-semibold text-[#33281e]">Please make payment to</div>
                <div>Murez Alsyed</div>
                <div>986 West District</div>
              </div>

              {/* Footer */}
              <div className="mt-3.5 flex items-center justify-between border-t border-[#33281e]/40 pt-1.5 text-[6px] font-medium text-[#4a4036]">
                <div>+7456 384958</div>
                <div>www.yourwebsite.com</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating story chips — overlap the paper edge */}
      <AnimatePresence>
        {flagged && (
          <motion.div
            key="overcharge"
            initial={{ opacity: 0, x: 14, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 14, scale: 0.9 }}
            transition={{ duration: 0.4, ease: easeOut }}
            className="absolute right-[-16px] top-[43%] flex items-center gap-1 rounded-md bg-red-600 px-2 py-1 text-[8px] font-bold text-white shadow-[0_8px_20px_rgba(220,38,38,0.45)]"
          >
            <TriangleAlert className="h-2.5 w-2.5" />
            Overcharge flagged
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRecovered && (
          <motion.div
            key="recovered"
            initial={{ opacity: 0, y: 18, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.9 }}
            transition={{ duration: 0.45, ease: easeOut }}
            className="absolute bottom-[-18px] right-[-18px] w-[150px] rounded-xl border border-emerald-100 bg-white p-2.5 shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-center gap-1 text-[8px] font-semibold uppercase tracking-wide text-emerald-600">
              <TrendingUp className="h-2.5 w-2.5" />
              Recovered / year
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-none text-slate-900 tabular-nums">
              ${Math.round(recovered).toLocaleString()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
