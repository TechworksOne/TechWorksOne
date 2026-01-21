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
        // Paleta Corporativa TechWorks One
        primary: {
          DEFAULT: '#004040', // Teal principal
          50: '#e6f2f2',
          100: '#cce5e5',
          200: '#99cccc',
          300: '#66b2b2',
          400: '#339999',
          500: '#004040',
          600: '#005050',
          700: '#003030',
          800: '#002020',
          900: '#001010',
          hover: '#005050',
        },
        accent: {
          DEFAULT: '#C09010',
          50: '#faf6ed',
          100: '#f5eddb',
          200: '#ebdbb7',
          300: '#e1c993',
          400: '#d7b76f',
          500: '#C09010',
          600: '#A07800',
          700: '#806000',
          800: '#604800',
          900: '#403000',
          light: '#D4A826',
          dark: '#A07800',
        },
        'tw-bg': '#F7F7F7',
        'tw-text': {
          DEFAULT: '#0B1F1F',
          light: '#456565',
          muted: '#758585',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
