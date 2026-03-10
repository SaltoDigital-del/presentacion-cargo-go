/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cargoBlue: {
          light: '#00AEEF',
          DEFAULT: '#0071BC',
          dark: '#00568F',
        },
      },
    },
  },
  plugins: [],
}
