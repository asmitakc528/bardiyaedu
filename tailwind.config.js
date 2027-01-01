/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef1f8',
          100: '#d9e0f0',
          200: '#b4c0e1',
          300: '#8a9fd0',
          400: '#5f7ec0',
          500: '#3a5ca8',
          600: '#2c4a8c',
          700: '#1f3566',
          800: '#16254a',
          900: '#0c1833',
          950: '#060c1a',
        },
        gold: {
          50: '#fdfaf0',
          100: '#faf3d6',
          200: '#f4e3a8',
          300: '#ecd272',
          400: '#e4bb3f',
          500: '#d4a017',
          600: '#b8860b',
          700: '#8a6508',
          800: '#6b4e06',
          900: '#4a3604',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(30px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
      },
    },
  },
  plugins: [],
}