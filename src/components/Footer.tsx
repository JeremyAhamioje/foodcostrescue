import { ArrowRight, Linkedin, Twitter, Instagram } from 'lucide-react'
import { Logo } from './Logo'

const footerLinks = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'What we audit', href: '#what-we-audit' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
  { label: 'Contact', href: '#book' },
]

const socials = [
  { label: 'LinkedIn', href: '#', icon: Linkedin },
  { label: 'X', href: '#', icon: Twitter },
  { label: 'Instagram', href: '#', icon: Instagram },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    // Inverted: dark in light mode, light in dark mode.
    <footer className="section-invert border-t border-hairline bg-canvas text-ink">
      <div className="container-page py-14">
        {/* Brand + newsletter */}
        <div className="flex flex-col gap-10 border-b border-hairline/60 pb-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              We audit restaurant supplier invoices, benchmark every line item
              against fair market pricing, and recover what you&rsquo;re overpaid.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-lg border border-hairline text-ink-soft transition-colors hover:border-ink hover:text-ink"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div className="w-full max-w-md">
            <h3 className="text-lg font-semibold text-ink">
              Get invoice-audit tips and pricing insights in your inbox.
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex overflow-hidden rounded-lg border border-hairline focus-within:border-ink"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="What’s your email?"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid w-12 shrink-0 place-items-center bg-emerald-600 text-white transition-colors hover:bg-emerald-700"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-3 text-xs text-ink-faint">
              We only email things worth reading. Unsubscribe anytime.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-faint">
            &copy; {year} foodcostrescue. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-ink-soft transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
