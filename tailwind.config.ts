import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: { DEFAULT: '#35113F', 900: '#240A2B', 800: '#35113F', 700: '#51205A', 600: '#6A3474' },
        plum: '#51205A',
        beige: '#E9DCCB',
        cream: '#F8F3EC',
        gold: { DEFAULT: '#C5A66C', light: '#DCC69A', dark: '#A8884E' },
        ink: '#30262F',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
      },
      maxWidth: { site: '1320px' },
      transitionTimingFunction: { lux: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      keyframes: {
        kenburns: { '0%': { transform: 'scale(1.12)' }, '100%': { transform: 'scale(1)' } },
        scrollcue: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(200%)' } },
      },
      animation: {
        kenburns: 'kenburns 9s cubic-bezier(0.22,1,0.36,1) forwards',
        scrollcue: 'scrollcue 2.2s cubic-bezier(0.65,0,0.35,1) infinite',
      },
    },
  },
  plugins: [],
} satisfies Config;
