/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"], // adjust depending on your project
  theme: {
    extend: {
      animation: {
        flicker: 'flicker 0.15s infinite',
        tear: 'tear 2s infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '0' },
          '50%': { opacity: '0.1' },
          '55%': { opacity: '0.3' },
          '60%': { opacity: '0' },
        },
        tear: {
          '0%, 100%': { transform: 'translateX(0)' },
          '50%': { transform: 'translateX(-5px)' },
          '52%': { transform: 'translateX(5px)' },
          '55%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}