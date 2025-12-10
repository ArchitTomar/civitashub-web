/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        aurora: '#0fb9a8',
        night: '#0b1020'
      }
    },
  },
  plugins: [],
}

