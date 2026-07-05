import { cn } from '@/utils/cn'

interface LogoProps {
  className?: string
  tone?: 'light' | 'dark'
}

/**
 * Brand wordmark — plain lowercase text, Stripe-style. "foodcostrescue".
 */
export function Logo({ className, tone = 'light' }: LogoProps) {
  return (
    <span
      className={cn(
        'text-[1.3rem] font-bold lowercase tracking-tight',
        tone === 'dark' ? 'text-white' : 'text-ink',
        className,
      )}
    >
      foodcostrescue
    </span>
  )
}
