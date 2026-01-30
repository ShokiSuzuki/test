/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx,html}'
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 15s linear infinite'
      }
    }
  },
  plugins: [],
}
