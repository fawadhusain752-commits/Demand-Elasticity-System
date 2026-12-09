/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0fdf4',
          500: '#559acf',
          600: '#4185b2',
          700: '#155994',
        },
      },
    },
  },
  plugins: [],
};