/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: 'rgb(var(--bg-primary) / <alpha-value>)',
        surface: {
          DEFAULT: 'rgb(var(--bg-card) / <alpha-value>)',
          elevated: 'rgb(var(--bg-elevated) / <alpha-value>)',
          secondary: 'rgb(var(--bg-secondary) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--text-primary) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary) / <alpha-value>)',
          muted: 'rgb(var(--text-muted) / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'rgb(var(--accent-primary) / <alpha-value>)',
          hover: 'rgb(var(--accent-hover) / <alpha-value>)',
          soft: 'rgb(var(--accent-soft) / <alpha-value>)',
        },
        domain: {
          indigo: 'rgb(var(--domain-indigo) / <alpha-value>)',
          sky: 'rgb(var(--domain-sky) / <alpha-value>)',
          amber: 'rgb(var(--domain-amber) / <alpha-value>)',
          emerald: 'rgb(var(--domain-emerald) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--border-subtle) / <alpha-value>)',
          strong: 'rgb(var(--border-strong) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        portfolio: '1280px',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(var(--shadow-color) / 0.04), 0 8px 24px -8px rgb(var(--shadow-color) / 0.06)',
        'card-hover':
          '0 2px 6px 0 rgb(var(--shadow-color) / 0.06), 0 18px 38px -12px rgb(var(--shadow-color) / 0.14)',
        glass: '0 10px 30px -12px rgb(var(--shadow-color) / 0.16)',
      },
    },
  },
  plugins: [],
};
