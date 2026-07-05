import { useEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

/**
 * A live "recovered so far" ticker — the Stripe "Global GDP running on Stripe"
 * move, adapted to our story. Increments slowly to feel alive; frozen for
 * reduced-motion visitors.
 */
const BASE = 2847193

export function StatTicker() {
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [amount, setAmount] = useState(BASE)

  useEffect(() => {
    if (reduced) return
    const id = window.setInterval(() => {
      setAmount((a) => a + Math.floor(Math.random() * 6) + 1)
    }, 850)
    return () => window.clearInterval(id)
  }, [reduced])

  return (
    <p className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
      Recovered for restaurants so far
      <span className="ml-0.5 font-semibold tabular-nums text-ink">${amount.toLocaleString()}</span>
    </p>
  )
}
