import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  label?: string
  title: ReactNode
  subhead?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  label,
  title,
  subhead,
  align = 'center',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className,
      )}
    >
      {label && (
        <Reveal>
          <span
            className={cn(
              'mb-4 inline-block text-xs font-semibold uppercase tracking-[0.18em]',
              tone === 'dark' ? 'text-slate-400' : 'text-ink-muted',
            )}
          >
            {label}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={cn(
            'text-balance text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-[2.75rem]',
            tone === 'dark' ? 'text-white' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {subhead && (
        <Reveal delay={0.1}>
          <p
            className={cn(
              'mt-5 text-lg leading-relaxed',
              tone === 'dark' ? 'text-slate-300' : 'text-ink-muted',
            )}
          >
            {subhead}
          </p>
        </Reveal>
      )}
    </div>
  )
}
