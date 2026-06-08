/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        auravide: '#0A0A14',
        auraviolet: '#7B61FF',
        aurafantome: '#F0EFF4',
        auragraphite: '#18181B',
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        instrument: ['"Instrument Serif"', 'serif'],
        fira: ['"Fira Code"', 'monospace'],
      },
    },
  },
  plugins: [],
}
