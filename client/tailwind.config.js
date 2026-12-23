/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        institutional: {
          900: '#123524',
          800: '#17472e',
          700: '#1f5b3a',
          600: '#286b48'
        },
        gold: { 500: '#d4a72c', 400: '#e3bd55' },
        charcoal: '#1f2933'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif']
      }
    }
  },
  plugins: []
}
