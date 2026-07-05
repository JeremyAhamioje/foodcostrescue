import { cn } from '@/utils/cn'

/** Soft grid pattern, masked to fade out — used behind hero / feature sections. */
export function GridPattern({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 bg-grid-slate bg-[length:44px_44px] opacity-[0.5]',
        '[mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]',
        className,
      )}
    />
  )
}

/** Subtle dotted texture. */
export function DotPattern({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 bg-dot-slate bg-[length:22px_22px]',
        className,
      )}
    />
  )
}

interface BlobProps {
  className?: string
  /** tailwind color utility for the gradient, e.g. "from-brand-400/40" */
  from?: string
  to?: string
  float?: boolean
}

/** A single soft, blurred gradient orb for ambient depth. */
export function GradientBlob({
  className,
  from = 'from-brand-400/40',
  to = 'to-teal-300/30',
  float = true,
}: BlobProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute rounded-full bg-gradient-to-br blur-3xl',
        from,
        to,
        float && 'animate-float-slow',
        className,
      )}
    />
  )
}
