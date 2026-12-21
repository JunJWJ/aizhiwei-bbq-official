import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'warm-sesame': '#ede0ca',
        'translucent-paper': '#f2e5cd',
        'deep-paper': '#dfcfba',
        'charcoal-ink': '#1c1b19',
        'soft-charcoal': '#2e2c29',
        'gochujang-terracotta': '#a12d1d',
        'gochujang-deep': '#801408',
        'ember-coral': '#e4896c',
        'muted-umber': '#5c5349',
        'brushed-steel': '#9fa8ae',
        'paper-muted': '#d2c7b4',
        'hairline-light': 'rgba(28, 27, 25, 0.22)',
        'hairline-dark': 'rgba(237, 224, 202, 0.22)',
        'hairline-accent': 'rgba(237, 224, 202, 0.35)',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Noto Sans TC"', 'sans-serif'],
        body: ['"Noto Sans TC"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', '"Noto Sans TC"', 'monospace'],
      },
      borderRadius: {
        none: '0px',
        oval: '48%',
        pill: '999px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
