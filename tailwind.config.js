/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        pin: {
          unknown:  '#F97316',
          not_home: '#94A3B8',
          not_int:  '#EF4444',
          come_back:'#FBBF24',
          sold:     '#4ADE80',
          customer: '#3B82F6',
        }
      }
    },
  },
  plugins: [],
}
