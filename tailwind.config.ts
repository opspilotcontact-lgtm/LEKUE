import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#043479',
        'primary-light': '#0a4a9e',
        'primary-dark': '#032a61',
        secondary: '#FFFFFF',
        accent: '#ffffff',
        bg: '#0f0f23',
        'bg-secondary': '#141430',
        surface: '#1a1a3e',
        'text-main': '#eaeaea',
        muted: '#8b8b9e',
        border: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        heading: ['var(--font-sora)', 'sans-serif'],
        body: ['var(--font-source-sans)', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '0.75rem',
        sm: '0.375rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      boxShadow: {
        subtle: '0 1px 3px rgba(0,0,0,0.3), 0 1px 2px rgba(0,0,0,0.2)',
        card: '0 4px 24px rgba(0,0,0,0.4)',
        glow: '0 0 40px rgba(4,52,121,0.35)',
        'glow-sm': '0 0 20px rgba(4,52,121,0.2)',
      },
    },
  },
  plugins: [],
}

export default config
