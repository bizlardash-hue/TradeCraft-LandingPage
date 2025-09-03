/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  theme: { extend: {} },
}
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slideIn: {
          '0%': { 
            transform: 'translateX(-200px)',
            opacity: '0'
          },
          '100%': {
            transform: 'translateX(0)',
            opacity: '1'
          }
        }
      },
      animation: {
        'slide-in': 'slideIn 1s ease-out'
      }
    }
  },
  plugins: [],
}
module.exports = {
  theme: {
    extend: {
      keyframes: {
        'pulse-scale': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' }
        }
      },
      animation: {
        'pulse-scale': 'pulse-scale 1s ease-in-out infinite'
      }
    }
  }
}
