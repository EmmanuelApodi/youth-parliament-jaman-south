/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        institutional: {
          900: '#1e1a3f',
          800: '#2e255f',
          700: '#3e2f8f',
          600: '#4e3fbf'
        },
        gold: { 500: '#e3b84f', 400: '#e8c97c' },
        charcoal: '#1a162e'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif']
      }
    }
  },
  plugins: []
}
