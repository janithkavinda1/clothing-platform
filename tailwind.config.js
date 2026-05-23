/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,ts}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        cream:   '#F5F0E8',
        charcoal:'#1C1C1E',
        sand:    '#C9A96E',
        blush:   '#E8D5C4',
        slate:   '#6B7280',
      },
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-up':          'fade-up 0.6s ease-out forwards',
        'fade-in':          'fade-in 0.4s ease-out forwards',
        'slide-in-right':   'slide-in-right 0.35s cubic-bezier(0.32,0.72,0,1)',
        'scale-in':         'scale-in 0.3s ease-out forwards',
        shimmer:            'shimmer 1.8s linear infinite',
        marquee:            'marquee 22s linear infinite',
      },
    },
  },
  plugins: [],
}
