/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#e8eef7',
          100: '#c5d3e8',
          200: '#9eb5d6',
          300: '#7797c4',
          400: '#5a7fb6',
          500: '#3d67a8',
          600: '#2d5090',
          700: '#1e3a6b',
          800: '#162d54',
          900: '#0e1f3d',
        },
        gold: {
          50: '#fdf8ec',
          100: '#f9eed0',
          200: '#f2dfa0',
          300: '#e8c962',
          400: '#ddb535',
          500: '#c4a44a',
          600: '#a8893a',
          700: '#8a6e2d',
          800: '#6e5624',
          900: '#52401b',
        }
      }
    },
  },
  plugins: [],
}
