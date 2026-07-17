/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        petroleum: {
          DEFAULT: '#003F50',
          deep: '#002F3C',
        },
        champagne: {
          DEFAULT: '#DDAA88',
        },
        copper: {
          DEFAULT: '#C88F6A',
        },
        ivory: {
          DEFAULT: '#F6F1EA',
        },
        sand: {
          DEFAULT: '#E8D8CD',
        },
        'warm-white': {
          DEFAULT: '#FFFDF9',
        },
        graphite: {
          DEFAULT: '#20363C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
