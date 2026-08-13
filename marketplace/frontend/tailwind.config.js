/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f7ff',
          100: '#ebf0fe',
          200: '#cedafe',
          300: '#a3bafd',
          400: '#7192fa',
          500: '#4866f6',
          600: '#2d44ed',
          700: '#2332d7',
          800: '#222bbb',
          900: '#212994',
        }
      }
    },
  },
  plugins: [],
}
