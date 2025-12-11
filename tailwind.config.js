/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          red: '#E50914',
          black: '#141414',
          darkGray: '#2F2F2F',
          gray: '#808080',
          lightGray: '#B3B3B3',
        }
      }
    },
  },
  plugins: [],
}