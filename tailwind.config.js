/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#ff9933', // Saffron
        'background-light': '#fdf8f0', // Rich Light Beige
        'background-dark': '#2a1b0c',
        'accent-maroon': '#800000',
        'accent-gold': '#d4af37',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(128, 0, 0, 0.1)',
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.375rem',
        xl: '0.75rem',
        full: '9999px',
      },
      fontFamily: {
        display: ['Noto Serif'],
        sans: ['Noto Sans'],
        serif: ['Noto Serif'],
      },
    },
  },
  plugins: [],
}

