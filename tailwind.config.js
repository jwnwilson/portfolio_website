/** @type {import('tailwindcss').Config} */
const tailwind = {
  darkMode: ['class'],
  // purge: ['./src/**/*.{js,ts,jsx,tsx}', "./pages/**/*.{js,ts,jsx,tsx}"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/layouts/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      screens: {
        lg: '960px',
        xl: '1140px',
        '2xl': '1200px',
      },
      padding: '15px'
    },
    typography: (theme) => ({}),
    extend: {
      fontFamily: {
        sans: ['Rubik', 'Arial', 'sans-serif'],
      },
      colors: {
        // Pet Simulator palette: each accent has a deep version for dark mode
        ink: { DEFAULT: '#14301c', deep: '#0c1d11', muted: '#47594b' },
        mist: { DEFAULT: '#eef5ee', dark: '#d6e3d7', muted: '#c3d3c5' },
        grass: { DEFAULT: '#a0ff72', deep: '#1f4a26' },
        sky: { DEFAULT: '#a5e1ff', deep: '#1b475b' },
        amber: { DEFAULT: '#ffd07a', deep: '#59420f' },
        blossom: { DEFAULT: '#ffb9cf', deep: '#5c2b3d' },
        lilac: { DEFAULT: '#d5c6ff', deep: '#3d3166' },
      },
    },
  },
  variants: {},
  plugins: [require('@tailwindcss/typography')],
}

module.exports = tailwind