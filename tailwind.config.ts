import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#15803D',
          'green-dark': '#166534',
          'green-light': '#F0FDF4',
        },
      },
      boxShadow: {
        dashboard: 'var(--shadow)',
      },
    },
  },
  plugins: [],
} satisfies Config
