/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        lux: {
          bg: '#FBF7EF',
          surface: '#FFFFFF',
          elevated: '#F4EFE4',
          gold: '#81632C',
          'gold-deep': '#6E5424',
          'gold-bright': '#E4B652',
          'input-bg': '#FFFFFF',
          /* Was cream #E8D9B8. That ink vanishes on ivory, so it tracks deep gold. */
          'gold-soft': '#81632C',
          /* Primary text. --lux-ink aliases the legacy lux-ivory token name. */
          ivory: '#23262B',
          ink: '#23262B',
          champagne: '#F4EFE4',
          secondary: '#666A6E',
          muted: '#666A6E',
          'text-muted': '#666A6E',
          border: 'rgba(228, 182, 82, 0.45)',
          line: 'rgba(35, 38, 43, 0.10)',
          error: '#8F2D24',
        },
      },
      fontFamily: {
        sans: ['var(--font-jost)', 'system-ui', 'sans-serif'],
        display: ['var(--font-marcellus)', 'Georgia', 'serif'],
      },
      boxShadow: {
        lux: 'none',
        'lux-nav': 'none',
        'lux-card': 'none',
        'lux-glow': 'none',
        'lux-spotlight': 'none',
      },
      letterSpacing: {
        lux: '0.18em',
        brand: '0.2em',
        tagline: '0.26em',
      },
      borderRadius: {
        lux: '4px',
      },
    },
  },
  plugins: [],
};
