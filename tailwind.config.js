/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        board: '#0c2e25',
        deep: '#08201a',
        raised: '#10382d',
        trace: '#1f5a48',
        silk: '#eef3ec',
        muted: '#9dbcae',
        pad: '#e6b94f'
      },
      fontFamily: {
        display: ['Unbounded', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif']
      },
      maxWidth: { page: '1180px' },
      animation: { fadeIn: 'fadeIn 0.3s ease-out both' },
      keyframes: { fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } } }
    }
  },
  plugins: []
}
