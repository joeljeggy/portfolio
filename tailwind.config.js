/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        board: '#09090b',
        deep: '#0d0d11',
        raised: '#141419',
        trace: '#27272a',
        silk: '#fafafa',
        muted: '#a1a1aa',
        pad: '#c4b5fd'
      },
      fontFamily: {
        display: ['Geist', 'system-ui', 'sans-serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif']
      },
      maxWidth: { page: '1180px' },
      animation: {
        drift1: 'drift1 18s ease-in-out infinite',
        drift2: 'drift2 22s ease-in-out infinite',
        drift3: 'drift3 26s ease-in-out infinite', fadeIn: 'fadeIn 0.3s ease-out both' },
      keyframes: {
        drift1: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(8%,6%) scale(1.15)' } },
        drift2: { '0%,100%': { transform: 'translate(0,0) scale(1.1)' }, '50%': { transform: 'translate(-10%,4%) scale(0.95)' } },
        drift3: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(4%,-8%) scale(1.2)' } }, fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } } }
    }
  },
  plugins: []
}
