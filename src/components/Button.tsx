import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'light' | 'glass'
type Size = 'md' | 'lg'

interface ButtonProps {
  children: ReactNode
  href?: string
  variant?: Variant
  size?: Size
  className?: string
  onClick?: () => void
  ariaLabel?: string
}

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary:
    'bg-emerald-600 text-white shadow-[0_6px_20px_rgba(5,150,105,0.32)] hover:bg-emerald-700',
  secondary:
    'bg-surface text-ink border border-hairline shadow-soft hover:bg-canvas',
  ghost: 'text-brand-700 hover:text-brand-800 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-brand-400/10',
  light:
    'bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/15',
  glass:
    'border border-hairline/70 bg-gradient-to-b from-white/75 to-white/35 text-ink ring-1 ring-inset ring-white/70 shadow-[0_2px_14px_rgba(15,23,42,0.10)] backdrop-blur-md hover:from-white/85 hover:to-white/50 dark:border-white/15 dark:from-white/12 dark:to-white/5 dark:ring-white/10 dark:hover:from-white/20 dark:hover:to-white/10',
}

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[15px]',
  lg: 'h-[52px] px-7 text-base',
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  const content = (
    <motion.span
      className="inline-flex items-center gap-2"
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        className={classes}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 400, damping: 26 }}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 26 }}
    >
      {content}
    </motion.button>
  )
}
