import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'canvas' | 'white' | 'dark'

interface SectionProps {
  id?: string
  children: ReactNode
  tone?: Tone
  className?: string
  /** Removes the default max-width container so children can go full-bleed. */
  bleed?: boolean
}

const tones: Record<Tone, string> = {
  canvas: 'bg-canvas',
  white: 'bg-surface',
  dark: 'bg-slate-900 text-white',
}

export function Section({
  id,
  children,
  tone = 'canvas',
  className,
  bleed = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative scroll-mt-24 py-20 sm:py-24 lg:py-28',
        tones[tone],
        className,
      )}
    >
      {bleed ? children : <div className="container-page relative">{children}</div>}
    </section>
  )
}
