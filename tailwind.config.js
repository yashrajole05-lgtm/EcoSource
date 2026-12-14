/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#F3F8F5',
          100: '#E3F0E9',
          200: '#C5E0D2',
          300: '#96C7B0',
          400: '#5FA888',
          500: '#2F8A68',
          600: '#176B52',
          700: '#135541',
          800: '#0F3F30',
          900: '#0B2A20',
          950: '#071C16',
        },
        teal: {
          50: '#EFFAF8',
          100: '#D7F2EE',
          200: '#B0E5DD',
          300: '#7FD3C8',
          400: '#4DB8AC',
          500: '#2A9D8F',
          600: '#1F7A6F',
          700: '#185952',
          800: '#123E39',
          900: '#0B2925',
        },
        sage: {
          50: '#F6F4EE',
          100: '#EEEBE3',
          200: '#E0DCD2',
          300: '#C9C3B6',
          400: '#A39C8E',
          500: '#7A7468',
        },
        ink: {
          50: '#F8F7F4',
          100: '#F1EFEA',
          200: '#E4E0D8',
          300: '#D0CBC0',
          400: '#9A9488',
          500: '#6B665C',
          600: '#4E4A43',
          700: '#35322C',
          800: '#221F1B',
          900: '#161411',
        },
        brand: '#176B52',
        accent: '#C4A15A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
      },
      boxShadow: {
        soft: '0 1px 2px 0 rgb(22 20 17 / 0.04), 0 1px 3px 0 rgb(22 20 17 / 0.05)',
        card: '0 8px 24px -12px rgb(15 63 48 / 0.18), 0 2px 6px -2px rgb(22 20 17 / 0.06)',
        lift: '0 16px 40px -18px rgb(15 63 48 / 0.28), 0 4px 10px -4px rgb(22 20 17 / 0.08)',
        pop: '0 24px 60px -24px rgb(11 42 32 / 0.35)',
      },
      borderRadius: {
        xl: '0.85rem',
        '2xl': '1.15rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { opacity: '0', transform: 'translateX(-8px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.35s ease-out',
        'slide-in': 'slide-in 0.25s ease-out',
        'slide-up': 'slide-up 0.45s ease-out',
        shimmer: 'shimmer 1.6s infinite linear',
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
