/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'kashmir-blue': '#0A2647',
        'snow-white': '#F8FAFC',
        'meadow-green': '#1B9C85',
        'sunset-orange': '#FF7A00',
        'gold-accent': '#E6B325',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        poppins: ['"Poppins"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(to bottom, rgba(10, 38, 71, 0.6), rgba(10, 38, 71, 0.9))',
      }
    },
  },
  plugins: [],
}
