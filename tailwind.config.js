/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Semantic, theme-aware tokens (flip via the `.dark` class in index.css)
        canvas: 'rgb(var(--canvas) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        hairline: 'rgb(var(--hairline) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--ink) / <alpha-value>)',
          soft: 'rgb(var(--ink-soft) / <alpha-value>)',
          muted: 'rgb(var(--ink-muted) / <alpha-value>)',
          faint: 'rgb(var(--ink-faint) / <alpha-value>)',
        },
        // Brand = emerald green (was blue). Remapped so every legacy `brand-*`
        // utility across the site resolves to the green accent — no stray blues.
        brand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669', // primary
          700: '#047857',
          800: '#065f46', // secondary
          900: '#064e3b',
          950: '#022c22',
        },
        teal: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6', // accent
          600: '#0d9488',
          700: '#0f766e',
        },
      },
      fontFamily: {
        sans: ['Geist', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        content: '1360px',
      },
      // Softly-squared: a small, uniform-ish radius on rectangles; `full` kept
      // so genuine circles (status dots, avatars) stay round.
      borderRadius: {
        none: '0px',
        sm: '2px',
        DEFAULT: '4px',
        md: '5px',
        lg: '6px',
        xl: '8px',
        '2xl': '10px',
        '3xl': '12px',
        full: '9999px',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15,23,42,0.04), 0 4px 16px rgba(15,23,42,0.06)',
        card: '0 2px 4px rgba(15,23,42,0.04), 0 12px 32px rgba(15,23,42,0.08)',
        lift: '0 8px 24px rgba(5,150,105,0.10), 0 24px 48px rgba(15,23,42,0.10)',
        glow: '0 0 0 1px rgba(5,150,105,0.08), 0 16px 40px rgba(5,150,105,0.16)',
        ring: 'inset 0 0 0 1px rgba(255,255,255,0.6)',
      },
      backgroundImage: {
        'grid-slate':
          "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 .5H40M.5 0V40' fill='none' stroke='%23e2e8f0' stroke-width='1'/%3E%3C/svg%3E\")",
        'dot-slate':
          "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.28) 1px, transparent 0)",
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
