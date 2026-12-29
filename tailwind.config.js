/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        board: '#ecebe6',
        deep: '#e2e1db',
        raised: '#f5f4f0',
        trace: '#0e0e0e',
        silk: '#0e0e0e',
        muted: '#5f5e59',
        pad: '#ff4d00'
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      maxWidth: { page: '1180px' },
      animation: {
        marquee: 'marquee 40s linear infinite',
        drift1: 'drift1 18s ease-in-out infinite',
        drift2: 'drift2 22s ease-in-out infinite',
        drift3: 'drift3 26s ease-in-out infinite', fadeIn: 'fadeIn 0.3s ease-out both' },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        drift1: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(8%,6%) scale(1.15)' } },
        drift2: { '0%,100%': { transform: 'translate(0,0) scale(1.1)' }, '50%': { transform: 'translate(-10%,4%) scale(0.95)' } },
        drift3: { '0%,100%': { transform: 'translate(0,0) scale(1)' }, '50%': { transform: 'translate(4%,-8%) scale(1.2)' } }, fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } } }
    }
  },
  plugins: []
}
