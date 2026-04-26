import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary:   '#E8440A',
          secondary: '#F97316',
          dark:      '#1C2B3A',
          deeper:    '#0F1E2B',
          light:     '#FFF0E6',
          lighter:   '#FFF7F2',
          muted:     '#FDBA74',
        },
        gray: {
          50:  '#F8FAFC',
          100: '#E2E8F0',
          200: '#CBD5E1',
          600: '#475569',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config