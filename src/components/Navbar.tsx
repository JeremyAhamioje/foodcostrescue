import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react'
import { Logo } from './Logo'
import { Button } from './Button'
import { useScrolled } from '@/hooks/useScrolled'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/utils/cn'

function ThemeToggle({ theme, toggle }: { theme: 'light' | 'dark'; toggle: () => void }) {
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="grid h-10 w-10 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-hairline/30 hover:text-ink"
    >
      {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  )
}

const NAV_LINKS = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'What we audit', href: '#what-we-audit' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const scrolled = useScrolled(12)
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'transition-all duration-300',
          scrolled
            ? 'glass border-b border-hairline/70 shadow-[0_1px_0_rgba(15,23,42,0.04)]'
            : 'border-b border-hairline/70',
        )}
      >
        <nav className="container-page flex h-16 items-center justify-between lg:h-[72px]">
          <a href="#top" aria-label="foodcostrescue home" className="shrink-0">
            <Logo />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[15px] font-medium text-ink-soft transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <ThemeToggle theme={theme} toggle={toggle} />
            <a
              href="#book"
              className="text-[15px] font-semibold text-ink-soft transition-colors hover:text-ink"
            >
              Contact
            </a>
            <Button href="#book" size="md">
              Book a call
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle theme={theme} toggle={toggle} />
            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-lg text-ink"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass border-b border-hairline/70 lg:hidden"
          >
            <div className="container-page flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-ink-soft transition-colors hover:bg-canvas hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
              <Button
                href="#book"
                size="lg"
                className="mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Book a 15-minute call
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
