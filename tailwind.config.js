/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF7F2",
        beige: "#F0EBE1",
        "beige-dark": "#E8E2D6",
        gold: "#9E7B3B",
        "gold-dark": "#85652D",
        "gold-light": "#E8D5B0",
        espresso: "#1A1008",
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        montserrat: ['"Montserrat"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
