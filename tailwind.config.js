/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        omaGreen: "#9BA17B", // pastel sage/green
        omaBeige: "#EDE6DB", // soft beige
        omaBrown: "#7D7461", // muted earthy brown (optional)
      },
    },
  },
  plugins: [],
};
