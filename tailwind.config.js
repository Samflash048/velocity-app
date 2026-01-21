/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#7c3aed', // Royal Purple
          dark: '#0f172a',   // Deep Navy/Black
          light: '#f8fafc',  // Ghost White
          success: '#10b981', // Mint Green
          danger: '#f43f5e',  // Coral Red
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}