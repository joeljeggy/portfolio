/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        night: '#070f26',
        deep: '#0c1838',
        ink: '#e9edf6',
        muted: '#97a3bf',
        rule: 'rgba(233, 237, 246, 0.12)',
        accent: '#f0457f'
      },
      fontFamily: {
        display: ['"Red Hat Display"', 'system-ui', 'sans-serif'],
        sans: ['"Red Hat Text"', 'system-ui', 'sans-serif'],
        mono: ['"Red Hat Mono"', 'ui-monospace', 'monospace']
      },
      maxWidth: { page: '1120px' },
      animation: { fadeIn: 'fadeIn 0.25s ease-out both' },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } }
      }
    }
  },
  plugins: []
}
