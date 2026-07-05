# Recoup — Restaurant Invoice Audit Landing Page

A premium, enterprise-grade marketing site for a B2B SaaS that audits restaurant
supplier invoices, benchmarks every line item against fair market pricing, and
recovers overcharges.

> **Brand name:** `Recoup` is used throughout as a placeholder for **[BRAND 2]**.
> Swap it in `src/components/Logo.tsx`, `index.html`, and copy where it appears.

## Stack

- **React 18** + **Vite 5** + **TypeScript**
- **TailwindCSS** (custom brand tokens in `tailwind.config.js`)
- **Framer Motion** (scroll reveals, staggered cards, hover micro-interactions)
- **Lucide React** icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Project structure

```
src/
├── assets/        # remote image references (hero on Cloudinary CDN)
├── components/    # reusable UI: Button, Navbar, Footer, Section, Reveal, etc.
├── hooks/         # useMediaQuery, useScrolled
├── sections/      # one file per page section (Hero → FinalCTA)
├── utils/         # cn() classname helper, Framer Motion variants
├── App.tsx        # composition + lazy loading below the fold
├── main.tsx       # entry point
└── index.css      # Tailwind layers, design tokens, base styles
```

## Design tokens

| Role       | Value     |
|------------|-----------|
| Primary    | `#2563EB` |
| Secondary  | `#1E40AF` |
| Accent     | `#14B8A6` |
| Background | `#F8FAFC` |
| Dark       | `#0F172A` |
| Typeface   | Inter     |

## Open items — `[CONFIRM]`

Several claims in the copy are intentionally left as highlighted `[CONFIRM: …]`
placeholders (guarantee terms, credibility proof, data-security specifics, data
sourcing methodology, recovery benchmarks). Search the source for `[CONFIRM`
before launch — these must be verified/true before going live.
